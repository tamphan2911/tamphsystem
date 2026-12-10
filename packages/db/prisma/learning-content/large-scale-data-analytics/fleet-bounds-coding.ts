const sample = {
  target: [4, 5],
  hubs: [
    ["N", 5, 4, 0],
    ["S", 5, 2, 2],
  ],
};

export const fleetBoundsCoding = {
  key: "code-fleet-performance-bounds",
  type: "EXERCISE_CODING" as const,
  title: "Compute fleet bounds and check the on-time target",
  titleVi: "Tính cận tỷ lệ toàn bộ và kiểm tra mục tiêu đúng hẹn",
  estimatedMinutes: 30,
  codingLanguage: "python" as const,
  content: `## Task

Read a JSON object with target (two integers [numerator, positive denominator] giving a fraction between 0 and 1) and hubs (a list of [hub, total, known on time, known late]). Each hub label is unique and not ALL. Counts are nonnegative, and the two known counts add to at most the total. Every other shipment is unresolved.

Print a line for each hub in string order, followed by a pooled ALL line. For each line use \`hub:measured=value,bounds=lower..upper,decision=state\`. The measured rate is known on time divided by the sum of known on time and late, or NA if none are known. The lower bound is known on time divided by total; the upper bound includes every unresolved shipment in the numerator. Print reduced exact fractions without /1. If total is zero, print \`measured=NA,bounds=NA,decision=unknown\`.

Use state \`meets\` if the lower bound reaches the target, \`below\` if the upper bound is strictly below it, and \`unresolved\` otherwise. Pool integer counts, not hub rates. If hubs is empty, print just the ALL line with the zero-total fields. With the sample, ALL prints \`ALL:measured=3/4,bounds=3/5..4/5,decision=unresolved\`.`,
  contentVi: `## Bài cần làm

Đọc một đối tượng JSON gồm target (hai số nguyên [tử số, mẫu số dương] tạo thành phân số từ 0 đến 1) và hubs (các dòng [điểm, tổng đơn, đã xác nhận đúng hẹn, đã xác nhận trễ]). Mã điểm không trùng và khác ALL. Các số đếm không âm; tổng hai nhóm đã biết không vượt tổng đơn. Các đơn còn lại chưa rõ kết quả.

In một dòng theo thứ tự mã điểm dạng chuỗi, sau đó in dòng gộp ALL. Dùng mẫu \`điểm:measured=giá_trị,bounds=cận_dưới..cận_trên,decision=trạng_thái\`. Tỷ lệ measured là số đúng hẹn chia tổng số đã xác nhận đúng hẹn hoặc trễ, nếu chưa biết đơn nào thì in NA. Cận dưới lấy số đúng hẹn chia tổng đơn; cận trên cộng mọi đơn chưa rõ vào tử số. In phân số chính xác đã rút gọn, không ghi /1. Nếu tổng bằng 0, in \`measured=NA,bounds=NA,decision=unknown\`.

Dùng \`meets\` nếu cận dưới đạt hoặc vượt mục tiêu, \`below\` nếu cận trên thấp hơn mục tiêu, còn lại dùng \`unresolved\`. Gộp số đếm nguyên, không gộp tỷ lệ của từng điểm. Nếu hubs rỗng thì chỉ in dòng ALL với các trường của tổng bằng 0. Với dữ liệu mẫu, dòng cuối là \`ALL:measured=3/4,bounds=3/5..4/5,decision=unresolved\`.`,
  initialCode: `import json
import sys
from fractions import Fraction

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Use the full roster for the bounds, and only known outcomes for the measured rate.`,
  completionTests: [
    {
      target: [4, 5],
      hubs: [
        ["Q", 5, 4, 0],
        ["N", 5, 2, 2],
      ],
      expectedOutput:
        "N:measured=1/2,bounds=2/5..3/5,decision=below\nQ:measured=1,bounds=4/5..1,decision=meets\nALL:measured=3/4,bounds=3/5..4/5,decision=unresolved",
    },
    {
      target: [1, 2],
      hubs: [
        ["X", 0, 0, 0],
        ["U", 50, 0, 0],
      ],
      expectedOutput:
        "U:measured=NA,bounds=0..1,decision=unresolved\nX:measured=NA,bounds=NA,decision=unknown\nALL:measured=NA,bounds=0..1,decision=unresolved",
    },
    {
      target: [1, 1],
      hubs: [
        ["B", 10, 9, 0],
        ["A", 2, 2, 0],
      ],
      expectedOutput:
        "A:measured=1,bounds=1..1,decision=meets\nB:measured=1,bounds=9/10..1,decision=unresolved\nALL:measured=1,bounds=11/12..1,decision=unresolved",
    },
    {
      target: [2, 3],
      hubs: [
        ["A", 3, 0, 1],
        ["B", 11, 5, 5],
      ],
      expectedOutput:
        "A:measured=0,bounds=0..2/3,decision=unresolved\nB:measured=1/2,bounds=5/11..6/11,decision=below\nALL:measured=5/11,bounds=5/14..4/7,decision=below",
    },
    {
      target: [0, 1],
      hubs: [],
      expectedOutput: "ALL:measured=NA,bounds=NA,decision=unknown",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
