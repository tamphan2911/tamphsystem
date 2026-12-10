import { crowdLesson, t } from "./model";

export const readingGovernanceEvidence = crowdLesson({
  key: "verify-discrepancies-before-classifying-a-campaign",
  title: t(
    "Verify a warning sign before judging a campaign",
    "Xác minh dấu hiệu bất thường trước khi kết luận",
  ),
  concept: t(
    "A warning sign is a reason to investigate, not evidence enough to label a person dishonest. A payout decision needs recorded evidence of the organizer's authority, the account destination and the purpose of the requested release. State the evidence gap and assign a proportional response.",
    "Dấu hiệu bất thường là lý do cần kiểm tra, chưa đủ để kết luận một người gian dối. Khi quyết định chuyển tiền, cần lưu bằng chứng bên tổ chức có quyền yêu cầu, tiền chuyển tới đâu và khoản đó dùng làm gì. Ghi rõ thiếu bằng chứng nào rồi chọn cách xử lý tương xứng.",
  ),
  method: t(
    "Foundry receives a verified organizer profile, two versions of a supplier quote and a last-minute change to the destination account. The platform's fictional policy requires independent confirmation of any destination change before paying. Review the source of each record, what is known, and what remains uncertain. Do not share personal documents in the workshop.",
    "Foundry nhận hồ sơ tổ chức đã xác minh, hai bản báo giá và yêu cầu đổi tài khoản nhận tiền sát hạn. Quy tắc giả định của nền tảng là phải xác nhận độc lập mọi thay đổi tài khoản trước khi chuyển. Với từng chứng từ, xem nguồn, điều đã biết và điều chưa rõ. Không đưa giấy tờ cá nhân vào bài tập.",
  ),
  worked: t(
    "| Observation | What is established | Next check |\n| --- | --- | --- |\n| Organizer passed the identity check before launch | The existing profile was checked | Confirm the same party authorized the current request |\n| Updated quote lists a different delivery date | The two versions disagree | Verify which quote is current using the supplier confirmation |\n| Requested account differs from the verified account | The destination changed, but authority is not established | Hold the transfer and confirm the change through an already verified contact |\n\nThe file is incomplete for payout; it is not a fraud verdict. Keep the previous destination and both quote versions in the record. A cleared check needs a source and timestamp, not just a free-text “verified” note.",
    "| Quan sát | Điều đã biết | Bước tiếp theo |\n| --- | --- | --- |\n| Bên tổ chức đã xác minh danh tính trước khi mở | Hồ sơ cũ đã được kiểm tra | Xác nhận đúng bên đó cho phép yêu cầu lần này |\n| Báo giá mới ghi ngày giao khác | Hai bản ghi khác nhau | Đối chiếu xác nhận từ nhà cung cấp để biết bản nào còn hiệu lực |\n| Tài khoản yêu cầu khác tài khoản đã xác minh | Đích nhận đã đổi nhưng chưa rõ ai cho phép | Tạm giữ khoản chuyển và xác nhận qua đầu mối đã xác minh từ trước |\n\nHồ sơ chưa đủ để chuyển tiền, không phải kết luận gian lận. Lưu đích nhận cũ và cả hai báo giá. Kết quả kiểm tra phải có nguồn và thời điểm, không chỉ ghi chung chung là “đã xác minh”.",
  ),
  variationTitle: t(
    "Do not carry an old check across a changed decision",
    "Không dùng kết quả kiểm tra cũ cho yêu cầu đã thay đổi",
  ),
  variation: t(
    "If authorization is confirmed but the destination account changes again, recheck the new destination. A prior identity check is still useful, but it does not answer the new payment question. Do not void an approved payment record; record the new request and why it is pending.",
    "Nếu đã xác nhận quyền yêu cầu nhưng tài khoản nhận đổi lần nữa, kiểm tra lại đích nhận mới. Kết quả xác minh danh tính cũ vẫn hữu ích, nhưng không trả lời câu hỏi chuyển tiền mới. Không xóa hồ sơ đã duyệt; ghi yêu cầu mới và lý do còn chờ.",
  ),
  practice: [
    t(
      "The organizer verifies the destination using the independent channel, but the supplier has not confirmed the changed schedule. What is cleared, and what remains open?",
      "Bên tổ chức đã xác nhận tài khoản qua kênh độc lập, nhưng nhà cung cấp chưa xác nhận lịch mới. Điều gì đã rõ, điều gì còn chờ?",
    ),
    t(
      "The destination check can pass. The delivery schedule is still unverified; keep the hold if that schedule is required for release and record the missing supplier confirmation.",
      "Bước kiểm tra tài khoản có thể đạt. Lịch giao vẫn chưa xác minh; nếu đó là điều kiện chuyển tiền thì tiếp tục giữ và ghi rõ còn thiếu xác nhận nhà cung cấp.",
    ),
  ],
  check: [
    t(
      "What does a changed payout account justify on its own under the stated policy?",
      "Theo quy tắc trong bài, riêng việc đổi tài khoản nhận tiền dẫn đến xử lý gì?",
    ),
    t(
      "Pause that payout for an independent destination check.",
      "Tạm giữ khoản chuyển để kiểm tra độc lập tài khoản mới.",
    ),
    t("Declare publicly that fraud occurred.", "Công bố đã có gian lận."),
    t(
      "Treat the old identity check as approval for any account.",
      "Coi xác minh danh tính cũ là duyệt mọi tài khoản nhận.",
    ),
  ],
  minutes: 29,
});
