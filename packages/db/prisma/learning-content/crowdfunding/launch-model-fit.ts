import { crowdLesson, crowdModelsSource, t } from "./model";

export const readingLaunchModelFit = crowdLesson({
  key: "choose-a-funding-model-by-what-the-project-can-promise",
  title: t(
    "Choose a promise the project can actually keep",
    "Chọn cách gọi vốn theo cam kết dự án có thể thực hiện",
  ),
  concept: t(
    "Start with the purpose of the money and what the project can deliver, not the popular funding label. A one-time public benefit may have no revenue for repayment. A working product can support rewards only if the production team can meet the obligation. A loan needs dated cash for debt service. Equity gives an ownership claim and changes who shares the future value; it is not a way to promise a fixed return.",
    "Hãy bắt đầu từ việc dùng vốn vào đâu và dự án có thể thực hiện cam kết nào, không chọn theo tên hình thức đang thịnh hành. Một công trình phục vụ cộng đồng có thể không tạo doanh thu để trả nợ. Sản phẩm làm được chưa chắc giao được đủ phần thưởng cho người góp. Vay vốn đòi hỏi có tiền đúng hạn trả nợ. Gọi vốn bằng cổ phần làm thay đổi người cùng hưởng giá trị doanh nghiệp về sau, không phải lời hứa trả lãi cố định.",
  ),
  method: t(
    "A workshop cooperative is considering three requests. Set aside legal eligibility for this classroom comparison; in practice it must be checked separately. List the intended use, a feasible commitment, and evidence required before choosing the form.",
    "Một hợp tác xã có ba đề nghị huy động vốn. Bài này chỉ xét mức phù hợp của các hình thức; nếu làm thật vẫn phải kiểm tra riêng điều kiện pháp lý. Ghi rõ dùng vốn vào đâu, có thể cam kết điều gì và cần kiểm tra bằng chứng nào trước khi chọn.",
  ),
  worked: t(
    "| Project | Evidence available | Initial decision |\n| --- | --- | --- |\n| Free repair tools for a public center | Needs 30 million VND; no charge to users and no operating surplus expected | Consider donations with a clear use-of-funds report; do not rely on future users to repay a loan |\n| First batch of clamps | Working prototype; supplier will reserve 80 units if paid on the agreed date | Consider rewards capped at a documented delivery quantity; check cash timing and costs |\n| Expansion of a paid service | 90 million investment; receipts vary widely in early months and no dated surplus has been verified | Do not assume scheduled repayments fit. Compare staged investment or equity, including ownership and governance implications |\n\nThe difference is the promise, not just the purpose of raising money. A proven production run does not guarantee enough money to deliver a new run. In the third case, equity may share upside and downside but does not prove the business is investable; verify valuation, rights, and whether existing owners accept dilution.",
    "| Dự án | Thông tin hiện có | Lựa chọn ban đầu |\n| --- | --- | --- |\n| Trang bị dụng cụ dùng miễn phí ở trung tâm cộng đồng | Cần 30 triệu đồng; không thu tiền người dùng và không dự kiến có thặng dư vận hành | Cân nhắc nhận ủng hộ kèm báo cáo sử dụng tiền; không trông vào người dùng để trả nợ |\n| Làm lô kẹp đầu tiên | Có mẫu chạy được; nhà cung cấp giữ chỗ cho 80 chiếc nếu trả đúng ngày | Cân nhắc phần thưởng với số lượng không vượt khả năng giao; kiểm tra ngày thu, chi và chi phí |\n| Mở rộng dịch vụ có thu tiền | Cần đầu tư 90 triệu; dòng tiền các tháng đầu dao động mạnh, chưa xác minh có tiền dư vào hạn trả | Chưa nên cam kết lịch trả nợ. So đầu tư theo giai đoạn với bán cổ phần, tính cả quyền sở hữu và quản trị |\n\nĐiểm khác nhau nằm ở cam kết, không chỉ ở mục đích huy động. Đã từng làm được một lô không bảo đảm có đủ tiền giao lô mới. Trong tình huống thứ ba, cổ đông có thể cùng hưởng lãi và chịu lỗ, nhưng chưa thể kết luận dự án đáng đầu tư. Cần kiểm tra mức định giá, quyền của các bên và cổ đông cũ có chấp nhận giảm tỷ lệ sở hữu không.",
  ),
  variationTitle: t(
    "Change one fact, not the model by default",
    "Thay một dữ kiện, chưa cần đổi ngay hình thức gọi vốn",
  ),
  variation: t(
    "Suppose expansion has a signed customer contract paying 35 million after costs in month 4, but a proposed loan demands 12 million in month 2 and the workshop expects no spare cash before month 4. The signed order improves later visibility, not month-2 liquidity. A renegotiated due date might make a loan worth evaluating; the existing terms still do not fit.",
    "Giả sử dịch vụ mở rộng đã có hợp đồng với khách, thu ròng 35 triệu ở tháng 4. Khoản vay dự kiến lại đòi trả 12 triệu ở tháng 2, trong khi xưởng không dự kiến có tiền dư trước tháng 4. Hợp đồng làm khoản thu sau rõ hơn, không giúp có tiền tháng 2. Nếu thương lượng được hạn trả khác thì có thể xét lại khoản vay; lịch hiện tại vẫn không phù hợp.",
  ),
  practice: [
    t(
      "A group needs 45 million for free community classes. It can send a digital thank-you, but cannot promise a seat or repay contributions. Compare a donation with a reward involving a paid third-party class seat. Name the evidence needed for each.",
      "Một nhóm cần 45 triệu mở lớp cộng đồng miễn phí. Nhóm có thể gửi lời cảm ơn điện tử nhưng không cam kết chỗ học hay hoàn vốn. So phương án nhận ủng hộ với phương án tặng chỗ học phải mua của bên thứ ba. Nêu bằng chứng cần có cho mỗi phương án.",
    ),
    t(
      "A thank-you does not require a seat purchase: disclose the planned use and how it will be reported. The class-seat reward creates a specific cost and delivery duty. Confirm price, capacity and booking deadlines before promising it. Neither structure creates a source of loan repayment.",
      "Lời cảm ơn không cần mua chỗ học: công bố dùng tiền vào việc gì và báo cáo ra sao. Phần thưởng chỗ học làm phát sinh chi phí và nghĩa vụ giao cụ thể. Kiểm tra giá, số chỗ và hạn đặt trước khi hứa. Cả hai không tự tạo nguồn trả nợ.",
    ),
  ],
  check: [
    t(
      "Which evidence most directly supports a proposal with a fixed repayment schedule?",
      "Bằng chứng nào trực tiếp nhất để xem có thể cam kết lịch trả nợ cố định?",
    ),
    t(
      "Verified available cash on each contractual due date.",
      "Số tiền dùng được đã kiểm chứng tại từng hạn trả theo hợp đồng.",
    ),
    t("A highly shared campaign page.", "Trang chiến dịch được chia sẻ nhiều."),
    t(
      "An offer to give a digital thank-you to donors.",
      "Dự định gửi lời cảm ơn điện tử cho người ủng hộ.",
    ),
  ],
  further: t(
    "Read the fundraising model choice frameworks in Chapter 2 ([Source](" +
      crowdModelsSource +
      ")). Identify a branch that fits the public center and one assumption that the workshop would still need to verify.",
    "Đọc phần chọn hình thức huy động trong Chương 2 (tiếng Anh, [Source](" +
      crowdModelsSource +
      ")). Chỉ ra một nhánh phù hợp với trung tâm cộng đồng và một giả định xưởng vẫn phải kiểm tra.",
  ),
  minutes: 38,
});
