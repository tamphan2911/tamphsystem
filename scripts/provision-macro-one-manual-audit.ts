import type { Prisma } from "@prisma/client";
import { studioAuditChecks } from "../packages/db/prisma/learning-content/macroeconomics/studio-audit-checks";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const courseId = "macroeconomics-1";
const units = {
  overview: ["macro-gap", "macro-stocks"],
  measurement: ["macro-deflate", "macro-participation"],
  expenditure: ["macro-inventory", "macro-leakage"],
  fiscal: ["macro-primary", "macro-stabilizer"],
  money: ["macro-real-rate", "macro-reserves"],
  islm: ["macro-is-interest", "macro-lm-balance"],
  inflation: ["macro-disinflation", "macro-phillips-shock"],
  open: ["macro-exchange-quote", "macro-saving-investment"],
} as const;
type Unit = keyof typeof units;
const order = Object.keys(units) as Unit[];
const topics: Record<Unit, readonly [string, string]> = {
  overview: ["Output gaps and macroeconomic indicators", "Khoảng cách sản lượng và các chỉ tiêu vĩ mô"],
  measurement: ["GDP, prices, and labor-force measures", "GDP, mức giá và các chỉ tiêu lao động"],
  expenditure: ["Planned expenditure and inventory adjustment", "Chi tiêu dự kiến và điều chỉnh tồn kho"],
  fiscal: ["Budget balances and automatic stabilizers", "Cân đối ngân sách và cơ chế ổn định tự động"],
  money: ["Banking, money, and monetary transmission", "Ngân hàng, tiền tệ và cơ chế truyền dẫn"],
  islm: ["Goods and money market equilibrium", "Cân bằng thị trường hàng hóa và tiền tệ"],
  inflation: ["Inflation, unemployment, and supply shocks", "Lạm phát, thất nghiệp và cú sốc cung"],
  open: ["Trade, exchange rates, and the current account", "Thương mại, tỷ giá và cán cân vãng lai"],
};
type Lang = 0 | 1;
type Addition = Parameters<typeof applyQualityAddition>[1];

function preparation(scope: readonly Unit[], lang: Lang) {
  return [
    lang ? "## Luyện tập không tính điểm trước khi làm bài" : "## Ungraded practice before starting",
    lang
      ? "Làm bài luyện tập trước khi mở lời giải. Khi so đáp án, ghi lại giả thiết hoặc mẫu số đã dùng; đúng số nhưng sai cách lập luận vẫn cần sửa."
      : "Work through the practice before opening solutions. When you compare your answers, record the assumption or denominator you used; a correct number does not fix incorrect reasoning.",
    scope.map((unit) => `- [${topics[unit][lang]}](/courses/${courseId}/sessions/${courseId}-${unit}-textbook-chapter-practice-v1)`).join("\n"),
  ].join("\n\n");
}

export function macroOneManualAuditAdditions() {
  const preparationFor = (scope: readonly Unit[]): Addition => ({ after: [preparation(scope, 0), preparation(scope, 1)] });
  return new Map<string, Addition>([
    ...order.flatMap((unit) => units[unit].map((key) => [
      `${courseId}-${unit}-study-studios-v1-${key}-lab`,
      { practice: studioAuditChecks[key] },
    ] as const)),
    ...order.map((unit) => [`${courseId}-${unit}-section-review-v1`, preparationFor([unit])] as const),
    [`${courseId}-midterm-v1`, preparationFor(order.slice(0, 6))],
    [`${courseId}-final-v1`, preparationFor(order)],
  ]);
}

export async function provisionMacroOneManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${courseId}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const additions = macroOneManualAuditAdditions();
  const scope = { module: { course: { id: courseId, isPublished: true } } } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...additions.keys()] } },
    select: { id: true, content: true, contentVi: true, type: true },
  });
  if (rows.length !== additions.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = additions.get(row.id)!;
    if (row.type !== (addition.practice ? "LESSON_INTERACTIVE" : "EXERCISE_QUIZ")) {
      throw new Error("Unexpected Macroeconomics I lesson type: " + row.id);
    }
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (content === row.content && contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...scope, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Macroeconomics I lesson changed during review: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
