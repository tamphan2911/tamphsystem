import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type Entry = readonly [
  id: number,
  account: string,
  day: string,
  status: "posted" | "pending" | "void",
  amount: number | null,
  review: 0 | 1,
];
type Batch = { rows: readonly Entry[]; expected: readonly string[] };

export const windowSchema = `CREATE TEMP TABLE ledger_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    account_code TEXT NOT NULL,
    booked_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    change_vnd INT,
    needs_review INT NOT NULL CHECK (needs_review IN (0, 1))
);`;

export const windowStarter = `SELECT account_code, entry_id,
       NULL AS previous_posted_id, NULL AS known_change_vnd, 0 AS missing_count
FROM ledger_entries
WHERE needs_review = 1
ORDER BY account_code, booked_on, entry_id;`;

export const windowReference = `WITH posted AS (
    SELECT account_code, entry_id, booked_on, change_vnd, needs_review
    FROM ledger_entries
    WHERE status = 'posted'
), measured AS (
    SELECT account_code, entry_id, booked_on, needs_review,
           LAG(entry_id) OVER sequence AS previous_posted_id,
           SUM(change_vnd) OVER history AS known_change_vnd,
           COUNT(*) OVER history - COUNT(change_vnd) OVER history AS missing_count
    FROM posted
    WINDOW sequence AS (PARTITION BY account_code ORDER BY booked_on, entry_id),
           history AS (sequence ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
)
SELECT account_code, entry_id, previous_posted_id, known_change_vnd, missing_count
FROM measured
WHERE needs_review = 1
ORDER BY account_code, booked_on, entry_id;`;

export const windowSamples: readonly Batch[] = [
  {
    rows: [
      [31, "A", "2024-03-01", "posted", null, 1],
      [50, "A", "2024-03-02", "posted", -60000, 1],
      [14, "A", "2024-03-01", "posted", 200000, 0],
      [20, "A", "2024-03-01", "pending", 500000, 1],
      [63, "A", "2024-03-02", "posted", 0, 0],
      [52, "A", "2024-03-03", "posted", 40000, 1],
      [29, "B", "2024-03-01", "posted", null, 1],
      [48, "B", "2024-03-02", "posted", 0, 1],
      [41, "B", "2024-03-01", "void", 90000, 1],
      [70, "B", "2024-03-03", "posted", 9000, 0],
    ],
    expected: [
      "A,31,14,200000,1",
      "A,50,31,140000,1",
      "A,52,63,180000,1",
      "B,29,?,?,1",
      "B,48,29,0,1",
    ],
  },
  {
    rows: [
      [11, "X", "2024-09-10", "posted", 0, 1],
      [15, "X", "2024-09-10", "posted", null, 0],
      [10, "X", "2024-09-11", "posted", -500, 1],
      [99, "Y", "2024-08-01", "posted", 400, 0],
      [21, "Y", "2024-08-02", "posted", -400, 1],
      [30, "X", "2024-09-11", "posted", 1000, 1],
      [22, "Y", "2024-08-02", "posted", null, 1],
    ],
    expected: [
      "X,11,?,0,0",
      "X,10,15,-500,1",
      "X,30,10,500,1",
      "Y,21,99,0,0",
      "Y,22,21,0,1",
    ],
  },
  {
    rows: [
      [8, "A", "2024-01-03", "posted", 2000000000, 1],
      [5, "A", "2024-01-03", "posted", 2000000000, 0],
      [6, "A", "2024-01-02", "posted", null, 0],
      [1, "A", "2024-01-01", "posted", null, 1],
      [3, "A", "2024-01-02", "posted", null, 1],
      [9, "A", "2024-01-04", "posted", -100, 0],
    ],
    expected: ["A,1,?,?,1", "A,3,1,?,2", "A,8,5,4000000000,3"],
  },
  {
    rows: [
      [1, "A", "2024-01-01", "posted", 45, 0],
      [2, "A", "2024-01-01", "pending", null, 1],
      [3, "B", "2024-01-01", "void", -12, 1],
    ],
    expected: [],
  },
  { rows: [], expected: [] },
];

export const windowSampleInput = windowSamples[0]!.rows;

