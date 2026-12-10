import { crowdLesson, t } from "./model";

export const institutionsSource =
  "https://link.springer.com/chapter/10.1007/978-3-030-46309-0_9";

export const readingGovernanceRules = crowdLesson({
  key: "separate-promises-platform-policies-and-applicable-rules",
  title: t(
    "Which document answers which question?",
    "Muốn biết nghĩa vụ, cần xem văn bản nào?",
  ),
  concept: t(
    "Reputation can encourage people to contribute, but it does not define their rights. First identify the money that moves and what the contributor can claim. Then separate the accepted terms, the platform's operating rules, and the public rules that actually apply. A withheld amount is not necessarily tax; a platform fee sheet cannot settle that question.",
    "Uy tín có thể khiến nhiều người sẵn lòng góp tiền, nhưng không quyết định họ có quyền gì. Trước hết hãy xem tiền chuyển từ ai đến ai và người góp có quyền yêu cầu điều gì. Sau đó tách điều khoản đã chấp nhận, quy chế vận hành của nền tảng và quy định pháp luật áp dụng. Một khoản bị giữ lại chưa chắc là thuế; bảng phí của nền tảng không trả lời được việc đó.",
  ),
  method: t(
    "Foundry advertises a 'support package'. The page mentions a sample product, while the contract promises repayment of the amount advanced plus a fixed premium after 12 months. The contributor and workshop are in different hypothetical jurisdictions. Write down the parties, their promises and locations, where the offer is made, the agreement date, and the version of each document. The name on the page is not a legal classification.",
    "Foundry quảng bá một 'gói ủng hộ'. Trang giới thiệu nói có sản phẩm mẫu, còn hợp đồng hứa hoàn trả khoản tiền ứng trước kèm một khoản cố định sau 12 tháng. Người góp và xưởng ở hai khu vực pháp lý giả định khác nhau. Ghi lại các bên, cam kết và địa điểm của từng bên, nơi chào mời, ngày giao kết và phiên bản từng văn bản. Tên gói trên trang không quyết định bản chất pháp lý.",
  ),
  worked: t(
    "| Question | What to read or obtain |\n| --- | --- |\n| What did the payer accept then? | The accepted agreement and offer as shown at checkout |\n| Why does Foundry hold the transfer? | The applicable platform policy and timestamped case record |\n| Could there be a licensing, disclosure, or tax duty? | The official text in the relevant jurisdiction, its scope and effective date, and qualified review of the facts |\n| What was withheld, and where did it go? | The statement and ledger separating gross receipts, fees, any identified withholding, and the amount paid |\n\nReport the contractual promise and the hold as separate facts. Mark any legal duty as unresolved until verified. Do not infer that the offer is authorized or that a deduction is tax from the platform's wording.",
    "| Câu hỏi | Cần xem hoặc yêu cầu gì? |\n| --- | --- |\n| Bên trả tiền đã chấp nhận gì lúc đó? | Điều khoản đã chấp nhận và nội dung chào mời ở bước thanh toán |\n| Vì sao Foundry giữ khoản chuyển? | Quy chế nền tảng áp dụng và hồ sơ ghi thời điểm, lý do tạm giữ |\n| Có nghĩa vụ xin phép, công bố hay nộp thuế không? | Văn bản chính thức tại nơi có liên quan, phạm vi và ngày hiệu lực, cùng ý kiến chuyên môn dựa trên sự việc cụ thể |\n| Khoản nào bị giữ lại và được chuyển đi đâu? | Sao kê và sổ tách số thu gộp, phí, khoản khấu trừ nếu ghi riêng và số thực trả |\n\nBáo cáo cam kết trong hợp đồng và việc nền tảng tạm giữ như hai sự kiện riêng. Ghi rõ nghĩa vụ theo pháp luật chưa xác định nếu chưa kiểm tra. Không suy từ cách gọi của nền tảng rằng giao dịch được phép hoặc một khoản cụ thể là thuế.",
  ),
  variationTitle: t(
    "Read the version tied to the transaction",
    "Đọc đúng phiên bản tại ngày giao dịch",
  ),
  variation: t(
    "Suppose Foundry updates its payout policy a month after the first payment. Keep both versions and verify which one governs the decision. For official texts, the publication date is not necessarily the effective date. Check the version in force on the relevant date and any transition provisions.",
    "Giả sử Foundry sửa quy chế chi tiền một tháng sau khoản thanh toán đầu tiên. Giữ cả hai phiên bản và kiểm tra văn bản nào áp dụng cho quyết định đang xét. Với văn bản chính thức, ngày ban hành không nhất thiết là ngày có hiệu lực. Hãy kiểm tra bản có hiệu lực vào ngày liên quan và điều khoản chuyển tiếp nếu có.",
  ),
  practice: [
    t(
      "A statement shows 50 million VND collected, 4 million labeled platform service fee, and net payment of 46 million. What is known and what remains open?",
      "Sao kê ghi thu 50 triệu đồng, 4 triệu ghi là phí dịch vụ nền tảng và thực trả 46 triệu. Đã biết gì và còn chưa rõ gì?",
    ),
    t(
      "The stated amounts reconcile: 50 - 4 = 46. The statement labels the deduction as a service fee. It does not establish whether separate taxes apply or whether any tax was remitted.",
      "Số trên sao kê khớp: 50 - 4 = 46. Sao kê ghi khoản trừ là phí dịch vụ. Điều đó không cho biết các bên có nghĩa vụ thuế riêng hay đã nộp thuế chưa.",
    ),
  ],
  check: [
    t(
      "Which evidence is relevant to the legal scope of an offer on a historical date?",
      "Muốn biết quy định nào áp dụng cho một đợt chào mời trước đây, cần xem gì?",
    ),
    t(
      "Facts about the offer and parties, plus the official text then in force.",
      "Thông tin về các bên và nội dung chào mời, cùng văn bản chính thức có hiệu lực lúc đó.",
    ),
    t("The current number of backers.", "Số người góp hiện nay."),
    t(
      "A marketing description with a high rating.",
      "Lời quảng bá đi kèm điểm đánh giá cao.",
    ),
  ],
  further: t(
    "Read Conceptual Background in [Chapter 9](" +
      institutionsSource +
      "). Find one example of how trust affects participation and one example of a formal protection. The chapter is conceptual, not current legal guidance.",
    "Đọc phần cơ sở lý thuyết ở [Chương 9](" +
      institutionsSource +
      "). Tìm một ví dụ niềm tin ảnh hưởng đến việc tham gia và một ví dụ về cơ chế bảo vệ chính thức. Đây là tài liệu lý thuyết, không phải hướng dẫn pháp luật hiện hành.",
  ),
  minutes: 34,
});
