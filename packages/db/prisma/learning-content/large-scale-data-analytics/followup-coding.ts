const sample = [
  ["day", 8, 2, 1, 1],
  ["night", 4, 2, 1, 0],
];

export const followupCoding = {
  key: "code-weighted-followup-estimate-range",
  type: "EXERCISE_CODING" as const,
  title: "Compute a weighted estimate range for an incomplete follow-up",
  titleVi: "Tính khoảng ước lượng có trọng số khi chưa xác minh đủ",
  estimatedMinutes: 32,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON list with one row per stratum: [label, frame size, sample size, confirmed on-time count, unresolved count]. The rest of the sampled shipments are confirmed late. All counts are integers, frame and sample sizes are positive, the sample does not exceed the frame, and confirmed on time plus unresolved does not exceed the sample. The strata partition the frame and the sample was randomly drawn within each stratum.

For each stratum use frame size divided by sample size as the design weight. Sum the weighted resolved counts (sample size minus unresolved) and divide by the total frame size. Also compute the weighted estimated on-time proportion twice: first if every unresolved sampled shipment were late, then if every one were on time. Divide each weighted total by the full frame size, not the number resolved. This range is for the realized sample's possible point estimates, not a confidence interval.

Print \`resolved:fraction\` and \`estimate:lower..upper\` on separate lines. Use reduced exact fractions (Python's Fraction is available); print whole numbers without /1. If the input list is empty, print \`NO FRAME\`. With no manual input the sample prints \`resolved:2/3\` and \`estimate:1/2..5/6\`.`,
  contentVi: `## Bài cần làm

Đọc danh sách JSON, mỗi dòng là một tầng: [nhãn tầng, số đơn trong danh sách, số đơn được rút, số đơn xác nhận đúng hẹn, số đơn chưa xác minh]. Phần còn lại của mẫu là các đơn xác nhận trễ. Các số đếm là số nguyên. Danh sách và mẫu từng tầng có số đơn dương; mẫu không lớn hơn danh sách; tổng số đúng hẹn và chưa xác minh không vượt cỡ mẫu. Các tầng không giao nhau và bao phủ toàn bộ danh sách. Mỗi mẫu được rút ngẫu nhiên trong tầng.

Ở mỗi tầng, trọng số thiết kế bằng số đơn trong danh sách chia số đơn được rút. Cộng số đơn đã xác minh (số được rút trừ số chưa rõ) sau khi nhân trọng số, rồi chia cho tổng số đơn trong danh sách. Tính thêm hai tỷ lệ đúng hẹn có trọng số: trước hết coi mọi đơn chưa xác minh trong mẫu đều trễ, sau đó coi tất cả đều đúng hẹn. Mỗi tổng đã nhân trọng số đều chia cho quy mô cả danh sách, không chia cho số đơn đã xác minh. Khoảng này xét các ước lượng điểm có thể có của mẫu đã rút, không phải khoảng tin cậy.

In hai dòng \`resolved:phân_số\` và \`estimate:cận_dưới..cận_trên\`. Dùng phân số chính xác đã rút gọn (có thể dùng Fraction của Python); số nguyên không cần ghi /1. Nếu danh sách rỗng, in \`NO FRAME\`. Không nhập dữ liệu thì ví dụ in \`resolved:2/3\` và \`estimate:1/2..5/6\`.`,
  initialCode: `import json
import sys
from fractions import Fraction

source = sys.stdin.read().strip()
rows = json.loads(source or '${JSON.stringify(sample)}')
# Accumulate weighted counts before dividing by the full frame size.`,
  completionTests: [
    {
      rows: [
        ["night", 5, 2, 1, 1],
        ["day", 9, 3, 2, 0],
      ],
      expectedOutput: "resolved:23/28\nestimate:17/28..11/14",
    },
    {
      rows: [
        ["a", 7, 4, 0, 4],
        ["b", 9, 3, 0, 3],
      ],
      expectedOutput: "resolved:0\nestimate:0..1",
    },
    {
      rows: [
        ["a", 11, 11, 3, 0],
        ["b", 4, 2, 2, 0],
      ],
      expectedOutput: "resolved:1\nestimate:7/15..7/15",
    },
    {
      rows: [
        ["big", 1000003, 7, 6, 0],
        ["small", 13, 13, 1, 12],
      ],
      expectedOutput:
        "resolved:250001/250004\nestimate:6000025/7000112..6000109/7000112",
    },
    { rows: [], expectedOutput: "NO FRAME" },
  ].map(({ rows, expectedOutput }) => ({
    input: JSON.stringify(rows),
    expectedOutput,
  })),
};
