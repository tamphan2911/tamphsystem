import type { Prisma } from "@prisma/client";
import { econometricsAuditCases, renderEconometricsAuditCase } from "../packages/db/prisma/learning-content/econometrics/audit-cases";
import { econometricsAuditUnits, econometricsStudy } from "../packages/db/prisma/learning-content/econometrics/audit-readings";
import { finalScope, midtermScope } from "../packages/db/prisma/learning-content/econometrics/exams";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const id = "econometrics";
const titles = [
  ["Study design and statistics", "Thiết kế nghiên cứu và thống kê"],
  ["Simple regression", "Hồi quy đơn"],
  ["Multiple regression", "Hồi quy nhiều biến"],
  ["Inference", "Suy luận thống kê"],
  ["Functional forms", "Dạng hàm"],
  ["Diagnostics", "Chẩn đoán mô hình"],
  ["Time series", "Chuỗi thời gian"],
  ["Panel data", "Dữ liệu bảng"],
  ["Binary outcomes", "Kết quả nhị phân"],
] as const;

function prep(scope: readonly (typeof finalScope)[number][], lang: 0 | 1) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) => {
    const title = titles[finalScope.indexOf(module)]![lang];
    return `- [${title}](/courses/${id}/sessions/${module}-textbook-chapter-practice-v1)`;
  })].join("\n\n");
}

export function econometricsAuditAdditions() {
  const pair = (f: (lang: 0 | 1) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...econometricsAuditUnits.map((unit) => [`${id}-${unit}-introduction`, pair((lang) => econometricsStudy(unit, lang))] as const),
    ...Object.entries(econometricsAuditCases).map(([key, value]) => {
      const [unit, lesson] = key.split("/");
      return [`${id}-${unit}-textbook-${lesson}-v1`, pair((lang) => renderEconometricsAuditCase(value, lang))] as const;
    }),
    ...finalScope.map((module) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(midtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(finalScope, lang))] as const,
  ]);
}

export async function provisionEconometricsManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = econometricsAuditAdditions();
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
    if (result.count !== 1) throw new Error("Econometrics lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
