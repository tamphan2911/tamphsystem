const sample = {
  target: [3, 4],
  hubs: [
    ["R", 5, 2, 1],
    ["Q", 7, 5, 1],
  ],
};

export const followupPriorityCoding = {
  key: "code-hub-followup-decision-scenarios",
  type: "EXERCISE_CODING" as const,
  title: "Test what each fleet follow-up could establish",
  titleVi: "Đánh giá từng phương án xác minh theo kết luận có thể chốt",
  estimatedMinutes: 34,
  codingLanguage: "python" as const,
  content: `## Task

Read JSON with \`target\` (integer numerator and positive denominator, fraction from 0 to 1) and \`hubs\` (rows of hub, total shipments, known on time, known late). Labels are unique strings other than ALL. Counts are nonnegative; the two known counts do not sum to more than the total. Every other shipment is unresolved.

Print \`ALL:needed=N,status=S\` first. Needed is the total on-time count required to meet the fleet target, rounded up to a whole shipment. Use \`meets\` if the confirmed count reaches N, \`below\` if even adding every unresolved shipment would leave it short, and \`unresolved\` otherwise. For an empty fleet print only \`ALL:needed=NA,status=unknown\`.

For each hub in string order, print \`hub:min_on_time=M,all_late=S1,all_on_time=S2\`. M is the minimum number of that hub's unresolved shipments that must be on time **even if all outside unknowns were on time**. Print NA if even the best fleet outcome cannot reach N. For S1 and S2, resolve all unknowns in this hub as late and as on time, respectively, without resolving any unknowns outside it. If a hub has no unknowns, still print its line for a nonempty fleet. The sample prints:

\`\`\`text
ALL:needed=9,status=unresolved
Q:min_on_time=0,all_late=unresolved,all_on_time=unresolved
R:min_on_time=1,all_late=below,all_on_time=meets
\`\`\``,
  contentVi: `## Bài cần làm

Đọc JSON gồm \`target\` (tử số nguyên, mẫu số nguyên dương, phân số từ 0 đến 1) và \`hubs\` (các dòng gồm mã điểm, tổng số đơn, số xác nhận đúng hẹn, số xác nhận trễ). Mã điểm là chuỗi, không trùng và khác ALL. Các số đếm không âm; tổng hai nhóm đã xác nhận không vượt quá tổng đơn. Đơn còn lại chưa rõ kết quả.

In trước dòng \`ALL:needed=N,status=S\`. N là tổng số đơn đúng hẹn cần có để đạt mục tiêu chung, làm tròn lên đến số nguyên. In \`meets\` nếu số xác nhận đúng hẹn đã đạt N, \`below\` nếu cộng hết đơn chưa rõ vẫn không đủ N, còn lại in \`unresolved\`. Nếu toàn bộ không có đơn nào, chỉ in \`ALL:needed=NA,status=unknown\`.

Với mỗi điểm theo thứ tự mã dạng chuỗi, in \`điểm:min_on_time=M,all_late=S1,all_on_time=S2\`. M là số đơn chưa rõ tối thiểu tại điểm này phải đúng hẹn, **ngay cả khi mọi đơn chưa rõ bên ngoài đều đúng hẹn**. In NA nếu ngay cả kết quả tốt nhất của toàn bộ cũng chưa đạt N. Để tính S1 và S2, lần lượt coi các đơn chưa rõ tại điểm này đều trễ và đều đúng hẹn; giữ các đơn chưa rõ bên ngoài ở nguyên trạng thái. Điểm không còn đơn chưa rõ vẫn có một dòng nếu toàn bộ có đơn. Kết quả mẫu:

\`\`\`text
ALL:needed=9,status=unresolved
Q:min_on_time=0,all_late=unresolved,all_on_time=unresolved
R:min_on_time=1,all_late=below,all_on_time=meets
\`\`\``,
  initialCode: `import json
import sys

source = sys.stdin.read().strip()
data = json.loads(source or '${JSON.stringify(sample)}')
# Compute the fleet threshold once, then resolve one hub at a time.`,
  completionTests: [
    {
      ...sample,
      expectedOutput:
        "ALL:needed=9,status=unresolved\nQ:min_on_time=0,all_late=unresolved,all_on_time=unresolved\nR:min_on_time=1,all_late=below,all_on_time=meets",
    },
    {
      target: [4, 5],
      hubs: [
        ["B", 4, 2, 2],
        ["A", 5, 3, 0],
      ],
      expectedOutput:
        "ALL:needed=8,status=below\nA:min_on_time=NA,all_late=below,all_on_time=below\nB:min_on_time=NA,all_late=below,all_on_time=below",
    },
    {
      target: [1, 2],
      hubs: [
        ["B", 5, 4, 1],
        ["A", 2, 0, 0],
        ["EMPTY", 0, 0, 0],
      ],
      expectedOutput:
        "ALL:needed=4,status=meets\nA:min_on_time=0,all_late=meets,all_on_time=meets\nB:min_on_time=0,all_late=meets,all_on_time=meets\nEMPTY:min_on_time=0,all_late=meets,all_on_time=meets",
    },
    {
      target: [0, 1],
      hubs: [["A", 0, 0, 0]],
      expectedOutput: "ALL:needed=NA,status=unknown",
    },
    {
      target: [1, 1],
      hubs: [
        ["A", 3, 0, 0],
        ["B", 1, 0, 0],
      ],
      expectedOutput:
        "ALL:needed=4,status=unresolved\nA:min_on_time=3,all_late=below,all_on_time=unresolved\nB:min_on_time=1,all_late=below,all_on_time=unresolved",
    },
  ].map(({ expectedOutput, ...input }) => ({
    input: JSON.stringify(input),
    expectedOutput,
  })),
};
