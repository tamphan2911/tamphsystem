import { loadSqlite } from "../large-scale-data-analytics/sql-coding";
import { p } from "../textbook-path/model";
import { sqlMaterials } from "./model";

type Payment = readonly [
  id: number,
  postedAt: string | null,
  status: "posted" | "pending" | "void",
  amount: number | null,
];
type Batch = {
  month: string;
  zone: string;
  bounds: readonly [string, string];
  payments: readonly Payment[];
  expected: readonly string[];
};

export const periodSamples: readonly Batch[] = [
  {
    month: "2024-02-01",
    zone: "Asia/Ho_Chi_Minh",
    bounds: ["2024-01-31T17:00:00.000000Z", "2024-02-29T17:00:00.000000Z"],
    payments: [
      [30, "2024-01-31T16:59:59.999999Z", "posted", 30000],
      [25, "2024-01-31T17:00:00.000000Z", "posted", 60000],
      [7, "2024-01-31T17:00:00.000000Z", "posted", null],
      [4, "2024-02-12T09:05:00.000000Z", "posted", 120000],
      [8, "2024-02-29T16:59:59.999999Z", "posted", 0],
      [12, "2024-02-29T17:00:00.000000Z", "posted", 200000],
      [13, "2024-02-29T17:00:00.000001Z", "posted", 300000],
      [15, "2024-02-15T05:30:00.000000Z", "pending", 54000],
      [16, null, "posted", 17000],
    ],
    expected: ["7,?", "25,60000", "4,120000", "8,0"],
  },
  {
    month: "2024-03-01",
    zone: "America/New_York",
    bounds: ["2024-03-01T05:00:00.000000Z", "2024-04-01T04:00:00.000000Z"],
    payments: [
      [1, "2024-03-01T00:30:00.000000Z", "posted", 1000],
      [2, "2024-03-01T05:00:00.000000Z", "posted", 2000],
      [3, "2024-04-01T03:59:59.999999Z", "posted", 3000],
      [4, "2024-04-01T04:00:00.000000Z", "posted", 4000],
      [5, "2024-03-15T05:00:00.000000Z", "void", 5000],
    ],
    expected: ["2,2000", "3,3000"],
  },
  {
    month: "2024-11-01",
    zone: "America/New_York",
    bounds: ["2024-11-01T04:00:00.000000Z", "2024-12-01T05:00:00.000000Z"],
    payments: [
      [18, "2024-11-03T06:30:00.000000Z", "posted", 18000],
      [20, "2024-11-03T05:30:00.000000Z", "posted", 20000],
      [5, "2024-12-01T04:59:59.999999Z", "posted", 5000],
      [1, "2024-12-01T05:00:00.000000Z", "posted", 1000],
    ],
    expected: ["20,20000", "18,18000", "5,5000"],
  },
  {
    month: "2024-12-01",
    zone: "Asia/Ho_Chi_Minh",
    bounds: ["2024-11-30T17:00:00.000000Z", "2024-12-31T17:00:00.000000Z"],
    payments: [
      [11, "2024-12-31T16:59:59.999999Z", "posted", 11000],
      [22, "2024-12-31T17:00:00.000000Z", "posted", 22000],
      [3, "2024-11-30T17:00:00.000000Z", "posted", 3000],
    ],
    expected: ["3,3000", "11,11000"],
  },
  {
    month: "2025-02-01",
    zone: "Asia/Ho_Chi_Minh",
    bounds: ["2025-01-31T17:00:00.000000Z", "2025-02-28T17:00:00.000000Z"],
    payments: [
      [5, "2025-01-31T17:00:00.000000Z", "pending", 5000],
      [7, null, "posted", 7000],
      [3, "2025-02-28T17:00:00.000000Z", "posted", 3000],
    ],
    expected: [],
  },
  {
    month: "2025-03-01",
    zone: "Asia/Ho_Chi_Minh",
    bounds: ["2025-02-28T17:00:00.000000Z", "2025-03-31T17:00:00.000000Z"],
    payments: [],
    expected: [],
  },
];

export const periodStarter = `SELECT p.payment_id, p.amount_vnd
FROM month_payments AS p
CROSS JOIN period_bounds AS b
ORDER BY p.posted_at, p.payment_id;`;

export const periodReference = `SELECT p.payment_id, p.amount_vnd
FROM month_payments AS p
CROSS JOIN period_bounds AS b
WHERE p.status = 'posted'
  AND p.posted_at >= b.start_at
  AND p.posted_at < b.end_at
ORDER BY p.posted_at, p.payment_id;`;

const paymentSchema = (
  type: "TEXT" | "TIMESTAMPTZ",
) => `CREATE TEMP TABLE month_payments (
    payment_id INT PRIMARY KEY NOT NULL,
    posted_at ${type},
    status TEXT NOT NULL CHECK (status IN ('posted', 'pending', 'void')),
    amount_vnd INT CHECK (amount_vnd >= 0)
);`;
const sample = periodSamples[0]!;
const browserInput = ({ bounds, payments }: Batch) => ({ bounds, payments });
export const periodSampleInput = browserInput(sample);

