import { p } from "../textbook-path/model";

type Source = {
  branches: readonly (readonly [string, string])[];
  ledger: readonly (readonly [
    number,
    string,
    string,
    string,
    string | null,
    number | null,
  ])[];
  bank: readonly (readonly [string, string, string, number, number])[];
};

export const calibration: Source = {
  branches: [
    ["N", "01"],
    ["S", "01"],
  ],
  ledger: [
    [1, "N", "01", "posted", "2024-01-31T17:00:00Z", 0],
    [2, "N", "01", "posted", "2024-02-02T10:00:00Z", null],
    [3, "S", "01", "posted", "2024-02-01T10:00:00Z", 50000],
    [4, "S", "01", "posted", null, 20000],
    [5, "S", "01", "pending", "2024-02-01T10:00:00Z", 70000],
    [6, "N", "01", "posted", "2024-02-29T17:00:00Z", 5000],
  ],
  bank: [
    ["N", "01", "2024-02-01", 1, 0],
    ["N", "01", "2024-02-03", 1, 12000],
    ["S", "01", "2024-02-01", 1, 51000],
  ],
};

export const projectBatch: Source = {
  branches: [
    ["N", "01"],
    ["N", "03"],
    ["S", "01"],
    ["S", "02"],
    ["C", "05"],
  ],
  ledger: [
    [112, "N", "01", "posted", "2024-02-01T01:00:00Z", 50000],
    [104, "N", "01", "posted", "2024-01-31T17:00:00Z", 50000],
    [103, "N", "01", "posted", "2024-01-31T16:59:59.999999Z", 26000],
    [115, "N", "01", "pending", "2024-02-01T09:30:00Z", 25000],
    [130, "N", "03", "posted", "2024-02-12T13:00:00Z", 130000],
    [131, "N", "03", "posted", "2024-02-12T16:00:00Z", null],
    [132, "N", "03", "void", "2024-02-12T16:00:00Z", 1000],
    [140, "N", "03", "posted", null, 70000],
    [150, "S", "01", "posted", "2024-02-01T03:00:00Z", 90000],
    [151, "S", "01", "posted", "2024-02-01T08:00:00Z", 20000],
    [153, "S", "01", "posted", "2024-02-29T16:59:59.999999Z", 0],
    [154, "S", "01", "posted", "2024-02-29T17:00:00Z", 100000],
    [155, "S", "01", "pending", null, 15000],
    [160, "S", "02", "posted", "2024-02-25T12:00:00Z", null],
    [161, "S", "02", "posted", "2024-02-26T03:00:00Z", 22000],
    [170, "C", "05", "posted", "2024-02-14T14:00:00Z", 40000],
    [171, "C", "05", "posted", "2024-02-14T15:00:00Z", 60000],
  ],
  bank: [
    ["N", "01", "2024-01-31", 1, 26000],
    ["N", "01", "2024-02-01", 2, 100000],
    ["N", "03", "2024-02-12", 2, 160000],
    ["S", "01", "2024-02-01", 2, 114000],
    ["S", "01", "2024-02-29", 1, 0],
    ["S", "01", "2024-03-01", 1, 100000],
    ["S", "02", "2024-02-25", 1, 25000],
    ["S", "02", "2024-02-28", 1, 18000],
    ["C", "05", "2024-02-14", 1, 100000],
    ["C", "05", "2024-02-21", 1, 30000],
  ],
};

export const inputSchemas = [
  `CREATE TEMP TABLE close_branches (
    region TEXT NOT NULL, branch_code TEXT NOT NULL,
    PRIMARY KEY (region, branch_code)
);`,
  `CREATE TEMP TABLE close_ledger (
    entry_id INTEGER PRIMARY KEY, region TEXT NOT NULL, branch_code TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    posted_at TIMESTAMPTZ, amount_vnd INTEGER CHECK (amount_vnd >= 0),
    FOREIGN KEY (region, branch_code) REFERENCES close_branches
);`,
  `CREATE TEMP TABLE close_bank (
    region TEXT NOT NULL, branch_code TEXT NOT NULL, settled_on DATE NOT NULL,
    payment_count INTEGER NOT NULL CHECK (payment_count > 0),
    total_vnd BIGINT NOT NULL CHECK (total_vnd >= 0),
    PRIMARY KEY (region, branch_code, settled_on),
    FOREIGN KEY (region, branch_code) REFERENCES close_branches
);`,
] as const;

export function closeInserts(source: Source) {
  const literal = (v: number | string | null) =>
    v === null
      ? "NULL"
      : typeof v === "number"
        ? String(v)
        : "'" + v.replaceAll("'", "''") + "'";
  const insert = (
    table: string,
    rows: readonly (readonly (number | string | null)[])[],
  ) =>
    `INSERT INTO ${table} VALUES\n` +
    rows.map((row) => `    (${row.map(literal).join(", ")})`).join(",\n") +
    ";";
  return [
    insert("close_branches", source.branches),
    insert("close_ledger", source.ledger),
    insert("close_bank", source.bank),
  ];
}

