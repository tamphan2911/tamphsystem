import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import type { BankQuestion } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  composeAssessment,
  moduleAssessmentBank,
} from "../packages/db/prisma/learning-content/assessment-banks";
import { withAuditedEconomicsReading } from "../packages/db/prisma/learning-content/economics-assigned-readings";
import {
  buildMicroeconomics,
  microAssessmentVariants,
  microBlueprint,
  microeconomics,
  quizInstructions,
} from "../packages/db/prisma/learning-content/microeconomics";
import { campusBank } from "../packages/db/prisma/learning-content/microeconomics/campus-bank";
import {
  campusIntro,
  campusWorkshop,
  type CampusSection,
} from "../packages/db/prisma/learning-content/microeconomics/campus-cases";
import {
  externalCost,
  sourceEvaluation,
} from "../packages/db/prisma/learning-content/microeconomics/campus-extensions";
import { microEnrichment } from "../packages/db/prisma/learning-content/microeconomics/enrichment";
import stockFingerprints from "../packages/db/prisma/learning-content/microeconomics/stock-lesson-fingerprints.json";
import { microVietnamese } from "../packages/db/prisma/learning-content/microeconomics/wording";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const courseId = microeconomics.id;
const marker = "microeconomics-campus-cases-v1";
const fingerprints: Readonly<Record<string, string>> = stockFingerprints;
const json = (value: unknown) => value as Prisma.InputJsonValue;
const digest = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");

function localizedCheck(check: Prisma.JsonValue | null) {
  if (!check || typeof check !== "object" || Array.isArray(check))
    return undefined;
  const updated = {
    ...check,
    ...(typeof check.promptVi === "string" && {
      promptVi: microVietnamese(check.promptVi),
    }),
    ...(Array.isArray(check.optionsVi) && {
      optionsVi: check.optionsVi.map((option) =>
        typeof option === "string" ? microVietnamese(option) : option,
      ),
    }),
  };
  return isDeepStrictEqual(updated, check) ? undefined : json(updated);
}

const updatedInstructions = [
  "Write down units and intermediate steps. For questions with several choices, select exactly what the prompt requests. Round noninteger results to two decimals only at the end.",
  "Ghi rõ đơn vị và các bước tính. Với câu có nhiều lựa chọn, chọn đúng số ý đề yêu cầu. Nếu kết quả có phần lẻ, chỉ làm tròn đến hai chữ số thập phân ở bước cuối.",
] as const;

function stockQuestionMatches(
  current: {
    kind: string;
    difficulty: string;
    poolKey: string | null;
    prompt: string;
    promptVi: string | null;
    definition: Prisma.JsonValue;
    definitionVi: Prisma.JsonValue;
  },
  authored: BankQuestion,
) {
  return (
    current.kind === authored.kind &&
    current.difficulty === authored.difficulty &&
    current.poolKey === (authored.poolKey ?? null) &&
    current.prompt === authored.prompt &&
    current.promptVi === authored.promptVi &&
    isDeepStrictEqual(current.definition, authored.definition) &&
    isDeepStrictEqual(current.definitionVi, authored.definitionVi)
  );
}

