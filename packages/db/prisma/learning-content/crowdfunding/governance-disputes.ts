import { crowdLesson, t } from "./model";

export const readingGovernanceDisputes = crowdLesson({
  key: "triage-a-backer-dispute-with-a-reproducible-record",
  title: t(
    "Handle a dispute without losing the transaction history",
    "Xử lý tranh chấp mà không làm mất lịch sử giao dịch",
  ),
  concept: t(
    "A complaint, an investigation and a completed remedy are distinct stages. A dispute queue needs the original terms and transaction records as they stood when a backer committed, not only the current campaign page. Reopening a case appends evidence rather than deleting the earlier decision.",
    "Khiếu nại, quá trình xác minh và biện pháp đã thực hiện là ba giai đoạn khác nhau. Hồ sơ tranh chấp cần điều khoản và chứng từ đúng lúc người góp cam kết, không chỉ trang chiến dịch đang hiển thị. Nếu mở lại hồ sơ, bổ sung bằng chứng chứ không xóa quyết định trước.",
  ),
  method: t(
    "A backer reports that a tool kit did not arrive. The original campaign confirmation stated delivery would be checked after day 40. At day 43 the organizer supplied a carrier label with no acceptance scan. The fictional policy allows a hold and an independent review; no remedy is automatic simply because the case is opened.",
    "Một người góp báo chưa nhận bộ dụng cụ. Xác nhận gốc của chiến dịch nói sẽ kiểm tra việc giao sau ngày 40. Ngày 43 bên tổ chức gửi nhãn vận chuyển nhưng chưa có lượt quét nhận hàng của hãng. Theo quy tắc giả định, có thể giữ khoản chuyển và xét độc lập; mở hồ sơ không có nghĩa tự động áp một biện pháp.",
  ),
  worked: t(
    "| Stage | Keep in the record | Avoid claiming |\n| --- | --- | --- |\n| Intake | Order ID, original promise, date and requested remedy | A repeat message is a second lost order |\n| Verification | Payment status, carrier evidence and case owner | A printed label is proof of delivery |\n| Decision | Reason, decision maker, action and date | An approved refund is cash already returned |\n| Follow-up | Provider confirmation or reason an appeal reopened the case | An unresolved case can be reported as closed |\n\nKeep an affected release on hold where the fictional policy requires it, then communicate exactly what evidence can resolve the gap. If the policy permits partial release, review unaffected orders separately rather than withholding unrelated funds without reason.",
    "| Giai đoạn | Ghi gì trong hồ sơ | Không nên kết luận |\n| --- | --- | --- |\n| Tiếp nhận | Mã đơn, cam kết gốc, ngày và đề nghị xử lý | Nhắn lại nghĩa là mất thêm một đơn |\n| Xác minh | Trạng thái tiền, chứng từ hãng vận chuyển và người phụ trách | In nhãn nghĩa là đã giao |\n| Quyết định | Lý do, người duyệt, cách xử lý và ngày | Đã duyệt hoàn nghĩa là tiền đã về |\n| Theo dõi | Xác nhận của bên thanh toán hoặc lý do phải mở lại | Hồ sơ chưa rõ có thể báo đã đóng |\n\nNếu quy tắc của bài yêu cầu giữ khoản chuyển liên quan, tiếp tục giữ và nói rõ bằng chứng nào sẽ giải quyết điểm chưa rõ. Nếu được phép chuyển một phần, xem riêng các đơn không liên quan thay vì giữ tiền không có lý do.",
  ),
  variationTitle: t(
    "A duplicate message is not a second remedy",
    "Tin nhắn trùng không tạo thêm một lần xử lý",
  ),
  variation: t(
    "A second message about the same order should attach to the case unless it raises a distinct issue. Track unique orders separately from ticket volume. When checking whether a refund happened, match the actual payment-provider reference to the order before authorizing another transaction.",
    "Tin nhắn thứ hai về cùng đơn nên gắn vào hồ sơ cũ, trừ khi nêu vấn đề khác. Đếm đơn riêng với số yêu cầu hỗ trợ. Khi kiểm tra đã hoàn tiền chưa, so mã giao dịch của bên thanh toán với đơn trước khi duyệt thêm khoản mới.",
  ),
  practice: [
    t(
      "A supervisor approved a refund on day 44. On day 45 the provider still shows pending. How should the case and the cash ledger describe it?",
      "Người phụ trách duyệt hoàn vào ngày 44. Sang ngày 45 bên thanh toán vẫn báo đang chờ. Hồ sơ và sổ tiền nên ghi gì?",
    ),
    t(
      "Record approval and its reason in the case; do not describe the cash as already returned. Track the refund as pending until the provider confirms it, then update both records with the reference.",
      "Ghi đã duyệt và lý do vào hồ sơ; chưa nói tiền đã về. Theo dõi khoản hoàn đang chờ tới khi bên thanh toán xác nhận, rồi cập nhật cả hai nơi kèm mã giao dịch.",
    ),
  ],
  check: [
    t(
      "What evidence distinguishes an approved refund from a completed one?",
      "Bằng chứng nào phân biệt duyệt hoàn và đã hoàn xong?",
    ),
    t(
      "A completed provider transaction tied to the same order.",
      "Giao dịch đã hoàn tất ở bên thanh toán và khớp mã đơn.",
    ),
    t("The current campaign description.", "Mô tả chiến dịch đang hiển thị."),
    t(
      "A second message from the same backer.",
      "Tin nhắn thứ hai của cùng người góp.",
    ),
  ],
  minutes: 32,
});