export function periodHarness(query: string) {
  return `import json
${loadSqlite}

source = sys.stdin.readline().strip()
data = json.loads(source or '${JSON.stringify(periodSampleInput)}')
with sqlite3.connect(":memory:") as db:
    db.executescript("""${paymentSchema("TEXT")}
CREATE TEMP TABLE period_bounds (start_at TEXT NOT NULL, end_at TEXT NOT NULL);
""")
    db.execute("INSERT INTO period_bounds VALUES (?, ?)", data["bounds"])
    db.executemany("INSERT INTO month_payments VALUES (?, ?, ?, ?)", data["payments"])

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

const literal = (v: Payment[number]) =>
  v === null
    ? "NULL"
    : typeof v === "number"
      ? String(v)
      : "'" + v.replaceAll("'", "''") + "'";

export function periodPostgresSetup({ month, zone, payments }: Batch) {
  return [
    `CREATE TEMP TABLE period_bounds AS
SELECT report_month::timestamp AT TIME ZONE report_zone AS start_at,
       (report_month + INTERVAL '1 month') AT TIME ZONE report_zone AS end_at
FROM (VALUES (DATE ${literal(month)}, ${literal(zone)})) AS settings(report_month, report_zone);`,
    paymentSchema("TIMESTAMPTZ"),
    ...(payments.length
      ? [
          "INSERT INTO month_payments VALUES\n" +
            payments
              .map((row) => "    (" + row.map(literal).join(", ") + ")")
              .join(",\n") +
            ";",
        ]
      : []),
  ];
}

const sampleOutput =
  "\x60\x60\x60text\n" + sample.expected.join("\n") + "\n\x60\x60\x60";
function labBody(lang: 0 | 1) {
  const locale = lang === 0 ? "en" : "vi";
  return [
    p(
      "## Select the payments in a reporting month",
      "## Lấy giao dịch thuộc tháng báo cáo",
    ),
    p(
      "Each row in `month_payments(payment_id, posted_at, status, amount_vnd)` is one payment. The timestamp is its recorded posting instant, not when a customer initiated it. It can be missing even in a row marked posted. `period_bounds(start_at, end_at)` has exactly one row for the requested reporting month. In the browser both tables use fixed-width UTC text (`YYYY-MM-DDTHH:MM:SS.ffffffZ`), so sorting or comparing these strings preserves time order. Do not do this with mixed offsets or mixed formats.",
      "Mỗi dòng trong `month_payments(payment_id, posted_at, status, amount_vnd)` là một giao dịch. `posted_at` là thời điểm ghi sổ, không phải lúc khách bắt đầu thanh toán. Giá trị này có thể thiếu ngay cả khi trạng thái là đã ghi sổ. `period_bounds(start_at, end_at)` có đúng một dòng chứa hai mốc của tháng cần báo cáo. Trên trình duyệt, cả hai bảng dùng chuỗi UTC cùng mẫu cố định (`YYYY-MM-DDTHH:MM:SS.ffffffZ`), nên thứ tự của chuỗi cũng là thứ tự thời gian. Không làm vậy nếu dữ liệu trộn nhiều định dạng hoặc nhiều độ lệch múi giờ.",
    ),
    p(
      "1. Return `payment_id` and `amount_vnd` for posted payments from the start instant, inclusive, up to the end instant, exclusive. Keep unknown or zero amounts when the posting time and status qualify. Rows with unknown posting times do not qualify.\n2. Sort by `posted_at` ascending, then `payment_id` ascending. Edit only the SQL in `query`. The harness prints `?` for NULL and `NO ROWS` for an empty result.\n3. Run the visible sample, then check the query against other months. Do not hard-code February's dates or a UTC offset: the checker changes the reporting month, timezone and source rows.",
      "1. Trả `payment_id` và `amount_vnd` cho giao dịch đã ghi sổ từ mốc đầu tháng (tính cả mốc này) đến trước mốc đầu tháng sau. Vẫn giữ số tiền thiếu hoặc bằng 0 nếu thời điểm và trạng thái đạt yêu cầu. Giao dịch thiếu thời điểm ghi sổ không được đưa vào báo cáo.\n2. Sắp theo `posted_at` tăng dần; nếu cùng thời điểm thì sắp theo `payment_id` tăng dần. Chỉ sửa SQL trong `query`. Trình chạy in `?` cho NULL và `NO ROWS` khi không có kết quả.\n3. Chạy thử với mẫu, sau đó dùng nút kiểm tra để thử các tháng khác. Không ghi cứng mốc của tháng 2 hay độ lệch UTC: bộ kiểm tra thay đổi tháng, múi giờ và dữ liệu giao dịch.",
    ),
    p(
      "## February 2024, Ho Chi Minh City",
      "## Tháng 2/2024 theo giờ Thành phố Hồ Chí Minh",
    ),
    p(sampleOutput, sampleOutput),
    p(
      "7 and 25 occur at local midnight at the start of February 1, so both qualify and their IDs break the tie. Payment 8 is one microsecond before local March 1 and is still part of February, even though its amount is zero. Payment 12 is exactly at the next local midnight and belongs to March. Payment 16 has no posting time; investigate it separately rather than assigning it to a month.",
      "Giao dịch 7 và 25 cùng xảy ra lúc 0 giờ ngày 1/2 theo giờ địa phương, nên đều được lấy và được xếp theo mã. Giao dịch 8 xảy ra trước 0 giờ ngày 1/3 một micro giây, vẫn thuộc tháng 2 dù số tiền bằng 0. Giao dịch 12 đúng 0 giờ ngày 1/3 nên thuộc tháng 3. Giao dịch 16 chưa có thời điểm ghi sổ; cần kiểm tra riêng chứ không tự gán cho tháng nào.",
    ),
    p(
      `The browser uses SQLite and provides the UTC boundaries. The [PostgreSQL starter](${sqlMaterials}/reporting-month-starter-${locale}.sql) uses typed timestamps and computes the same boundaries using the named timezone. In a separate practice database, run from BEGIN through the final SELECT and then run ROLLBACK in the same tab. All needed data are embedded.`,
      `Bài trên trình duyệt dùng SQLite và cho sẵn hai mốc UTC. [Tệp khởi đầu cho PostgreSQL](${sqlMaterials}/reporting-month-starter-${locale}.sql) dùng kiểu dữ liệu thời gian và tự tính hai mốc theo tên múi giờ. Trong cơ sở dữ liệu thực hành riêng, chạy từ BEGIN đến hết SELECT cuối, rồi chạy ROLLBACK trong cùng cửa sổ. Tệp đã có đủ dữ liệu.`,
    ),
    p("::reading-answer", "::reading-answer"),
    p(
      `[Worked SQL file](${sqlMaterials}/reporting-month-solution-${locale}.sql). Join to the one-row period table, use \`posted_at >= start_at AND posted_at < end_at\`, and filter to posted status. No special amount filter is needed. Comparing an unknown time yields UNKNOWN, so WHERE excludes it.`,
      `[Tệp lời giải](${sqlMaterials}/reporting-month-solution-${locale}.sql). Ghép với bảng mốc thời gian có một dòng, dùng \`posted_at >= start_at AND posted_at < end_at\` và lọc trạng thái đã ghi sổ. Không đặt thêm điều kiện trên số tiền. So sánh với thời điểm NULL cho kết quả chưa xác định nên WHERE tự loại dòng đó.`,
    ),
    p("::end-reading-answer", "::end-reading-answer"),
  ]
    .map((pair) => pair[lang])
    .join("\n\n");
}

