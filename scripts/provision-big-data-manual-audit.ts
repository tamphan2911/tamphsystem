import type { Prisma } from "@prisma/client";
import { analyticsDraftSequence, analyticsExamPlacement } from "../packages/db/prisma/learning-content/large-scale-data-analytics/exams";
import { bigDataAuditReadings } from "../packages/db/prisma/learning-content/large-scale-data-analytics/audit-readings";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const id = "large-scale-data-analytics";
type Lang = 0 | 1;
const sessions = {
  "trustworthy-baseline": ["counts-before-scaling", "Count measured and missing shipments", "Đếm đơn có số đo và đơn thiếu số đo"],
  "local-and-distributed": ["explain-before-running", "Read the plan before collecting data", "Đọc kế hoạch trước khi lấy dữ liệu"],
  "ingestion-and-storage": ["classify-nested-scan-records", "Classify rejected records by reason", "Phân loại lý do từ chối bản ghi"],
  "dataframe-transforms": ["protect-shipment-grain", "Keep the unit of analysis in a left join", "Giữ một dòng mỗi đơn trong phép nối trái"],
  "sql-and-exploration": ["sql-and-dataframe-parity", "Compare SQL and DataFrame summaries", "Đối chiếu kết quả SQL và DataFrame"],
  "reproducible-report": ["repeatable-shipment-report", "Rebuild a report from separate input files", "Lập lại báo cáo từ các tệp đầu vào độc lập"],
} as const;
type Unit = keyof typeof sessions;
const practice = (scope: readonly string[], lang: Lang) => [
  lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
  ...scope.map((module) => {
    const info = sessions[module.slice(id.length + 1) as Unit];
    return `- [${info[lang ? 2 : 1]}](/courses/${id}/sessions/${module}-${info[0]})`;
  }),
].join("\n\n");

export function bigDataAuditAdditions() {
  const pair = (f: (lang: Lang) => string) => ({ after: [f(0), f(1)] as const });
  const preview = "https://livebook.manning.com/book/spark-in-action-with-examples-in-java/chapter-1";
  return new Map([
    ...analyticsDraftSequence.map(({ id: module }) => [`${module}-review`, pair((lang) => practice([module], lang))] as const),
    [`${id}-midterm`, pair((lang) => practice(analyticsExamPlacement.midtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => practice(analyticsDraftSequence.map(({ id: module }) => module), lang))] as const,
    ...Object.entries(bigDataAuditReadings).map(([unit, reading]) => [`${id}-${unit}-introduction`, pair((lang) => [
      lang ? "## Tải phần tham khảo theo phiên bản Spark" : "## Download the version-matched Spark reference",
      `[${reading.label[lang]} (${lang ? "PDF tiếng Anh" : "English PDF"})](${reading.href})`,
      unit !== "local-and-distributed" ? "" : lang
        ? `[Manning: đọc thử Chương 1 của Spark in Action, ấn bản 2](${preview}). Tập trung vào mục 1.1 và 1.4 để phân biệt Spark, DataFrame và nguồn lưu trữ. Ví dụ sách dùng Java; trên Learn, đối chiếu cấu trúc kế hoạch bằng PySpark 3.5.10.`
        : `[Manning: Chapter 1 preview of Spark in Action, second edition](${preview}). Focus on sections 1.1 and 1.4 to distinguish Spark, DataFrames and storage. The book uses Java; on Learn, inspect the equivalent plan structure using PySpark 3.5.10.`,
    ].filter(Boolean).join("\n\n"))] as const),
  ] as const);
}

export async function provisionBigDataManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = bigDataAuditAdditions();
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
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Big Data lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
