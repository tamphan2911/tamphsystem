import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  bankingCases,
  bankingLessonId,
  bankingPassage,
  bankingPool,
  bankingReading,
  previousBankingPassage,
} from "../packages/db/prisma/learning-content/crowdfunding/banking-partnership";
import { readingLendingServicing } from "../packages/db/prisma/learning-content/crowdfunding/lending-servicing";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { analyticsPool } from "../packages/db/prisma/learning-content/large-scale-data-analytics/review-builder";

const targets = {
  SECTION_REVIEW: `${bankingPool}-review`,
  MIDTERM: `${crowdCourseId}-midterm`,
  FINAL: `${crowdCourseId}-final`,
} as const;

export async function provisionCrowdfundingBanking(
  tx: Prisma.TransactionClient,
) {
  const where = {
    id: bankingLessonId,
    moduleId: bankingPool,
    type: "LESSON_TEXT" as const,
    module: { courseId: crowdCourseId, course: { isPublished: true } },
  };
  const published = await tx.learnProvisioning.findUnique({
    where: { key: `${crowdCourseId}-release-v1` },
    select: { key: true },
  });
  if (!published) return { lessons: 0, questions: 0 };
  const { count: lessons } = await tx.session.updateMany({
    where: {
      ...where,
      OR: [
        {
          content: readingLendingServicing.content,
          contentVi: readingLendingServicing.contentVi,
          completionCheck: { equals: readingLendingServicing.completionCheck },
        },
        {
          content: bankingReading.content.replace(
            bankingPassage,
            previousBankingPassage,
          ),
          contentVi: bankingReading.contentVi.replace(
            bankingPassage,
            previousBankingPassage,
          ),
          completionCheck: { equals: bankingReading.completionCheck },
        },
      ],
    },
    data: bankingReading,
  });
  const teaches = await tx.session.findFirst({
    where: {
      ...where,
      content: bankingReading.content,
      contentVi: bankingReading.contentVi,
    },
    select: { id: true },
  });
  if (!teaches) return { lessons, questions: 0 };

  const banks = await tx.learnTestBank.findMany({
    where: {
      sessionId: { in: Object.values(targets) },
      session: { module: { courseId: crowdCourseId } },
    },
    select: {
      id: true,
      session: {
        select: {
          id: true,
          assessmentKind: true,
          learnExercise: { select: { blueprint: true } },
        },
      },
    },
  });
  const rows: Prisma.LearnBankQuestionCreateManyInput[] = [];
  for (const { id: bankId, session } of banks) {
    const kind = session.assessmentKind;
    if (kind !== "SECTION_REVIEW" && kind !== "MIDTERM" && kind !== "FINAL")
      continue;
    const rules = session.learnExercise?.blueprint;
    if (
      session.id !== targets[kind] ||
      !validRules(rules) ||
      !rules.some(
        (rule) =>
          rule.poolKey === bankingPool &&
          rule.kind === "SINGLE_CHOICE" &&
          rule.difficulty === "EASY",
      )
    )
      continue;

    const { questions } = analyticsPool(bankingPool, {
      easy: [{ key: "banking-partnership", cases: bankingCases[kind] }],
      medium: [],
      hard: [],
      match: [],
      diagnose: [],
    });
    for (const { definition, definitionVi, id, ...question } of questions) {
      rows.push({
        ...question,
        bankId,
        poolKey: bankingPool,
        id: `${session.id}-${id}`,
        definition: definition as Prisma.InputJsonValue,
        definitionVi: definitionVi as Prisma.InputJsonValue,
      });
    }
  }
  if (!rows.length) return { lessons, questions: 0 };
  const { count: questions } = await tx.learnBankQuestion.createMany({
    data: rows,
    skipDuplicates: true,
  });
  if (questions) await validateCourseAssessments(tx, crowdCourseId);
  return { lessons, questions };
}