export const sqlPeriodLab = {
  key: "reconcile-posted-payments",
  title: "Reconcile payments around a local month boundary",
  titleVi: "Đối chiếu giao dịch tại mốc chuyển tháng theo giờ địa phương",
  type: "EXERCISE_CODING" as const,
  codingLanguage: "python" as const,
  estimatedMinutes: 30,
  initialCode: periodHarness(periodStarter),
  completionTests: periodSamples
    .filter(({ payments }) => payments.length > 0)
    .map((batch) => ({
      input: JSON.stringify(browserInput(batch)) + "\n",
      expectedOutput: batch.expected.join("\n") || "NO ROWS",
    })),
  content: labBody(0),
  contentVi: labBody(1),
};

export function periodDownload(mode: "starter" | "solution", lang: 0 | 1) {
  const note = (en: string, vi: string) => "-- " + p(en, vi)[lang];
  const [bounds, schema, rows] = periodPostgresSetup(sample);
  return [
    note(
      "1. Create the two month boundaries in a separate PostgreSQL practice database.",
      "1. Tạo hai mốc tháng trong cơ sở dữ liệu PostgreSQL thực hành riêng.",
    ),
    "BEGIN;",
    bounds,
    note(
      "2. Load the visible fixture. Each timestamp with Z gives an explicit UTC instant.",
      "2. Nạp dữ liệu mẫu. Mỗi thời điểm có Z xác định rõ thời điểm UTC.",
    ),
    schema,
    rows,
    mode === "starter"
      ? note(
          "3. Add the status and time filters to the SELECT below.",
          "3. Thêm điều kiện trạng thái và thời gian vào SELECT bên dưới.",
        )
      : note(
          "3. Filter by the inclusive start, exclusive end and posted status.",
          "3. Lọc lấy trạng thái đã ghi sổ, tính cả mốc đầu và không tính mốc cuối.",
        ),
    mode === "starter" ? periodStarter : periodReference,
    note(
      "Expected rows in ascending posting order. Learn prints ? for a missing amount.",
      "Các dòng dự kiến theo thứ tự ghi sổ. Learn in ? khi số tiền là NULL.",
    ),
    ...sample.expected.map((row) => "-- " + row),
    "ROLLBACK;\n",
  ].join("\n\n");
}
