import { p } from "../textbook-path/model";
import { pgDocs } from "./model";
import type { SqlSectionWorkshop } from "./section-workshops";

const readings = {
  "query-foundations": [p("Querying tables and ordering results", "Truy vấn bảng và sắp xếp kết quả"), "tutorial-select"],
  "types-and-import": [p("COPY formats and missing input", "Định dạng COPY và dữ liệu đầu vào bị thiếu"), "sql-copy"],
  "keys-and-joins": [p("Matching rows and outer joins", "Ghép dòng và phép nối ngoài"), "tutorial-join"],
  "aggregation-and-quality": [p("Aggregate functions and filters", "Hàm tổng hợp và các bước lọc"), "tutorial-agg"],
  "reporting-periods": [p("Date and time input", "Dữ liệu đầu vào kiểu ngày và giờ"), "datatype-datetime"],
  "subqueries-and-windows": [p("Partitions, order and frames", "Nhóm, thứ tự và phạm vi tính của cửa sổ"), "tutorial-window"],
  "views-and-query-plans": [p("Reading an EXPLAIN plan", "Đọc kế hoạch thực thi EXPLAIN"), "using-explain"],
  reconciliation: [p("Set operators for population checks", "Toán tử tập hợp để kiểm tra phạm vi dữ liệu"), "queries-union"],
} as const satisfies Record<SqlSectionWorkshop, readonly [ReturnType<typeof p>, string]>;

export const sqlAuditUnits = Object.keys(readings) as SqlSectionWorkshop[];

export function sqlAuditExcerpt(unit: SqlSectionWorkshop) {
  const [label, slug] = readings[unit];
  return { label, source: pgDocs(slug), pdf: `/course-materials/further-reading/sql-postgresql16-${unit}.pdf` };
}

export function sqlAssignedReference(unit: SqlSectionWorkshop, lang: 0 | 1) {
  const { pdf, label, source } = sqlAuditExcerpt(unit);
  return [
    lang ? "## Tài liệu PostgreSQL bổ sung" : "## Assigned PostgreSQL reference",
    `[${label[lang]} · ${lang ? "tải PDF tiếng Anh" : "download English PDF"}](${pdf}). ${lang ? "Tài liệu chính thức PostgreSQL 16.16 bổ sung cho chương Practical SQL của phần này. Chạy ví dụ trên PostgreSQL nếu bài có ghi yêu cầu; không dùng SQLite để kiểm tra hành vi riêng của PostgreSQL." : "This official PostgreSQL 16.16 excerpt accompanies the unit's Practical SQL chapter. Use PostgreSQL where the task calls for it; SQLite does not reproduce PostgreSQL-specific behavior."} [${lang ? "Xem bản trực tuyến" : "View the online reference"}](${source}).`,
  ].join("\n\n");
}

export function sqlAuditExamPrep(units: readonly SqlSectionWorkshop[], lang: 0 | 1) {
  return [
    lang ? "## Luyện tập trước khi làm bài" : "## Practice before starting",
    units.map((unit) => `- ${readings[unit][0][lang]}: [${lang ? "bài luyện không tính điểm, có lời giải" : "ungraded practice with solutions"}](/courses/sql/sessions/sql-${unit}-textbook-chapter-practice-v1)`).join("\n"),
  ].join("\n\n");
}
