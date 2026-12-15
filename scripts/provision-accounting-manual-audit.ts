import type { Prisma } from "@prisma/client";
import { accountingAuditCase, accountingAuditCases } from "../packages/db/prisma/learning-content/principles-of-accounting/audit-cases";
import { accountingAuditUnits, accountingExamPrep, accountingOpeningExcerpt } from "../packages/db/prisma/learning-content/principles-of-accounting/audit-readings";
import { accountingId as id } from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";

export function accountingAuditAdditions() {
  const pair = (render: (lang: 0 | 1) => string) => [render(0), render(1)] as const;
  return new Map([
    ...Object.entries(accountingAuditCases).map(([key, item]) => {
      const [unit, slug] = key.split("/");
      return [`${id}-${unit}-textbook-${slug}-v1`, pair((lang) => accountingAuditCase(item, lang))] as const;
    }),
    ...accountingAuditUnits.flatMap((unit) => [
      [`${id}-${unit}-introduction`, pair((lang) => accountingOpeningExcerpt(unit, lang))] as const,
      [`${id}-${unit}-review`, pair((lang) => accountingExamPrep([unit], lang))] as const,
    ]),
    [`${id}-midterm`, pair((lang) => accountingExamPrep(accountingAuditUnits.slice(0, 6), lang))] as const,
    [`${id}-final`, pair((lang) => accountingExamPrep(accountingAuditUnits, lang))] as const,
  ]);
}

function add(body: string, addition: string, intro: boolean, lang: 0 | 1) {
  if (body.includes(addition)) return body;
  const end = lang ? "## Nội dung và kiến thức cần nắm trước" : "## Topics and prerequisites";
  const place = intro ? body.indexOf("\n\n" + end) : -1;
  return place < 0
    ? body + "\n\n" + addition
    : body.slice(0, place) + "\n\n" + addition + body.slice(place);
}

export async function provisionAccountingManualAudit(tx: Prisma.TransactionClient) {
  const key = "learn-content:" + id + ":manual-review-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = accountingAuditAdditions();
  const where = { module: { courseId: id } } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...updates.keys()] }, type: { in: ["LESSON_INTRODUCTION", "LESSON_TEXT", "EXERCISE_QUIZ"] } },
    select: { id: true, type: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const [en, vi] = updates.get(row.id)!;
    const intro = row.type === "LESSON_INTRODUCTION";
    const content = add(row.content!, en, intro, 0);
    const contentVi = add(row.contentVi!, vi, intro, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Accounting lesson changed during audit update: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
