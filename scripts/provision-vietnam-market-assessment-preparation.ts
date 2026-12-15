import type { Prisma } from "@prisma/client";
import { marketAssessmentUpdates } from "../packages/db/prisma/learning-content/vietnam-securities-markets/assessment-preparation";
import { vietnamMarketCourseId } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export async function provisionVietnamMarketAssessmentPreparation(tx: Prisma.TransactionClient) {
  const key = "learn-content:" + vietnamMarketCourseId + ":assessment-study-guide-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + vietnamMarketCourseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = marketAssessmentUpdates();
  const where = {
    module: { courseId: vietnamMarketCourseId },
    assessmentKind: { not: null },
    type: "EXERCISE_QUIZ",
  } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: Object.keys(updates) } },
    select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== Object.keys(updates).length || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = { after: updates[row.id] };
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Securities Markets assessment changed: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
