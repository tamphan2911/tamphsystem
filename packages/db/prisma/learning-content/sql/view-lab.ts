import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type Row = readonly [
  number,
  string,
  string,
  "posted" | "pending" | "void",
  number | null,
];
type Batch = {
  rows: readonly Row[];
  added: readonly Row[];
  expected: readonly string[];
};

export const reportSchema = `CREATE TEMP TABLE settlement_entries (
    entry_id INT PRIMARY KEY NOT NULL,
    branch_code TEXT NOT NULL,
    posted_on DATE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);`;

export const viewStarter = `CREATE TEMP VIEW daily_settlement AS
SELECT branch_code, posted_on,
       0 AS posted_count, 0 AS recorded_count, NULL AS known_total_vnd
FROM settlement_entries;`;

export const viewReference = `CREATE TEMP VIEW daily_settlement AS
SELECT branch_code, posted_on, COUNT(*) AS posted_count,
       COUNT(amount_vnd) AS recorded_count,
       SUM(amount_vnd) AS known_total_vnd
FROM settlement_entries
WHERE status = 'posted'
GROUP BY branch_code, posted_on;`;

export const readSettlementView = `SELECT branch_code, posted_on, posted_count, recorded_count, known_total_vnd
FROM daily_settlement
ORDER BY branch_code, posted_on;`;

export const viewSamples: readonly Batch[] = [
  {
    rows: [
      [1, "B01", "2024-06-03", "posted", 73000],
      [2, "B01", "2024-06-03", "posted", null],
      [3, "B01", "2024-06-03", "pending", 50000],
      [4, "B01", "2024-06-04", "posted", 0],
      [5, "B02", "2024-06-03", "void", 20000],
      [6, "B02", "2024-06-04", "posted", null],
    ],
    added: [
      [7, "B01", "2024-06-03", "posted", 73000],
      [8, "B02", "2024-06-03", "posted", 120000],
    ],
    expected: [
      "B01,2024-06-03,2,1,73000",
      "B01,2024-06-04,1,1,0",
      "B02,2024-06-04,1,0,?",
      "AFTER INSERT",
      "B01,2024-06-03,3,2,146000",
      "B01,2024-06-04,1,1,0",
      "B02,2024-06-03,1,1,120000",
      "B02,2024-06-04,1,0,?",
    ],
  },
  {
    rows: [
      [11, "E", "2025-08-10", "posted", 1800000000],
      [12, "E", "2025-08-10", "posted", 1800000000],
      [13, "W", "2025-08-10", "posted", 10],
      [14, "W", "2025-08-11", "pending", 10],
    ],
    added: [
      [15, "E", "2025-08-11", "posted", null],
      [16, "E", "2025-08-11", "void", 9],
    ],
    expected: [
      "E,2025-08-10,2,2,3600000000",
      "W,2025-08-10,1,1,10",
      "AFTER INSERT",
      "E,2025-08-10,2,2,3600000000",
      "E,2025-08-11,1,0,?",
      "W,2025-08-10,1,1,10",
    ],
  },
  {
    rows: [[31, "J", "2024-02-29", "pending", 7]],
    added: [
      [32, "J", "2024-02-29", "posted", null],
      [33, "J", "2024-02-29", "posted", 0],
      [34, "K", "2024-03-01", "posted", null],
    ],
    expected: [
      "NO ROWS",
      "AFTER INSERT",
      "J,2024-02-29,2,1,0",
      "K,2024-03-01,1,0,?",
    ],
  },
  {
    rows: [
      [1, "X", "2025-01-01", "posted", null],
      [2, "X", "2025-01-01", "posted", null],
    ],
    added: [
      [3, "X", "2025-01-01", "posted", 3],
      [4, "Y", "2025-01-01", "posted", 3],
    ],
    expected: [
      "X,2025-01-01,2,0,?",
      "AFTER INSERT",
      "X,2025-01-01,3,1,3",
      "Y,2025-01-01,1,1,3",
    ],
  },
  { rows: [], added: [], expected: ["NO ROWS", "AFTER INSERT", "NO ROWS"] },
];

const sample = viewSamples[0]!;
const input = ({ rows, added }: Batch) => ({ rows, added });
export const viewSampleInput = input(sample);

