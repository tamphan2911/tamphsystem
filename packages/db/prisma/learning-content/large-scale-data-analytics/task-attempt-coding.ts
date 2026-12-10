const cases = [
  {
    partitions: 3,
    events: [
      [1, 2, "failed", 8, 0],
      [1, 1, "accepted", 2, 200],
      [0, 0, "accepted", 2, 40],
      [1, 0, "discarded", 2, 500],
      [2, 0, "accepted", 0, 0],
    ],
    output: "report:4,240\nother_attempts:2\nheaviest:1",
  },
  {
    partitions: 3,
    events: [
      [0, 0, "failed", 4, 40],
      [1, 0, "accepted", 0, 0],
      [0, 1, "discarded", 4, 40],
    ],
    output: "INCOMPLETE:0,2",
  },
  {
    partitions: 3,
    events: [
      [2, 2, "accepted", 8, 20],
      [0, 0, "accepted", 2, 20],
      [1, 0, "accepted", 2, 10],
      [2, 1, "discarded", 8, 90],
    ],
    output: "report:12,50\nother_attempts:1\nheaviest:0",
  },
  {
    partitions: 0,
    events: [],
    output: "report:0,0\nother_attempts:0\nheaviest:none",
  },
  {
    partitions: 3,
    events: [
      [2, 2, "accepted", 1, 10],
      [2, 1, "accepted", 1, 10],
      [0, 1, "accepted", 0, 0],
      [0, 0, "accepted", 0, 0],
    ],
    output: "AMBIGUOUS:0,2",
  },
] as const;

export const taskAttemptCoding = {
  key: "code-audit-accepted-attempts-and-bytes",
  type: "EXERCISE_CODING" as const,
  title: "Build a task report from accepted results only",
  titleVi: "Lập báo cáo tác vụ chỉ từ kết quả được chấp nhận",
  codingLanguage: "python" as const,
  estimatedMinutes: 35,
  content: `## Task

Read one JSON object describing a single logical stage. \`partitions\` is the number of partitions, numbered from 0. Each row in \`events\` has [partition, attempt, disposition, rows processed, source bytes read]. Within a partition, attempt IDs are unique. The input is not necessarily ordered. All counts are nonnegative integers; a zero-byte accepted result is valid. The normalized disposition is accepted, failed or discarded. Only accepted means the coordinator chose the result. These synthetic records already supply that information; a raw monitoring API task status is not always enough to identify which output was committed.

1. If any partition has more than one accepted attempt, print only \`AMBIGUOUS:IDs\` with those partition IDs in ascending, comma-separated order. Otherwise, if any partition lacks an accepted attempt, print only \`INCOMPLETE:IDs\` with the missing IDs in that order.
2. Otherwise print \`report:ROWS,BYTES\` from accepted attempts only, then \`other_attempts:COUNT\` counting all failed and discarded attempts. Print \`heaviest:ID\` for the accepted attempt with the largest byte count; break ties using the smaller partition ID. If there are no partitions, use \`heaviest:none\`.

With no manual input, the starter should print \`report:4,240\`, \`other_attempts:1\`, and \`heaviest:1\` on separate lines. Use standard Python and do not download any files.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON mô tả một giai đoạn. \`partitions\` là số phân vùng, đánh số từ 0. Mỗi dòng \`events\` gồm [mã phân vùng, số lần chạy, kết quả xét duyệt, số dòng đã xử lý, số byte đọc từ nguồn]. Trong mỗi phân vùng, số lần chạy không trùng. Đầu vào có thể chưa sắp xếp. Các số đếm là số nguyên không âm; kết quả được chấp nhận có 0 byte vẫn hợp lệ. Trạng thái đã chuẩn hóa gồm accepted (được chấp nhận), failed (lỗi) hoặc discarded (không dùng). Chỉ accepted nghĩa là bộ điều phối chọn kết quả đó. Dữ liệu mô phỏng đã cho sẵn thông tin này; trạng thái tác vụ thô từ API theo dõi không phải lúc nào cũng cho biết đầu ra nào đã được ghi nhận.

1. Nếu phân vùng nào có hơn một lượt được chấp nhận, chỉ in \`AMBIGUOUS:IDs\`, với các mã đó sắp tăng dần và cách nhau bằng dấu phẩy. Nếu không có mã trùng kết quả nhưng có phân vùng chưa có lượt được chấp nhận, chỉ in \`INCOMPLETE:IDs\` với các mã còn thiếu theo cùng cách.
2. Nếu đủ đúng một kết quả mỗi phân vùng, in \`report:ROWS,BYTES\` chỉ từ lượt được chấp nhận, rồi in \`other_attempts:COUNT\` đếm mọi lượt lỗi hoặc không dùng. In \`heaviest:ID\` cho lượt được chấp nhận đọc nhiều byte nhất; nếu bằng nhau, chọn mã phân vùng nhỏ hơn. Không có phân vùng thì in \`heaviest:none\`.

Khi không nhập tay, kết quả gồm ba dòng: \`report:4,240\`, \`other_attempts:1\` và \`heaviest:1\`. Dùng Python có sẵn trong trình soạn thảo, không cần tải tệp.`,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw) if raw else {
    "partitions": 2,
    "events": [
        [1, 0, "failed", 2, 300],
        [0, 0, "accepted", 2, 40],
        [1, 1, "accepted", 2, 200],
    ],
}
# Validate accepted results per logical partition before building the report.`,
  completionTests: cases.map(({ output, ...input }) => ({
    input: JSON.stringify(input) + "\n",
    expectedOutput: output,
  })),
};
