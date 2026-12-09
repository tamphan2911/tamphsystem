import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  composeAssessment,
  conceptual,
  moduleAssessmentBank,
} from "../packages/db/prisma/learning-content/assessment-banks";
import {
  macroAssessmentData,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import {
  macroCalculations,
  type MacroChapterKey,
} from "../packages/db/prisma/learning-content/macroeconomics/calculations";
import { dataSciencePractice } from "../packages/db/prisma/learning-content/data-science-practice-units";
import { financePractice } from "../packages/db/prisma/learning-content/finance-practice-units";
import { pythonFinance } from "../packages/db/prisma/learning-content/python-finance";
import { microeconomics } from "../packages/db/prisma/learning-content/microeconomics";
import { researchMethods } from "../packages/db/prisma/learning-content/research-methods";
import {
  researchQuestionBank,
  type ResearchKey,
} from "../packages/db/prisma/learning-content/research-methods/bank";
import { judgments } from "../packages/db/prisma/learning-content/research-methods/judgments";

type Tx = Prisma.TransactionClient;
const toJson = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionCourseEnrollmentCodes(tx: Tx) {
  const key = "learn-course-enrollment-codes-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const courses = await tx.course.findMany({
    where: { isPublished: true, enrollmentCodes: { none: {} } },
    select: { id: true },
  });
  await tx.learnEnrollmentCode.createMany({
    data: courses.map((course) => ({
      courseId: course.id,
      code: createEnrollmentCode(),
      label: "Default enrollment code",
    })),
  });
  await tx.learnProvisioning.create({ data: { key } });
}

export async function provisionCourseAssessments(tx: Tx) {
  const courses = await tx.course.findMany({
    where: {
      OR: [
        {
          id: {
            in: [
              pythonFinance.id,
              microeconomics.id,
              macroeconomics.id,
              researchMethods.id,
            ],
          },
        },
        { title: "Python for Data Science Masterclass" },
      ],
    },
    select: { id: true },
  });
  for (const course of courses) {
    const marker = `learn-assessments-v1:${course.id}`;
    if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
      continue;
    const modules = await courseSequence(tx, course.id);
    const plan = assessmentPlacement(modules);
    if (!plan) continue;
    const family =
      course.id === microeconomics.id
        ? "micro"
        : course.id === pythonFinance.id
          ? "finance"
          : "science";
    const known = modules.map((module, index) => {
      if (course.id === researchMethods.id) {
        const key = module.id.slice(
          researchMethods.id.length + 1,
        ) as ResearchKey;
        if (!Object.hasOwn(judgments, key)) return null;
        return {
          id: module.id,
          questions: researchQuestionBank(key, "assessment"),
          hardKind: "MULTIPLE_CHOICE" as const,
        };
      }
      if (course.id === macroeconomics.id) {
        const key = module.id.slice(
          macroeconomics.id.length + 1,
        ) as MacroChapterKey;
        if (!Object.hasOwn(macroCalculations, key)) return null;
        const { terms, applied } = macroAssessmentData(key, index);
        const matches = conceptual(
          terms.map(([term, meaning]) => ({ term, meaning })),
        );
        return { id: module.id, questions: [...applied, ...matches] };
      }
      const units =
        family === "finance" ? financePractice : dataSciencePractice;
      const unit = units.findIndex((unit) =>
        module.sessions.some(({ id }) =>
          id.startsWith(
            family === "finance"
              ? `python-finance-${unit.key}-`
              : `python-data-science-${unit.key}-`,
          ),
        ),
      );
      const chapter = module.id.replace(/^microeconomics-/, "");
      return family === "micro"
        ? moduleAssessmentBank(family, index, module.id, chapter)
        : unit !== -1
          ? moduleAssessmentBank(family, unit, module.id, "")
          : null;
    });
    if (known.some((bank) => !bank)) {
      // Instructor-added sections need a subject-specific bank rather than fabricated questions.
      console.warn(
        `Course ${course.id} has sections that need instructor-authored assessment banks.`,
      );
      continue;
    }
    const byId = new Map(modules.map((module, i) => [module.id, known[i]!]));
    const order = new Map(
      modules.map((module) => [
        module.id,
        Math.max(0, ...module.sessions.map((item) => item.order)),
      ]),
    );
    const midtermScope = modules.filter((module) =>
      plan.midtermScope.includes(module.id),
    );

    async function create(
      module: (typeof modules)[number],
      kind: LearnAssessmentKind,
      scope: typeof modules,
    ) {
      const sessionId = `${kind === "SECTION_REVIEW" ? module.id : course.id}-${kind.toLowerCase().replaceAll("_", "-")}-v1`;
      const bank = composeAssessment(
        sessionId,
        scope.map((item) => byId.get(item.id)!),
        kind,
      );
      const titles = assessmentTitle(kind, module);
      const next = order.get(module.id)! + 1;
      order.set(module.id, next);
      await tx.session.create({
        data: {
          ...titles,
          ...assessmentContent(scope, kind, plan!.midtermPercent),
          id: sessionId,
          moduleId: module.id,
          type: "EXERCISE_QUIZ",
          assessmentKind: kind,
          order: next,
          learnExercise: {
            create: {
              blueprint: toJson(bank.blueprint),
              seconds: bank.seconds,
            },
          },
          learnBank: {
            create: {
              title: `Question bank: ${titles.title}`,
              titleVi: `Ngân hàng câu hỏi: ${titles.titleVi}`,
              questions: {
                createMany: {
                  data: bank.questions.map((row) => ({
                    ...row,
                    definition: toJson(row.definition),
                    definitionVi: toJson(row.definitionVi),
                  })),
                },
              },
            },
          },
        },
      });
    }

    for (const module of modules) {
      await create(module, "SECTION_REVIEW", [module]);
      if (module.id === plan.midtermModuleId)
        await create(module, "MIDTERM", midtermScope);
      if (module.id === plan.finalModuleId)
        await create(module, "FINAL", modules);
    }
    await recalculateProvisionedProgress(tx, course.id);
    await tx.learnProvisioning.create({ data: { key: marker } });
  }
}

export async function recalculateProvisionedProgress(tx: Tx, courseId: string) {
  const total = await tx.session.count({
    where: { module: { courseId }, type: { not: "LESSON_EXPLORATION" } },
  });
  if (!total) return;
  await tx.$executeRaw`
      WITH progress AS (
        SELECT e."id", COUNT(required."id") AS completed
        FROM "Enrollment" AS e
        LEFT JOIN "SessionCompletion" AS s ON s."userId" = e."userId" AND s."courseId" = e."courseId"
        LEFT JOIN "Session" AS required ON required."id" = s."sessionId" AND required."type" <> 'LESSON_EXPLORATION'
        WHERE e."courseId" = ${courseId}
        GROUP BY e."id"
      )
      UPDATE "Enrollment" AS e SET "progressPercentage" = CASE
        WHEN progress.completed >= ${total} THEN 100
        ELSE LEAST(99, ROUND(100.0 * progress.completed / ${total}))
      END
      FROM progress WHERE e."id" = progress."id"
    `;
}
