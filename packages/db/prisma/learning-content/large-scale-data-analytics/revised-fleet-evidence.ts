import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const revisedFleetEvidenceCode = `from collections import Counter
from fractions import Fraction

original = dict(zip((f"{i:02}" for i in range(1, 11)), "OOOOOOOL??"))
revisions = [
    ("verification", {"09": "O"}),
    ("reopen-and-verify", {"01": "?", "10": "L"}),
    ("correction", {"02": "L"}),
]
target = Fraction(4, 5)

def compare(before, after):
    if not before or before.keys() != after.keys():
        raise ValueError("comparison requires the same nonempty roster")
    if not (set(before.values()) | set(after.values())) <= {"O", "L", "?"}:
        raise ValueError("invalid shipment status")
    n = len(before)
    old, new = Counter(before.values()), Counter(after.values())
    old_low, old_high = Fraction(old["O"], n), Fraction(n - old["L"], n)
    low, high = Fraction(new["O"], n), Fraction(n - new["L"], n)
    decision = "meets" if low >= target else "below" if high < target else "unresolved"
    transitions = [f"{i}:{before[i]}->{after[i]}" for i in sorted(before) if before[i] != after[i]]
    return ",".join(transitions) or "none", old_low, old_high, low, high, decision

previous = original
for label, changes in revisions:
    snapshot = previous | changes
    ids, old_low, old_high, low, high, decision = compare(previous, snapshot)
    print(f"{label}:{ids};{old_low}..{old_high} to {low}..{high};{decision}")
    previous = snapshot`;

export const revisedFleetEvidenceOutput = `verification:09:?->O;7/10..9/10 to 4/5..9/10;meets
reopen-and-verify:01:O->?,10:?->L;4/5..9/10 to 7/10..4/5;unresolved
correction:02:O->L;7/10..4/5 to 3/5..7/10;below`;

export const readingRevisedFleetEvidence = note(
  "trace-fleet-bound-changes-across-evidence-revisions",
  b(
    "Trace what changed when fleet evidence is revised",
    "Truy lại những gì thay đổi khi cập nhật bằng chứng giao hàng",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "An audit can confirm an unknown result, withdraw a confirmation, or correct a known status. A report that shows only net movement cannot tell which happened. For two snapshots to measure the same thing, hold the shipment IDs and the on-time rule fixed. Treat a change in who is counted or how on-time status is defined as a separate comparison.",
          "Đợt đối soát có thể xác nhận một đơn chưa rõ, rút lại xác nhận cũ hoặc sửa kết quả đã ghi. Chỉ nhìn mức tăng giảm cuối cùng thì không biết chuyện nào đã xảy ra. Muốn hai bản chụp cùng đo một chỉ tiêu, hãy giữ nguyên tập mã vận đơn và quy tắc đúng hẹn. Nếu đổi danh sách đơn hoặc đổi cách xác định đúng hẹn, cần tách thành phép so sánh khác.",
        )[lang],
        method: b(
          "Run the code on a roster of ten shipments. O means confirmed on time, L means confirmed late, and ? means unresolved. Apply each set of changes to the preceding snapshot, then compare the two maps by shipment ID. The target is at least eight on time. Print all changed IDs as well as the two bounds; if the roster differs, stop rather than hiding the mismatch inside a rate.",
          "Chạy mã với danh sách mười vận đơn. O là đã xác nhận đúng hẹn, L là đã xác nhận giao trễ, còn ? là chưa rõ. Áp từng nhóm thay đổi vào bản liền trước rồi đối chiếu hai bản theo mã đơn. Mục tiêu là ít nhất tám đơn đúng hẹn. In mọi mã đổi trạng thái cùng hai cận. Nếu hai tập mã khác nhau, dừng lại thay vì để sai lệch chìm trong một tỷ lệ chung.",
        )[lang],
        worked: [
          b(
            "Confirming 09 raises the minimum from seven to eight. The next revision reopens 01 and confirms 10 late: the ceiling is now exactly eight, so the target is possible but no longer established. Correcting 02 from on time to late removes one possible on-time shipment from both endpoints. The ceiling becomes seven; the target is then impossible on this roster under the corrected evidence.",
            "Xác nhận đơn 09 nâng số đúng hẹn tối thiểu từ bảy lên tám. Lần cập nhật sau đưa đơn 01 về trạng thái chưa rõ và xác nhận đơn 10 giao trễ. Tối đa còn đúng tám đơn, nên vẫn có thể đạt nhưng không còn chắc đạt. Sửa đơn 02 từ đúng hẹn thành giao trễ làm cả hai cận giảm một đơn. Khi tối đa chỉ còn bảy, danh sách này không thể đạt theo bằng chứng đã sửa.",
          )[lang],
          pythonFence(revisedFleetEvidenceCode),
          outputFence(revisedFleetEvidenceOutput),
        ].join("\n\n"),
        variationHeading: b(
          "Two edits can cancel in the totals",
          "Hai lần sửa có thể triệt tiêu trong số tổng hợp",
        ),
        variation: b(
          "On the original roster, confirm 09 on time but reopen 01 in the same revision. These two IDs change in opposite directions. The report must record both, even though the old and new lower bounds are both 7/10 and the upper bounds are both 9/10. Save the original snapshot so a reviewer can locate each correction.",
          "Thử xác nhận 09 đúng hẹn đồng thời rút xác nhận của 01 ngay trên bản đầu. Hai mã đổi theo hai chiều ngược nhau. Báo cáo vẫn phải ghi cả hai, dù cận dưới trước và sau đều là 7/10, cận trên đều là 9/10. Giữ lại bản đầu để người kiểm tra lần ra từng chỗ sửa.",
        )[lang],
        practice: [
          b(
            "In the last revision, reopen 02 instead of marking it late. Run the whole sequence. Which endpoint differs from the printed example, and does the decision change?",
            "Ở lần sửa cuối, đưa 02 về chưa rõ thay vì ghi giao trễ. Chạy lại cả chuỗi. Cận nào khác kết quả mẫu? Kết luận có đổi không?",
          ),
          b(
            "The minimum is still 6/10, because 02 is no longer confirmed on time. The maximum stays 8/10, because 02 could still be on time. The status is unresolved, not below target.",
            "Cận dưới vẫn là 6/10 vì không còn xác nhận 02 đúng hẹn. Cận trên giữ ở 8/10 vì 02 vẫn có thể đúng hẹn. Kết luận là chưa rõ, không phải không thể đạt.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "Two snapshots have identical counts and bounds. What would show that individual statuses nevertheless changed?",
    "Hai bản có cùng số đếm và hai cận. Cần xem gì để biết từng đơn có đổi trạng thái hay không?",
  ),
  [
    b(
      "A before-and-after comparison keyed by shipment ID.",
      "Bảng đối chiếu trước và sau theo mã vận đơn.",
    ),
    b(
      "A comparison of the total number of shipments alone.",
      "So riêng tổng số đơn.",
    ),
    b(
      "A wider chart axis for the overall on-time rate.",
      "Mở rộng trục biểu đồ tỷ lệ đúng hẹn chung.",
    ),
  ],
  { correct: 0, minutes: 35 },
);
