import type { Prisma } from "@prisma/client";
import { corporateAuditCases, corporateWorkedCase } from "../packages/db/prisma/learning-content/corporate-finance/audit-cases";
import { corporateAuditUnits, corporateExamPreparation, corporateOpeningExcerpt, corporateOpeningStudy } from "../packages/db/prisma/learning-content/corporate-finance/audit-readings";
import { corporateFinanceId as id } from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export function corporateAuditAdditions() {
  const pair = (render: (lang: 0 | 1) => string) => ({ after: [render(0), render(1)] as const });
  return new Map([
    ...Object.entries(corporateAuditCases).map(([key, item]) => {
      const [unit, slug] = key.split("/");
      return [`${id}-${unit}-textbook-${slug}-v1`, pair((lang) => corporateWorkedCase(item, lang))] as const;
    }),
    ...corporateAuditUnits.flatMap((unit) => [
      [`${id}-${unit}-introduction`, {
        before: [corporateOpeningExcerpt(unit, 0), corporateOpeningExcerpt(unit, 1)] as const,
        after: [corporateOpeningStudy(unit, 0), corporateOpeningStudy(unit, 1)] as const,
      }] as const,
      [`${id}-${unit}-review`, pair((lang) => corporateExamPreparation([unit], lang))] as const,
    ]),
    [`${id}-midterm`, pair((lang) => corporateExamPreparation(corporateAuditUnits.slice(0, 5), lang))] as const,
    [`${id}-final`, pair((lang) => corporateExamPreparation(corporateAuditUnits, lang))] as const,
  ]);
}

export async function provisionCorporateFinanceManualAudit(tx: Prisma.TransactionClient) {
  const key = "learn-content:" + id + ":manual-review-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = corporateAuditAdditions();
  const where = { module: { courseId: id } } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...updates.keys()] }, type: { in: ["LESSON_INTRODUCTION", "LESSON_TEXT", "EXERCISE_QUIZ"] } },
    select: { id: true, type: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = updates.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Corporate Finance lesson changed: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
