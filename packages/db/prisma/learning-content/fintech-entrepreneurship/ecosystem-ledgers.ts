import { fintechLesson, source, sources, t } from "./model";

export const ecosystemLedgers = [
  fintechLesson({
    key: "draw-separate-flows-for-money-and-information",
    title: t(
      "Map the movement of money and records separately",
      "Vẽ riêng luồng tiền và luồng thông tin",
    ),
    concept: t(
      "A money flow changes who has cash or who can claim it. An information flow sends an instruction, status, document, or data item between parties. A payment-status message may arrive before or after money moves. Knowing which event happened matters because the record's owner and the party that can resolve a problem need not be the same.",
      "Luồng tiền cho biết ai nhận tiền hoặc ai có quyền nhận tiền. Luồng thông tin là lệnh, trạng thái, chứng từ hoặc dữ liệu chuyển giữa các bên. Thông báo trạng thái có thể đến trước hoặc sau khi tiền chuyển. Cần biết sự kiện nào đã xảy ra vì bên giữ thông tin chưa chắc là bên có quyền xử lý sai sót.",
    ),
    method: t(
      "List the parties, then draw one arrow for the instruction or data and a separate arrow for each verified cash movement. Label every arrow with its source, destination, and evidence. Add the party the customer should contact and the party able to verify or correct the event. Avoid drawing a cash arrow just because an app processes a record.",
      "Liệt kê các bên. Vẽ một mũi tên cho lệnh hoặc dữ liệu, và mũi tên riêng cho từng lần chuyển tiền đã xác minh. Ghi nguồn, nơi nhận và chứng từ lên từng mũi tên. Nêu khách cần liên hệ ai và ai có thể xác minh hoặc sửa sự kiện. Đừng vẽ mũi tên tiền chỉ vì ứng dụng xử lý một bản ghi.",
    ),
    worked: t(
      "At a food stall, the point-of-sale app sends a 180,000 VND order reference to a payment partner. The partner reports acceptance. The stall's bank confirms a later deposit of 176,000, with an agreed 4,000 processing fee on the payout statement. The app sends and receives information, the stall receives 176,000 at the bank, and the partner reports the fee. The three records answer different questions: order, acceptance and net receipt.",
      "Tại quầy ăn, ứng dụng bán hàng gửi mã đơn 180.000 đồng cho đối tác thanh toán. Đối tác báo đã chấp nhận. Sau đó, ngân hàng của quầy xác nhận tiền vào 176.000 đồng; bảng chi trả có phí xử lý 4.000 theo thỏa thuận. Ứng dụng trao đổi thông tin, quầy nhận 176.000 ở ngân hàng, còn đối tác báo phí. Ba chứng từ trả lời ba câu hỏi khác nhau: đơn nào, đã chấp nhận chưa, thực nhận bao nhiêu.",
    ),
    variation: t(
      "If the app's notification service is unavailable but the bank credit is verified, record the cash as received and treat the missing app status as a separate incident. If the bank credit is missing, a healthy notification service cannot settle that question.",
      "Nếu dịch vụ thông báo của ứng dụng bị lỗi nhưng đã xác minh tiền vào ngân hàng, vẫn ghi đã nhận tiền và xử lý trạng thái thiếu như một sự cố riêng. Ngược lại, khi chưa xác minh được tiền vào, việc thông báo chạy bình thường không trả lời được câu hỏi đó.",
    ),
    practice: [
      t(
        "For a 270,000 VND order, the store sends an order ID, a partner reports acceptance, and a bank credit of 264,000 is confirmed against a 6,000 fee. Write two information arrows, the cash receipt, and which evidence the stall should request if the assumed fee cannot be verified.",
        "Với đơn 270.000 đồng, quầy gửi mã đơn, đối tác báo chấp nhận và xác minh tiền vào ngân hàng 264.000 với phí ghi 6.000. Ghi hai mũi tên thông tin, một lần nhận tiền và chứng từ quầy cần xin nếu chưa xác minh được khoản phí.",
      ),
      t(
        "Information: app → partner with the order ID; partner → app with acceptance. Cash: verified bank credit to stall of 264,000 VND. Request the payout breakdown and fee schedule from the payment partner; the 6,000 difference alone does not identify what caused it.",
        "Thông tin: ứng dụng → đối tác, gửi mã đơn; đối tác → ứng dụng, báo chấp nhận. Tiền: tài khoản quầy nhận 264.000 đồng đã xác minh. Xin đối tác bảng chi tiết chi trả và biểu phí; chỉ nhìn chênh 6.000 chưa đủ kết luận do đâu.",
      ),
    ],
    check: [
      t(
        "A service sends a successful receipt notification but is not a party holding or paying out funds. Which flow does that notification describe by itself?",
        "Dịch vụ gửi thông báo biên nhận thành công nhưng không phải bên giữ hoặc chi trả tiền. Chỉ riêng thông báo đó thuộc luồng nào?",
      ),
      t(
        "Information; trace any cash separately.",
        "Luồng thông tin; kiểm luồng tiền riêng.",
      ),
      t(
        "Money into the service's own bank account.",
        "Tiền vào tài khoản ngân hàng của dịch vụ.",
      ),
      t(
        "A guarantee that every downstream account is credited.",
        "Bảo đảm mọi tài khoản nhận tiền đã được ghi có.",
      ),
    ],
    explanation: t(
      "A status is a message about a payment. It does not create a receipt or determine who controls funds.",
      "Trạng thái là thông tin về khoản thanh toán. Nó không tạo ra khoản tiền thu và không xác định ai kiểm soát tiền.",
    ),
    minutes: 19,
  }),
  fintechLesson({
    key: "bridge-gross-payments-to-net-merchant-payouts",
    title: t(
      "Explain the gap between gross sales and a payout",
      "Giải thích chênh lệch giữa tiền khách trả và tiền về quầy",
    ),
    concept: t(
      "Gross payments are customer amounts in scope before deductions. A payout is an amount transferred to the merchant. Depending on the contract and the reporting basis, fees, refunds, temporary withholdings and releases can make it differ from gross collections. A withholding is a timing or availability item in this exercise, not automatically an expense or a loss.",
      "Tổng tiền khách trả là số trong phạm vi đang xét trước khi khấu trừ. Tiền chi trả cho quầy là số chuyển về quầy. Tùy thỏa thuận và cách lập báo cáo, phí, hoàn tiền, khoản tạm giữ và khoản được trả lại có thể làm hai số khác nhau. Trong bài này, tạm giữ ảnh hưởng thời điểm hoặc khả năng dùng tiền, không mặc nhiên là chi phí hay tổn thất.",
    ),
    method: t(
      "Use one merchant, currency and batch at a time. Start with gross collected, subtract posted refunds, contracted fees and new withholdings, then add any release included in this batch. Compare the expected net to the bank credit by reference and date. Keep any unmatched amount open instead of inventing a fee to balance it.",
      "Xét từng quầy, từng loại tiền và từng lô. Bắt đầu từ tổng đã thu, trừ hoàn tiền đã hạch toán, phí theo thỏa thuận và khoản tạm giữ mới, rồi cộng phần hoàn lại từ khoản tạm giữ nếu nằm trong lô này. So số ròng dự kiến với tiền vào ngân hàng theo mã và ngày. Để phần chưa khớp ở trạng thái chờ, không tự thêm phí để làm cân số.",
    ),
    worked: t(
      "A batch collects 950,000 VND, refunds 80,000, deducts 30,000 in fees, withholds 100,000 and releases 50,000 from an earlier hold. Expected cash is 790,000. The bank confirms 790,000 for this batch. The 30,000 fee belongs in the fee line; the net 50,000 held is a separate amount to track under the exercise terms.",
      "Một lô thu 950.000 đồng, hoàn 80.000, trừ phí 30.000, tạm giữ thêm 100.000 và trả lại 50.000 từ lần giữ trước. Tiền dự kiến về là 790.000. Ngân hàng xác nhận đúng 790.000 cho lô này. Phí 30.000 ghi riêng; phần tạm giữ tăng ròng 50.000 tiếp tục theo dõi theo điều kiện của bài.",
    ),
    variation: t(
      "If the bank credit is 780,000 instead, the 10,000 difference needs a source such as a corrected payout statement. It is not proved to be another fee just because its amount looks plausible.",
      "Nếu sao kê chỉ có 780.000, chênh 10.000 cần được giải thích bằng chứng từ, chẳng hạn bảng chi trả đã chỉnh. Số tiền trông hợp lý chưa chứng minh đó là phí bổ sung.",
    ),
    practice: [
      t(
        "Gross in one batch is 1,200,000 VND, with 150,000 of posted refunds, 32,000 in fees and a new 70,000 hold. The batch also releases 20,000 from a prior hold. The bank credits 960,000 under the correct reference. Compute expected net, difference and one next step.",
        "Một lô có tổng thu 1.200.000 đồng, hoàn đã hạch toán 150.000, phí 32.000 và giữ thêm 70.000. Lô này cũng trả lại 20.000 từ khoản đã giữ trước đó. Ngân hàng ghi 960.000 đúng mã. Tính số ròng dự kiến, chênh lệch và nêu một việc cần kiểm tiếp.",
      ),
      t(
        "Expected net = 1,200,000 − 150,000 − 32,000 − 70,000 + 20,000 = 968,000 VND. Verified bank cash is 960,000, which is 8,000 below expected. Keep the difference open and ask the payment partner for an itemized record; do not adjust the fee by guesswork.",
        "Số ròng dự kiến = 1.200.000 − 150.000 − 32.000 − 70.000 + 20.000 = 968.000 đồng. Xác minh đã nhận 960.000, thấp hơn dự kiến 8.000. Giữ phần chênh ở trạng thái chờ và xin đối tác bảng chi tiết; không ước chừng rồi sửa phí.",
      ),
    ],
    reading: source(
      sources.payments,
      "BIS CPMI glossary: settlement",
      t(
        "Look up the term and identify which event in the exercise actually moves money to the stall. The fee and hold terms are fictional.",
        "Tra thuật ngữ và chỉ ra sự kiện thực sự chuyển tiền về quầy. Các khoản phí và tạm giữ trong bài là giả định.",
      ),
    ),
    check: [
      t(
        "A prior withholding is released into a batch that already deducts its current fees. How does the release affect expected bank cash in this batch?",
        "Một khoản tạm giữ cũ được trả lại trong lô đã trừ phí hiện tại. Khoản trả lại ảnh hưởng thế nào đến số tiền về dự kiến của lô này?",
      ),
      t(
        "Add the verified release once to expected net cash.",
        "Cộng khoản trả lại đã xác minh đúng một lần vào số ròng dự kiến.",
      ),
      t(
        "Subtract the release as a new fee.",
        "Trừ khoản trả lại như một khoản phí mới.",
      ),
      t(
        "Ignore the release because it originated in a different batch.",
        "Bỏ khoản trả lại vì bắt đầu từ lô khác.",
      ),
    ],
    explanation: t(
      "The original hold and the release can occur in different periods. Only the release in the current batch increases its net.",
      "Khoản giữ ban đầu và khoản trả lại có thể khác kỳ. Phần được trả lại trong lô hiện tại làm tăng tiền ròng của lô này.",
    ),
    minutes: 23,
  }),
  fintechLesson({
    key: "choose-a-payment-cutoff-and-preserve-in-transit-items",
    title: t(
      "Tell timing differences apart from missing payments",
      "Phân biệt tiền về khác kỳ với tiền chưa tìm thấy",
    ),
    concept: t(
      "A reporting cutoff fixes the time used to decide what belongs in a report. Order time, payout date, and bank posting date answer different questions. An in-transit payout has been initiated but is not yet verified in the receiving bank at the cutoff. A later confirmed receipt resolves its status in the next report without changing the earlier bank total.",
      "Mốc chốt xác định thời điểm dùng để lập báo cáo. Giờ đặt đơn, ngày gửi tiền và ngày ghi có ngân hàng trả lời các câu hỏi khác nhau. Tiền đang chuyển là khoản đã gửi nhưng chưa xác minh vào ngân hàng tại mốc chốt. Xác minh nhận sau đó sẽ giải quyết trạng thái ở báo cáo tiếp, không sửa số tiền ngân hàng tại mốc cũ.",
    ),
    method: t(
      "Choose a time zone and cutoff for both sources and retain the original event dates. Match by an agreed reference, then compare dates and amounts. Label on-time verified credits, late verified credits and pending items separately. Use the provider's expected window to decide when an unmatched item requires escalation rather than assuming it has been lost.",
      "Chọn một múi giờ và mốc chốt chung, giữ nguyên ngày giờ gốc. Ghép theo mã đã thống nhất rồi so ngày và số tiền. Tách khoản xác minh đúng kỳ, khoản xác minh về sau và khoản còn chờ. Dùng thời hạn dự kiến của nhà cung cấp để biết khi nào cần báo xử lý, không mặc định tiền đã mất.",
    ),
    worked: t(
      "A partner initiates 1.4 million VND Friday at 17:10. The report closes Friday at 18:00. The contract permits posting the next business day, and the receiving bank credits the batch Monday at 09:20. Friday's bank receipt for this batch is zero; Friday's open in-transit amount is 1.4 million. Monday shows 1.4 million credit. The Monday receipt does not revise Friday's cash total.",
      "Đối tác gửi 1,4 triệu đồng thứ Sáu lúc 17:10. Báo cáo chốt thứ Sáu lúc 18:00. Thỏa thuận cho phép ghi có vào ngày làm việc tiếp theo; ngân hàng nhận ghi có thứ Hai lúc 09:20. Tiền ngân hàng của lô này tại mốc thứ Sáu bằng 0, còn 1,4 triệu đang chuyển. Thứ Hai ghi có 1,4 triệu, không sửa số cuối thứ Sáu.",
    ),
    variation: t(
      "If Monday passes without a verified matching credit and the stated window has expired, open a trace request with both reference and amount. The alert does not prove that the original funds were lost or that a second payment should be sent.",
      "Nếu hết thứ Hai vẫn chưa tìm được giao dịch khớp và đã quá thời hạn, gửi yêu cầu tra soát kèm mã và số tiền. Cảnh báo không chứng minh tiền đã mất hay phải gửi lại lần nữa.",
    ),
    practice: [
      t(
        "A shop receives 800,000 VND before its cutoff. The partner has also sent 450,000 still within its settlement window and 300,000 beyond the window without a matching credit. Report verified bank cash, open in-transit cash within the window and the amount to escalate.",
        "Quầy nhận 800.000 đồng trước mốc chốt. Đối tác đã gửi thêm 450.000 vẫn trong thời hạn chuyển, và 300.000 quá hạn mà chưa thấy ghi có khớp. Báo tiền ngân hàng đã xác minh, tiền còn đang chuyển trong hạn và số cần tra soát.",
      ),
      t(
        "Verified receipts: 800,000 VND. Open within window: 450,000. Escalate the still-unmatched 300,000 with its batch reference and expected posting window. Neither open amount is part of the 800,000 verified bank cash.",
        "Đã xác minh nhận 800.000 đồng. Đang chuyển trong hạn: 450.000. Tra soát 300.000 chưa khớp, kèm mã lô và thời hạn dự kiến. Không cộng hai khoản đang mở vào 800.000 tiền ngân hàng đã xác minh.",
      ),
    ],
    check: [
      t(
        "A Monday bank record verifies a Friday payout after Friday's report was closed. Which date should receive the bank cash movement?",
        "Sao kê thứ Hai xác minh khoản gửi thứ Sáu sau khi báo cáo thứ Sáu đã chốt. Ghi biến động tiền ngân hàng vào ngày nào?",
      ),
      t(
        "Monday, with a link to the Friday payout.",
        "Thứ Hai, kèm mã nối về khoản chi trả thứ Sáu.",
      ),
      t(
        "Friday, because the payer sent it Friday.",
        "Thứ Sáu, vì bên trả đã gửi vào ngày đó.",
      ),
      t(
        "Both Friday and Monday to show the history.",
        "Cả thứ Sáu và thứ Hai để lưu lịch sử.",
      ),
    ],
    explanation: t(
      "The payout can be tracked from Friday, but verified receipt belongs on the actual bank posting date in this exercise.",
      "Có thể theo dõi lô từ thứ Sáu, nhưng trong bài, khoản tiền đã xác minh được ghi theo đúng ngày ngân hàng ghi có.",
    ),
    minutes: 21,
  }),
];
