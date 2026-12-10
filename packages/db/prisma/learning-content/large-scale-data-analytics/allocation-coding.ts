const sample = {
  cutoff: 10,
  records: [
    ["A", 3, 7, "cancel", null],
    ["A", 2, 8, "set", 2],
    ["B", 1, 10, "set", 0],
    ["C", 1, 11, "set", 4],
  ],
};

export const allocationCoding = {
  key: "code-revision-safe-active-allocations",
  type: "EXERCISE_CODING" as const,
  title: "Resolve active bookings at a reporting cutoff",
  titleVi: "Xác định lịch còn hiệu lực tại mốc báo cáo",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read one JSON object with cutoff (an integer minute) and records (an unordered list of rows). Each row is [booking, revision, received, operation, bays]. A booking is a nonempty string, revision is a positive integer, and received is an integer minute. Operation is set or cancel. A set replaces the whole allocation, and bays is a nonnegative integer or null. For cancel, bays is always null. These types and domains are guaranteed by the input.

1. Ignore records received strictly after the cutoff. Among the remaining records, two rows with the same booking and revision are exact retries if their operation and bays agree; receipt time does not matter. If their payloads disagree, print only \`CONFLICT\`, even if that revision would not win.
2. For each booking, select the visible row with the highest revision. Skip bookings whose selected row is cancel. Do not skip cancellations before choosing the highest revision.
3. Print \`booking:revision,bays\` in string booking order, using \`NA\` for unknown bays. If no active booking remains, print \`NO ACTIVE BOOKINGS\`.

With no manual input, the example prints just \`B:1,0\`. The editor uses standard Python.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON gồm cutoff (phút chốt, số nguyên) và records (danh sách dòng chưa sắp xếp). Mỗi dòng gồm [mã lịch, số bản sửa, phút nhận, thao tác, số cửa]. Mã là chuỗi không rỗng, số bản sửa là số nguyên dương và phút nhận là số nguyên. Thao tác là set hoặc cancel. Bản set thay toàn bộ nội dung đã đặt; số cửa là số nguyên không âm hoặc null. Với cancel, số cửa luôn là null. Dữ liệu đã bảo đảm đúng các kiểu và quy tắc này.

1. Bỏ dòng nhận sau phút chốt. Trong phần còn lại, hai dòng cùng mã và cùng số bản sửa là bản gửi lại nếu thao tác và số cửa giống nhau, bất kể phút nhận. Nếu nội dung khác nhau, chỉ in \`CONFLICT\`, kể cả khi có bản sửa mang số lớn hơn.
2. Với từng mã, lấy dòng đã nhận có số bản sửa lớn nhất. Bỏ mã nếu dòng được chọn là cancel. Không bỏ các dòng hủy trước khi tìm số bản sửa lớn nhất.
3. In \`mã:số_bản_sửa,số_cửa\` theo thứ tự mã dạng chuỗi; dùng \`NA\` nếu chưa rõ số cửa. Nếu không còn lịch hiệu lực, in \`NO ACTIVE BOOKINGS\`.

Nếu không nhập dữ liệu, ví dụ chỉ in \`B:1,0\`. Dùng Python có sẵn trong trình soạn thảo.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Validate the visible payload for each (booking, revision) before selecting winners.`,
  completionTests: [
    {
      cutoff: 20,
      records: [
        ["01", 6, 14, "cancel", null],
        ["01", 5, 17, "set", 11],
        ["1", 1, 20, "set", 0],
        ["002", 1, 16, "set", null],
        ["002", 1, 18, "set", null],
        ["Z", 1, 21, "set", 5],
      ],
      expectedOutput: "002:1,NA\n1:1,0",
    },
    {
      cutoff: 40,
      records: [
        ["D", 3, 35, "set", 3],
        ["D", 1, 10, "set", 2],
        ["D", 1, 12, "set", null],
        ["K", 1, 6, "set", 0],
      ],
      expectedOutput: "CONFLICT",
    },
    {
      cutoff: 9,
      records: [
        ["M", 1, 2, "set", 1],
        ["M", 1, 10, "set", 0],
        ["M", 2, 4, "cancel", null],
        ["M", 3, 9, "set", null],
      ],
      expectedOutput: "M:3,NA",
    },
    {
      cutoff: 0,
      records: [
        ["A", 1, 1, "set", 9],
        ["B", 1, 0, "cancel", null],
      ],
      expectedOutput: "NO ACTIVE BOOKINGS",
    },
    {
      cutoff: 70,
      records: [
        ["N", 1, 40, "set", null],
        ["N", 1, 38, "cancel", null],
      ],
      expectedOutput: "CONFLICT",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
