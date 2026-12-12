import { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { validRules } from "../apps/web/sites/learn/lib/exerciseRules";
import {
  originalMeasurementBias,
  readingMeasurementBias,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/measurement-bias";
import {
  missingnessPool,
  missingnessQuestions,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/missingness-bank";

const courseId = "large-scale-data-analytics";
export const missingnessLessonId = `${missingnessPool}-${originalMeasurementBias.key}`;

export async function provisionAnalyticsMissingness(
  tx: Prisma.TransactionClient,
) {
  const where = {
    id: missingnessLessonId,
    moduleId: missingnessPool,
    module: { courseId },
    type: "LESSON_TEXT" as const,
    resourceUrl: null,
    completionTests: { equals: Prisma.AnyNull },
    expectedOutput: null,
  };
  const { count: lessons } = await tx.session.updateMany({
    where: {
      ...where,
      content: originalMeasurementBias.content,
      contentVi: originalMeasurementBias.contentVi,
      completionCheck: { equals: originalMeasurementBias.completionCheck },
    },
    data: {
      content: readingMeasurementBias.content,
      contentVi: readingMeasurementBias.contentVi,
      completionCheck: readingMeasurementBias.completionCheck,
    },
  });
  const taught = await tx.session.findFirst({
    where: {
      ...where,
      content: readingMeasurementBias.content,
      contentVi: readingMeasurementBias.contentVi,
    },
    select: { id: true },
  });
  if (!taught) return { lessons, questions: 0 };

  const banks = await tx.learnTestBank.findMany({
    where: {
      sessionId: { in: [`${missingnessPool}-review`, `${courseId}-final`] },
      session: { module: { courseId } },
    },
    select: {
      id: true,
      session: {
        select: {
          assessmentKind: true,
          learnExercise: { select: { blueprint: true } },
        },
      },
    },
  });
  const rows: Prisma.LearnBankQuestionCreateManyInput[] = [];
  for (const { id: bankId, session } of banks) {
    const kind = session.assessmentKind;
    const blueprint = session.learnExercise?.blueprint;
    if (
      (kind !== "SECTION_REVIEW" && kind !== "FINAL") ||
      !validRules(blueprint) ||
      !blueprint.some(
        (rule) =>
          rule.poolKey === missingnessPool &&
          rule.kind === "MATCHING" &&
          rule.difficulty === (kind === "FINAL" ? "MEDIUM" : "HARD"),
      )
    )
      continue;
    for (const {
      definition,
      definitionVi,
      ...question
    } of missingnessQuestions(kind)) {
      rows.push({
        ...question,
        bankId,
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
  if (questions) await validateCourseAssessments(tx, courseId);
  return { lessons, questions };
}
