import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type Payment = readonly [
  id: number,
  region: string,
  channel: string,
  status: "posted" | "pending" | "void",
  amount: number | null,
];
type Sample = {
  rows: readonly Payment[];
  expected: readonly string[];
};

export const aggregateSchema = `CREATE TEMP TABLE quality_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    region TEXT NOT NULL,
    channel TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);`;

export const aggregateStarter = `SELECT region, channel, COUNT(*) AS posted_count,
       0 AS recorded_count, 0 AS zero_count,
       NULL AS known_total_vnd, 0 AS coverage_bp
FROM quality_payments
GROUP BY region, channel
ORDER BY region, channel;`;

export const aggregateReference = `SELECT region, channel, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       COUNT(CASE WHEN amount_vnd = 0 THEN 1 END) AS zero_count,
       SUM(amount_vnd) AS known_total_vnd,
       CAST(COUNT(amount_vnd) * 10000 / COUNT(*) AS INTEGER) AS coverage_bp
FROM quality_payments
WHERE status = 'posted'
GROUP BY region, channel
HAVING COUNT(*) >= 3
ORDER BY region, channel;`;

export const aggregateSamples: readonly Sample[] = [
  {
    rows: [
      [1, "N", "card", "posted", 240000],
      [2, "N", "card", "posted", 240000],
      [3, "N", "card", "posted", null],
      [4, "N", "card", "pending", 500000],
      [5, "N", "wire", "posted", 0],
      [6, "N", "wire", "posted", 90000],
      [7, "N", "wire", "posted", null],
      [8, "N", "wire", "posted", 0],
      [9, "S", "card", "posted", null],
      [10, "S", "card", "posted", null],
      [11, "S", "card", "posted", null],
      [12, "S", "wire", "posted", 120000],
      [13, "S", "wire", "posted", 60000],
      [14, "S", "wire", "void", 30000],
    ],
    expected: [
      "N,card,3,2,0,480000,6666",
      "N,wire,4,3,2,90000,7500",
      "S,card,3,0,0,?,0",
    ],
  },
  {
    rows: [
      [1, "E", "cash", "posted", 0],
      [2, "E", "cash", "posted", 0],
      [3, "E", "cash", "posted", 0],
      [4, "E", "wire", "posted", null],
      [5, "E", "wire", "posted", null],
      [6, "E", "wire", "pending", 23000],
      [7, "E", "wire", "pending", 57000],
      [8, "W", "cash", "posted", 20000],
      [9, "W", "cash", "posted", null],
      [10, "W", "cash", "posted", null],
      [11, "W", "cash", "void", 0],
    ],
    expected: ["E,cash,3,3,3,0,10000", "W,cash,3,1,0,20000,3333"],
  },
  {
    rows: [
      [1, "S", "pos", "posted", 2000000000],
      [2, "S", "pos", "posted", 2000000000],
      [3, "S", "pos", "posted", null],
      [4, "S", "pos", "posted", null],
      [5, "S", "pos", "posted", 0],
      [6, "S", "pos", "posted", 150],
      [7, "S", "pos", "posted", null],
    ],
    expected: ["S,pos,7,4,1,4000000150,5714"],
  },
  {
    rows: [
      [1, "N", "cash", "pending", 0],
      [2, "N", "cash", "pending", null],
      [3, "N", "cash", "void", 5000],
    ],
    expected: [],
  },
  { rows: [], expected: [] },
];

const sample = aggregateSamples[0]!;
const sampleOutput =
  "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60";
const literal = (value: Payment[number]) =>
  value === null
    ? "NULL"
    : typeof value === "number"
      ? String(value)
      : "'" + value.replaceAll("'", "''") + "'";

export function aggregateInsert(rows: Sample["rows"]) {
  if (!rows.length) return [];
  return [
    "INSERT INTO quality_payments VALUES\n" +
      rows
        .map((row) => "    (" + row.map(literal).join(", ") + ")")
        .join(",\n") +
      ";",
  ];
}

