import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { aggregateWorkshopSql } from "./aggregate-unit";
import { periodWorkshopSql } from "./period-unit";
import { existsWorkshopSql, groupedWorkshopSelect, joinWorkshopSql, windowWorkshopSql } from "./window-unit";

const entry = (id: string, stem: string, flow: ReturnType<typeof p>, starter: string, solution: string) =>
  ({ id: "sql-" + id, stem, flow, starter, solution });
const csvSetup = `CREATE TEMP TABLE batch_raw (line_no INT PRIMARY KEY NOT NULL, payment_code TEXT, amount_text TEXT, note TEXT);
\\copy batch_raw (line_no, payment_code, amount_text, note) FROM 'import-batch.csv' WITH (FORMAT csv, HEADER MATCH)`;
const constraints = `CREATE TEMP TABLE branches (
    region TEXT NOT NULL, branch_code TEXT NOT NULL, branch_name TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);
CREATE TEMP TABLE branch_payments (
    payment_id INT PRIMARY KEY NOT NULL, region TEXT NOT NULL, branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES branches (region, branch_code)
);
INSERT INTO branches VALUES ('N', '01', 'Bridge'), ('S', '01', 'Harbor');`;
const tries = [
  ["INSERT INTO branches VALUES ('N', '01', 'Second bridge');", "unique_violation"],
  ["INSERT INTO branch_payments VALUES (11, 'S', '09', 'posted', 5000);", "foreign_key_violation"],
  ["INSERT INTO branch_payments VALUES (12, 'S', '01', 'posted', -1);", "check_violation"],
] as const;
const constraintChecks = tries.map(([query, expected]) => `DO $case$
BEGIN
    ${query}
    RAISE EXCEPTION 'The invalid row was not rejected';
EXCEPTION WHEN ${expected} THEN RAISE NOTICE '${expected}';
END $case$;`).join("\n\n") + "\n" +
  "INSERT INTO branch_payments VALUES (13, 'N', '01', 'posted', NULL);\nSELECT payment_id, amount_vnd FROM branch_payments;";

export const sqlLocalPlans = [
  entry("types-and-import-import-and-check-csv", "workshop-check-csv",
    p("Import raw text → count stored rows → distinguish blank text from NULL", "Nhập dữ liệu thô → đếm số dòng → phân biệt chuỗi rỗng với NULL"),
    csvSetup + "\nSELECT * FROM batch_raw WHERE line_no = 1;",
    csvSetup + "\nSELECT COUNT(*) AS source_rows, COUNT(note) AS notes_not_null,\n       COUNT(*) FILTER (WHERE note = '') AS empty_notes FROM batch_raw;\nSELECT * FROM batch_raw WHERE line_no = 1;"),
  entry("keys-and-joins-test-database-constraints", "workshop-constraints",
    p("Create tables → try one rule at a time → confirm which row survived", "Tạo bảng → thử từng ràng buộc → kiểm tra dòng nào được lưu"),
    constraints + "\n\n" + tries.map(([query]) => "-- " + query).join("\n") +
      "\n-- INSERT INTO branch_payments VALUES (13, 'N', '01', 'posted', NULL);\nSELECT * FROM branch_payments;",
    constraints + "\n\n" + constraintChecks),
  entry("aggregation-and-quality-compare-observed-statistics", "workshop-mean-median",
    p("Group the same payments → count observed amounts → compare aggregate sensitivity", "Nhóm cùng các khoản thanh toán → đếm số tiền ghi nhận → so độ nhạy của thống kê"),
    aggregateWorkshopSql,
    aggregateWorkshopSql + "\n\n" + aggregateWorkshopSql.replaceAll("NULL", "0")),
  entry("reporting-periods-verify-timezone-boundaries", "workshop-zone-boundaries",
    p("Specify local dates and zones → convert each midnight → compare the UTC spans", "Chọn ngày và múi giờ địa phương → đổi từng mốc nửa đêm → so độ dài theo UTC"),
    periodWorkshopSql,
    "SET LOCAL TIME ZONE 'UTC';\n" + periodWorkshopSql + "\n\nSET LOCAL TIME ZONE 'Asia/Tokyo';\n" + periodWorkshopSql),
  entry("subqueries-and-windows-compare-exists-and-joins", "workshop-exists-joins",
    p("Read account and entry rows → test existence or join pairs → compare duplicates and NULL", "Đọc dòng tài khoản và bút toán → thử tồn tại hoặc nối cặp → so dòng trùng và NULL"),
    existsWorkshopSql + "\n\n" + joinWorkshopSql,
    existsWorkshopSql + "\n\n" + joinWorkshopSql + "\n\n" + existsWorkshopSql.replace("WHERE EXISTS", "WHERE NOT EXISTS") + "\n\n" +
      existsWorkshopSql.slice(0, existsWorkshopSql.indexOf("SELECT a.code")) +
      "SELECT a.code FROM accounts a WHERE a.code NOT IN (SELECT e.code FROM entries e WHERE e.status = 'posted') ORDER BY a.code;"),
  entry("subqueries-and-windows-compare-window-frames", "workshop-window-frames",
    p("Read ordered entries → calculate row, date and account windows → compare with grouping", "Đọc bút toán đã sắp xếp → tính cửa sổ theo dòng, ngày và tài khoản → so với gom nhóm"),
    windowWorkshopSql,
    windowWorkshopSql + "\n\n" + windowWorkshopSql.slice(0, windowWorkshopSql.indexOf("SELECT account_code")) + groupedWorkshopSelect),
];

const figure = (stem: string) => "sql-code-" + stem;
export const sqlLocalFigures = Object.fromEntries(sqlLocalPlans.map((item): [string, ReadingFigure] => [
  figure(item.stem), {
    kind: "flow",
    title: p("Structure of the SQL worksheet", "Cấu trúc tệp thực hành SQL"),
    caption: p("Run the sections in order in the same connection.", "Chạy lần lượt các phần trong cùng một kết nối."),
    steps: item.flow[0].split(" → ").map((step, i) => node(
      p(step, item.flow[1].split(" → ")[i]!), p("", ""),
    )),
    target: { id: item.id },
    inline: true,
  },
]));
export const sqlLocalPath = (stem: string, lang: 0 | 1, solution: boolean) =>
  "/course-materials/practice/sql/" + stem + (solution ? "-solution-" : "-starter-") + (lang ? "vi" : "en") + ".sql";

export function renderSqlLocal(id: string, body: string, lang: 0 | 1) {
  const item = sqlLocalPlans.find((plan) => plan.id === id);
  if (!item || !body.includes("::reading-answer") || !body.includes("```sql") || body.includes(sqlLocalPath(item.stem, lang, false))) return body;
  const file = (solution: boolean) => {
    const name = solution ? p("Download the SQL reference", "Tải tệp SQL lời giải") : p("Download the SQL starter", "Tải tệp SQL khởi đầu");
    return "[" + name[lang] + "](" + sqlLocalPath(item.stem, lang, solution) + ")";
  };
  return "::reading-figure " + figure(item.stem) + "\n\n" + file(false) + "\n\n" +
    body.replace("::end-reading-answer", "\n" + file(true) + "\n\n::end-reading-answer");
}
