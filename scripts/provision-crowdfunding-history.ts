import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import { historyAndAccessPlans } from "../packages/db/prisma/learning-content/crowdfunding/history-and-access";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { analyticsPool } from "../packages/db/prisma/learning-content/large-scale-data-analytics/review-builder";

export async function provisionCrowdfundingHistory(
  tx: Prisma.TransactionClient,
) {
  const published = await tx.learnProvisioning.findUnique({
    where: { key: `${crowdCourseId}-release-v1` },
    select: { key: true },
  });
  if (!published) return { lessons: 0, questions: 0 };
  let lessons = 0;
  const rows: Prisma.LearnBankQuestionCreateManyInput[] = [];
  for (const {
    original,
    replacement,
    moduleId,
    key,
    cases,
  } of historyAndAccessPlans) {
    const where = {
      id: `${moduleId}-${original.key}`,
      moduleId,
      type: "LESSON_TEXT" as const,
      module: { courseId: crowdCourseId, course: { isPublished: true } },
    };
    const { count } = await tx.session.updateMany({
      where: {
        ...where,
        content: original.content,
        contentVi: original.contentVi,
        completionCheck: { equals: original.completionCheck },
      },
      data: replacement,
    });
    lessons += count;
    if (
      !(await tx.session.findFirst({
        where: {
          ...where,
          content: replacement.content,
          contentVi: replacement.contentVi,
        },
        select: { id: true },
      }))
    )
      continue;
    const targets = {
      SECTION_REVIEW: `${moduleId}-review`,
      MIDTERM: `${crowdCourseId}-midterm`,
      FINAL: `${crowdCourseId}-final`,
    };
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
            rule.poolKey === moduleId &&
            rule.kind === "SINGLE_CHOICE" &&
            rule.difficulty === "EASY",
        )
      )
        continue;
      const { questions } = analyticsPool(moduleId, {
        easy: [{ key, cases: [cases[kind]] }],
        medium: [],
        hard: [],
        match: [],
        diagnose: [],
      });
      for (const { id, definition, definitionVi, ...question } of questions) {
        rows.push({
          ...question,
          bankId,
          poolKey: moduleId,
          id: `${session.id}-${id}`,
          definition: definition as Prisma.InputJsonValue,
          definitionVi: definitionVi as Prisma.InputJsonValue,
        });
      }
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
