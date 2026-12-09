import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import type { BankQuestion } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  composeAssessment,
  conceptual,
} from "../packages/db/prisma/learning-content/assessment-banks";
import {
  buildMacroeconomics,
  macroAssessmentData,
  macroeconomics,
} from "../packages/db/prisma/learning-content/macroeconomics";
import { macroPolicyBank } from "../packages/db/prisma/learning-content/macroeconomics/policy-bank";
import {
  macroBrief,
  macroIntroduction,
  macroSynthesis,
} from "../packages/db/prisma/learning-content/macroeconomics/policy-briefs";
import { auditedMacroBody } from "../packages/db/prisma/learning-content/macroeconomics/resource-plan";
import stockBodies from "../packages/db/prisma/learning-content/macroeconomics/stock-lesson-fingerprints.json";
import { macroVietnamese } from "../packages/db/prisma/learning-content/macroeconomics/wording";
import {
  microBlueprint,
  quizInstructions,
} from "../packages/db/prisma/learning-content/microeconomics";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const courseId = macroeconomics.id;
const marker = "macroeconomics-1-policy-cases-v1";
const digest = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");
const json = (value: unknown) => value as Prisma.InputJsonValue;
const baseline: Readonly<Record<string, string>> = stockBodies;
const stem = "quarterly-policy-case-v1";
const instructions = [
  "Use the stated model and units. Show intermediate steps on paper. In multiple-selection questions choose exactly what the prompt requests. Round only at the end.",
  "Dùng đúng mô hình và đơn vị nêu trong đề. Viết các bước trung gian ra giấy. Với câu có nhiều lựa chọn, chọn đúng số ý đề yêu cầu. Chỉ làm tròn ở bước cuối.",
] as const;

export function macroStockModules() {
  return buildMacroeconomics().map(({ key }, index) => {
    const { terms, applied } = macroAssessmentData(key, index);
    return {
      id: courseId + "-" + key,
      questions: [
        ...applied,
        ...conceptual(terms.map(([term, meaning]) => ({ term, meaning }))),
      ],
    };
  });
}

function stockQuestionMatches(
  row: {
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
    row.kind === authored.kind &&
    row.difficulty === authored.difficulty &&
    row.poolKey === (authored.poolKey ?? null) &&
    row.prompt === authored.prompt &&
    row.promptVi === authored.promptVi &&
    isDeepStrictEqual(row.definition, authored.definition) &&
    isDeepStrictEqual(row.definitionVi, authored.definitionVi)
  );
}

export async function provisionMacroeconomicsRemaster(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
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
  const chapters = buildMacroeconomics();
  if (
    modules.length !== chapters.length ||
    modules.some((m, i) => m.id !== courseId + "-" + chapters[i]?.key)
  ) {
    console.warn(
      "Macroeconomics I remaster skipped: instructor module structure differs.",
    );
    return;
  }
  const defaults = macroStockModules();
  for (const [index, module] of modules.entries()) {
    const ch = chapters[index]!;
    const key = ch.key;
    const { key: _, ...brief } = macroBrief(key);
    const { key: synthesisKey, ...synthesis } = macroSynthesis;
    const authored = new Map(
      [...ch.sequence, ch.caseStudy].map((s) => [module.id + "-" + s.key, s]),
    );
    let order = 0;
    let placed = false;
    await tx.session.create({
      data: {
        ...macroIntroduction(key),
        id: module.id + "-policy-introduction-v1",
        moduleId: module.id,
        order: ++order,
      },
    });
    for (const session of module.sessions) {
      const { id, learnExercise, learnBank, assessmentKind } = session;
      const suffix = id.startsWith(module.id + "-")
        ? id.slice(module.id.length + 1)
        : "";
      const patch: Prisma.SessionUpdateInput = {};
      if (!learnExercise && !assessmentKind) {
        const row = authored.get(id);
        const isStock =
          digest([session.content, session.contentVi]) === baseline[id] ||
          (row &&
            row.content === session.content &&
            row.contentVi === session.contentVi);
        if (isStock) {
          if (session.content)
            patch.content = auditedMacroBody(session.content, key, suffix, 0);
          if (session.contentVi)
            patch.contentVi = macroVietnamese(
              auditedMacroBody(session.contentVi, key, suffix, 1),
            );
          if (session.titleVi) patch.titleVi = macroVietnamese(session.titleVi);
          const check = session.completionCheck;
          if (check && typeof check === "object" && !Array.isArray(check)) {
            const localized = {
              ...check,
              ...(typeof check.promptVi === "string" && {
                promptVi: macroVietnamese(check.promptVi),
              }),
              ...(Array.isArray(check.optionsVi) && {
                optionsVi: check.optionsVi.map((o) =>
                  typeof o === "string" ? macroVietnamese(o) : o,
                ),
              }),
            };
            if (!isDeepStrictEqual(localized, check))
              patch.completionCheck = json(localized);
          }
        }
      }
      if (!placed && (learnExercise || assessmentKind)) {
        await tx.session.create({
          data: {
            ...brief,
            content: auditedMacroBody(brief.content, key, stem, 0),
            contentVi: auditedMacroBody(brief.contentVi, key, stem, 1),
            id: module.id + "-" + stem,
            moduleId: module.id,
            order: ++order,
          },
        });
        placed = true;
      }
      if (key === "open" && assessmentKind === "SECTION_REVIEW") {
        await tx.session.create({
          data: {
            ...synthesis,
            id: module.id + "-" + synthesisKey,
            moduleId: module.id,
            order: ++order,
          },
        });
      }
      if (learnExercise && learnBank) {
        const quiz = [ch.checkpoint, ch.quiz].find((q) => q.key === suffix);
        const original = assessmentKind
          ? composeAssessment(
              id,
              assessmentKind === "SECTION_REVIEW"
                ? [defaults[index]!]
                : assessmentKind === "FINAL"
                  ? defaults
                  : defaults.slice(0, index + 1),
              assessmentKind,
            )
          : quiz && { blueprint: microBlueprint, questions: quiz.questions };
        const map =
          original && new Map(original.questions.map((q) => [q.id, q]));
        if (
          map &&
          original &&
          isDeepStrictEqual(learnExercise.blueprint, original.blueprint) &&
          learnBank.questions.length === map.size &&
          learnBank.questions.every((row) => {
            const q = map.get(row.id);
            return q && stockQuestionMatches(row, q);
          })
        ) {
          const revised = macroPolicyBank(
            id,
            original.blueprint,
            key,
            original.questions,
          );
          await tx.learnBankQuestion.createMany({
            data: revised.questions.map(
              ({ definition, definitionVi, ...q }) => ({
                ...q,
                bankId: learnBank.id,
                definition: json(definition),
                definitionVi: json(definitionVi),
              }),
            ),
          });
          await tx.learnBankQuestion.updateMany({
            where: { bankId: learnBank.id, id: { in: [...map.keys()] } },
            data: { poolKey: "macroeconomics-1-previous" },
          });
          await tx.learnExercise.update({
            where: { id: learnExercise.id },
            data: { blueprint: json(revised.rules) },
          });
          if (!assessmentKind) {
            if (session.content === quizInstructions(0))
              patch.content = instructions[0];
            if (session.contentVi === quizInstructions(1))
              patch.contentVi = instructions[1];
          }
        } else if (original) {
          console.warn("Macroeconomics I remaster kept custom bank: " + id);
        }
      }
      await tx.session.update({
        where: { id },
        data: { ...patch, order: ++order },
      });
    }
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
}
