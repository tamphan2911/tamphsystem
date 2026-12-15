import { p } from "../textbook-path/model";
import {
  accountingAdjustmentReadings,
  accountingCapitalReadings,
  accountingCashFlowReadings,
  accountingCashReadings,
  accountingClosingReadings,
  accountingFoundationsReadings,
  accountingId,
  accountingInventoryReadings,
  accountingTransactionReadings,
} from "./textbook";

const items = {
  foundations: [accountingFoundationsReadings.statements, "62–64", p("How the statements connect", "Các báo cáo liên kết thế nào")],
  transactions: [accountingTransactionReadings.journal, "140–142", p("Journal entries and T-accounts", "Nhật ký và tài khoản chữ T")],
  adjustments: [accountingAdjustmentReadings.types, "215–219", p("The adjustment process", "Quy trình điều chỉnh cuối kỳ")],
  closing: [accountingClosingReadings.entries, "286–289", p("The logic of closing entries", "Cách lập bút toán kết chuyển")],
  inventory: [accountingInventoryReadings.periodic, "657–660", p("Periodic inventory costing", "Tính giá hàng tồn theo kiểm kê định kỳ")],
  "cash-receivables": [accountingCashReadings.reconciliation, "552–554", p("Bank reconciliation and entries", "Đối chiếu ngân hàng và bút toán")],
  capital: [accountingCapitalReadings.cost, "704–707", p("Capitalized costs and expenses", "Phân biệt nguyên giá và chi phí")],
  "cash-flow": [accountingCashFlowReadings.categories, "957–958", p("Three types of cash flows", "Ba nhóm dòng tiền")],
} as const;

export type AccountingAuditUnit = keyof typeof items;
export const accountingAuditUnits = Object.keys(items) as AccountingAuditUnit[];
export function accountingExcerpt(unit: AccountingAuditUnit) {
  const [[section, source], pages, title] = items[unit];
  return {
    label: p(`${section}: ${title[0]} (pp. ${pages})`, `${section}: ${title[1]} (tr. ${pages})`),
    pdf: `/course-materials/further-reading/accounting-openstax-${unit}.pdf`,
    source,
  };
}

export function accountingOpeningExcerpt(unit: AccountingAuditUnit, lang: 0 | 1) {
  const file = accountingExcerpt(unit);
  const note = p(
    "Read the selected pages before the corresponding example. The PDF keeps the source's English text and units; the course lesson applies the same method in VND. The complete section continues any example that crosses the assigned page range.",
    "Đọc các trang được giao trước khi tới ví dụ tương ứng. Bản trích giữ tiếng Anh và đơn vị gốc; bài học áp dụng phương pháp vào số liệu bằng đồng. Nếu ví dụ trong sách còn tiếp ở trang sau, hãy mở toàn bộ mục.",
  );
  return [
    lang ? "## Bản trích giáo trình" : "## Assigned textbook excerpt",
    `[${file.label[lang]} (${lang ? "tải PDF tiếng Anh" : "download English PDF"})](${file.pdf}). ${note[lang]} [${lang ? "Đọc toàn bộ mục" : "Read the complete section"}](${file.source}).`,
  ].join("\n\n");
}

export function accountingExamPrep(units: readonly AccountingAuditUnit[], lang: 0 | 1) {
  return [
    lang ? "## Luyện tập trước khi làm bài" : "## Practice before starting",
    units.map((unit) => {
      const file = accountingExcerpt(unit);
      const title = items[unit][2][lang];
      return `- ${title}: [${lang ? "bài tập không tính điểm, có lời giải" : "ungraded practice with solutions"}](/courses/${accountingId}/sessions/${accountingId}-${unit}-textbook-chapter-practice-v1) · [PDF](${file.pdf})`;
    }).join("\n"),
  ].join("\n\n");
}
