import type { Prisma } from "@prisma/client";
import { advancedAuditCases, advancedCaseText } from "../packages/db/prisma/learning-content/econometrics-2/audit-cases";
import { advancedAuditReading } from "../packages/db/prisma/learning-content/econometrics-2/audit-readings";
import { econometricsTwoFinalScope, econometricsTwoMidtermScope } from "../packages/db/prisma/learning-content/econometrics-2/exams";
import { econometricsTwoId as id } from "../packages/db/prisma/learning-content/econometrics-2/model";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const titles = [
  ["Potential outcomes and randomization", "Kết quả tiềm năng và phân bổ ngẫu nhiên"],
  ["Causal graphs", "Đồ thị nhân quả"],
  ["Exchangeability and overlap", "Khả năng hoán đổi và vùng chồng lấp"],
  ["Regression discontinuity", "Hồi quy gián đoạn"],
  ["Instrumental variables", "Biến công cụ"],
  ["Causal panel data", "Dữ liệu bảng và nhân quả"],
  ["Difference-in-differences", "Chênh lệch trong chênh lệch"],
  ["Staggered adoption", "Triển khai theo đợt"],
  ["Synthetic control", "Đối chứng tổng hợp"],
  ["Applied time series", "Chuỗi thời gian ứng dụng"],
] as const;

function prep(scope: readonly string[], lang: 0 | 1) {
  return [lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting", ...scope.map((module) => {
    const title = titles[econometricsTwoFinalScope.indexOf(module)]![lang];
    return `- [${title}](/courses/${id}/sessions/${module}-textbook-chapter-practice-v1)`;
  })].join("\n\n");
}

export function econometricsTwoAuditAdditions() {
  const pair = (f: (lang: 0 | 1) => string) => ({ after: [f(0), f(1)] as const });
  return new Map([
    ...econometricsTwoFinalScope.map((module) => [`${module}-introduction`, pair((lang) => advancedAuditReading(module.slice(id.length + 1), lang))] as const),
    ...Object.entries(advancedAuditCases).map(([key, value]) => {
      const [unit, lesson] = key.split("/");
      return [`${id}-${unit}-textbook-${lesson}-v1`, pair((lang) => advancedCaseText(value, lang))] as const;
    }),
    ...econometricsTwoFinalScope.map((module) => [`${module}-review`, pair((lang) => prep([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => prep(econometricsTwoMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => prep(econometricsTwoFinalScope, lang))] as const,
  ]);
}

export async function provisionEconometricsTwoManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = econometricsTwoAuditAdditions();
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
    if (result.count !== 1) throw new Error("Econometrics II lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
