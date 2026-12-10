import { crowdLesson, t } from "./model";

export const readingGovernanceEvidenceWindow = crowdLesson({
  key: "check-which-payout-evidence-is-valid-at-approval",
  title: t(
    "Old evidence can answer the wrong payout question",
    "Chứng từ cũ có thể xác nhận sai tài khoản cần chuyển",
  ),
  concept: t(
    "A verification record is tied to a subject, an account, a purpose and a time. Evidence may become stale without becoming false. A change of destination can invalidate that check for the new account without invalidating identity evidence for the organizer.",
    "Mỗi lần xác minh gắn với một đối tượng, tài khoản, mục đích và thời điểm. Chứng từ hết giá trị cho quyết định hiện tại không có nghĩa chứng từ sai. Khi đổi tài khoản nhận, cần xác minh lại tài khoản mới nhưng không nhất thiết làm lại việc xác minh danh tính người tổ chức.",
  ),
  method: t(
    "In a fictional Foundry workflow, organizer identity is valid for 90 elapsed days and must match the current organizer. Destination evidence must match the actual receiving account and be at most 14 elapsed days old. A delivery report applies to its named order batch only. Check every item at the planned approval day rather than at the day the request was filed.",
    "Trong quy trình giả định của Foundry, xác minh danh tính có hiệu lực trong 90 ngày đã trôi qua và phải đúng người tổ chức hiện tại. Xác nhận tài khoản phải đúng tài khoản thực nhận và không quá 14 ngày. Biên bản giao hàng chỉ dùng cho lô đơn ghi trên biên bản. Kiểm tra từng mục ở ngày dự kiến duyệt, không chỉ ngày nộp đề nghị.",
  ),
  worked: t(
    "| Check on day 40 | Available evidence | Conclusion |\n| --- | --- | --- |\n| Organizer | Correct identity checked on day 1 | Age 39; valid under the exercise policy |\n| Receiving account | Account A checked on day 30, changed to B on day 38 | Age 10, but record is for the wrong account |\n| Delivery | Batch D2 completed, report identifies D2 | Valid for D2 only |\n\nHold for destination B verification. Do not backdate evidence or cancel the valid identity result. Verify B independently through an established contact and record what was checked, the timestamp and which request it supports.",
    "| Kiểm tra ngày 40 | Chứng từ hiện có | Kết luận |\n| --- | --- | --- |\n| Người tổ chức | Đúng danh tính, xác minh ngày 1 | Đã 39 ngày, còn hiệu lực theo bài |\n| Tài khoản nhận | Tài khoản A xác nhận ngày 30, đổi sang B ngày 38 | Mới 10 ngày nhưng sai tài khoản |\n| Giao hàng | Lô D2 đã hoàn tất, biên bản ghi đúng D2 | Chỉ dùng cho D2 |\n\nTạm giữ đến khi xác minh B. Không ghi lùi ngày chứng từ và không bỏ xác minh danh tính còn hiệu lực. Xác nhận B độc lập qua đầu mối đã có, rồi ghi đã kiểm tra gì, lúc nào và cho đề nghị nào.",
  ),
  variationTitle: t(
    "A valid check can expire while an appeal is open",
    "Chứng từ còn hiệu lực có thể quá hạn trong lúc chờ xử lý",
  ),
  variation: t(
    "Suppose B is checked on day 41 but approval waits until day 57. That check is 16 days old and must be refreshed even if the account did not change. The 90-day identity check is still valid. Apply the rules separately and document the remaining blocker.",
    "Giả sử B được xác minh ngày 41 nhưng tới ngày 57 mới duyệt. Đã qua 16 ngày nên phải cập nhật xác nhận tài khoản dù không đổi. Xác minh danh tính theo giới hạn 90 ngày vẫn còn hiệu lực. Áp điều kiện riêng và ghi rõ còn vướng bước nào.",
  ),
  practice: [
    t(
      "On day 54, a request names account B, checked on day 40, and batch D3. All earlier records stay the same. Identify what passes at the exact age boundary and what still blocks approval.",
      "Ngày 54, đề nghị ghi tài khoản B đã xác minh ngày 40 và lô D3. Các chứng từ trước đó giữ nguyên. Chỉ ra mục đạt đúng giới hạn số ngày và mục vẫn chưa đạt.",
    ),
    t(
      "B is exactly 14 days old and passes. The organizer identity also passes at age 53. The D2 report does not establish delivery of D3, so only the batch evidence is still missing.",
      "B đúng 14 ngày nên đạt. Danh tính cũng còn hiệu lực ở ngày thứ 53 kể từ lúc xác minh. Biên bản D2 không xác nhận giao lô D3, nên còn thiếu chứng từ đúng lô.",
    ),
  ],
  check: [
    t(
      "Is a ten-day-old verification of account A enough to pay account B?",
      "Xác nhận tài khoản A cách đây mười ngày có đủ để chuyển cho B không?",
    ),
    t(
      "No; it is recent but refers to a different account.",
      "Không; chứng từ còn mới nhưng dùng cho tài khoản khác.",
    ),
    t(
      "Yes, because any recent destination check applies.",
      "Có, vì xác nhận còn mới dùng được cho mọi tài khoản.",
    ),
    t(
      "Only if the campaign has a positive reputation.",
      "Có nếu chiến dịch được đánh giá tốt.",
    ),
  ],
  minutes: 34,
});
