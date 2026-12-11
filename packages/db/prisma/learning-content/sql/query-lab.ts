import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type ColumnValue = number | string | null;
type Sample = {
  records: readonly (readonly ColumnValue[])[];
  expected: readonly string[];
};
const sqlText = (s: string) => "'" + s.replaceAll("'", "''") + "'";
const sqlValue = (value: ColumnValue) =>
  value === null
    ? "NULL"
    : typeof value === "string"
      ? sqlText(value)
      : String(value);

const schema = `CREATE TEMP TABLE payments (
    payment_id INT PRIMARY KEY NOT NULL,
    branch TEXT NOT NULL,
    status TEXT NOT NULL,
    amount_kvnd INTEGER
);`;

export const queryStarter = `SELECT payment_id, branch, amount_kvnd
FROM payments
ORDER BY payment_id;`;

export const queryReference = `SELECT payment_id, branch, amount_kvnd
FROM payments
WHERE status = 'posted'
  AND (amount_kvnd >= 500 OR amount_kvnd IS NULL)
ORDER BY amount_kvnd DESC NULLS LAST, payment_id ASC;`;

export const querySamples: readonly Sample[] = [
  {
    records: [
      [42, "HN", "posted", 900],
      [15, "DN", "posted", null],
      [31, "HN", "posted", 500],
      [7, "HCM", "pending", 1200],
      [19, "HCM", "posted", 480],
      [11, "DN", "posted", 900],
      [5, "HN", "void", null],
    ],
    expected: ["11,DN,900", "42,HN,900", "31,HN,500", "15,DN,?"],
  },
  {
    records: [
      [8, "HN", "posted", null],
      [2, "DN", "pending", null],
      [17, "DN", "posted", null],
      [1, "HCM", "posted", 0],
      [6, "HCM", "posted", 499],
    ],
    expected: ["8,HN,?", "17,DN,?"],
  },
  {
    records: [
      [23, "DN", "posted", 500],
      [2, "DN", "posted", 500],
      [7, "DN", "posted", 500],
      [40, "HN", "posted", 800],
      [33, "HN", "void", 1000],
    ],
    expected: ["40,HN,800", "2,DN,500", "7,DN,500", "23,DN,500"],
  },
  {
    records: [
      [1, "DN", "posted", 499],
      [2, "HN", "void", null],
      [3, "HCM", "pending", 1500],
    ],
    expected: [],
  },
  { records: [], expected: [] },
];

