import type { Prisma } from "@prisma/client";
import { investmentAuditCase, investmentAuditCases } from "../packages/db/prisma/learning-content/financial-investment/audit-cases";
import { investmentFinalScope, investmentMidtermScope } from "../packages/db/prisma/learning-content/financial-investment/exams";
import { offlineInvestmentUnits } from "../packages/db/prisma/learning-content/financial-investment/offline-reading";
import { financialInvestmentId as id } from "../packages/db/prisma/learning-content/financial-investment/textbook";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const headings = new Map<string, readonly [string, string]>(offlineInvestmentUnits.map((unit) => [unit.id, unit.title]));

function prep(scope: readonly string[], lang: 0 | 1) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) =>
    `- [${headings.get(module)![lang]}](/courses/${id}/sessions/${module}-textbook-chapter-practice-v1)`,
  )].join("\n\n");
}

export function investmentAuditAdditions() {
  const pair = (f: (lang: 0 | 1) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...Object.entries(investmentAuditCases).map(([key, value]) => {
      const [unit, lesson] = key.split("/");
      return [`${id}-${unit}-textbook-${lesson}-v1`, pair((lang) => investmentAuditCase(value, lang))] as const;
    }),
    ...investmentFinalScope.map((module) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(investmentMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(investmentFinalScope, lang))] as const,
    [`${id}-capstone`, pair((lang) => prep(investmentFinalScope.slice(5), lang))] as const,
  ]);
}

const priorDescription = [
  "The course follows the eleventh edition of Bodie, Kane, and Marcus's Investments.",
  "Khóa học theo giáo trình Investments của Bodie, Kane và Marcus, ấn bản thứ 11.",
] as const;
const primaryDescription = [
  "The primary textbook is Total Portfolio Management by Redouane Elkamhi and Jacky S. H. Lee.",
  "Giáo trình chính là Total Portfolio Management của Redouane Elkamhi và Jacky S. H. Lee.",
] as const;

export async function provisionInvestmentManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = investmentAuditAdditions();
  const scope = { module: { course: { id, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Financial Investment lesson changed during review: " + row.id);
    changed++;
  }
  const course = await tx.course.findUniqueOrThrow({ where: { id }, select: { description: true, descriptionVi: true } });
  const description = course.description?.replace(priorDescription[0], primaryDescription[0]) ?? null;
  const descriptionVi = course.descriptionVi?.replace(priorDescription[1], primaryDescription[1]) ?? null;
  if (description !== course.description || descriptionVi !== course.descriptionVi) {
    const result = await tx.course.updateMany({ where: { id, ...course }, data: { description, descriptionVi } });
    if (result.count !== 1) throw new Error("Financial Investment description changed during review");
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
