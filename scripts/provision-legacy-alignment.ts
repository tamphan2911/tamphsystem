import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  alignLegacyQuestion,
  applyLessonAlignment,
  legacyLessonAlignments,
} from "../packages/db/prisma/learning-content/legacy-alignment";
import { modelClinics } from "../packages/db/prisma/learning-content/model-clinics";

export async function provisionLegacyAlignment(tx: Prisma.TransactionClient) {
  const key = "learn-legacy-alignment-v1";
  await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext(${key}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const ids = Object.keys(modelClinics);
  const published = await tx.course.findMany({
    where: { id: { in: ids }, isPublished: true },
    select: { id: true },
  });
  if (published.length !== ids.length) return;
  const sessions = await tx.session.findMany({
    where: {
      id: { in: legacyLessonAlignments.map(({ id }) => id) },
      assessmentKind: null,
    },
    select: { id: true, content: true, contentVi: true },
  });
  let lessons = 0;
  for (const row of sessions) {
    if (!row.content || !row.contentVi) continue;
    const plan = legacyLessonAlignments.find(({ id }) => id === row.id)!;
    const content = applyLessonAlignment(row.content, plan.changes, 0);
    const contentVi = applyLessonAlignment(row.contentVi, plan.changes, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    lessons += (
      await tx.session.updateMany({ where: row, data: { content, contentVi } })
    ).count;
  }
  const questions = await tx.learnBankQuestion.findMany({
    where: {
      bank: {
        session: {
          module: { courseId: { in: ids } },
          assessmentKind: { not: null },
        },
      },
      OR: [
        { prompt: { startsWith: "A project spends " } },
        { prompt: { startsWith: "A sold machine cost " } },
        { prompt: { startsWith: "Two sleeves each have " } },
        { prompt: { contains: "An all-or-nothing reward campaign needs " } },
        { prompt: { startsWith: "Merchant IDs 0012 and 12 " } },
        { prompt: { startsWith: "One account has three debits " } },
        { prompt: { startsWith: "Daily turnover and the same turnover " } },
        { prompt: { startsWith: "Two records from the same complaint " } },
        { prompt: { startsWith: "A complex model scored 0.83 " } },
        { prompt: { startsWith: "A feed changes product price " } },
        { prompt: { startsWith: "A ticket contains a subject" } },
      ],
    },
    select: { id: true, prompt: true, promptVi: true, poolKey: true },
  });
  const revisions = questions.flatMap((row) => {
    const result = alignLegacyQuestion(row.poolKey, row.prompt, row.promptVi);
    return result ? [{ ...row, en: result[0], vi: result[1] }] : [];
  });
  // Keep question identifiers and frozen student attempts unchanged.
  const bankQuestions = await tx.$executeRaw`
    UPDATE "LearnBankQuestion" AS q SET prompt = e.en, "promptVi" = e.vi
    FROM jsonb_to_recordset(${JSON.stringify(revisions)}::jsonb)
      AS e(id text, prompt text, "promptVi" text, "poolKey" text, en text, vi text)
    WHERE q.id = e.id AND q.prompt = e.prompt AND q."promptVi" = e."promptVi"
      AND q."poolKey" = e."poolKey"`;
  for (const id of ids) await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key } });
  return { lessons, bankQuestions };
}