export async function provisionMicroeconomicsRemaster(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const chapters = buildMicroeconomics();
  const modules = await tx.module.findMany({
    where: { courseId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: {
      sessions: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        include: {
          learnExercise: true,
          learnBank: { include: { questions: true } },
        },
      },
    },
  });
  if (!modules.length) return;
  if (
    modules.length !== chapters.length ||
    modules.some(({ id }, i) => id !== courseId + "-" + chapters[i]?.key)
  ) {
    console.warn(
      "Microeconomics remaster skipped: instructor module structure differs.",
    );
    return;
  }
  const chapterBanks = chapters.map(({ key }, i) =>
    moduleAssessmentBank("micro", i, modules[i]!.id, key),
  );
  for (const [index, module] of modules.entries()) {
    const chapter = chapters[index]!;
    const key = chapter.key as CampusSection;
    const introId = module.id + "-campus-introduction-v1";
    let order = 0;
    await tx.session.create({
      data: {
        ...campusIntro(key),
        id: introId,
        moduleId: module.id,
        order: ++order,
      },
    });
    const { key: workshopKey, ...workshop } = campusWorkshop(key);
    const stockBodies = new Map<string, readonly [string, string]>();
    const enrichment = microEnrichment(key, index);
    for (const row of [
      ...chapter.lessons,
      enrichment?.workshop,
      enrichment?.clinic,
      enrichment?.video,
      enrichment?.lab,
    ]) {
      if (row)
        stockBodies.set(module.id + "-" + row.key, [
          row.content,
          row.contentVi,
        ]);
    }
    let placed = false;
    for (const session of module.sessions) {
      const suffix = session.id.startsWith(module.id + "-")
        ? session.id.slice(module.id.length + 1)
        : "";
      const stock = stockBodies.get(session.id);
      const bodyHash = digest([session.content, session.contentVi]);
      const canEditBody =
        bodyHash === fingerprints[session.id] ||
        (stock &&
          stock[0] === session.content &&
          stock[1] === session.contentVi);
      const patch: Prisma.SessionUpdateInput = {};
      const isLesson = !session.learnExercise && !session.assessmentKind;

      if (canEditBody && isLesson) {
        if (key === "review" && suffix === "policy-memo") {
          Object.assign(patch, workshop);
        } else if (key === "review" && suffix === "source-guide") {
          const { key: _, ...review } = sourceEvaluation;
          Object.assign(patch, review);
        } else {
          patch.content = withAuditedEconomicsReading(
            courseId,
            module.id,
            session.id,
            session.content,
            0,
            "stored",
          );
          const vi = withAuditedEconomicsReading(
            courseId,
            module.id,
            session.id,
            session.contentVi,
            1,
            "stored",
          );
          if (vi) patch.contentVi = microVietnamese(vi);
          if (session.titleVi) patch.titleVi = microVietnamese(session.titleVi);
          const check = localizedCheck(session.completionCheck);
          if (check) patch.completionCheck = check;
        }
      }

      if (!placed && session.learnExercise) {
        const added =
          key === "review" ? externalCost : { ...workshop, key: workshopKey };
        const { key: slug, ...content } = added;
        await tx.session.create({
          data: {
            ...content,
            id: module.id + "-" + slug,
            moduleId: module.id,
            order: ++order,
          },
        });
        const memo = module.sessions.find(
          ({ id }) => id === module.id + "-policy-memo",
        );
        if (
          key === "review" &&
          (!memo ||
            (digest([memo.content, memo.contentVi]) !== fingerprints[memo.id] &&
              !isDeepStrictEqual(
                [memo.content, memo.contentVi],
                stockBodies.get(memo.id),
              )))
        ) {
          await tx.session.create({
            data: {
              ...workshop,
              id: module.id + "-" + workshopKey,
              moduleId: module.id,
              order: ++order,
            },
          });
        }
        placed = true;
      }
      if (session.learnExercise && session.learnBank) {
        const { learnExercise, learnBank } = session;
        const quiz = chapter.quizzes.find(({ key }) => key === suffix);
        const optional =
          suffix === "additional-practice" && enrichment?.practice;
        const bank = session.assessmentKind
          ? composeAssessment(
              session.id,
              session.assessmentKind === "SECTION_REVIEW"
                ? [chapterBanks[index]!]
                : session.assessmentKind === "FINAL"
                  ? chapterBanks
                  : chapterBanks.slice(0, index + 1),
              session.assessmentKind,
            )
          : quiz
            ? { blueprint: microBlueprint, questions: quiz.questions }
            : optional
              ? {
                  blueprint: microBlueprint,
                  questions: microAssessmentVariants(key, 90 + index),
                }
              : undefined;
        const prior = bank && new Map(bank.questions.map((q) => [q.id, q]));
        if (
          bank &&
          prior &&
          isDeepStrictEqual(learnExercise.blueprint, bank.blueprint) &&
          prior.size === learnBank.questions.length &&
          learnBank.questions.every((q) => {
            const original = prior.get(q.id);
            return !!original && stockQuestionMatches(q, original);
          })
        ) {
          const next = campusBank(
            session.id,
            bank.blueprint,
            key,
            bank.questions,
          );
          await tx.learnBankQuestion.createMany({
            data: next.questions.map(
              ({ definition, definitionVi, ...question }) => ({
                ...question,
                bankId: learnBank.id,
                definition: json(definition),
                definitionVi: json(definitionVi),
              }),
            ),
          });
          await tx.learnBankQuestion.updateMany({
            where: { bankId: learnBank.id, id: { in: [...prior.keys()] } },
            data: { poolKey: "microeconomics-previous" },
          });
          await tx.learnExercise.update({
            where: { id: learnExercise.id },
            data: { blueprint: json(next.blueprint) },
          });
          if (!session.assessmentKind) {
            if (session.content === quizInstructions(0))
              patch.content = updatedInstructions[0];
            if (session.contentVi === quizInstructions(1))
              patch.contentVi = updatedInstructions[1];
          }
        } else if (bank) {
          console.warn(
            "Microeconomics remaster kept custom bank: " + session.id,
          );
        }
      }
      await tx.session.update({
        where: { id: session.id },
        data: { ...patch, order: ++order },
      });
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
}
