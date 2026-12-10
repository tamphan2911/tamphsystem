import { loadSqlite } from "./sql-coding";

const sample = [
  ["N", 1, 20, 4, 1],
  ["N", 2, 20, 4, null],
  ["S", 1, 19, 19, 1],
];
export const workloadPlaceholder =
  "SELECT 0, hub, 0, 0, 0, 0, 0, 0, 0 FROM activity WHERE 1 = 0";

export const alertWorkloadCoding = {
  key: "code-sql-alert-review-workload-and-accuracy",
  type: "EXERCISE_CODING" as const,
  title: "Build a hub workload and accuracy report in SQL",
  titleVi: "Lập báo cáo khối lượng kiểm tra và độ chính xác theo điểm bằng SQL",
  estimatedMinutes: 36,
  codingLanguage: "python" as const,
  content: `## Task

The starter loads activity(hub, week, total, incomplete, incident) into SQLite. Each row is one hub-week. Hub labels are nonempty strings other than ALL. The independent incident label is 0, 1, or null. Counts are nonnegative and incomplete does not exceed total.

Edit only the SQL. A week is eligible if total is at least 20; it generates an alert if eligible and 5 × incomplete is at least total. Return one detail row per hub and one pooled row, with nine columns in this order: level (0 for detail, 1 for pooled), hub (ALL for pooled), total weeks, eligible weeks, alerts on all weeks, alerts with pending labels, alerts with adjudicated labels, eligible incident weeks with adjudicated labels, and true positives. Count each week once in its hub and once in the pooled row; do not count a low-volume week in either adjudicated denominator. Order by level and then hub. For an empty table return no rows.

The starter calculates coverage, workload, precision and recall from your counts. A zero metric denominator prints NA; nonzero denominators print unreduced fractions. With no manual input the example gives \`N:coverage=2/2,alerts=2/2,pending=1,precision=1/1,recall=1/1\`, \`S:coverage=0/1,alerts=0/1,pending=0,precision=NA,recall=NA\`, and \`ALL:coverage=2/3,alerts=2/3,pending=1,precision=1/1,recall=1/1\`.`,
  contentVi: `## Bài cần làm

Mã có sẵn nạp bảng activity(hub, week, total, incomplete, incident) vào SQLite. Mỗi dòng là một tuần của một điểm. Mã điểm là chuỗi không rỗng và khác ALL. Nhãn sự cố độc lập là 0, 1 hoặc null. Các số đếm không âm, số đơn thiếu cặp quét không vượt tổng đơn.

Chỉ sửa SQL. Tuần đủ điều kiện khi có ít nhất 20 đơn; chỉ phát cảnh báo ở tuần đủ điều kiện và khi số thiếu nhân 5 lớn hơn hoặc bằng tổng đơn. Trả một dòng chi tiết cho từng điểm và một dòng gộp, gồm chín cột theo thứ tự: cấp (0 là chi tiết, 1 là gộp), mã điểm (ALL cho dòng gộp), tổng số tuần, tuần đủ điều kiện, mọi cảnh báo, cảnh báo chưa xác minh, cảnh báo đã xác minh, tuần đủ điều kiện có sự cố đã xác minh, và số cảnh báo đúng. Mỗi tuần chỉ tính một lần trong điểm và một lần ở dòng gộp; tuần ít đơn không thuộc hai mẫu số đã xác minh. Sắp theo cấp rồi tới mã điểm. Nếu bảng rỗng, không trả dòng nào.

Mã có sẵn dùng số đếm để tính độ bao phủ, khối lượng kiểm tra, tỷ lệ cảnh báo đúng và tỷ lệ phát hiện. Mẫu số bằng 0 thì in NA; nếu khác 0 thì in phân số chưa rút gọn. Không nhập dữ liệu thì ví dụ in \`N:coverage=2/2,alerts=2/2,pending=1,precision=1/1,recall=1/1\`, \`S:coverage=0/1,alerts=0/1,pending=0,precision=NA,recall=NA\` và \`ALL:coverage=2/3,alerts=2/3,pending=1,precision=1/1,recall=1/1\`.`,
  initialCode: `import json
${loadSqlite}

source = sys.stdin.read().strip()
rows = json.loads(source or '${JSON.stringify(sample)}')
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE activity(hub TEXT, week INT, total INT, incomplete INT, incident INT)")
    db.executemany("INSERT INTO activity VALUES (?, ?, ?, ?, ?)", rows)
    query = """
        -- Replace this SELECT with your workload and accuracy report.
        ${workloadPlaceholder}
    """
    result = db.execute(query).fetchall()
    if not result:
        print("NO WEEKS")
    for level, hub, weeks, eligible, alerts, pending, known_alert, known_incident, tp in result:
        precision = f"{tp}/{known_alert}" if known_alert else "NA"
        recall = f"{tp}/{known_incident}" if known_incident else "NA"
        print(f"{hub}:coverage={eligible}/{weeks},alerts={alerts}/{weeks},pending={pending},precision={precision},recall={recall}")`,
  completionTests: [
    {
      rows: [
        ["Z", 1, 100, 20, 1],
        ["Z", 2, 20, 4, null],
        ["Z", 3, 19, 19, 0],
        ["A", 1, 40, 7, 1],
        ["A", 2, 40, 8, 0],
      ],
      expectedOutput:
        "A:coverage=2/2,alerts=1/2,pending=0,precision=0/1,recall=0/1\nZ:coverage=2/3,alerts=2/3,pending=1,precision=1/1,recall=1/1\nALL:coverage=4/5,alerts=3/5,pending=1,precision=1/2,recall=1/2",
    },
    {
      rows: [
        ["A", 1, 0, 0, 1],
        ["B", 1, 19, 0, null],
      ],
      expectedOutput:
        "A:coverage=0/1,alerts=0/1,pending=0,precision=NA,recall=NA\nB:coverage=0/1,alerts=0/1,pending=0,precision=NA,recall=NA\nALL:coverage=0/2,alerts=0/2,pending=0,precision=NA,recall=NA",
    },
    {
      rows: [
        ["M", 1, 20, 4, null],
        ["M", 2, 100, 90, null],
        ["M", 3, 20, 1, null],
      ],
      expectedOutput:
        "M:coverage=3/3,alerts=2/3,pending=2,precision=NA,recall=NA\nALL:coverage=3/3,alerts=2/3,pending=2,precision=NA,recall=NA",
    },
    {
      rows: [
        ["D", 1, 20, 4, 1],
        ["D", 2, 20, 4, 1],
        ["D", 3, 20, 4, 0],
        ["E", 1, 20, 0, 1],
      ],
      expectedOutput:
        "D:coverage=3/3,alerts=3/3,pending=0,precision=2/3,recall=2/2\nE:coverage=1/1,alerts=0/1,pending=0,precision=NA,recall=0/1\nALL:coverage=4/4,alerts=3/4,pending=0,precision=2/3,recall=2/3",
    },
    { rows: [], expectedOutput: "NO WEEKS" },
  ].map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows),
    expectedOutput,
  })),
};