export function viewHarness(ddl: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
batch = json.loads(source or '${JSON.stringify(viewSampleInput)}')
insert_sql = "INSERT INTO settlement_entries VALUES (?, ?, ?, ?, ?)"
with sqlite3.connect(":memory:") as db:
    db.executescript("""${reportSchema}""")
    db.executemany(insert_sql, batch["rows"])

    # Edit only this statement. / Chỉ sửa câu lệnh trong chuỗi này.
    ddl = """
${ddl}
"""
    db.execute(ddl)
    if db.execute("SELECT type FROM sqlite_temp_master WHERE name = 'daily_settlement'").fetchone() != ("view",):
        raise ValueError("Create a temporary view named daily_settlement.")

    for stage in ("before", "after"):
        if stage == "after":
            print("AFTER INSERT")
            db.executemany(insert_sql, batch["added"])
        result = db.execute("""${readSettlementView}""").fetchall()
        if not result:
            print("NO ROWS")
        for row in result:
            print(",".join("?" if value is None else str(value) for value in row))
`;
}

const literal = (v: Row[number]) =>
  v === null
    ? "NULL"
    : typeof v === "number"
      ? String(v)
      : "'" + v.replaceAll("'", "''") + "'";
export function settlementInserts(rows: Batch["rows"]) {
  return rows.length
    ? [
        "INSERT INTO settlement_entries VALUES\n" +
          rows
            .map((r) => "    (" + r.map(literal).join(", ") + ")")
            .join(",\n") +
          ";",
      ]
    : [];
}

const sampleOutput =
  "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60";
function labBody(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Create a reusable settlement report",
      "## Tạo báo cáo đối soát có thể dùng lại",
    ),
    p(
      "Each row in \`settlement_entries(entry_id, branch_code, posted_on, status, amount_vnd)\` is one settlement entry. Build a temporary view named \`daily_settlement\`. Show one row per branch and calendar date with at least one posted entry. Ignore pending and void entries. Dates are already the local posting dates; no timezone conversion is required here.",
      "Mỗi dòng trong \`settlement_entries(entry_id, branch_code, posted_on, status, amount_vnd)\` là một bút toán đối soát. Tạo khung nhìn tạm tên \`daily_settlement\`. Trả một dòng cho mỗi cặp chi nhánh và ngày có ít nhất một bút toán đã ghi sổ. Không lấy dòng đang chờ hay đã hủy. Cột ngày đã là ngày ghi sổ theo lịch địa phương, nên không cần đổi múi giờ trong bài này.",
    ),
    p(
      "1. Use these exact column names: \`branch_code\`, \`posted_on\`, \`posted_count\` (all posted entries), \`recorded_count\` (entries with known amounts), and \`known_total_vnd\` (sum of the known amounts). If every eligible amount is missing, leave the total NULL. Equal amounts on different entries both count.\n2. Change only \`ddl\`, keeping one CREATE TEMP VIEW statement. The harness queries the view sorted by branch and date, adds more entries, and queries the same view again. You do not need to edit the runner or rebuild the view after the insert.\n3. Use Run for the sample and Check for additional batches. \`?\` represents NULL and \`NO ROWS\` indicates an empty result.",
      "1. Đặt đúng tên các cột: \`branch_code\`, \`posted_on\`, \`posted_count\` (mọi bút toán đã ghi sổ), \`recorded_count\` (số bút toán có ghi số tiền) và \`known_total_vnd\` (tổng các số tiền đã biết). Nếu nhóm nào chưa ghi số tiền cho bất kỳ bút toán nào, để tổng là NULL. Hai bút toán khác mã nhưng có cùng số tiền vẫn tính cả hai.\n2. Chỉ sửa \`ddl\`, giữ đúng một câu CREATE TEMP VIEW. Trình chạy đọc khung nhìn theo thứ tự chi nhánh rồi ngày, thêm bút toán mới, sau đó đọc lại cùng khung nhìn. Không cần sửa trình chạy hay tạo lại khung nhìn sau khi thêm dữ liệu.\n3. Chạy thử với mẫu rồi dùng nút kiểm tra để thử các bộ dữ liệu khác. \`?\` là NULL, còn \`NO ROWS\` nghĩa là kết quả rỗng.",
    ),
    p("## Sample output", "## Kết quả mẫu"),
    p(sampleOutput, sampleOutput),
    p(
      "Before the insert, B01 on June 3 has two posted entries, but only one recorded amount. After the insert, an additional 73,000 VND entry counts separately and B02 gains a new day. B02 on June 4 still has an unknown total, unlike B01 on June 4, where zero is recorded.",
      "Trước khi thêm dữ liệu, B01 ngày 3/6 có hai bút toán đã ghi sổ nhưng chỉ một khoản có số tiền. Sau khi thêm, bút toán 73.000 đồng mới vẫn được tính riêng và B02 có thêm một ngày báo cáo. B02 ngày 4/6 vẫn chưa biết tổng, khác với B01 cùng ngày có ghi số tiền bằng 0.",
    ),
    p(
      `The browser runs SQLite. Use the [PostgreSQL starter](${sqlMaterials}/daily-settlement-starter-${locale}.sql) in a separate practice database to run the same workflow on PostgreSQL. Run each numbered block in order, inspect both SELECT results, and end with ROLLBACK. The sample data are embedded.`,
      `Trình duyệt dùng SQLite. Dùng [tệp khởi đầu cho PostgreSQL](${sqlMaterials}/daily-settlement-starter-${locale}.sql) trong cơ sở dữ liệu thực hành riêng để thử cùng quy trình. Chạy từng khối theo số thứ tự, kiểm tra hai kết quả SELECT rồi kết thúc bằng ROLLBACK. Tệp đã có sẵn dữ liệu mẫu.`,
    ),
    p("::reading-answer", "::reading-answer"),
    p(
      `[Worked SQL file](${sqlMaterials}/daily-settlement-solution-${locale}.sql). Put the status filter and both grouping keys in the view definition. COUNT(*) and COUNT(amount_vnd) measure different populations. Reading a regular view again executes its definition against the rows visible to the new statement; no refresh step is needed here.`,
      `[Tệp lời giải](${sqlMaterials}/daily-settlement-solution-${locale}.sql). Đặt điều kiện trạng thái và cả hai cột dùng để gộp nhóm trong định nghĩa khung nhìn. COUNT(*) và COUNT(amount_vnd) đếm hai tập khác nhau. Khi đọc lại khung nhìn thường, hệ quản trị dùng truy vấn đã lưu trên dữ liệu mà câu lệnh mới nhìn thấy. Bài này không cần bước làm mới.`,
    ),
    p("::end-reading-answer", "::end-reading-answer"),
  ]
    .map((pair) => pair[lang])
    .join("\n\n");
}

export const sqlViewLab = {
  key: "build-daily-settlement-view",
  title: "Build and verify a daily settlement view",
  titleVi: "Tạo và kiểm tra khung nhìn đối soát theo ngày",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 30,
  initialCode: viewHarness(viewStarter),
  completionTests: viewSamples.map((batch) => ({
    input: JSON.stringify(input(batch)) + "\n",
    expectedOutput: batch.expected.join("\n"),
  })),
  content: labBody(0),
  contentVi: labBody(1),
};

export function viewDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const note = (en: string, vi: string) => "-- " + p(en, vi)[lang];
  return [
    note(
      "1. Start in a separate PostgreSQL practice database and load the sample.",
      "1. Mở cơ sở dữ liệu PostgreSQL thực hành riêng và nạp dữ liệu mẫu.",
    ),
    "BEGIN;",
    reportSchema,
    ...settlementInserts(sample.rows),
    mode === "starter"
      ? note(
          "2. Replace the view definition and read it.",
          "2. Sửa định nghĩa khung nhìn rồi đọc kết quả.",
        )
      : note(
          "2. Create and read the verified report view.",
          "2. Tạo và đọc khung nhìn báo cáo đã kiểm tra.",
        ),
    mode === "starter" ? viewStarter : viewReference,
    readSettlementView,
    note(
      "3. Insert two new rows and read the same view again.",
      "3. Thêm hai dòng mới rồi đọc lại cùng khung nhìn.",
    ),
    ...settlementInserts(sample.added),
    readSettlementView,
    note(
      "4. Undo the practice setup in the same session.",
      "4. Hủy các thay đổi thực hành trong cùng phiên.",
    ),
    "ROLLBACK;\n",
  ].join("\n\n");
}
