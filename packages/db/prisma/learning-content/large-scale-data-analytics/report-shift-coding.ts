const sample = {
  coverage: [3, 4],
  on_time: [4, 5],
  minimum_measured: 5,
  hubs: [
    ["B", 8, 4, 2],
    ["A", 8, 0, 0],
  ],
};

export const reportShiftCoding = {
  key: "code-dispatch-shift-decision-table",
  type: "EXERCISE_CODING" as const,
  title: "Generate the shift decision table under a supplied policy",
  titleVi: "Lập bảng quyết định cho ca theo quy tắc đầu vào",
  estimatedMinutes: 34,
  codingLanguage: "python" as const,
  content: `## Task

Read JSON with two threshold fractions (\`coverage\` and \`on_time\`, each [numerator, positive denominator]), a positive \`minimum_measured\`, and \`hubs\` rows [name, dispatched, confirmed on time, confirmed late]. Fractions are between 0 and 1. Hub names are unique. Counts are valid nonnegative integers and known outcomes never exceed dispatched.

Process hubs in string order and print \`name:measured/total,on_time/measured,decision\` using raw counts, even when a denominator is zero. The decision, in order:

1. No dispatches: \`no-dispatches\`.
2. Coverage strictly below the supplied threshold: \`check-evidence\`.
3. Measured count below \`minimum_measured\`: \`insufficient-support\`.
4. On-time fraction among measured strictly below the supplied threshold: \`review-delivery\`.
5. Otherwise: \`monitor\`.

Use exact comparisons. If there are no hub rows print only \`NO HUBS\`. The sample prints:

\`\`\`text
A:0/8,0/0,check-evidence
B:6/8,4/6,review-delivery
\`\`\``,
  contentVi: `## Bài cần làm

Đọc JSON với hai ngưỡng dạng phân số (\`coverage\` và \`on_time\`, mỗi ngưỡng gồm [tử số, mẫu số dương]), số dương \`minimum_measured\` và các dòng \`hubs\` [mã điểm, tổng đơn, số xác nhận đúng hẹn, số xác nhận trễ]. Phân số nằm từ 0 đến 1. Mã điểm không trùng. Số đếm là số nguyên không âm; số đã xác nhận không vượt tổng.

Xử lý theo thứ tự mã dạng chuỗi. In \`mã:số_có_đo/tổng,số_đúng_hẹn/số_có_đo,quyết_định\` bằng số đếm gốc, kể cả khi mẫu số bằng 0. Xét quyết định theo thứ tự:

1. Không có đơn: \`no-dispatches\`.
2. Tỷ lệ có số đo thấp hơn ngưỡng: \`check-evidence\`.
3. Số có số đo chưa đạt \`minimum_measured\`: \`insufficient-support\`.
4. Tỷ lệ đúng hẹn trong nhóm có số đo thấp hơn ngưỡng: \`review-delivery\`.
5. Còn lại: \`monitor\`.

So sánh chính xác, không làm tròn. Nếu danh sách điểm rỗng, chỉ in \`NO HUBS\`. Kết quả mẫu:

\`\`\`text
A:0/8,0/0,check-evidence
B:6/8,4/6,review-delivery
\`\`\``,
  initialCode: `import json
import sys

raw = sys.stdin.read().strip()
data = json.loads(raw or '${JSON.stringify(sample)}')
# Keep the counts and compare thresholds without rounding.`,
  completionTests: [
    {
      ...sample,
      expectedOutput: "A:0/8,0/0,check-evidence\nB:6/8,4/6,review-delivery",
    },
    {
      coverage: [3, 4],
      on_time: [4, 5],
      minimum_measured: 5,
      hubs: [
        ["Q", 20, 12, 3],
        ["E", 0, 0, 0],
        ["S", 4, 0, 4],
      ],
      expectedOutput:
        "E:0/0,0/0,no-dispatches\nQ:15/20,12/15,monitor\nS:4/4,0/4,insufficient-support",
    },
    {
      coverage: [1, 3],
      on_time: [2, 3],
      minimum_measured: 3,
      hubs: [
        ["L", 9, 2, 1],
        ["M", 10, 2, 1],
        ["R", 8, 1, 3],
      ],
      expectedOutput:
        "L:3/9,2/3,monitor\nM:3/10,2/3,check-evidence\nR:4/8,1/4,review-delivery",
    },
    {
      coverage: [0, 1],
      on_time: [0, 1],
      minimum_measured: 1,
      hubs: [
        ["Z", 2, 0, 0],
        ["Y", 2, 0, 1],
      ],
      expectedOutput: "Y:1/2,0/1,monitor\nZ:0/2,0/0,insufficient-support",
    },
    {
      coverage: [1, 1],
      on_time: [1, 1],
      minimum_measured: 1,
      hubs: [],
      expectedOutput: "NO HUBS",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
