import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  firmPools,
  firmReasoningDifficulty,
  firmReasoningQuestions,
  type FirmPool,
} from "../packages/db/prisma/learning-content/microeconomics/firm-reasoning-bank";

const courseId = "microeconomics";
const pools = Object.keys(firmPools) as FirmPool[];
const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionMicroeconomicsFirmBank(
  tx: Prisma.TransactionClient,
) {
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: "microeconomics-campus-cases-v1" },
    }))
  )
    return 0;
  const banks = await tx.learnTestBank.findMany({
    where: {
      session: {
        module: { courseId },
        id: {
          in: [
            ...pools.map((id) => `${id}-section-review-v1`),
            "microeconomics-midterm-v1",
            "microeconomics-final-v1",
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
    if (
      (kind !== "MIDTERM" && kind !== "FINAL" && kind !== "SECTION_REVIEW") ||
      !validRules(blueprint)
    )
      continue;
    for (const pool of pools) {
      const section = kind === "SECTION_REVIEW";
      const difficulty = firmReasoningDifficulty(pool, kind);
      if (section && session.moduleId !== pool) continue;
      if (
        !blueprint.some(
          (rule) =>
            rule.poolKey === pool &&
            rule.kind === "MATCHING" &&
            rule.difficulty === difficulty &&
            rule.points === (difficulty === "HARD" ? 3 : 2) &&
            rule.count === (section ? 2 : 1),
        )
      )
        continue;
      for (const {
        definition,
        definitionVi,
        ...question
      } of firmReasoningQuestions(session.id, pool, kind)) {
        questions.push({
          ...question,
          bankId,
          definition: json(definition),
          definitionVi: json(definitionVi),
        });
      }
    }
  }
  if (!questions.length) return 0;
  // Add to the existing pools without replacing authored items or frozen attempts.
  const { count } = await tx.learnBankQuestion.createMany({
    data: questions,
    skipDuplicates: true,
  });
  if (count) {
    await validateCourseAssessments(tx, courseId);
    console.info(
      `Microeconomics firm theory: ${count} reasoning questions added.`,
    );
  }
  return count;
}
