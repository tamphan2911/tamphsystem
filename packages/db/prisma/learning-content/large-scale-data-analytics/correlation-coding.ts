const example = [
  ["local", 0, 10],
  ["local", 4, 12],
  ["local", 8, 14],
  ["local", null, 15],
  ["remote", 8, null],
];

export const correlationCoding = {
  key: "code-correlation-and-coverage-by-service",
  type: "EXERCISE_CODING" as const,
  title: "Report paired coverage and correlation by service",
  titleVi: "Báo số cặp đủ dữ liệu và tương quan theo dịch vụ",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON list of [service, km, minutes] rows. A service label is a nonempty string other than ALL. Distances and times are nonnegative numbers or null. Each row represents a shipment, including identical readings from different shipments.

For each service, then for the pooled rows, count all shipments and complete pairs. A zero is a measured value. Show Pearson's r only if there are at least three complete pairs and both variables vary within those pairs; otherwise print NA. Use standard Python's statistics.correlation or an equivalent formula. Show the coefficient to three decimal places with no plus sign. If its three-decimal rendering would be -0.000, print 0.000.

Print \`service:paired/total,r=value\` in service order, then print the pooled line with label ALL. If the input list is empty, print \`NO SHIPMENTS\`. With no manual input, the example prints \`local:3/4,r=1.000\`, \`remote:0/1,r=NA\` and \`ALL:3/5,r=1.000\`.`,
  contentVi: `## Bài cần làm

Đọc danh sách JSON gồm các dòng [dịch vụ, quãng đường km, thời gian phút]. Nhãn dịch vụ là chuỗi không rỗng và khác ALL. Quãng đường và thời gian là số không âm hoặc null. Mỗi dòng là một vận đơn, kể cả khi các đơn có số đo giống nhau.

Với từng dịch vụ, sau đó với toàn bộ đơn gộp lại, đếm tổng số đơn và số cặp đủ hai số đo. Số 0 là số đo thật. Chỉ hiện hệ số Pearson khi có ít nhất ba cặp và cả hai đại lượng đều thay đổi trong các cặp đó; nếu không, in NA. Dùng statistics.correlation của Python hoặc công thức tương đương. In hệ số với ba chữ số sau dấu chấm, không thêm dấu cộng. Nếu khi định dạng được -0.000 thì in 0.000.

In \`dịch_vụ:số_cặp/tổng_đơn,r=giá_trị\` theo thứ tự nhãn dịch vụ, rồi in dòng gộp với nhãn ALL. Nếu danh sách rỗng, in \`NO SHIPMENTS\`. Không nhập dữ liệu thì ví dụ lần lượt in \`local:3/4,r=1.000\`, \`remote:0/1,r=NA\` và \`ALL:3/5,r=1.000\`.`,
  initialCode: `import json
import sys
from statistics import correlation

source = sys.stdin.read().strip()
shipments = json.loads(source or '${JSON.stringify(example)}')
# Count all shipments separately from the pairs supplied to correlation.`,
  completionTests: [
    {
      rows: [
        ["z", 2, null],
        ["a", 1, 3],
        ["a", 2, 2],
        ["a", 3, 1],
        ["a", null, 100],
        ["z", 0, 4],
      ],
      expectedOutput: "a:3/4,r=-1.000\nz:1/2,r=NA\nALL:4/6,r=-1.000",
    },
    {
      rows: [
        ["a", 0, 1],
        ["a", 0, 2],
        ["a", 0, 3],
        ["b", 5, 2],
        ["b", 5, 2],
        ["b", 5, 2],
      ],
      expectedOutput: "a:3/3,r=NA\nb:3/3,r=NA\nALL:6/6,r=0.000",
    },
    {
      rows: [
        ["m", 1, 1],
        ["m", 2, 2],
        ["m", 2, 2],
        ["m", 3, 1],
      ],
      expectedOutput: "m:4/4,r=0.000\nALL:4/4,r=0.000",
    },
    {
      rows: [
        ["p", 4, null],
        ["q", null, 0],
        ["p", null, null],
      ],
      expectedOutput: "p:0/2,r=NA\nq:0/1,r=NA\nALL:0/3,r=NA",
    },
    { rows: [], expectedOutput: "NO SHIPMENTS" },
  ].map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows),
    expectedOutput,
  })),
};
