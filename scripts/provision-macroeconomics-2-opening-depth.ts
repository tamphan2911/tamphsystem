import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { macroMatchingQuestions } from "../packages/db/prisma/learning-content/macroeconomics/spending-fiscal-bank";
import { macroTwoOpeningDepth } from "../packages/db/prisma/learning-content/textbook-path/macro-two-opening-depth";
import { macroTwoFoundations } from "../packages/db/prisma/learning-content/textbook-path/macro-two-foundations";
import {
  lessonRows,
  textbookMap,
  type TextbookSection,
} from "../packages/db/prisma/learning-content/textbook-path/model";
import {
  macroTwoOpeningEvidence,
  type OpeningPool,
} from "../packages/db/prisma/learning-content/macroeconomics-2/opening-reasoning";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const courseId = "macroeconomics-2";
const json = (value: unknown) => value as Prisma.InputJsonValue;

export function provisionMacroTwoOpeningDepth(tx: Prisma.TransactionClient) {
  return provisionMacroTwoDepth(tx, {
    version: "opening-depth-v1",
    previous: macroTwoFoundations,
    target: macroTwoOpeningDepth,
    optionalKeys: ["textbook-intertemporal-budget-at-interest-v1"],
  });
}

export async function provisionMacroTwoDepth(
  tx: Prisma.TransactionClient,
  options: {
    version: string;
    previous: readonly TextbookSection[];
    target: readonly TextbookSection[];
    optionalKeys: readonly string[];
  },
) {
  const marker = `${courseId}-${options.version}`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return 0;
  const modules = await courseSequence(tx, courseId);
  const plan = options.target.map((target) => {
    const previous = options.previous.find(
      ({ moduleId }) => moduleId === target.moduleId,
    );
    const module = modules.find(({ id }) => id === target.moduleId);
    if (!module || !previous) return null;
    const fullId = (key: string) => `${module.id}-${key}`;
    const original = lessonRows(previous);
    const updated = lessonRows(target);
    const updates = updated.texts.filter(
      (row) => !original.texts.some(({ key }) => key === row.key),
    );
    const intro = module.sessions.find(
      ({ id }) => id === fullId(target.introKey),
    );
    const review = module.sessions.find(
      ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
    );
    const practice = module.sessions.find(
      ({ id }) => id === fullId(original.review.key),
    );
    const newIds = updates.map(({ key }) => fullId(key));
    if (
      !intro ||
      !review ||
      practice?.type !== "LESSON_EXPLORATION" ||
      newIds.some((id) => module.sessions.some((row) => row.id === id))
    )
      return null;
    const afterId = (key: string) =>
      fullId(
        updated.texts.find(
          ({ key: candidate }) => candidate === `textbook-${key}-v1`,
        )?.key ?? key,
      );
    if (
      updates.some(
        ({ after }) => !module.sessions.some(({ id }) => id === afterId(after)),
      )
    )
      return null;
    const sequence = module.sessions.flatMap((row) => [
      row,
      ...updates
        .filter(({ after }) => afterId(after) === row.id)
        .map(({ key }) => ({
          id: fullId(key),
          order: 0,
          type: options.optionalKeys.includes(key)
            ? ("LESSON_EXPLORATION" as const)
            : ("LESSON_TEXT" as const),
          assessmentKind: null,
        })),
    ]);
    const finalSequence = sequence.map((row, i) => ({ ...row, order: i + 1 }));
    return {
      module,
      intro,
      review,
      practice,
      updates,
      fullId,
      original,
      updated,
      previous,
      target,
      finalSequence,
    };
  });
  if (plan.some((row) => row === null)) return 0;
  const changes = plan.filter((row) => row !== null);
  const before = assessmentPlacement(modules);
  const expected = assessmentPlacement(
    modules.map((module) => ({
      ...module,
      sessions:
        changes.find((row) => row.module.id === module.id)?.finalSequence ??
        module.sessions,
    })),
  );
  if (
    !before ||
    !expected ||
    expected.midtermScope.join() !== before.midtermScope.join() ||
    expected.midtermModuleId !== before.midtermModuleId ||
    expected.finalModuleId !== before.finalModuleId
  )
    return 0;

  let added = 0;
  for (const {
    module,
    intro,
    review,
    practice,
    updates,
    fullId,
    original,
    updated,
    previous,
    target,
    finalSequence,
  } of changes) {
    await tx.session.updateMany({
      where: {
        id: intro.id,
        content: textbookMap(previous, 0),
        contentVi: textbookMap(previous, 1),
      },
      data: {
        content: textbookMap(target, 0),
        contentVi: textbookMap(target, 1),
      },
    });
    await tx.session.updateMany({
      where: {
        id: practice.id,
        content: original.review.content,
        contentVi: original.review.contentVi,
      },
      data: {
        content: updated.review.content,
        contentVi: updated.review.contentVi,
      },
    });
    for (const reading of original.texts) {
      const next = updated.texts.find(({ key }) => key === reading.key)!;
      if (
        reading.content === next.content &&
        reading.contentVi === next.contentVi
      )
        continue;
      await tx.session.updateMany({
        where: {
          id: fullId(reading.key),
          content: reading.content,
          contentVi: reading.contentVi,
        },
        data: { content: next.content, contentVi: next.contentVi },
      });
    }
    const newRows = new Map(
      updates.map(({ key, after: _, ...data }) => [fullId(key), data]),
    );
    for (const { id, order, type } of finalSequence) {
      const fresh = newRows.get(id);
      if (fresh) {
        await tx.session.create({
          data: {
            ...fresh,
            type,
            id,
            moduleId: module.id,
            order,
          },
        });
        if (type === "LESSON_TEXT")
          await tx.$executeRaw`
          INSERT INTO "SessionCompletion" ("id", "userId", "sessionId", "courseId", "completedAt", "method")
          SELECT gen_random_uuid()::text, e."userId", ${id}, e."courseId",
            COALESCE(p."completedAt", e."completedAt", NOW()), 'LEGACY'::"LearnCompletionMethod"
          FROM "Enrollment" e
          LEFT JOIN "SessionCompletion" p ON p."userId" = e."userId" AND p."sessionId" = ${review.id}
          WHERE e."courseId" = ${courseId} AND
            (p."id" IS NOT NULL OR e."completedAt" IS NOT NULL OR e."progressPercentage" = 100)
          ON CONFLICT ("userId", "sessionId") DO NOTHING
        `;
        added++;
      } else if (
        module.sessions.find((row) => row.id === id)?.order !== order
      ) {
        await tx.session.update({ where: { id }, data: { order } });
      }
    }
  }
  await validateCourseAssessments(tx, courseId);
  if (before.midtermPercent !== expected.midtermPercent) {
    const midterm = modules
      .find(({ id }) => id === before.midtermModuleId)
      ?.sessions.find(({ assessmentKind }) => assessmentKind === "MIDTERM");
    const scope = modules.filter(({ id }) => before.midtermScope.includes(id));
    if (midterm)
      await tx.session.updateMany({
        where: {
          id: midterm.id,
          ...assessmentContent(scope, "MIDTERM", before.midtermPercent),
        },
        data: assessmentContent(scope, "MIDTERM", expected.midtermPercent),
      });
  }
  if (
    changes.some(({ updates }) =>
      updates.some(({ key }) => !options.optionalKeys.includes(key)),
    )
  )
    await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Macroeconomics II ${options.version}: ${added} theory readings added.`,
  );
  return added;
}

export function provisionMacroTwoOpeningBank(tx: Prisma.TransactionClient) {
  return provisionMacroTwoReasoningBank<OpeningPool>(
    tx,
    "opening-depth-v1",
    macroTwoOpeningEvidence,
    [
      "Match each independent observation to the result justified by the stated model.",
      "Ghép từng quan sát độc lập với kết luận phù hợp với các giả định đã nêu.",
    ],
  );
}

export async function provisionMacroTwoReasoningBank<Pool extends string>(
  tx: Prisma.TransactionClient,
  version: string,
  evidence: Record<Pool, Parameters<typeof macroMatchingQuestions>[4]>,
  prompt: Parameters<typeof macroMatchingQuestions>[5],
) {
  const pools = Object.keys(evidence) as Pool[];
  const banks = await tx.learnTestBank.findMany({
    where: {
      session: {
        module: { courseId },
        id: {
          in: [
            ...pools.map((pool) => pool + "-review"),
            courseId + "-midterm",
            courseId + "-final",
          ],
        },
      },
    },
    select: {
      id: true,
      session: {
        select: {
          id: true,
          moduleId: true,
          assessmentKind: true,
          learnExercise: { select: { blueprint: true } },
        },
      },
    },
  });
  const pending: Prisma.LearnBankQuestionCreateManyInput[] = [];
  for (const { id: bankId, session } of banks) {
    const scope = session.assessmentKind;
    const section = scope === "SECTION_REVIEW";
    const rules = session.learnExercise?.blueprint;
    if (
      (!section && scope !== "MIDTERM" && scope !== "FINAL") ||
      !validRules(rules)
    )
      continue;
    for (const pool of pools) {
      if (section && session.moduleId !== pool) continue;
      if (
        !rules.some(
          (rule) =>
            rule.poolKey === pool &&
            rule.kind === "MATCHING" &&
            rule.difficulty === (section ? "HARD" : "MEDIUM") &&
            rule.points === (section ? 3 : 2) &&
            rule.count === (section ? 2 : 1),
        )
      )
        continue;
      for (const {
        definition,
        definitionVi,
        ...rest
      } of macroMatchingQuestions(
        session.id,
        pool,
        scope,
        version,
        evidence[pool],
        prompt,
      ))
        pending.push({
          ...rest,
          bankId,
          definition: json(definition),
          definitionVi: json(definitionVi),
        });
    }
  }
  if (!pending.length) return 0;
  const { count } = await tx.learnBankQuestion.createMany({
    data: pending,
    skipDuplicates: true,
  });
  if (count) {
    await validateCourseAssessments(tx, courseId);
    console.info(
      `Macroeconomics II ${version}: ${count} reasoning questions added.`,
    );
  }
  return count;
}