export function aggregateHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
rows = json.loads(source or '${JSON.stringify(sample.rows)}')
with sqlite3.connect(":memory:") as db:
    db.executescript("""${aggregateSchema}""")
    db.executemany("INSERT INTO quality_payments VALUES (?, ?, ?, ?, ?)", rows)

    # Edit only this SQL query. / Chỉ sửa câu SQL này.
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

function labBody(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Report amount coverage by channel",
      "## Kiểm tra mức độ đầy đủ của số tiền theo kênh",
    ),
    p(
      "Each row of `quality_payments(payment_id, region, channel, status, amount_vnd)` is one payment. Its ID is unique. The status is `posted`, `pending`, or `void`. A recorded zero is valid; NULL means the amount has not been recorded. Amounts are whole VND.",
      "Mỗi dòng trong `quality_payments(payment_id, region, channel, status, amount_vnd)` là một giao dịch có mã riêng. Trạng thái có thể là đã ghi sổ (`posted`), đang chờ (`pending`) hoặc đã hủy (`void`). Số tiền tính bằng đồng. Số 0 là giá trị hợp lệ; NULL nghĩa là chưa ghi nhận số tiền.",
    ),
    p(
      "1. Keep only `posted` payments. Return one row for each `(region, channel)` with **at least three posted payments**, whether or not their amounts are known.\n2. Return seven columns in order: region, channel, posted count, count with a recorded amount, count with amount exactly zero, sum of recorded amounts, and amount coverage in basis points. Leave the sum NULL when all amounts are missing. Count equal amounts from different payment IDs separately.\n3. Compute coverage as recorded count multiplied by 10,000 and divided by posted count. Drop the fractional part rather than rounding up; 10,000 means 100%. Sort by region and channel, ascending.\n4. Edit only the SQL in `query`. A missing output value prints as `?`; an empty result prints `NO ROWS`. Use Run for the sample, then Check to test batches that differ from the example.",
      "1. Chỉ lấy giao dịch `posted`. Trả một dòng cho mỗi cặp `(region, channel)` có **ít nhất ba giao dịch đã ghi sổ**, tính cả giao dịch chưa ghi số tiền.\n2. Trả đúng thứ tự bảy cột: vùng, kênh, số giao dịch đã ghi sổ, số giao dịch có số tiền, số giao dịch có số tiền đúng bằng 0, tổng các số tiền đã ghi và tỷ lệ giao dịch có số tiền (tính bằng điểm cơ bản). Nếu cả nhóm đều chưa ghi số tiền, để tổng là NULL. Hai mã giao dịch khác nhau mà có cùng số tiền thì vẫn tính cả hai.\n3. Tính tỷ lệ bằng số giao dịch có số tiền nhân 10.000 rồi chia cho số giao dịch đã ghi sổ. Bỏ phần lẻ, không làm tròn lên; 10.000 điểm cơ bản nghĩa là 100%. Sắp theo vùng rồi theo kênh, đều tăng dần.\n4. Chỉ sửa phần SQL trong `query`. Trình chạy in `?` khi giá trị là NULL và `NO ROWS` khi không có dòng kết quả. Chạy thử với mẫu, rồi dùng nút kiểm tra để thử chương trình trên các bộ dữ liệu khác.",
    ),
    p("## Sample output", "## Kết quả mẫu"),
    p(sampleOutput, sampleOutput),
    p(
      "For N,card, two of three posted payments have an amount, for 6,666 basis points (66.66% after truncation). The pending payment changes neither the count nor the total. S,card meets the threshold but has no known amount; S,wire falls below the threshold even though it has recorded amounts.",
      "N,card có hai giao dịch đã ghi số tiền trong ba giao dịch đã ghi sổ: 6.666 điểm cơ bản (66,66% sau khi bỏ phần lẻ). Giao dịch đang chờ không làm thay đổi số đếm hay tổng. S,card đủ số giao dịch nhưng chưa có số tiền nào. S,wire có ghi số tiền nhưng chưa đủ ba giao dịch đã ghi sổ.",
    ),
    p(
      `Learn runs this SQL exercise in SQLite. To run it in PostgreSQL instead, open the [starter SQL file](${sqlMaterials}/payment-coverage-starter-${locale}.sql) in a separate practice database. Run from BEGIN through SELECT, compare the rows, then run ROLLBACK in the same tab. The file contains all the sample data.`,
      `Bài trên Learn dùng SQLite. Nếu muốn làm trên PostgreSQL, mở [tệp SQL khởi đầu](${sqlMaterials}/payment-coverage-starter-${locale}.sql) trong cơ sở dữ liệu thực hành riêng. Chạy từ BEGIN đến hết SELECT, đối chiếu các dòng, rồi chạy ROLLBACK trong cùng cửa sổ. Tệp đã chứa đủ dữ liệu mẫu.`,
    ),
    p("::reading-answer", "::reading-answer"),
    p(
      `[Worked SQL file](${sqlMaterials}/payment-coverage-solution-${locale}.sql). Use WHERE for posted status and HAVING COUNT(*) for the size of the resulting group. COUNT(amount_vnd) includes zero, while the conditional count includes only zero. Keep the SUM nullable and multiply before dividing so integer division doesn't turn partial coverage into zero.`,
      `[Tệp lời giải](${sqlMaterials}/payment-coverage-solution-${locale}.sql). Dùng WHERE để lọc trạng thái đã ghi sổ, rồi dùng HAVING COUNT(*) để kiểm số dòng trong nhóm. COUNT(amount_vnd) đếm mọi số tiền đã biết, kể cả 0; phép đếm kèm điều kiện chỉ đếm số 0. Giữ khả năng trả NULL của SUM và nhân trước khi chia để phép chia nguyên không biến tỷ lệ dưới 100% thành 0.`,
    ),
    p("::end-reading-answer", "::end-reading-answer"),
  ]
    .map((pair) => pair[lang])
    .join("\n\n");
}