export const sharedBounds = `CREATE TEMP VIEW close_period AS
SELECT DATE '2024-02-01' AS first_day, DATE '2024-03-01' AS next_day,
       TIMESTAMP '2024-02-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS start_at,
       TIMESTAMP '2024-03-01 00:00:00' AT TIME ZONE 'Asia/Ho_Chi_Minh' AS end_at;`;

export const reconcileSql = `CREATE TEMP VIEW close_report AS
WITH ledger_days AS (
    SELECT l.region, l.branch_code,
           (l.posted_at AT TIME ZONE 'Asia/Ho_Chi_Minh')::date AS business_day,
           COUNT(*) AS ledger_rows, COUNT(l.amount_vnd) AS known_rows,
           SUM(l.amount_vnd) AS ledger_vnd
    FROM close_ledger l CROSS JOIN close_period p
    WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at
    GROUP BY l.region, l.branch_code, business_day
), bank_days AS (
    SELECT b.region, b.branch_code, b.settled_on AS business_day,
           b.payment_count AS bank_rows, b.total_vnd AS bank_vnd
    FROM close_bank b CROSS JOIN close_period p
    WHERE b.settled_on >= p.first_day AND b.settled_on < p.next_day
)
SELECT region, branch_code, business_day,
       l.ledger_rows, l.known_rows, l.ledger_vnd, b.bank_rows, b.bank_vnd,
       CASE WHEN l.ledger_rows IS NULL THEN 'bank_only'
            WHEN b.bank_rows IS NULL THEN 'ledger_only'
            WHEN l.known_rows < l.ledger_rows THEN 'incomplete_amounts'
            WHEN l.ledger_rows <> b.bank_rows OR l.ledger_vnd <> b.bank_vnd THEN 'mismatch'
            ELSE 'matched' END AS result,
       CASE WHEN b.bank_rows IS NOT NULL AND l.ledger_rows = l.known_rows
            THEN b.bank_vnd - l.ledger_vnd END AS difference_vnd
FROM ledger_days l FULL OUTER JOIN bank_days b USING (region, branch_code, business_day);`;

export const closeRead = `SELECT * FROM close_report ORDER BY region, branch_code, business_day;`;
export const timeExceptions = `SELECT entry_id, region, branch_code
FROM close_ledger WHERE status = 'posted' AND posted_at IS NULL ORDER BY entry_id;`;

export const checkLedgerCoverage = `SELECT COUNT(*) FILTER (WHERE l.status = 'posted') AS total_posted,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND l.posted_at >= p.start_at AND l.posted_at < p.end_at) AS in_period,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND (l.posted_at < p.start_at OR l.posted_at >= p.end_at)) AS outside_period,
       COUNT(*) FILTER (WHERE l.status = 'posted' AND l.posted_at IS NULL) AS missing_time
FROM close_ledger l CROSS JOIN close_period p;`;

export function reconciliationDownload(
  kind: "calibration-starter" | "calibration-solution" | "project-starter",
  lang: 0 | 1,
) {
  const note = (en: string, vi: string) => "-- " + p(en, vi)[lang];
  const solution = kind === "calibration-solution";
  return [
    note(
      "1. Open a separate PostgreSQL practice database and use one Query Tool tab.",
      "1. Mở cơ sở dữ liệu PostgreSQL thực hành riêng và dùng cùng một cửa sổ Query Tool.",
    ),
    "BEGIN;",
    ...inputSchemas,
    ...closeInserts(kind === "project-starter" ? projectBatch : calibration),
    sharedBounds,
    note(
      "2. Verify source keys and inspect the February boundaries. The report uses Ho Chi Minh City time.",
      "2. Kiểm tra khóa nguồn và hai mốc tháng 2. Báo cáo dùng giờ Thành phố Hồ Chí Minh.",
    ),
    "SELECT * FROM close_period;",
    solution
      ? note(
          "3. Summarize each source before matching on region, branch, and day.",
          "3. Tổng hợp từng nguồn trước khi ghép theo vùng, chi nhánh và ngày.",
        )
      : note(
          "3. Replace the empty view with the report query required in the lesson.",
          "3. Thay khung nhìn rỗng bằng truy vấn báo cáo theo yêu cầu của bài.",
        ),
    solution
      ? reconcileSql
      : `CREATE TEMP VIEW close_report AS
SELECT region, branch_code, settled_on AS business_day,
       NULL::bigint AS ledger_rows, NULL::bigint AS known_rows, NULL::bigint AS ledger_vnd,
       payment_count AS bank_rows, total_vnd AS bank_vnd,
       NULL::text AS result, NULL::bigint AS difference_vnd
FROM close_bank WHERE FALSE;`,
    closeRead,
    solution
      ? note(
          "4. Reconcile the posted population and list missing posting times separately.",
          "4. Đối chiếu toàn bộ dòng đã ghi sổ và liệt kê riêng dòng thiếu thời điểm.",
        )
      : note(
          "4. Write the independent coverage and missing-time queries below, before ROLLBACK.",
          "4. Viết truy vấn kiểm độ bao phủ và truy vấn tìm thời điểm thiếu dưới đây, trước ROLLBACK.",
        ),
    ...(solution ? [checkLedgerCoverage, timeExceptions] : []),
    "ROLLBACK;\n",
  ].join("\n\n");
}
