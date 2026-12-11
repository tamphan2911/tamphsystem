import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type Branch = readonly [region: string, branch: string, name: string];
type Payment = readonly [
  id: number,
  region: string,
  branch: string,
  status: "posted" | "pending" | "void",
  amount: number | null,
];
type Example = {
  branches: readonly Branch[];
  payments: readonly Payment[];
  expected: readonly string[];
};

export const joinSchemas = [
  `CREATE TEMP TABLE branches (
    region TEXT NOT NULL,
    branch_code TEXT NOT NULL,
    branch_name TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);`,
  `CREATE TEMP TABLE branch_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    region TEXT NOT NULL,
    branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES branches (region, branch_code)
);`,
] as const;

export const joinStarter = `SELECT region, branch_code,
       0 AS posted_count, 0 AS amounts_recorded, NULL AS known_total_vnd
FROM branches
ORDER BY region, branch_code;`;

export const joinReference = `SELECT b.region, b.branch_code,
       COUNT(p.payment_id) AS posted_count,
       COUNT(p.amount_vnd) AS amounts_recorded,
       SUM(p.amount_vnd) AS known_total_vnd
FROM branches AS b
LEFT JOIN branch_payments AS p
  ON p.region = b.region
 AND p.branch_code = b.branch_code
 AND p.status = 'posted'
GROUP BY b.region, b.branch_code
ORDER BY b.region, b.branch_code;`;

export const joinSamples: readonly Example[] = [
  {
    branches: [
      ["S", "01", "Harbor"],
      ["N", "02", "Market"],
      ["N", "01", "Bridge"],
      ["S", "02", "Park"],
      ["S", "03", "Depot"],
    ],
    payments: [
      [1, "N", "01", "posted", 120000],
      [2, "N", "01", "posted", null],
      [3, "S", "01", "posted", 76000],
      [4, "S", "01", "void", 10000],
      [5, "N", "02", "pending", 80000],
      [6, "S", "02", "posted", 0],
      [7, "N", "01", "posted", 120000],
    ],
    expected: [
      "N,01,3,2,240000",
      "N,02,0,0,?",
      "S,01,1,1,76000",
      "S,02,1,1,0",
      "S,03,0,0,?",
    ],
  },
  {
    branches: [
      ["X", "11", "Main"],
      ["X", "03", "Main"],
      ["Y", "03", "Main"],
      ["Z", "11", "Yard"],
    ],
    payments: [
      [1, "X", "11", "posted", null],
      [2, "X", "11", "posted", null],
      [3, "Y", "03", "void", 100],
      [4, "Z", "11", "posted", 25],
      [5, "Z", "11", "pending", 300],
    ],
    expected: ["X,03,0,0,?", "X,11,2,0,?", "Y,03,0,0,?", "Z,11,1,1,25"],
  },
  {
    branches: [
      ["A", "10", "One"],
      ["B", "10", "Two"],
      ["B", "20", "Three"],
    ],
    payments: [],
    expected: ["A,10,0,0,?", "B,10,0,0,?", "B,20,0,0,?"],
  },
  {
    branches: [
      ["C", "01", "Branch"],
      ["C", "02", "Branch"],
    ],
    payments: [
      [2, "C", "02", "posted", 7],
      [1, "C", "01", "posted", 8],
      [3, "C", "02", "posted", 7],
    ],
    expected: ["C,01,1,1,8", "C,02,2,2,14"],
  },
  { branches: [], payments: [], expected: [] },
];

const sample = joinSamples[0]!;
type SqlValue = string | number | null;
const literal = (value: SqlValue) =>
  value === null
    ? "NULL"
    : typeof value === "number"
      ? String(value)
      : "'" + value.replaceAll("'", "''") + "'";

export function joinInserts({
  branches,
  payments,
}: Pick<Example, "branches" | "payments">) {
  const insert = (table: string, rows: readonly (readonly SqlValue[])[]) =>
    rows.length
      ? [
          "INSERT INTO " +
            table +
            " VALUES\n" +
            rows
              .map((row) => "    (" + row.map(literal).join(", ") + ")")
              .join(",\n") +
            ";",
        ]
      : [];
  return [
    ...insert("branches", branches),
    ...insert("branch_payments", payments),
  ];
}

export const joinInputs = {
  branches: sample.branches,
  payments: sample.payments,
};

export function joinHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
data = json.loads(source or '${JSON.stringify(joinInputs)}')
with sqlite3.connect(":memory:") as db:
    db.execute("PRAGMA foreign_keys = ON")
    db.executescript("""${joinSchemas.join("\n")}""")
    db.executemany("INSERT INTO branches VALUES (?, ?, ?)", data["branches"])
    db.executemany("INSERT INTO branch_payments VALUES (?, ?, ?, ?, ?)", data["payments"])

    # Edit only this SQL query. / Chỉ sửa câu SQL này.
    query = """
${query}
"""
    rows = db.execute(query).fetchall()
    if not rows:
        print("NO ROWS")
    for row in rows:
        print(",".join("?" if value is None else str(value) for value in row))
