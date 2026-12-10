const sample = [
  [1, 20, 4, 1],
  [1, 25, 7, null],
  [1, 60, 15, 0],
  [2, 15, 15, 1],
  [2, 40, 8, 1],
];

export const alertGatesCoding = {
  key: "code-independent-rollout-gate-check",
  type: "EXERCISE_CODING" as const,
  title: "Apply rollout gates to a fresh cohort",
  titleVi: "Kiểm tra điều kiện mở rộng trên đợt dữ liệu mới",
  estimatedMinutes: 33,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON list of hub-week rows. Each row is [week number, total shipments, incomplete scan pairs, independent incident label]. Repeated week numbers represent different hubs and must be counted separately. Counts are nonnegative, incomplete does not exceed total, and incident is 1, 0 or null if pending.

The rule is frozen: a row is eligible if total ≥ 20; it alerts if eligible and incomplete × 5 ≥ total. Count all alerts by week across hubs, including pending incidents. Use only eligible rows with known labels for precision and recall.

Print five lines in this order:

| Line | Meaning |
| --- | --- |
| \`coverage:num/den\` | eligible rows / all rows |
| \`recall:num/den\` | true positives / all eligible known incidents |
| \`precision:num/den\` | true positives / all eligible adjudicated alerts |
| \`peak_alerts:count\` | highest weekly alert count, or 0 if empty |
| \`decision:eligible_for_review\` or \`decision:hold\` | all four gates pass: coverage ≥ 4/5, recall ≥ 2/3, precision ≥ 2/3, peak alerts ≤ 2 |

Print each fraction without reducing it; when its denominator is zero print NA and fail that gate. Do not round before checking the gates. With no manual input the sample yields \`coverage:4/5\`, \`recall:2/2\`, \`precision:2/3\`, \`peak_alerts:3\`, and \`decision:hold\`.`,
  contentVi: `## Bài cần làm

Đọc danh sách JSON các dòng điểm-tuần. Mỗi dòng gồm [số tuần, tổng đơn, số thiếu cặp quét, nhãn sự cố độc lập]. Số tuần lặp là do có nhiều điểm, vẫn tính riêng từng dòng. Các số đếm không âm, số thiếu không vượt tổng. Nhãn sự cố là 1, 0 hoặc null nếu chưa xác minh.

Giữ quy tắc đã chốt: từ 20 đơn thì đủ điều kiện; phát cảnh báo nếu đủ điều kiện và số thiếu nhân 5 lớn hơn hoặc bằng tổng đơn. Cộng mọi cảnh báo theo tuần trên tất cả điểm, kể cả cảnh báo chờ nhãn. Hai tỷ lệ chỉ dùng dòng đủ điều kiện và đã có nhãn.

In năm dòng theo thứ tự:

| Dòng | Ý nghĩa |
| --- | --- |
| \`coverage:tử/mẫu\` | số dòng đủ điều kiện / tổng số dòng |
| \`recall:tử/mẫu\` | số cảnh báo đúng / số sự cố đủ điều kiện đã xác minh |
| \`precision:tử/mẫu\` | số cảnh báo đúng / số cảnh báo đủ điều kiện đã xác minh |
| \`peak_alerts:số\` | số cảnh báo cao nhất trong một tuần, hoặc 0 nếu danh sách rỗng |
| \`decision:eligible_for_review\` hoặc \`decision:hold\` | đạt cả bốn điều kiện: độ bao phủ ≥ 4/5, tỷ lệ phát hiện ≥ 2/3, tỷ lệ cảnh báo đúng ≥ 2/3, số cảnh báo cao nhất ≤ 2 |

In phân số chưa rút gọn; mẫu số bằng 0 thì in NA và điều kiện đó không đạt. Không làm tròn trước khi so với ngưỡng. Không nhập dữ liệu thì ví dụ in \`coverage:4/5\`, \`recall:2/2\`, \`precision:2/3\`, \`peak_alerts:3\` và \`decision:hold\`.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
rows = json.loads(source or '${JSON.stringify(sample)}')
# Count eligible rows, known labels, and alert arrivals separately.`,
  completionTests: [
    {
      rows: [
        [1, 20, 4, 1],
        [1, 25, 0, 1],
        [2, 20, 4, 1],
        [2, 20, 4, 0],
        [3, 10, 10, 1],
      ],
      expectedOutput:
        "coverage:4/5\nrecall:2/3\nprecision:2/3\npeak_alerts:2\ndecision:eligible_for_review",
    },
    {
      rows: [
        [1, 20, 4, null],
        [1, 20, 4, 1],
        [1, 20, 4, 1],
        [2, 90, 0, 0],
        [2, 0, 0, 1],
      ],
      expectedOutput:
        "coverage:4/5\nrecall:2/2\nprecision:2/2\npeak_alerts:3\ndecision:hold",
    },
    {
      rows: [
        [1, 20, 0, 0],
        [2, 20, 4, null],
        [3, 20, 0, null],
      ],
      expectedOutput:
        "coverage:3/3\nrecall:NA\nprecision:NA\npeak_alerts:1\ndecision:hold",
    },
    {
      rows: [
        [1, 20, 4, 1],
        [1, 10, 2, 1],
        [2, 100, 20, 0],
      ],
      expectedOutput:
        "coverage:2/3\nrecall:1/1\nprecision:1/2\npeak_alerts:1\ndecision:hold",
    },
    {
      rows: [],
      expectedOutput:
        "coverage:NA\nrecall:NA\nprecision:NA\npeak_alerts:0\ndecision:hold",
    },
  ].map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows),
    expectedOutput,
  })),
};