export function windowHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
rows = json.loads(source or '${JSON.stringify(windowSampleInput)}')
with sqlite3.connect(":memory:") as db:
    db.executescript("""${windowSchema}""")
    db.executemany("INSERT INTO ledger_entries VALUES (?, ?, ?, ?, ?, ?)", rows)

    # Edit only this SQL query. / Chỉ sửa lệnh SQL trong chuỗi này.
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

const literal = (v: Entry[number]) =>
  v === null
    ? "NULL"
    : typeof v === "number"
      ? String(v)
      : "'" + v.replaceAll("'", "''") + "'";

export function windowInserts(rows: Batch["rows"]) {
  if (!rows.length) return [];
  return [
    "INSERT INTO ledger_entries VALUES\n" +
      rows
        .map((row) => "    (" + row.map(literal).join(", ") + ")")
        .join(",\n") +
      ";",
  ];
}

const expected = windowSamples[0]!.expected;
const output = "\x60\x60\x60text\n" + expected.join("\n") + "\n\x60\x60\x60";
function labBody(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Review flagged entries without losing posted history",
      "## Rà soát bút toán được đánh dấu mà vẫn tính đủ lịch sử đã ghi sổ",
    ),
    p(
      "Each row of \`ledger_entries(entry_id, account_code, booked_on, status, change_vnd, needs_review)\` is one entry. For this exercise, the ledger sequence within each account is booking date ascending, then entry ID ascending. Positive changes add money, negative changes subtract it, and NULL means the change is not known. Dates are ISO calendar dates. The synthetic batch does not include opening balances.",
      "Mỗi dòng trong \`ledger_entries(entry_id, account_code, booked_on, status, change_vnd, needs_review)\` là một bút toán. Trong bài này, thứ tự của từng tài khoản là ngày ghi sổ tăng dần; cùng ngày thì xếp theo mã bút toán tăng dần. Số dương là tăng tiền, số âm là giảm tiền, còn NULL nghĩa là chưa biết số tiền thay đổi. Ngày theo định dạng ISO. Bộ dữ liệu giả lập không có số dư đầu kỳ.",
    ),
    p(
      "1. Use all and only posted rows to calculate each account's sequence. Show only the posted rows marked \`needs_review = 1\` in the final report.\n2. Return five columns in order: account code, entry ID, previous posted entry ID in that account (NULL if none), sum of known changes through the current row inclusive (NULL if none are known yet), count of missing changes through the current row inclusive.\n3. Use the stated ledger order for the previous entry and running metrics, then sort the final report by account code, booking date and entry ID ascending. Edit only the SQL in \`query\`. Learn prints \`?\` for NULL and \`NO ROWS\` when no row qualifies.",
      "1. Chỉ dùng các bút toán đã ghi sổ, kể cả bút toán không cần rà soát, khi tính theo thứ tự của từng tài khoản. Báo cáo cuối chỉ hiển thị bút toán đã ghi sổ có \`needs_review = 1\`.\n2. Trả đúng thứ tự năm cột: mã tài khoản, mã bút toán, mã bút toán đã ghi sổ liền trước của cùng tài khoản (NULL nếu chưa có), tổng biến động đã biết đến hết dòng hiện tại (NULL nếu chưa biết khoản nào) và số khoản còn thiếu đến hết dòng hiện tại.\n3. Dùng thứ tự đã nêu khi tìm dòng liền trước và tính lũy kế. Sắp báo cáo theo mã tài khoản, ngày ghi sổ và mã bút toán, đều tăng dần. Chỉ sửa SQL trong \`query\`. Learn in \`?\` cho NULL và \`NO ROWS\` khi không có kết quả.",
    ),
    p("## Sample output", "## Kết quả mẫu"),
    p(output, output),
    p(
      "For A, entry 31 follows 14 even though 14 is not flagged. Pending entry 20 contributes nothing. A's entry 50 follows 31 and reduces the known running change to 140,000 VND. For B, the first flagged entry has no prior posted row and no recorded change. After entry 48, the known change is zero, but there is still one missing change; the account's full change is not known.",
      "Ở tài khoản A, bút toán 31 đứng sau 14 dù 14 không được đánh dấu. Bút toán 20 đang chờ nên không được tính. Bút toán 50 đứng sau 31 và làm tổng biến động đã biết giảm còn 140.000 đồng. Ở tài khoản B, dòng được đánh dấu đầu tiên chưa có bút toán đã ghi sổ liền trước, cũng chưa có biến động nào được ghi số tiền. Đến bút toán 48, tổng phần đã biết bằng 0 nhưng vẫn thiếu một khoản, nên chưa biết tổng biến động đầy đủ của tài khoản.",
    ),
    p(
      `Learn runs this query in SQLite. The [PostgreSQL starter](${sqlMaterials}/ledger-window-starter-${locale}.sql) includes all visible data. In a separate practice database, run from BEGIN through the last SELECT to see the report, then run ROLLBACK in the same tab. Use the browser's Check button to test other ledgers as well.`,
      `Learn chạy truy vấn bằng SQLite. [Tệp khởi đầu cho PostgreSQL](${sqlMaterials}/ledger-window-starter-${locale}.sql) đã có đủ dữ liệu mẫu. Trong cơ sở dữ liệu thực hành riêng, chạy từ BEGIN đến hết SELECT cuối để xem báo cáo, rồi chạy ROLLBACK trong cùng cửa sổ. Dùng nút kiểm tra trên Learn để thử thêm các bộ dữ liệu khác.`,
    ),
    p("::reading-answer", "::reading-answer"),
    p(
      `[Worked SQL file](${sqlMaterials}/ledger-window-solution-${locale}.sql). Filter to posted entries before the window functions. Use LAG(entry_id) with the full sequence and an explicit ROWS frame for cumulative metrics. Apply the review flag after measuring history. Count missing changes as the difference between all frame rows and frame rows with a recorded change.`,
      `[Tệp lời giải](${sqlMaterials}/ledger-window-solution-${locale}.sql). Lọc lấy bút toán đã ghi sổ trước khi dùng hàm cửa sổ. Dùng LAG(entry_id) với đủ cột sắp xếp và chỉ rõ phạm vi ROWS cho chỉ tiêu lũy kế. Chỉ lọc cờ rà soát sau khi đã tính theo lịch sử. Số khoản thiếu bằng tổng số dòng trong phạm vi tính trừ số dòng có ghi số tiền.`,
    ),
    p("::end-reading-answer", "::end-reading-answer"),
  ]
    .map((pair) => pair[lang])
    .join("\n\n");
}

