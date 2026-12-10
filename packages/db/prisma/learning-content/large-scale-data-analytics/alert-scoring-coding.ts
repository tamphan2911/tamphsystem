const sample = {
  threshold_bps: 2000,
  minimum: 20,
  weeks: [
    [20, 4, 1],
    [100, 19, 1],
    [20, 4, null],
    [19, 19, 0],
  ],
};

export const alertScoringCoding = {
  key: "code-a-frozen-alert-rule-scorecard",
  type: "EXERCISE_CODING" as const,
  title: "Score a frozen alert rule on held-out weeks",
  titleVi: "Chấm quy tắc cảnh báo đã chốt trên các tuần để kiểm tra",
  estimatedMinutes: 30,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with threshold_bps (an integer from 0 to 10000), minimum (a positive integer), and weeks (a list of [total shipments, incomplete scan pairs, adjudicated incident] rows). Each total and incomplete count is an integer, with 0 <= incomplete <= total. The independent incident label is 1, 0 or null (pending). Do not refit the threshold.

1. If total is below the minimum, count the row only as low_support. Otherwise predict an alert if incomplete × 10000 is at least threshold_bps × total. Do not round the observed rate.
2. For an eligible pending row increment pending, and also pending_alert if the rule fires. Do not put it in the confusion counts. For any other eligible row, count it as TP (alert and incident), FP (alert and no incident), FN (no alert and incident), or TN (no alert and no incident).
3. Print one line in this exact order: \`TP=...,FP=...,FN=...,TN=...,low_support=...,pending=...,pending_alert=...\`. An empty list prints all zeros. With no manual input, the sample prints \`TP=1,FP=0,FN=1,TN=0,low_support=1,pending=1,pending_alert=1\`.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON có threshold_bps (ngưỡng theo điểm cơ bản, số nguyên từ 0 tới 10000), minimum (số nguyên dương) và weeks (các dòng [tổng đơn, số đơn thiếu cặp lượt quét, nhãn sự cố]). Hai số đếm là số nguyên, số thiếu từ 0 đến tổng đơn. Nhãn từ nguồn độc lập là 1, 0 hoặc null nếu chưa xác minh. Không chọn lại ngưỡng.

1. Nếu tổng đơn thấp hơn minimum, chỉ tăng low_support. Nếu đủ đơn, phát cảnh báo khi số thiếu nhân 10000 lớn hơn hoặc bằng threshold_bps nhân tổng đơn. Không làm tròn tỷ lệ quan sát.
2. Tuần đủ đơn nhưng chưa xác minh thì tăng pending; nếu phát cảnh báo, tăng cả pending_alert. Không đưa tuần đó vào bốn ô chấm đúng sai. Với các tuần đủ đơn còn lại, đếm TP (có cảnh báo và có sự cố), FP (có cảnh báo nhưng không có sự cố), FN (không báo dù có sự cố) hoặc TN (không báo và không có sự cố).
3. In một dòng theo đúng thứ tự \`TP=...,FP=...,FN=...,TN=...,low_support=...,pending=...,pending_alert=...\`. Danh sách tuần rỗng thì in mọi số bằng 0. Không nhập dữ liệu thì ví dụ in \`TP=1,FP=0,FN=1,TN=0,low_support=1,pending=1,pending_alert=1\`.`,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Check the support minimum before classifying the alert or label.`,
  completionTests: [
    {
      threshold_bps: 2000,
      minimum: 20,
      weeks: [
        [100000001, 20000000, 1],
        [20, 4, 1],
        [20, 4, 0],
        [20, 3, 0],
        [21, 0, null],
        [20, 20, null],
        [18, 18, null],
      ],
      expectedOutput:
        "TP=1,FP=1,FN=1,TN=1,low_support=1,pending=2,pending_alert=1",
    },
    {
      threshold_bps: 0,
      minimum: 1,
      weeks: [
        [0, 0, 1],
        [10, 0, 1],
        [3, 0, 0],
        [4, 0, null],
      ],
      expectedOutput:
        "TP=1,FP=1,FN=0,TN=0,low_support=1,pending=1,pending_alert=1",
    },
    {
      threshold_bps: 10000,
      minimum: 4,
      weeks: [
        [4, 4, 1],
        [5, 4, 1],
        [5, 4, null],
        [3, 3, 0],
      ],
      expectedOutput:
        "TP=1,FP=0,FN=1,TN=0,low_support=1,pending=1,pending_alert=0",
    },
    {
      threshold_bps: 3333,
      minimum: 4,
      weeks: [
        [10000, 3332, 0],
        [10000, 3333, 0],
        [9, 3, 1],
        [8, 2, null],
      ],
      expectedOutput:
        "TP=1,FP=1,FN=0,TN=1,low_support=0,pending=1,pending_alert=0",
    },
    {
      threshold_bps: 1200,
      minimum: 5,
      weeks: [],
      expectedOutput:
        "TP=0,FP=0,FN=0,TN=0,low_support=0,pending=0,pending_alert=0",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
