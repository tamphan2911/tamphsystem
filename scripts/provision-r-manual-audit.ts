import type { Prisma } from "@prisma/client";
import { rFinanceManualReadings } from "../packages/db/prisma/learning-content/uel/r-finance-readings";
import { rFinanceCourseId as c } from "../packages/db/prisma/learning-content/uel/r-finance-remaster";
import { rAuditFile, rAuditPractice } from "../packages/db/prisma/learning-content/uel/r-manual-audit-practice";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const sections = {
  "r-basics": ["vectors", "reading-tables", "probability"],
  "r-structures": ["arrays", "missing-values"],
  "r-charts": ["plots"],
  "r-series": ["linear-models"],
  "r-risk": ["probability", "missing-values"],
  "r-pricing": ["linear-models", "matrix-products"],
  "r-volatility": ["functions", "arrays"],
  "r-portfolios": ["matrix-products"],
  "r-derivatives": ["functions"],
  "r-indicators": ["vectors", "plots"],
  "r-ml": ["linear-models", "functions"],
} as const;
type Unit = keyof typeof sections;
const order = Object.keys(sections) as Unit[];
type Lang = 0 | 1;
type Addition = Parameters<typeof applyQualityAddition>[1];
const pair = (render: (lang: Lang) => string) => [render(0), render(1)] as const;
const route = (id: string) => `/courses/${c}/sessions/${c}-${id}`;

const checkRoutes = {
  "r-basics": "objects-practice", "r-structures": "returns-practice",
  "r-charts": "uel-finance-r-r-charts-practice", "r-series": "uel-finance-r-r-series-practice",
  "r-risk": "uel-finance-r-r-risk-practice", "r-pricing": "uel-finance-r-r-pricing-practice",
  "r-volatility": "uel-finance-r-r-volatility-practice", "r-portfolios": "uel-finance-r-r-portfolios-practice",
  "r-derivatives": "uel-finance-r-r-derivatives-practice", "r-indicators": "uel-finance-r-r-indicators-practice",
  "r-ml": "uel-finance-r-r-ml-practice",
} as const;
const scopeTitles: Record<Unit, readonly [string, string]> = {
  "r-basics": ["Balances and input types", "Số dư và kiểu dữ liệu"],
  "r-structures": ["Arrays and returns", "Mảng và lợi suất"],
  "r-charts": ["Financial charts", "Đồ thị tài chính"],
  "r-series": ["Lags and time alignment", "Độ trễ và căn chỉnh thời gian"],
  "r-risk": ["Losses and risk thresholds", "Khoản lỗ và ngưỡng rủi ro"],
  "r-pricing": ["Factors and pricing models", "Nhân tố và mô hình định giá"],
  "r-volatility": ["Volatility and scenario returns", "Biến động và lợi suất theo kịch bản"],
  "r-portfolios": ["Portfolio weights and risk", "Trọng số và rủi ro danh mục"],
  "r-derivatives": ["Contract inputs and payoff", "Đầu vào hợp đồng và giá trị thanh toán"],
  "r-indicators": ["Lagged indicators", "Chỉ báo dùng dữ liệu trễ"],
  "r-ml": ["Chronological evaluation", "Đánh giá theo thời gian"],
};

function prep(units: readonly Unit[], lang: Lang) {
  return [
    lang ? "## Thực hành không tính điểm" : "## Ungraded practice before starting",
    lang ? "Chạy tệp R trong RStudio hoặc dùng trình soạn mã của buổi thực hành. Kiểm tra đơn vị, chiều của dữ liệu, và chỉ mở lời giải sau khi tự thử." : "Run the R script in RStudio or use the practice session's editor. Check units and data orientation before opening the solution.",
    units.map((unit) => `- [${scopeTitles[unit][lang]}](${route(unit + "-" + checkRoutes[unit])})`).join("\n"),
  ].join("\n\n");
}

export function rManualAuditAdditions() {
  const updates = new Map<string, Addition>();
  const set = (suffix: string, render: (lang: Lang) => string) => updates.set(c + "-" + suffix, { after: pair(render) });
  for (const unit of order) {
    set(unit + "-" + unit + "-brief", (lang) => [
      lang ? "## Tải phần hướng dẫn R đi kèm" : "## Download the assigned R companion",
      sections[unit].map((id) => {
        const ref = rFinanceManualReadings.find((reading) => reading.id === id)!;
        return `- [${ref.label[lang]} (PDF ${lang ? "tiếng Anh" : "in English"})](${ref.href})`;
      }).join("\n"),
      lang
        ? "Dùng các đoạn trích để đối chiếu cách viết mã, không dùng thay lý thuyết tài chính của giáo trình. Trong bài, xác định đầu vào và đơn vị trước khi chạy ví dụ."
        : "Use the extracts to check R syntax rather than to replace the finance theory in the textbook. Identify the inputs and units before running the lesson example.",
      `[${lang ? "Tự thực hành và đối chiếu lời giải" : "Try the practice and check your solution"}](${route(unit + "-" + checkRoutes[unit])}).`,
    ].join("\n\n"));
    set(unit + "-section-review-v1", (lang) => prep([unit], lang));
  }
  for (const [key, , , , note] of rAuditPractice) {
    set(key + "-practice", (lang) => [
      lang ? "## Chạy và đối chiếu trong RStudio" : "## Run and verify in RStudio",
      lang ? `[Tải tệp R thực hành](${rAuditFile(key, lang)}) dùng đúng dữ liệu của trình soạn mã.` : `[Download the R starter](${rAuditFile(key, lang)}) with the editor's exact inputs.`,
      "::reading-answer", note[lang],
      `[${lang ? "Tải lời giải R" : "Download the R solution"}](${rAuditFile(key, lang, true)})`,
      "::end-reading-answer",
    ].join("\n\n"));
  }
  set("midterm-v1", (lang) => prep(order.slice(0, 8), lang));
  set("final-v1", (lang) => prep(order, lang));
  return updates;
}

export async function provisionRManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${c}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + c}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = rManualAuditAdditions();
  const scope = { module: { course: { id: c, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...updates.keys()] } }, select: { id: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const update = updates.get(row.id)!;
    const content = applyQualityAddition(row.content!, update, 0);
    const contentVi = applyQualityAddition(row.contentVi!, update, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("R for Finance lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
