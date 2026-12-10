import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const followupPriorityCode = `# (hub, manifest, confirmed on time, confirmed late)
rows = [("A", 30, 20, 4), ("B", 40, 29, 8), ("C", 20, 15, 4), ("D", 10, 8, 2)]
total = sum(n for _, n, _, _ in rows)
known_on_time = sum(on for _, _, on, _ in rows)
unknown = sum(n - on - late for _, n, on, late in rows)
need = (4 * total + 4) // 5

def status(on_time, unresolved):
    if on_time >= need:
        return "meets"
    if on_time + unresolved < need:
        return "below"
    return "unresolved"

print(f"fleet:{total},minimum={need},known={known_on_time},unknown={unknown},"
      f"status={status(known_on_time, unknown)}")
for hub, n, on, late in rows:
    u = n - on - late
    outside = unknown - u
    required = max(0, need - known_on_time - outside)
    minimum = str(required) if required <= u else "NA"
    print(f"{hub}:unknown={u},minimum={minimum},"
          f"if_all_late={status(known_on_time, outside)},"
          f"if_all_on_time={status(known_on_time + u, outside)}")`;

export const followupPriorityOutput = `fleet:100,minimum=80,known=72,unknown=10,status=unresolved
A:unknown=6,minimum=4,if_all_late=below,if_all_on_time=unresolved
B:unknown=3,minimum=1,if_all_late=below,if_all_on_time=unresolved
C:unknown=1,minimum=0,if_all_late=unresolved,if_all_on_time=unresolved
D:unknown=0,minimum=0,if_all_late=unresolved,if_all_on_time=unresolved`;

export const readingFollowupPriority = note(
  "identify-which-unresolved-groups-matter-for-a-fleet-target",
  b(
    "Find which unresolved groups matter for the fleet decision",
    "Tìm nhóm đơn chưa rõ có thể làm đổi kết luận chung",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "A team has time to check only one hub's unresolved shipments today. It can ask which hub could settle the fleet decision, not which hub looks worst among known results. The analysis uses the fixed roster and asks what would follow at the two extremes. It does not assign a probability to either extreme or make assumptions about selection into the missing group.",
          "Hôm nay nhóm chỉ đủ thời gian xác minh các đơn chưa rõ tại một điểm. Câu hỏi là kiểm tra ở đâu có thể giúp chốt kết luận chung, chứ không phải điểm nào có tỷ lệ thấp nhất trong nhóm đã biết. Phân tích giữ nguyên danh sách và xét hai trường hợp cực đoan. Ta không gán xác suất cho hai trường hợp đó hay giả định vì sao một đơn lại chưa rõ kết quả.",
        )[lang],
        method: b(
          "In each row, the third and fourth entries count confirmed on-time and late shipments. Compute the minimum fleet count that reaches the target by rounding the required count up. For a hub, assume every unresolved case outside it is on time and use that best case to find the fewest additional on-time cases needed inside it. Then test two hypothetical outcomes: every unresolved case inside the hub is late, or every one is on time. In both scenarios leave every case outside the hub unresolved.",
          "Mỗi dòng ghi số đơn xác nhận đúng hẹn và giao trễ ở hai cột cuối. Đổi tỷ lệ mục tiêu thành số đơn tối thiểu, làm tròn lên. Với từng điểm, trước hết giả sử mọi đơn chưa rõ ở các điểm khác đều đúng hẹn để xem trong điểm này cần thêm ít nhất bao nhiêu đơn đúng hẹn. Sau đó thử hai tình huống: mọi đơn chưa rõ tại điểm đang xét đều trễ, hoặc đều đúng hẹn. Ở cả hai tình huống, các đơn chưa rõ ở ngoài điểm đó vẫn chưa được xác minh.",
        )[lang],
        worked: [
          b(
            "The fleet needs 80 on-time shipments and has 72 confirmed. A has six unresolved cases; the rest of the fleet has only four. Even with those four on time, at least four of A's six must be on time. Three confirmed late outcomes inside A would therefore rule out the target. Resolving all six in A as on time still would not establish it: the minimum would be 78. The one unknown in C cannot settle the fleet decision on its own.",
            "Toàn bộ cần 80 đơn đúng hẹn, đã xác nhận 72. A còn sáu đơn chưa rõ, bên ngoài A chỉ còn bốn. Ngay cả khi cả bốn đơn bên ngoài đều đúng hẹn, A vẫn cần ít nhất bốn trong sáu đơn đúng hẹn. Vì vậy, xác nhận ba đơn trễ ở A là đủ để loại trừ khả năng đạt. Nếu cả sáu đơn ở A đều đúng hẹn thì vẫn chưa chắc đạt: cận dưới mới là 78. Chỉ xác minh một đơn ở C không thể chốt kết luận chung.",
          )[lang],
          pythonFence(followupPriorityCode),
          outputFence(followupPriorityOutput),
        ].join("\n\n"),
        variationHeading: b(
          "A necessary minimum is not a forecast",
          "Số tối thiểu cần có không phải dự báo",
        ),
        variation: b(
          "The minimum of four at A is conditional on every unknown outside A being on time. If fewer outside cases are on time, A needs more. Use the calculation to compare possible verification plans; do not present the results as evidence that any hub's unknowns are likely late. Add the cost of obtaining a verifiable record before turning this into a work order.",
          "Con số ít nhất bốn ở A chỉ đúng trong trường hợp mọi đơn chưa rõ bên ngoài A đều đúng hẹn. Nếu bên ngoài có ít đơn đúng hẹn hơn, A phải bù thêm. Dùng phép tính để so các phương án xác minh, không dùng để nói đơn chưa rõ của điểm nào dễ trễ hơn. Trước khi giao việc, còn phải cân nhắc chi phí lấy được hồ sơ đủ tin cậy.",
        )[lang],
        practice: [
          b(
            "Change the target to 78%. Adjust both integers in the ceiling formula for a denominator of 100, then rerun. If you can verify just A, could either extreme settle the fleet decision?",
            "Đổi mục tiêu thành 78%. Sửa phép chia lấy trần cho mẫu số 100 rồi chạy lại. Nếu chỉ kiểm tra A, hai trường hợp cực đoan có chốt được kết luận không?",
          ),
          b(
            "Use (78 * total + 99) // 100. Yes. If all six in A were on time, the lower count would reach 78. If all six were late, the maximum would be 76. Both decisions leave the four outside A unresolved.",
            "Dùng (78 * total + 99) // 100. Có. Nếu cả sáu đơn tại A đều đúng hẹn, cận dưới đạt 78. Nếu cả sáu đều trễ, tối đa chỉ còn 76. Cả hai kết luận vẫn để bốn đơn ngoài A ở trạng thái chưa rõ.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "B needs at least one of its three unknown shipments to be on time, even if every unknown outside B is on time. What can checking only B establish?",
    "B cần ít nhất một trong ba đơn chưa rõ đúng hẹn, kể cả khi mọi đơn chưa rõ bên ngoài B đều đúng hẹn. Chỉ kiểm tra B có thể chốt được điều gì?",
  ),
  [
    b(
      "If all three are late, it can rule out the fleet target.",
      "Nếu cả ba đều trễ, có thể loại trừ khả năng đạt mục tiêu chung.",
    ),
    b(
      "If one is on time, it necessarily establishes the fleet target.",
      "Nếu có một đơn đúng hẹn, chắc chắn đạt mục tiêu chung.",
    ),
    b(
      "It establishes that unknown shipments are more likely to be late at B.",
      "Có thể kết luận đơn chưa rõ ở B dễ trễ hơn.",
    ),
  ],
  { correct: 0, minutes: 36 },
);
