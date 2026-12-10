import { crowdLesson, t } from "./model";

export const readingLendingServicing = crowdLesson({
  key: "trace-payments-through-a-bank-and-a-platform",
  title: t(
    "The app says paid. Which party can verify it?",
    "Ứng dụng báo đã trả: bên nào xác nhận được?",
  ),
  concept: t(
    "In a bank–platform partnership, the brand the borrower sees can differ from the bank that funds the loan, the payment provider, and the party that maintains the official loan ledger. These roles determine which evidence answers a payment question. They do not give every company access to the same records.",
    "Trong mô hình ngân hàng hợp tác với nền tảng, tên người vay thấy trên ứng dụng có thể khác với ngân hàng cấp vốn, đơn vị nhận thanh toán và bên quản lý sổ khoản vay chính thức. Muốn biết một khoản đã trả tới đâu, cần tìm đúng chứng từ theo vai trò của từng bên. Không phải bên nào cũng có quyền xem cùng một bộ hồ sơ.",
  ),
  method: t(
    "Foundry collects applications and displays a payment screen. A bank originates and holds the loans and owns the official servicing ledger. A processor collects installments for the bank. Under this fictional contract Foundry receives an agreed status feed, not account ownership. Match the loan ID and provider transaction reference and note the time-zone cutoff before comparing statuses.",
    "Foundry nhận hồ sơ và hiển thị màn hình thanh toán. Ngân hàng giải ngân, giữ khoản vay và quản lý sổ theo dõi chính thức. Đơn vị thanh toán thu các kỳ trả hộ ngân hàng. Theo hợp đồng giả định, Foundry chỉ nhận dữ liệu trạng thái đã thỏa thuận, không nắm tài khoản khoản vay. Trước khi so trạng thái, đối chiếu mã khoản vay với mã giao dịch và ghi múi giờ dùng để chốt ngày.",
  ),
  worked: t(
    "| At Tuesday 17:00 | Evidence for L17, installment 6 million VND | What it establishes |\n| --- | --- | --- |\n| App | Confirmation page says request received at 15:20 | The request was recorded |\n| Processor | P17 confirmed settled at 16:10, linked to L17 | The 6 million settled to the receiving arrangement |\n| Bank | End-of-day ledger has not yet posted P17 | Application to this loan balance is not confirmed |\n\nSay 'payment settled at the processor; waiting for the bank to post it to the loan'. Ask the bank to reconcile P17 before sending a new collection notice. Do not mark the bank's balance as reduced on the strength of the screen alone. If the bank later posts the payment, preserve both timestamps instead of treating them as the same event.",
    "| Thứ Ba lúc 17:00 | Chứng từ cho kỳ trả 6 triệu đồng của L17 | Cho biết điều gì? |\n| --- | --- | --- |\n| Ứng dụng | Màn hình báo đã nhận yêu cầu lúc 15:20 | Yêu cầu đã được ghi nhận |\n| Bên thanh toán | Mã P17 gắn với L17, xác nhận thanh toán xong lúc 16:10 | Khoản 6 triệu đã đến đầu mối được chỉ định nhận |\n| Ngân hàng | Sổ chốt ngày chưa hạch toán P17 | Chưa xác nhận đã cấn trừ vào dư nợ L17 |\n\nCó thể báo: 'Đã thanh toán qua đơn vị xử lý, đang chờ ngân hàng ghi nhận vào khoản vay'. Nhờ ngân hàng đối chiếu P17 trước khi gửi nhắc thu thêm. Không dùng riêng màn hình ứng dụng để kết luận dư nợ trong sổ ngân hàng đã giảm. Khi ngân hàng ghi nhận, lưu cả hai thời điểm vì đó là hai sự kiện khác nhau.",
  ),
  variationTitle: t(
    "When the payment is correct but the account changes",
    "Khi tiền đã đến nhưng ghi nhầm khoản vay",
  ),
  variation: t(
    "If P17 settled but the bank posted it to L71, the cash total may match and both loan balances can still be wrong. Resolve the mapping through the bank's authorized correction path and retain the original and corrected entries. Do not record the customer's 6 million twice or ask the customer to pay again solely because of this mismatch.",
    "Nếu P17 đã thanh toán nhưng ngân hàng ghi vào L71, tổng tiền vẫn có thể khớp trong khi dư nợ của cả hai khoản đều sai. Đề nghị ngân hàng sửa theo quy trình có thẩm quyền, lưu bút toán cũ và bút toán điều chỉnh. Không ghi thu 6 triệu lần nữa và không yêu cầu khách trả lại chỉ vì sai mã.",
  ),
  practice: [
    t(
      "An app shows 4 million received on Thursday; the processor has a completed reference, but the loan ledger has no entry on Friday. Write the three-state status and the next check.",
      "Ứng dụng báo đã nhận 4 triệu thứ Năm; bên thanh toán có mã hoàn tất nhưng đến thứ Sáu sổ khoản vay chưa có bút toán. Ghi ba trạng thái và bước đối chiếu tiếp theo.",
    ),
    t(
      "App request recorded; processor settlement verified; bank posting not verified. Send the provider reference and loan ID through the approved channel and request the dated posting or an explanation of the exception.",
      "Ứng dụng đã ghi yêu cầu; bên thanh toán đã xác nhận; ngân hàng chưa xác nhận hạch toán. Gửi mã giao dịch và mã khoản vay qua kênh được phép, yêu cầu chứng từ hạch toán có ngày hoặc lý do chưa ghi.",
    ),
  ],
  check: [
    t(
      "Which record establishes that an installment has been applied to a specific loan balance?",
      "Chứng từ nào xác nhận kỳ trả đã được ghi giảm cho một khoản vay cụ thể?",
    ),
    t(
      "A bank ledger posting matched to the correct loan and provider reference.",
      "Bút toán trong sổ ngân hàng khớp cả mã khoản vay và mã giao dịch.",
    ),
    t("The first confirmation screen alone.", "Chỉ màn hình xác nhận ban đầu."),
    t(
      "The platform's weekly total without individual references.",
      "Tổng tuần của nền tảng không có mã từng khoản.",
    ),
  ],
  minutes: 35,
});