export function queryFixtureSql(records: Sample["records"]) {
  return [
    schema,
    records.length > 0
      ? "INSERT INTO payments VALUES\n" +
        records
          .map((row) => "    (" + row.map(sqlValue).join(", ") + ")")
          .join(",\n") +
        ";"
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function queryHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
rows = json.loads(source or '${JSON.stringify(querySamples[0]!.records)}')
with sqlite3.connect(":memory:") as db:
    db.execute("""${schema}""")
    db.executemany("INSERT INTO payments VALUES (?, ?, ?, ?)", rows)

    # Edit this SQL query only. / Chỉ sửa truy vấn SQL này.
    query = """
${query}
"""
    results = db.execute(query).fetchall()
    if not results:
        print("NO ROWS")
    for payment_id, branch, amount in results:
        print(f"{payment_id},{branch},{amount if amount is not None else '?'}")
`;
}

const body = p(
  "Produce the exception list for a payment review. Each row in `payments` is one payment, keyed by `payment_id`; `branch` is a branch code, `status` is `posted`, `pending` or `void`, and `amount_kvnd` is the amount in thousands of VND or SQL NULL if unknown. Return only posted payments worth at least 500,000 VND **or** posted payments whose amount is unknown.",
  "Lập danh sách giao dịch cần rà soát. Mỗi dòng trong `payments` là một giao dịch, có mã duy nhất `payment_id`. `branch` là mã chi nhánh; `status` là `posted` (đã ghi sổ), `pending` (chờ xử lý) hoặc `void` (đã hủy). `amount_kvnd` là số tiền tính theo nghìn đồng, hoặc NULL nếu chưa biết. Chỉ lấy giao dịch đã ghi sổ từ 500.000 đồng trở lên **hoặc** giao dịch đã ghi sổ chưa biết số tiền.",
);
const columns = p(
  "Return exactly three columns: `payment_id`, `branch`, and `amount_kvnd`. Sort known amounts highest first, put unknown amounts last, and sort ties (including unknowns) by increasing payment ID. Do not replace NULL with a number or remove distinct payments with the same amount.",
  "Trả đúng ba cột: `payment_id`, `branch` và `amount_kvnd`. Xếp số tiền đã biết từ cao xuống thấp, đưa giao dịch chưa biết số tiền xuống cuối, và nếu bằng nhau (kể cả cùng NULL) thì xếp theo mã giao dịch tăng dần. Không thay NULL bằng số hay gộp các giao dịch khác mã nhưng trùng số tiền.",
);
const sample = querySamples[0]!;
const sampleTable = [
  "| payment_id | branch | status | amount_kvnd |",
  "| ---: | --- | --- | ---: |",
  ...sample.records.map(
    (row) => "| " + row.map((value) => value ?? "NULL").join(" | ") + " |",
  ),
].join("\n");

function task(lang: 0 | 1) {
  const vi = lang === 1;
  const locale = vi ? "vi" : "en";
  return [
    vi ? "## Công việc cần làm" : "## Task",
    body[lang],
    columns[lang],
    vi ? "## Dữ liệu mẫu và kết quả" : "## Sample inputs and output",
    sampleTable,
    vi
      ? "Giữ nguyên mã Python, chỉ sửa câu SQL trong biến `query`. Nút **Chạy mã** mặc định dùng bảng mẫu. Kết quả in một dòng cho mỗi giao dịch; dấu `?` chỉ là cách hiển thị NULL. Nếu truy vấn không có dòng nào, mã in `NO ROWS`. Chạy kiểm tra để thử thêm dữ liệu khác."
      : "Edit only the SQL inside `query`; the Python runs the query and displays the results. **Run code** uses the sample by default. A `?` in the printed output displays SQL NULL. If the query returns no rows, the harness prints `NO ROWS`. Run the checks to try other inputs.",
    "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60",
    vi
      ? `Learn chạy bài này với SQLite. Để chạy cùng câu truy vấn trên PostgreSQL, mở [tệp SQL khởi đầu](${sqlMaterials}/filter-posted-starter-${locale}.sql) trong Query Tool của pgAdmin, trên cơ sở dữ liệu thực hành riêng. Chạy cả tệp một lần để thử phần nạp. Sau khi sửa SELECT, chọn từ BEGIN đến hết SELECT rồi chạy để xem bảng kết quả. Cuối cùng, chạy ROLLBACK trong cùng cửa sổ để dọn dữ liệu tạm.`
      : `Learn runs this task in SQLite. To run the same query in PostgreSQL, open the [starter SQL file](${sqlMaterials}/filter-posted-starter-${locale}.sql) in pgAdmin Query Tool on your separate practice database. Run the whole file once to test setup. After editing the SELECT, select the script from BEGIN through the SELECT and run that selection to view the result. Then run ROLLBACK in the same tab to clear the temporary data.`,
    "::reading-answer",
    vi
      ? `[Tệp SQL có lời giải](${sqlMaterials}/filter-posted-solution-${locale}.sql). Dùng ngoặc để điều kiện đã ghi sổ áp dụng cho cả hai nhánh. Xếp NULL xuống cuối rồi dùng mã giao dịch để phân thứ tự khi số tiền bằng nhau.`
      : `[Worked SQL file](${sqlMaterials}/filter-posted-solution-${locale}.sql). The parentheses make the posted condition apply to both branches. Sort unknown amounts last, then use the payment ID to resolve ties.`,
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlQueryLab = {
  key: "filter-posted-payments",
  title: "Write an exception report for posted payments",
  titleVi: "Viết truy vấn lọc giao dịch đã ghi sổ cần rà soát",
  type: "EXERCISE_CODING" as const,
  estimatedMinutes: 25,
  // The existing browser runner executes the SQL through its SQLite harness.
  codingLanguage: "python" as const,
  initialCode: queryHarness(queryStarter),
  content: task(0),
  contentVi: task(1),
  completionTests: querySamples.map(({ records, expected }) => ({
    input: JSON.stringify(records) + "\n",
    expectedOutput: expected.join("\n") || "NO ROWS",
  })),
};

export function queryDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const headers = [
    p(
      "1. Create and populate a temporary table. Run in a separate practice database.",
      "1. Tạo và nạp bảng tạm. Chạy trong cơ sở dữ liệu thực hành riêng.",
    ),
    mode === "starter"
      ? p(
          "2. Edit this SELECT to match the review criteria and output order.",
          "2. Sửa SELECT theo điều kiện rà soát và thứ tự yêu cầu.",
        )
      : p(
          "2. Keep the posted condition outside the parentheses so it applies to both branches.",
          "2. Đặt điều kiện đã ghi sổ ngoài ngoặc để áp dụng cho cả hai nhánh.",
        ),
    p(
      "3. Check the expected result. The final ROLLBACK removes the temporary data.",
      "3. Đối chiếu kết quả. ROLLBACK ở cuối xóa bảng tạm và dữ liệu của bài.",
    ),
  ].map((line) => "-- " + line[lang]);
  return [
    headers[0],
    "BEGIN;",
    queryFixtureSql(sample.records),
    headers[1],
    mode === "solution" ? queryReference : queryStarter,
    headers[2],
    ...sample.expected.map((row) => "-- " + row),
    lang
      ? "-- Dấu ? trong Learn biểu thị một ô NULL trong pgAdmin."
      : "-- A ? in Learn corresponds to a NULL cell in pgAdmin.",
    "ROLLBACK;\n",
  ].join("\n\n");
}
