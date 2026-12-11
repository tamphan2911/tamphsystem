import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlFence, sqlMaterials } from "./model";

type RawRow = readonly [
  line: number,
  code: string | null,
  amount: string | null,
  note: string | null,
];
type Batch = { records: readonly RawRow[]; expected: readonly string[] };

export const importSchema = `CREATE TEMP TABLE batch_raw (
    line_no INT PRIMARY KEY NOT NULL,
    payment_code TEXT,
    amount_text TEXT,
    note TEXT
);`;

export const importStarter = `SELECT line_no, payment_code,
       NULL AS amount_vnd, 'unclassified' AS decision
FROM batch_raw
ORDER BY line_no;`;

export const importReference = `WITH staged AS (
    SELECT line_no, payment_code,
           NULLIF(TRIM(amount_text), '') AS amount_clean,
           COUNT(*) OVER (PARTITION BY payment_code) AS code_count
    FROM batch_raw
), classified AS (
    SELECT *, CASE
        WHEN payment_code IS NULL OR LENGTH(payment_code) <> 4
             OR TRIM(payment_code, '0123456789') <> '' THEN 'reject_code'
        WHEN code_count > 1 THEN 'reject_duplicate'
        WHEN amount_clean IS NULL THEN 'accept_missing'
        WHEN LENGTH(amount_clean) > 9
             OR TRIM(amount_clean, '0123456789') <> '' THEN 'reject_amount'
        ELSE 'accept_recorded'
    END AS decision
    FROM staged
)
SELECT line_no, payment_code,
       CASE WHEN decision = 'accept_recorded'
            THEN CAST(amount_clean AS INTEGER) END AS amount_vnd,
       decision
FROM classified
ORDER BY line_no;`;

export const importReconciliation = `WITH audit AS (
${importReference.trimEnd().replace(/;$/, "")}
)
SELECT COUNT(*) AS source_rows,
       COUNT(CASE WHEN decision IN ('accept_recorded', 'accept_missing')
                  THEN 1 END) AS accepted_rows,
       COUNT(CASE WHEN decision IN ('reject_code', 'reject_duplicate', 'reject_amount')
                  THEN 1 END) AS rejected_rows,
       COUNT(amount_vnd) AS recorded_amount_rows,
       COUNT(CASE WHEN decision = 'accept_missing' THEN 1 END)
           AS accepted_missing_rows,
       SUM(amount_vnd) AS recorded_total_vnd
FROM audit;`;

export const importBatches: readonly Batch[] = [
  {
    records: [
      [1, "0007", " 0 ", "manual, checked"],
      [2, "0042", null, null],
      [3, "0043", "", ""],
      [4, "0048", "250000", "standard"],
      [5, "48", "250000", null],
      [6, "0099", "12x", null],
      [7, "0075", null, null],
      [8, "0075", "3200", null],
    ],
    expected: [
      "1,0007,0,accept_recorded",
      "2,0042,?,accept_missing",
      "3,0043,?,accept_missing",
      "4,0048,250000,accept_recorded",
      "5,48,?,reject_code",
      "6,0099,?,reject_amount",
      "7,0075,?,reject_duplicate",
      "8,0075,?,reject_duplicate",
    ],
  },
  {
    records: [
      [3, null, "20", null],
      [4, "0521", "000000020", null],
      [2, "0123", "  ", null],
      [1, "0001", "999999999", null],
      [5, "1200", "1000000000", null],
      [6, "1300", "-1", null],
      [7, "0200", "5.0", null],
      [8, "0210", "3e2", null],
    ],
    expected: [
      "1,0001,999999999,accept_recorded",
      "2,0123,?,accept_missing",
      "3,?,?,reject_code",
      "4,0521,20,accept_recorded",
      "5,1200,?,reject_amount",
      "6,1300,?,reject_amount",
      "7,0200,?,reject_amount",
      "8,0210,?,reject_amount",
    ],
  },
  {
    records: [
      [4, "0450", "10", null],
      [2, "A010", "", null],
      [6, "A010", "20", null],
      [3, "0450", "-100", null],
      [9, "0000", "00", null],
      [1, " 0123", "50", null],
    ],
    expected: [
      "1, 0123,?,reject_code",
      "2,A010,?,reject_code",
      "3,0450,?,reject_duplicate",
      "4,0450,?,reject_duplicate",
      "6,A010,?,reject_code",
      "9,0000,0,accept_recorded",
    ],
  },
  {
    records: [
      [4, "1000", null, null],
      [2, "0010", "0010", null],
      [8, "0060", "1 0", null],
    ],
    expected: [
      "2,0010,10,accept_recorded",
      "4,1000,?,accept_missing",
      "8,0060,?,reject_amount",
    ],
  },
  { records: [], expected: [] },
];

const sample = importBatches[0]!;
const columns = ["line_no", "payment_code", "amount_text", "note"];

