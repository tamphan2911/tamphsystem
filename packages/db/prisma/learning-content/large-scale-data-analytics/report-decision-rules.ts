import { bilingual, note } from "../economics-sessions";
import { readingBody } from "../reading-structure";
import { b, outputFence, pythonFence } from "./contract";

export const reportDecisionRulesCode = `# hub, dispatches, verified, on time
cases = [("PIER", 20, 14, 10), ("FIELD", 20, 15, 10),
         ("RIDGE", 20, 15, 12), ("YARD", 4, 4, 2), ("DEPOT", 0, 0, 0)]

def route(total, verified, timely):
    if not 0 <= timely <= verified <= total:
        raise ValueError("invalid counts")
    if total == 0:
        return "no-dispatches"
    if 4 * verified < 3 * total:
        return "check-evidence"
    if verified < 5:
        return "insufficient-support"
    if 5 * timely < 4 * verified:
        return "review-delivery"
    return "monitor"

for hub, *counts in cases:
    print(f"{hub}:{route(*counts)}")`;

export const reportDecisionRulesOutput = `PIER:check-evidence
FIELD:review-delivery
RIDGE:monitor
YARD:insufficient-support
DEPOT:no-dispatches`;

export const readingReportDecisionRules = note(
  "route-dispatch-investigations-with-declared-evidence-rules",
  b(
    "Decide whether to investigate evidence or delivery first",
    "Quyết định kiểm tra dữ liệu hay giao hàng trước",
  ),
  bilingual((lang) =>
    readingBody(
      {
        concept: b(
          "The team has one shift to investigate. Commit to an evidence rule before seeing the counts, and make the recommendation no stronger than the rule supports. A hub routed to delivery review is a place to look for the cause of known delays; it is not a finding that the operation failed its target for all dispatches.",
          "Nhóm có một ca để điều tra. Hãy chốt quy tắc xem xét bằng chứng trước khi nhìn số đếm, rồi chỉ đưa ra đề xuất trong giới hạn quy tắc đó. Chuyển một điểm sang kiểm tra giao hàng nghĩa là tìm nguyên nhân các ca trễ đã biết, không phải kết luận toàn bộ đơn tại đó không đạt.",
        )[lang],
        method: b(
          "The example rules are illustrative. First handle an empty roster. Next send coverage below 3/4 to evidence checks. If coverage passes but there are fewer than five measured cases, request more evidence without a rate-based decision. Otherwise send an observed rate strictly below 4/5 to delivery review; monitor the rest. Integer cross-products keep the boundary exact. These criteria do not imply statistical significance.",
          "Các mốc ở đây chỉ để luyện. Trước hết xử lý danh sách không có đơn. Nếu chưa đủ 3/4 đơn có số đo thì kiểm tra dữ liệu. Nếu qua mốc này nhưng có dưới năm đơn đã xác minh, cần thêm bằng chứng trước khi xét tỷ lệ. Các trường hợp còn lại: tỷ lệ quan sát dưới 4/5 thì kiểm tra giao hàng, từ 4/5 trở lên tiếp tục theo dõi. Nhân chéo số nguyên để giữ đúng mốc; các điều kiện này không phải kiểm định thống kê.",
        )[lang],
        worked: [
          pythonFence(reportDecisionRulesCode),
          outputFence(reportDecisionRulesOutput),
          b(
            "PIER has 14/20 verified and does not reach the coverage cutoff. FIELD and RIDGE both have exactly 15/20, which passes. FIELD's 10/15 sends it to delivery review, while RIDGE's 12/15 is exactly 4/5 and stays on monitoring. YARD has full coverage but only four verified shipments; its two late outcomes can be noted, not used to trigger this rate rule.",
            "PIER có 14/20 đơn đã xác minh nên chưa qua mốc. FIELD và RIDGE đều có đúng 15/20 nên đạt điều kiện này. FIELD có 10/15 đơn đúng hẹn và được chuyển sang kiểm tra giao hàng. RIDGE có 12/15, đúng bằng 4/5 nên tiếp tục theo dõi. YARD đã xác minh đủ nhưng chỉ có bốn đơn; vẫn ghi nhận hai đơn trễ, song chưa kích hoạt quy tắc theo tỷ lệ này.",
          )[lang],
        ].join("\n\n"),
        variationHeading: b(
          "Write the next action and what would change it",
          "Ghi việc tiếp theo và điều kiện đổi hướng",
        ),
        variation: b(
          "For FIELD, ask the dispatch lead to review proof times and route conditions for the five confirmed late shipments. If a separate source reveals timestamp errors, reconcile the evidence and rerun the rule before recommending a service change. For PIER, start by having the data owner compare unmatched IDs with the carrier's proof records. Do not choose a general staffing change from either line alone.",
          "Với FIELD, đề nghị trưởng nhóm điều phối xem thời điểm giao và điều kiện tuyến của năm đơn đã xác nhận trễ. Nếu nguồn độc lập cho thấy sai lệch dấu thời gian, đối chiếu lại rồi chạy quy tắc trước khi đề xuất thay đổi dịch vụ. Với PIER, đề nghị người phụ trách dữ liệu so các mã chưa đối chiếu với hồ sơ giao hàng của hãng vận chuyển. Chỉ một dòng kết quả ở mỗi nơi chưa đủ để đổi bố trí nhân sự chung.",
        )[lang],
        practice: [
          b(
            "At PIER, independently verify one previously unresolved shipment as late. Keep the roster fixed. Rerun and write two sentences explaining why the recommendation changes without claiming the delivery operation just worsened.",
            "Tại PIER, dùng nguồn độc lập xác nhận một đơn chưa rõ là giao trễ. Giữ nguyên danh sách. Chạy lại rồi viết hai câu giải thích vì sao đề xuất đổi mà không nói hoạt động giao hàng vừa xấu đi.",
          ),
          b(
            "Coverage rises from 14/20 to 15/20 and the measured on-time rate is 10/15, so the rule now sends PIER to delivery review. The new source resolved a past outcome; it did not create a new late delivery.",
            "Số có xác minh tăng từ 14/20 lên 15/20, còn tỷ lệ đúng hẹn trong nhóm đó là 10/15, nên quy tắc chuyển PIER sang kiểm tra giao hàng. Nguồn mới làm rõ một kết quả cũ, không tạo thêm lượt giao trễ mới.",
          ),
        ],
      },
      lang,
    ),
  ),
  b(
    "A hub has full coverage, four measured shipments and a low observed on-time rate. What should this rule return?",
    "Một điểm có đủ số đo, nhưng chỉ có bốn đơn và tỷ lệ đúng hẹn quan sát thấp. Quy tắc trả gì?",
  ),
  [
    b(
      "Insufficient support for this rate-based rule.",
      "Chưa đủ số đơn để áp quy tắc theo tỷ lệ này.",
    ),
    b(
      "Missing evidence on most of the roster.",
      "Thiếu bằng chứng cho phần lớn danh sách.",
    ),
    b(
      "Proven underperformance across future shifts.",
      "Đã chứng minh hiệu suất thấp ở các ca sau.",
    ),
  ],
  { correct: 0, minutes: 39 },
);
