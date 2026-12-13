import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  hasRotationCapacity,
  isProgressive,
  validRules,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  isRevisedMiningQuestion,
  miningAssessmentMarker,
  miningBlueprint,
  miningQuestions,
  previousMiningAssessmentMarker,
} from "../packages/db/prisma/learning-content/mining-depth/assessment/bank";

const courseId = "data-mining";

export async function provisionMiningAssessments(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${miningAssessmentMarker}))`;
  if (
    await tx.learnProvisioning.findUnique({
      where: { key: miningAssessmentMarker },
    })
  )
    return;
  if (
    !(
      await tx.course.findUnique({
        where: { id: courseId },
        select: { isPublished: true },
      })
    )?.isPublished
  )
    return;
  const lessons = new Set(
    (
      await tx.session.findMany({
        where: { module: { courseId }, assessmentKind: null },
        select: { id: true },
      })
    ).map(({ id }) => id),
  );
  const assessments = await tx.session.findMany({
    where: { module: { courseId }, assessmentKind: { not: null } },
    select: {
      id: true,
      content: true,
      contentVi: true,
      learnBank: { select: { id: true, questions: { select: { id: true } } } },
      learnExercise: true,
    },
  });
  if (assessments.length !== 11)
    throw new Error("Expected eleven Data Mining banks.");
  let activeQuestions = 0;
  let retiredQuestions = 0;
  for (const {
    id,
    content,
    contentVi,
    learnBank,
    learnExercise,
  } of assessments) {
    if (!learnBank || !learnExercise || !validRules(learnExercise.blueprint))
      throw new Error("Invalid assessment before revision: " + id);
    const blueprint = miningBlueprint(learnExercise.blueprint);
    const revised = miningQuestions(id, blueprint);
    if (
      !validRules(blueprint) ||
      !isProgressive(blueprint) ||
      !hasRotationCapacity(blueprint, revised) ||
      revised.some((row) => !lessons.has(row.lessonId))
    )
      throw new Error("Incomplete revised mining bank: " + id);
    const previous = learnBank.questions
      .filter((question) => !isRevisedMiningQuestion(question.id))
      .map((question) => question.id);
    // Previous attempt prompts, options, translations and scoring keys are frozen in the attempt record.
    // Retire old live entries so they cannot re-enter the draw; do not touch attempts or completions.
    const retired = await tx.learnBankQuestion.deleteMany({
      where: { bankId: learnBank.id, id: { in: previous } },
    });
    retiredQuestions += retired.count;
    const active = await tx.learnBankQuestion.createMany({
      data: revised.map(
        ({
          lessonId: _lesson,
          rationale: _rationale,
          hasChart: _chart,
          ...question
        }) => ({ ...question, bankId: learnBank.id }),
      ),
    });
    activeQuestions += active.count;
    const { count } = await tx.learnExercise.updateMany({
      where: {
        id: learnExercise.id,
        blueprint: { equals: learnExercise.blueprint },
      },
      data: { blueprint },
    });
    if (count !== 1) throw new Error("Concurrent exam change: " + id);
    if (!content || !contentVi)
      throw new Error("Missing bilingual assessment overview: " + id);
    if (
      content.includes("Use the evidence shown with each question.") &&
      contentVi.includes("Dùng bằng chứng có sẵn trong từng câu.")
    )
      continue;
    const { count: copy } = await tx.session.updateMany({
      where: { id, content, contentVi },
      data: {
        content:
          content +
          "\n\nUse the evidence shown with each question. For charts, expand **Values in this chart** to check exact numbers or distinguish a missing value from zero. In questions with checkboxes, choose two supported statements.",
        contentVi:
          contentVi +
          "\n\nDùng bằng chứng có sẵn trong từng câu. Với biểu đồ, mở **Số liệu trong biểu đồ** để kiểm tra số liệu chính xác hoặc phân biệt ô thiếu với số 0. Ở câu hỏi có ô vuông, chọn hai nhận định được bằng chứng hỗ trợ.",
      },
    });
    if (copy !== 1)
      throw new Error("Concurrent assessment overview change: " + id);
  }
  await validateCourseAssessments(tx, courseId);
  await tx.learnProvisioning.createMany({
    data: [{ key: previousMiningAssessmentMarker }],
    skipDuplicates: true,
  });
  await tx.learnProvisioning.create({ data: { key: miningAssessmentMarker } });
  return { banks: assessments.length, activeQuestions, retiredQuestions };
}