export function importCsv() {
  const csvField = (value: RawRow[number]) =>
    value === null
      ? ""
      : typeof value === "number"
        ? String(value)
        : '"' + value.replaceAll('"', '""') + '"';
  return (
    [
      columns.join(","),
      ...sample.records.map((row) => row.map(csvField).join(",")),
    ].join("\n") + "\n"
  );
}

export function importFixtureSql(records: readonly RawRow[]) {
  const literal = (v: RawRow[number]) =>
    v === null
      ? "NULL"
      : typeof v === "number"
        ? String(v)
        : "'" + v.replaceAll("'", "''") + "'";
  return records.length
    ? "INSERT INTO batch_raw VALUES\n" +
        records
          .map((row) => "    (" + row.map(literal).join(", ") + ")")
          .join(",\n") +
        ";"
    : "";
}

export function importHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
rows = json.loads(source or '${JSON.stringify(sample.records)}')
with sqlite3.connect(":memory:") as db:
    db.execute("""${importSchema}""")
    db.executemany("INSERT INTO batch_raw VALUES (?, ?, ?, ?)", rows)

    # Edit only the SQL below. / Chỉ sửa câu SQL bên dưới.
    query = """
${query}
"""
    result = db.execute(query).fetchall()
    if not result:
        print("NO ROWS")
    for row in result:
        print(",".join("?" if value is None else str(value) for value in row))
