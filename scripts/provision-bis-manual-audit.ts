import type { Prisma } from "@prisma/client";
import { bisAuditAdditions } from "../packages/db/prisma/learning-content/business-information-systems/audit-evidence";
import { bisCourseId } from "../packages/db/prisma/learning-content/business-information-systems/model";

export function applyBisAuditAddition(body: string, addition: string, intro: boolean, lang: 0 | 1) {
  if (body.includes(addition)) return body;
  const boundary = lang ? "## Khái niệm và bối cảnh" : "## Concept and context";
  const offset = intro ? body.indexOf("\n\n" + boundary) : -1;
  return offset < 0
    ? body + "\n\n" + addition
    : body.slice(0, offset) + "\n\n" + addition + body.slice(offset);
}

export async function provisionBisManualAudit(tx: Prisma.TransactionClient) {
  const key = "learn-content:" + bisCourseId + ":manual-review-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + bisCourseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const targets = new Map(Object.entries(bisAuditAdditions()).map(([suffix, addition]) =>
    [`${bisCourseId}-${suffix}`, addition] as const,
  ));
  const where = { module: { courseId: bisCourseId }, assessmentKind: null } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...targets.keys()] }, type: { in: ["LESSON_INTRODUCTION", "LESSON_TEXT", "LESSON_EXPLORATION"] } },
    select: { id: true, content: true, contentVi: true, type: true },
  });
  if (rows.length !== targets.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const [en, vi] = targets.get(row.id)!;
    const intro = row.type === "LESSON_INTRODUCTION";
    const content = applyBisAuditAddition(row.content!, en, intro, 0);
    const contentVi = applyBisAuditAddition(row.contentVi!, vi, intro, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Business Information Systems lesson changed: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
