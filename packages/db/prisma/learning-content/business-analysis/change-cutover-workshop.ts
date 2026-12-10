import { baLesson, baPractice, t } from "./model";

export const changeCutoverWorkshop = baLesson({
  key: "audit-exception-expiry-and-old-case-integrity",
  title: t(
    "Workshop: Reconcile a limited exception against the approved record",
    "Thực hành: Đối chiếu ngoại lệ có thời hạn với quyết định đã duyệt",
  ),
  minutes: 39,
  workshop: true,
  concept: t(
    "A transition audit compares individual records with the policy that applied at their recorded trigger. It does not infer the correct version from the observed result. Missing trigger information creates a separate reconciliation case. A temporary exception can leave durable evidence even after it ends.",
    "Kiểm chuyển đổi đối chiếu từng hồ sơ với quy tắc có hiệu lực vào mốc đã ghi. Không suy ngược quy tắc từ kết quả hệ thống trả ra. Thiếu mốc thì đưa hồ sơ vào nhóm cần đối chiếu riêng. Ngoại lệ đã hết hiệu lực vẫn phải để lại bằng chứng có thể tra lại.",
  ),
  method: t(
    "Open [the deployment rehearsal register](" +
      baPractice +
      "/change-exception-audit.csv). Times are local on the same business day. The paper exception applies only to new counter receipts from 08:00 inclusive to 16:00 exclusive. It requires two independent initials. Normal routing applies elsewhere; unresolved receipt time means hold for reconciliation. A prior final decision stays intact and is classified preserve before considering the time. Use observed_route to compare, not to derive expected routing.",
    "Mở [sổ diễn tập triển khai](" +
      baPractice +
      "/change-exception-audit.csv). Mọi giờ đều là giờ địa phương trong cùng ngày làm việc. Ngoại lệ dùng sổ giấy chỉ áp cho hồ sơ mới ở quầy từ 08:00, gồm đúng 08:00, đến trước 16:00. Cần hai người ký xác nhận độc lập. Trường hợp khác theo luồng thường; chưa rõ giờ nhận thì tạm giữ để đối chiếu. Hồ sơ đã chốt từ trước phải giữ nguyên và xếp preserve trước khi xét giờ. Cột observed_route chỉ dùng để so kết quả, không dùng suy ra luồng đúng.",
  ),
  worked: t(
    "X01 at 07:59 uses normal. X02 at 08:00 qualifies for paper with two initials. X03 at 12:30 has one initial and must be held, but the record shows paper. X04 is an email claim and stays normal. X05 at 15:59 qualifies with two initials. X06 at 16:00 belongs to normal, not paper. X07 has an unknown time and must be held, not sent down the normal route. X08 was finalized before cutover and should remain preserved; its normal result is incorrect. Expected counts are three normal, two paper, two hold and one preserve. Escalate X03, X06, X07 and X08 separately.",
    "X01 lúc 07:59 theo luồng thường. X02 đúng 08:00 được dùng sổ giấy vì đủ hai chữ ký. X03 lúc 12:30 chỉ có một chữ ký, phải giữ lại nhưng sổ hiện đã dùng luồng giấy. X04 nộp qua email nên theo luồng thường. X05 lúc 15:59 đủ hai chữ ký, được dùng sổ giấy. X06 đúng 16:00 đã về luồng thường, không dùng giấy. X07 chưa rõ giờ, phải tạm giữ chứ không chuyển bình thường. X08 đã chốt từ trước nên phải giữ nguyên; kết quả luồng thường là sai. Đúng ra có ba luồng thường, hai dùng giấy, hai tạm giữ và một giữ nguyên. Báo riêng X03, X06, X07 và X08 để xử lý.",
  ),
  variation: t(
    "Extending the deadline to 17:00 in a scenario copy would make X06 eligible with its two initials, but it does not repair X03, X07 or X08. It is not the effective policy unless the owner approves a new decision.",
    "Nếu trên bản phân tích giả định kéo hạn tới 17:00, X06 có hai chữ ký nên sẽ đủ điều kiện. Điều đó không sửa lỗi X03, X07 hay X08. Hạn mới chưa có hiệu lực nếu người có quyền chưa duyệt.",
  ),
  practice: [
    t(
      "A trustworthy source proves X07 arrived at the counter at 15:00; assume its two initials are verified. Revise the expected counts without editing the original register. Which observed discrepancy disappears?",
      "Nguồn đáng tin xác nhận X07 đến quầy lúc 15:00; giả sử hai chữ ký đã được xác minh. Tính lại số dự kiến mà không sửa sổ gốc. Sai lệch nào biến mất?",
    ),
    t(
      "X07 moves from hold to paper. Expected counts become three normal, three paper, one hold and one preserve. Its observed normal is still wrong, so no discrepancy disappears from this new evidence alone.",
      "X07 đổi từ tạm giữ sang dùng giấy. Dự kiến có ba luồng thường, ba dùng giấy, một tạm giữ và một giữ nguyên. Sổ vẫn ghi X07 theo luồng thường nên chưa có sai lệch nào biến mất chỉ nhờ thông tin mới này.",
    ),
  ],
  check: [
    t(
      "Which case tests the exact expiry boundary?",
      "Hồ sơ nào kiểm đúng mốc hết hiệu lực?",
    ),
    t("X06, received exactly at 16:00.", "X06, nhận đúng 16:00."),
    t(
      "X05, received one minute before expiry.",
      "X05, nhận sớm hơn mốc hết hạn một phút.",
    ),
    t("X07, whose receipt time is unknown.", "X07, chưa rõ giờ nhận."),
  ],
});
