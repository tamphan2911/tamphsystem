import type { Prisma } from "@prisma/client";
import { sqlAuditCase, sqlAuditEntries } from "../packages/db/prisma/learning-content/sql/audit-cases";
import { sqlAssignedReference, sqlAuditExamPrep, sqlAuditUnits } from "../packages/db/prisma/learning-content/sql/audit-readings";
import { sqlMidtermScope } from "../packages/db/prisma/learning-content/sql/exams";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export function sqlAuditAdditions() {
  const pair = (render: (lang: 0 | 1) => string) => [render(0), render(1)] as const;
  return new Map([
    ...sqlAuditEntries().map(([key, item]) => [
      "sql-" + key.replace("/", "-"), { after: pair((lang) => sqlAuditCase(key, item, lang)) },
    ] as const),
    ...sqlAuditUnits.flatMap((unit) => [
      [`sql-${unit}-introduction`, { before: pair((lang) => sqlAssignedReference(unit, lang)) }] as const,
      [`sql-${unit}-review`, { after: pair((lang) => sqlAuditExamPrep([unit], lang)) }] as const,
    ]),
    ["sql-midterm", { after: pair((lang) => sqlAuditExamPrep(sqlAuditUnits.slice(0, sqlMidtermScope.length), lang)) }] as const,
    ["sql-final", { after: pair((lang) => sqlAuditExamPrep(sqlAuditUnits, lang)) }] as const,
  ]);
}

export async function provisionSqlManualAudit(tx: Prisma.TransactionClient) {
  const key = "learn-content:sql:manual-review-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('learn-provision:sql'))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = sqlAuditAdditions();
  const where = { module: { courseId: "sql" } } as const;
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
    if (result.count !== 1) throw new Error("SQL lesson changed during audit: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
