import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  spendingFiscalDifficulty,
  spendingFiscalEvidence,
  spendingFiscalQuestions,
  type SpendingFiscalPool,
} from "../packages/db/prisma/learning-content/macroeconomics/spending-fiscal-bank";
import {
  moneyIslmEvidence,
  moneyIslmQuestions,
  type MoneyIslmPool,
} from "../packages/db/prisma/learning-content/macroeconomics/money-islm-bank";
import {
  inflationOpenEvidence,
  inflationOpenQuestions,
  type InflationOpenPool,
} from "../packages/db/prisma/learning-content/macroeconomics/inflation-open-bank";
import {
  openingEvidence,
  openingQuestions,
  type OpeningPool,
} from "../packages/db/prisma/learning-content/macroeconomics/opening-bank";

const courseId = "macroeconomics-1";
const spending = Object.keys(spendingFiscalEvidence) as SpendingFiscalPool[];
const money = Object.keys(moneyIslmEvidence) as MoneyIslmPool[];
const outcomes = Object.keys(inflationOpenEvidence) as InflationOpenPool[];
const opening = Object.keys(openingEvidence) as OpeningPool[];
const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionMacroeconomicsReasoningBank(
  tx: Prisma.TransactionClient,
  units = [
    "overview",
    "measurement",
    "expenditure",
    "fiscal",
    "money",
    "islm",
    "inflation",
    "open",
  ],
) {
  const pools = [...opening, ...spending, ...money, ...outcomes].filter(
    (pool) => units.some((unit) => pool === `${courseId}-${unit}`),
  );
  const banks = await tx.learnTestBank.findMany({
    where: {
      session: {
        module: { courseId },
        id: {
          in: [
            ...pools.map((id) => `${id}-section-review-v1`),
            `${courseId}-midterm-v1`,
            `${courseId}-final-v1`,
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
  const questions: Prisma.LearnBankQuestionCreateManyInput[] = [];
  for (const { id: bankId, session } of banks) {
    const kind = session.assessmentKind;
    const blueprint = session.learnExercise?.blueprint;
    const section = kind === "SECTION_REVIEW";
    if (
      (!section && kind !== "MIDTERM" && kind !== "FINAL") ||
      !validRules(blueprint)
    )
      continue;
    const difficulty = spendingFiscalDifficulty(kind);
    for (const pool of pools) {
      if (section && session.moduleId !== pool) continue;
      if (
        !blueprint.some(
          (rule) =>
            rule.poolKey === pool &&
            rule.kind === "MATCHING" &&
            rule.difficulty === difficulty &&
            rule.points === (section ? 3 : 2) &&
            rule.count === (section ? 2 : 1),
        )
      )
        continue;
      const variants = (() => {
        switch (pool) {
          case "macroeconomics-1-overview":
          case "macroeconomics-1-measurement":
            return openingQuestions(session.id, pool, kind);
          case "macroeconomics-1-expenditure":
          case "macroeconomics-1-fiscal":
            return spendingFiscalQuestions(session.id, pool, kind);
          case "macroeconomics-1-money":
          case "macroeconomics-1-islm":
            return moneyIslmQuestions(session.id, pool, kind);
          case "macroeconomics-1-inflation":
          case "macroeconomics-1-open":
            return inflationOpenQuestions(session.id, pool, kind);
        }
      })();
      for (const { definition, definitionVi, ...row } of variants)
        questions.push({
          ...row,
          bankId,
          definition: json(definition),
          definitionVi: json(definitionVi),
        });
    }
  }
  if (!questions.length) return 0;
  // Preserve all published questions and frozen attempts.
  const { count } = await tx.learnBankQuestion.createMany({
    data: questions,
    skipDuplicates: true,
  });
  if (count) {
    await validateCourseAssessments(tx, courseId);
    console.info(
      `Macroeconomics I theory: ${count} reasoning questions added.`,
    );
  }
  return count;
}