export const sqlWindowLab = {
  key: "audit-running-entries",
  title: "Trace flagged entries through a running ledger",
  titleVi: "Lần theo bút toán cần rà soát trong sổ giao dịch",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  initialCode: windowHarness(windowStarter),
  completionTests: windowSamples.map(({ rows, expected }) => ({
    input: JSON.stringify(rows) + "\n",
    expectedOutput: expected.join("\n") || "NO ROWS",
  })),
  content: labBody(0),
  contentVi: labBody(1),
};

export function windowDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const note = (en: string, vi: string) => "-- " + p(en, vi)[lang];
  return [
    note(
      "1. Create a temporary ledger in a separate PostgreSQL practice database.",
      "1. Tạo sổ giao dịch tạm trong cơ sở dữ liệu PostgreSQL thực hành riêng.",
    ),
    "BEGIN;",
    windowSchema,
    note(
      "2. Load the visible sample. In this exercise, IDs break ties within a booking date.",
      "2. Nạp dữ liệu mẫu. Trong bài này, các bút toán cùng ngày được xếp theo mã.",
    ),
    ...windowInserts(windowSampleInput),
    mode === "starter"
      ? note(
          "3. Replace this query with a history calculation and a separate display filter.",
          "3. Sửa truy vấn để tính theo lịch sử rồi mới lọc các dòng cần hiển thị.",
        )
      : note(
          "3. Use the posted history first, then show only the flagged rows.",
          "3. Tính trên lịch sử đã ghi sổ trước, rồi chỉ hiển thị dòng có cờ rà soát.",
        ),
    mode === "starter" ? windowStarter : windowReference,
    note(
      "4. Compare the five rows. Learn prints ? for NULL.",
      "4. Đối chiếu năm dòng. Learn in ? cho NULL.",
    ),
    ...expected.map((row) => "-- " + row),
    "ROLLBACK;\n",
  ].join("\n\n");
}