`;
}

const rules = [
  p(
    "Reject a code unless it is exactly four ASCII digits. Do not trim or convert it to a number. Return `reject_code` for this case.",
    "Ghi `reject_code` nếu mã không gồm đúng bốn chữ số từ 0 đến 9. Không cắt khoảng trắng hay đổi mã thành số.",
  ),
  p(
    "If a valid code occurs more than once in the batch, return `reject_duplicate` for every line with that code. Do not pick a winner.",
    "Nếu mã hợp lệ xuất hiện nhiều lần trong lô, ghi `reject_duplicate` cho mọi dòng mang mã đó. Không tự chọn một dòng để giữ.",
  ),
  p(
    "Trim spaces around the amount. A blank amount or SQL NULL is allowed and is classified as `accept_missing`.",
    "Bỏ dấu cách ở hai đầu số tiền. Nếu phần còn lại rỗng hoặc giá trị là NULL, vẫn nhận dòng và ghi `accept_missing`.",
  ),
  p(
    "Other amounts must have one to nine ASCII digits with no separators or signs. Return `reject_amount` for invalid text; otherwise cast to an integer and report `accept_recorded`.",
    "Số tiền còn lại phải có từ một đến chín chữ số 0–9, không có dấu phân cách hay dấu âm, dương. Nếu không đúng, ghi `reject_amount`. Nếu đúng, đổi sang số nguyên và ghi `accept_recorded`.",
  ),
];

function labBody(lang: 0 | 1) {
  const vi = lang === 1;
  const locale = vi ? "vi" : "en";
  const output = `filter-import-starter-${locale}.sql`;
  const solution = `filter-import-solution-${locale}.sql`;
  return [
    vi ? "## Kiểm tra lô dữ liệu" : "## Validate a received batch",
    vi
      ? "Bảng tạm `batch_raw(line_no, payment_code, amount_text, note)` đã có sẵn. Mỗi dòng là một bản ghi nguồn, xác định bằng `line_no`; mã và số tiền vẫn là văn bản. Đơn vị tiền là đồng. Cột ghi chú không ảnh hưởng quyết định. Viết một truy vấn, thử các điều kiện theo thứ tự sau:"
      : "The starter populates `batch_raw(line_no, payment_code, amount_text, note)`. Each row represents a source record identified by `line_no`; codes and amounts are still text. Amounts are in VND and notes do not affect the decision. Write one query and apply these rules in order:",
    rules.map((rule, i) => `${i + 1}. ${rule[lang]}`).join("\n"),
    vi
      ? "Trả đúng bốn cột `line_no, payment_code, amount_vnd, decision`, một dòng cho mỗi bản ghi nguồn, theo `line_no` tăng dần. Giữ nguyên mã ban đầu. Chỉ `accept_recorded` có số tiền; các dòng còn lại trả NULL. Trình chạy in `?` thay cho NULL và in `NO ROWS` nếu không có kết quả. Chỉ sửa phần SQL trong biến `query`; chạy kiểm tra để thử các lô khác."
      : "Return exactly four columns: `line_no, payment_code, amount_vnd, decision`, one row per source record, in increasing `line_no`. Keep the original code. Only `accept_recorded` has an amount; all other decisions return NULL there. The harness prints `?` for NULL and `NO ROWS` for an empty result. Change only the SQL in `query` and run the checks on additional batches.",
    vi ? "## Dữ liệu và kết quả mẫu" : "## Sample data and result",
    `[${vi ? "Tải CSV gốc" : "Download the raw CSV"}](${sqlMaterials}/import-batch.csv)`,
    "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60",
    vi
      ? "Lô mẫu có 8 dòng: nhận 4 (2 dòng có số tiền và 2 dòng thiếu), loại 4. Số tiền đã ghi của các dòng được nhận cộng lại là 250.000 đồng. Đây không phải tổng tiền đầy đủ của cả lô vì vẫn có số tiền chưa biết."
      : "The sample has 8 lines: 4 accepted (2 recorded, 2 missing) and 4 rejected. The accepted recorded amount totals 250,000 VND. This is not the complete value of the batch because some amounts are unknown.",
    vi ? "## Chạy bằng PostgreSQL" : "## Run in PostgreSQL",
    vi
      ? `Learn dùng SQLite để kiểm tra phần truy vấn chạy được trên cả hai hệ. Mở [tệp khởi đầu](${sqlMaterials}/${output}) trong pgAdmin trên cơ sở dữ liệu thực hành. Chọn từ BEGIN đến hết SELECT rồi chạy để xem các dòng, sau đó chạy ROLLBACK trong cùng cửa sổ. Tệp tự nạp dữ liệu mẫu. Muốn thực hành nhập CSV thay vì dùng INSERT có sẵn, làm theo bài về bảng tạm và COPY.`
      : `Learn runs the portable query in SQLite. Open the [starter SQL file](${sqlMaterials}/${output}) in pgAdmin on your practice database. Run the selected text from BEGIN through the SELECT to see the rows, then run ROLLBACK in the same tab. The download embeds the sample; use the staging lesson to import the CSV instead of the included INSERT.`,
    "::reading-answer",
    vi
      ? `[Tệp SQL có lời giải](${sqlMaterials}/${solution}). Đếm số lần xuất hiện theo mã, xét lý do từ trên xuống, rồi chỉ CAST ở nhánh có số tiền hợp lệ. Truy vấn cuối tệp đối chiếu số dòng nhận, số dòng loại và tổng tiền đã ghi.`
      : `[Worked SQL file](${sqlMaterials}/${solution}). Count occurrences by code, assign the first applicable decision, then cast only in the recorded-amount branch. The final query in the file reconciles accepted and rejected rows and the recorded total.`,
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlImportLab = {
  key: "reconcile-staged-payments",
  title: "Classify and reconcile a staged payment batch",
  titleVi: "Phân loại và đối chiếu lô giao dịch đã nạp",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 36,
  initialCode: importHarness(importStarter),
  completionTests: importBatches.map(({ records, expected }) => ({
    input: JSON.stringify(records) + "\n",
    expectedOutput: expected.join("\n") || "NO ROWS",
  })),
  content: labBody(0),
  contentVi: labBody(1),
};

export const importCopyPsql =
  "\\copy batch_raw (line_no, payment_code, amount_text, note) FROM 'import-batch.csv' WITH (FORMAT csv, HEADER MATCH)";

export function importDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const headers = [
    p(
      "1. Open a separate practice database. Create a temporary staging table.",
      "1. Mở cơ sở dữ liệu thực hành riêng. Tạo bảng tạm để nạp dữ liệu.",
    ),
    p(
      "2. Insert the visible sample. To try CSV import instead, use the psql command in the staging lesson.",
      "2. Nạp dữ liệu mẫu. Muốn nhập CSV thay cho INSERT, dùng lệnh psql trong bài về bảng tạm.",
    ),
    mode === "starter"
      ? p(
          "3. Replace this SELECT with your classification query; keep one row per source record.",
          "3. Thay SELECT bằng truy vấn phân loại; giữ một dòng cho mỗi bản ghi nguồn.",
        )
      : p(
          "3. Assign decisions before casting, so rejected text never reaches the integer conversion.",
          "3. Gán quyết định trước khi ép kiểu để dữ liệu bị loại không đi vào phép đổi sang số nguyên.",
        ),
    p(
      "4. Verify the result. Eight source rows equal four accepted plus four rejected.",
      "4. Kiểm tra kết quả. Tám dòng nguồn bằng bốn dòng nhận cộng bốn dòng loại.",
    ),
  ].map((heading) => "-- " + heading[lang]);
  return [
    headers[0],
    "BEGIN;",
    importSchema,
    headers[1],
    importFixtureSql(sample.records),
    headers[2],
    mode === "starter" ? importStarter : importReference,
    headers[3],
    ...sample.expected.map((row) => "-- " + row),
    ...(mode === "solution"
      ? [
          lang
            ? "-- 5. Đối chiếu cả lô: 8, 4, 4, 2, 2, 250000."
            : "-- 5. Reconcile the whole batch: 8, 4, 4, 2, 2, 250000.",
          importReconciliation,
        ]
      : []),
    "ROLLBACK;\n",
  ].join("\n\n");
}

export const importStagingExample = sqlFence(importSchema);