`;
}

function content(lang: 0 | 1) {
  const vi = lang === 1;
  const locale = vi ? "vi" : "en";
  return [
    vi ? "## Lập báo cáo theo chi nhánh" : "## Build a branch report",
    vi
      ? "Mỗi dòng của `branches(region, branch_code, branch_name)` là một chi nhánh. Hai vùng có thể dùng cùng mã chi nhánh. Mỗi dòng của `branch_payments(payment_id, region, branch_code, status, amount_vnd)` là một giao dịch. `status` là đã ghi sổ (`posted`), đang chờ (`pending`) hoặc đã hủy (`void`); số tiền tính bằng đồng, có thể bằng 0 hoặc chưa biết (NULL)."
      : "Each row of `branches(region, branch_code, branch_name)` is one branch. Two regions may reuse the same branch code. Each row of `branch_payments(payment_id, region, branch_code, status, amount_vnd)` is one payment. The status is `posted`, `pending`, or `void`. The amount in VND may be zero or unknown (NULL).",
    vi
      ? "1. Trả một dòng cho **mỗi chi nhánh trong danh mục**, kể cả khi không có giao dịch đã ghi sổ.\n2. Trả đúng năm cột: vùng, mã chi nhánh, số giao dịch đã ghi sổ, số giao dịch đã ghi sổ có số tiền, và tổng số tiền đã biết của các giao dịch đã ghi sổ. Nếu không có số tiền nào đã biết, trả NULL ở cột tổng. Hai giao dịch khác mã nhưng cùng số tiền vẫn được cộng riêng.\n3. Sắp theo vùng rồi mã chi nhánh tăng dần. Chỉ sửa SQL trong biến `query`. Trình chạy in `?` cho NULL và `NO ROWS` khi danh mục rỗng."
      : "1. Return one row for **each branch in the directory**, even if it has no posted payments.\n2. Return exactly five columns: region, branch code, posted payment count, posted payments with a known amount, and the sum of known posted amounts. The sum is NULL if there are no known amounts. Include both amounts when two distinct payments have the same value.\n3. Sort by region and then branch code, ascending. Edit only the SQL inside `query`. The harness prints `?` for NULL and `NO ROWS` for an empty directory.",
    vi ? "## Kết quả mẫu" : "## Sample output",
    "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60",
    vi
      ? "N,01 có ba giao dịch đã ghi sổ. Hai giao dịch có cùng số tiền 120.000 đồng; giao dịch còn lại thiếu tiền. N,02 chỉ có giao dịch đang chờ. S,02 có một giao dịch với số tiền đã biết bằng 0; S,03 chưa có giao dịch nào."
      : "N,01 has three posted payments. Two are for 120,000 VND each; one has no recorded amount. N,02 has only a pending payment. S,02 has one known zero; S,03 has no payments.",
    vi
      ? `Learn chạy câu truy vấn bằng SQLite. Tải [tệp SQL khởi đầu](${sqlMaterials}/branch-join-starter-${locale}.sql) để làm trên PostgreSQL trong cơ sở dữ liệu thực hành. Chọn từ BEGIN tới hết SELECT để xem kết quả, rồi chạy ROLLBACK trong cùng cửa sổ. Tệp đã chứa cả hai bảng mẫu; không cần dữ liệu ở bài trước.`
      : `Learn runs the query in SQLite. The [starter SQL file](${sqlMaterials}/branch-join-starter-${locale}.sql) runs against a separate PostgreSQL practice database. Select from BEGIN through SELECT to inspect the output, then run ROLLBACK in the same tab. Both sample tables are embedded; no earlier files are required.`,
    "::reading-answer",
    vi
      ? `[Tệp lời giải](${sqlMaterials}/branch-join-solution-${locale}.sql). So khớp cả vùng lẫn mã chi nhánh. Đặt điều kiện posted trong ON để giữ chi nhánh không có dòng phù hợp. Đếm mã giao dịch, không đếm dòng bù NULL do LEFT JOIN tạo ra.`
      : `[Worked SQL file](${sqlMaterials}/branch-join-solution-${locale}.sql). Match both parts of the branch key. Put the posted condition in ON to keep unmatched branches. Count payment IDs rather than the NULL-extended row created by the left join.`,
    "::end-reading-answer",
  ].join("\n\n");
}

export const sqlJoinLab = {
  key: "report-all-branches",
  title: "Report posted payments without losing branches",
  titleVi: "Thống kê giao dịch đã ghi sổ mà không bỏ sót chi nhánh",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 30,
  initialCode: joinHarness(joinStarter),
  completionTests: joinSamples.map(({ branches, payments, expected }) => ({
    input: JSON.stringify({ branches, payments }) + "\n",
    expectedOutput: expected.join("\n") || "NO ROWS",
  })),
  content: content(0),
  contentVi: content(1),
};

export function joinDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const header = [
    p(
      "1. Create the temporary directory and payments table in a separate practice database.",
      "1. Tạo danh mục và bảng giao dịch tạm trong cơ sở dữ liệu thực hành riêng.",
    ),
    p(
      "2. Load the visible sample. Branch codes repeat across regions.",
      "2. Nạp dữ liệu mẫu. Mã chi nhánh có thể lặp giữa các vùng.",
    ),
    mode === "starter"
      ? p(
          "3. Replace this SELECT to meet the reporting requirements.",
          "3. Sửa SELECT để đáp ứng yêu cầu báo cáo.",
        )
      : p(
          "3. Join on the complete key, filter eligible matches in ON, and group by the branch.",
          "3. Nối theo khóa đầy đủ, lọc dòng đủ điều kiện trong ON, rồi gộp theo chi nhánh.",
        ),
    p(
      "4. Compare the five lines; ? represents NULL in Learn.",
      "4. Đối chiếu năm dòng; trong Learn, ? biểu thị NULL.",
    ),
  ].map((heading) => "-- " + heading[lang]);
  return [
    header[0],
    "BEGIN;",
    ...joinSchemas,
    header[1],
    ...joinInserts(joinInputs),
    header[2],
    mode === "starter" ? joinStarter : joinReference,
    header[3],
    ...sample.expected.map((line) => "-- " + line),
    "ROLLBACK;\n",
  ].join("\n\n");
}