export const sqlAggregateLab = {
  key: "report-amount-coverage",
  title: "Build a payment amount coverage report",
  titleVi: "Lập báo cáo về giao dịch có ghi số tiền",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 30,
  initialCode: aggregateHarness(aggregateStarter),
  completionTests: aggregateSamples.map(({ rows, expected }) => ({
    input: JSON.stringify(rows) + "\n",
    expectedOutput: expected.join("\n") || "NO ROWS",
  })),
  content: labBody(0),
  contentVi: labBody(1),
};

export function aggregateDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const note = (en: string, vi: string) => "-- " + p(en, vi)[lang];
  return [
    note(
      "1. Work in a separate PostgreSQL practice database.",
      "1. Dùng cơ sở dữ liệu PostgreSQL thực hành riêng.",
    ),
    "BEGIN;",
    aggregateSchema,
    note(
      "2. Load the visible sample. NULL and a recorded zero mean different things.",
      "2. Nạp dữ liệu mẫu. NULL khác với số tiền đã ghi bằng 0.",
    ),
    ...aggregateInsert(sample.rows),
    mode === "starter"
      ? note(
          "3. Replace the SELECT to meet the lesson's seven-column report specification.",
          "3. Sửa SELECT để đáp ứng yêu cầu báo cáo bảy cột trong bài.",
        )
      : note(
          "3. Filter rows, group by both keys, and report amount coverage.",
          "3. Lọc giao dịch, gộp theo cả vùng và kênh, rồi tính tỷ lệ có số tiền.",
        ),
    mode === "starter" ? aggregateStarter : aggregateReference,
    note(
      "4. Compare the three rows. Learn prints ? for NULL.",
      "4. Đối chiếu ba dòng. Trên Learn, dấu ? biểu thị NULL.",
    ),
    ...sample.expected.map((line) => "-- " + line),
    "ROLLBACK;\n",
  ].join("\n\n");
}
