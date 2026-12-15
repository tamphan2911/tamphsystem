import type { Prisma } from "@prisma/client";
import { renderVisualAuditCase, visualizationAuditCases } from "../packages/db/prisma/learning-content/data-visualization/audit-cases";
import { visualizationAuditUnits, visualizationStudy } from "../packages/db/prisma/learning-content/data-visualization/audit-readings";
import { visualizationExamScope, visualizationMidtermScope } from "../packages/db/prisma/learning-content/data-visualization/exams";
import { dataVisualizationId as id } from "../packages/db/prisma/learning-content/data-visualization/model";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const units = [
  ["Encodings and scales", "Cách biểu diễn và thang đo"],
  ["Amounts and proportions", "Số lượng và tỷ lệ"],
  ["Distributions", "Phân phối"],
  ["Relationships and uncertainty", "Mối liên hệ và độ bất định"],
  ["Time series", "Chuỗi thời gian"],
  ["Readability and evidence", "Khả năng đọc và bằng chứng"],
] as const;

function preparation(scope: readonly string[], lang: 0 | 1) {
  return [lang ? "## Luyện tập có lời giải trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) => {
    const index = visualizationExamScope.indexOf(module);
    return `- [${units[index]![lang]}](/courses/${id}/sessions/${module}-textbook-chapter-practice-v1)`;
  })].join("\n\n");
}

export function datavizAuditAdditions() {
  const pair = (f: (lang: 0 | 1) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...visualizationAuditUnits.map((unit) => [`${id}-${unit}-introduction`, pair((lang) => visualizationStudy(unit, lang))] as const),
    ...(Object.keys(visualizationAuditCases) as (keyof typeof visualizationAuditCases)[]).map((key) => {
      const [unit, lesson] = key.split("/");
      return [`${id}-${unit}-textbook-${lesson}-v1`, pair((lang) => renderVisualAuditCase(key, lang))] as const;
    }),
    ...visualizationExamScope.map((module) => [`${module}-review`, pair((lang) => preparation([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => preparation(visualizationMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => preparation(visualizationExamScope, lang))] as const,
  ]);
}

export async function provisionDatavizManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = datavizAuditAdditions();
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
    if (result.count !== 1) throw new Error("Data Visualization lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
