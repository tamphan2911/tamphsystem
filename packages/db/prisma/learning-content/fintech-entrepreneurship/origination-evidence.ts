import { fintechLesson, source, sources, t } from "./model";

export const originationEvidence = [
  fintechLesson({
    key: "trace-repayment-to-operating-cash-not-gross-sales",
    title: t(
      "Find the source of repayment before starting the ratio",
      "Xác định nguồn trả nợ trước khi tính hệ số",
    ),
    concept: t(
      "A source of repayment is where the borrower expects cash for scheduled debt payments. Ordinary repayment may come from operations; collateral can be a secondary recovery source. Gross sales, invoice balances, approved transactions and cash available for debt service are not the same. The length of the operating cycle matters: a merchant may need to pay suppliers before collecting from buyers.",
      "Nguồn trả nợ là tiền người vay dự kiến dùng để trả đúng lịch. Khoản trả thường kỳ có thể đến từ hoạt động kinh doanh; tài sản bảo đảm là nguồn thu hồi phụ khi có vấn đề. Doanh số gộp, hóa đơn chưa thu, giao dịch đã duyệt và tiền dùng trả nợ không giống nhau. Thời gian quay vòng cũng quan trọng: nhiều quầy phải trả nhà cung cấp trước khi thu được tiền khách.",
    ),
    method: t(
      "State what the borrowing pays for, when that spending is due, what cash it can produce and when that cash can arrive. Reconcile receipts to dated deposits, remove transfers that do not belong to operating receipts, deduct essential payments and include debt already due. If a large receipt lacks an explanation, verify its source before including it. Keep willingness evidence, such as a dated payment history, separate from the current payment capacity calculation.",
      "Nêu vay để chi việc gì, đến hạn lúc nào, khoản chi đó có thể tạo tiền gì và bao giờ tiền về. Đối chiếu khoản thu với chứng từ có ngày, bỏ khoản chuyển không thuộc thu hoạt động, trừ chi thiết yếu và tính cả nợ đang đến hạn. Khoản thu lớn chưa rõ nguồn thì kiểm trước khi cộng. Tách bằng chứng về cách khách từng trả nợ, như lịch sử có ngày, khỏi phép tính khả năng trả kỳ này.",
    ),
    worked: t(
      "A shop reports 90 million VND of orders for April. Only 64 million was collected from customers before the monthly cutoff. A separate 12 million deposit was transferred from the owner's savings, not earned in the business. Supplier payments and essential operating expenses are 52 million. Operating cash available is 12 million, not 38 million based on order value or 24 million including the owner's top-up. An existing 7 million and proposed 6 million are due in the same period, so the stated operating source falls short by 1 million. A good prior payment record does not remove this gap.",
      "Quầy báo 90 triệu đồng đơn tháng Tư nhưng chỉ thu 64 triệu từ khách trước mốc chốt. Khoản 12 triệu khác do chủ chuyển từ tiền tiết kiệm, không phải tiền kinh doanh. Chi trả nhà cung cấp và vận hành thiết yếu là 52 triệu. Vậy tiền hoạt động có thể dùng là 12 triệu, không phải 38 triệu nếu tính theo đơn, cũng không phải 24 triệu nếu cộng tiền chủ góp thêm. Cùng kỳ đến hạn trả 7 triệu nợ cũ và 6 triệu khoản mới, nên nguồn hoạt động thiếu 1 triệu. Lịch sử trả tốt không xóa khoản thiếu này.",
    ),
    variation: t(
      "An owner top-up can still be relevant liquidity evidence if it is available and committed for a defined period. Label it as a separate source, not recurring sales. Do not assume a lender could recover the collateral in time to make ordinary installments.",
      "Tiền chủ góp thêm vẫn có thể là bằng chứng có tiền nếu thực sự dùng được và có cam kết cho kỳ đã xác định. Ghi là nguồn riêng, không gọi doanh số thường xuyên. Đừng mặc định có thể xử lý tài sản bảo đảm kịp từng kỳ trả thông thường.",
    ),
    practice: [
      t(
        "A wholesale shop issues 108 million VND in invoices. It collects 71 million from customers before cutoff and receives a 9 million internal transfer. Essential operating cash paid is 53 million. Its current debt service is 8 million and the proposed service adds 11 million. Calculate the available operating cash and its shortfall or surplus. What dated evidence would distinguish a timing problem from a recurring gap?",
        "Một quầy bán buôn lập hóa đơn 108 triệu đồng, thu 71 triệu từ khách trước giờ chốt và nhận 9 triệu chuyển nội bộ. Chi hoạt động thiết yếu đã trả 53 triệu. Nợ hiện có đến hạn 8 triệu, khoản mới cần thêm 11 triệu. Tính tiền hoạt động dùng được và phần thiếu hoặc dư. Chứng từ có ngày nào giúp tách lệch thời điểm khỏi thiếu lặp lại?",
      ),
      t(
        "Operating cash is 71 − 53 = 18 million VND versus 19 million due, a 1 million shortfall. Neither the uncollected invoice value nor the internal transfer is operating cash collected from buyers. Compare aged invoices and dated receipts against the payment schedule across comparable periods, tracking whether later receipts consistently arrive before debt dates.",
        "Tiền hoạt động là 71 − 53 = 18 triệu đồng, so với 19 triệu đến hạn: thiếu 1 triệu. Hóa đơn chưa thu và khoản chuyển nội bộ không phải tiền hoạt động đã thu từ khách. So hóa đơn theo tuổi nợ và tiền về theo ngày với lịch trả qua các kỳ tương đương, kiểm khoản thu về sau có đều đặn đến trước hạn không.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraph 10.25: purpose, repayment sources and capacity",
      t(
        "Separate the candidate's past repayment record from the current evidence of how the loan will be repaid.",
        "Tách lịch sử trả nợ của khách khỏi bằng chứng hiện tại về nguồn trả khoản mới.",
      ),
    ),
    check: [
      t(
        "Orders rise, but the cash they generate comes after the first payment on the proposed loan. Which information can change the immediate repayment assessment?",
        "Đơn tăng nhưng tiền từ đơn về sau hạn trả đầu của khoản đề xuất. Thông tin nào có thể đổi đánh giá trả nợ ngay?",
      ),
      t(
        "A verified earlier cash source or a realistically revised, authorized payment schedule.",
        "Nguồn tiền về sớm đã xác minh hoặc lịch trả sửa thực tế, được duyệt.",
      ),
      t(
        "The count of orders alone, regardless of receipt dates.",
        "Chỉ số lượng đơn, không cần ngày tiền về.",
      ),
      t(
        "Calling customer orders bank deposits before they are collected.",
        "Gọi đơn của khách là tiền đã vào ngân hàng trước khi thu.",
      ),
    ],
    explanation: t(
      "Timing matters because the obligation is dated. A future invoice only helps the current installment if cash arrives in time or terms legitimately change.",
      "Phải xét thời điểm vì nghĩa vụ có ngày. Hóa đơn tương lai chỉ giúp kỳ này nếu thu kịp hoặc điều khoản được thay đổi hợp lệ.",
    ),
    minutes: 22,
  }),
  fintechLesson({
    key: "separate-capacity-risk-from-pricing-and-collateral",
    title: t(
      "Check whether a different term actually solves the gap",
      "Kiểm đổi điều khoản có thật sự xử lý được khoản thiếu không",
    ),
    concept: t(
      "Loan structure is the combination of amount, maturity, payment dates and terms that determine the borrower's obligations. A smaller monthly payment can result from a longer term while total cost increases. A higher fee can compensate a lender in a pricing model, but it does not improve a borrower's repayment source. Collateral may change recovery if a loan fails; it is not a reason to ignore repayment capacity.",
      "Cấu trúc khoản vay gồm số tiền, kỳ hạn, lịch trả và các điều kiện tạo nghĩa vụ. Trả mỗi tháng ít hơn có thể do vay lâu hơn, trong khi tổng chi tăng. Phí cao hơn có thể bù rủi ro cho bên cho vay trong mô hình định giá nhưng không tạo thêm nguồn trả nợ. Tài sản bảo đảm có thể đổi số thu hồi khi khoản vay xấu, không phải lý do bỏ qua khả năng trả.",
    ),
    method: t(
      "Compare the old and proposed payment schedule against the same dated cash flows and stress assumptions. Include all stated principal, interest and fees. Check both the lowest monthly coverage and total repayment for each option. If one plan clears a threshold, confirm it still serves the borrowing purpose, avoids an unaffordable final payment and has a documented approval path.",
      "So lịch cũ và lịch đề xuất dựa trên cùng dòng tiền có ngày và cùng giả định bất lợi. Tính đủ gốc, lãi và phí đã nêu. Kiểm cả hệ số thấp nhất theo tháng và tổng tiền phải trả. Nếu một phương án đạt ngưỡng, kiểm vẫn đáp ứng mục đích vay, không dồn khoản cuối vượt khả năng và có đường phê duyệt rõ ràng.",
    ),
    worked: t(
      "In a teaching case, a merchant has 10 million VND stressed cash available each month before debt service. Existing obligations are 3 million per month. Option A adds three monthly payments of 6.5 million; worst monthly coverage is 10/9.5 ≈ 1.05. Option B adds four monthly payments of 5.2 million; coverage is 10/8.2 ≈ 1.22. B passes the fictional 1.15 screen while A does not, but total payments on B are 20.8 million compared with 19.5 million on A. The extra 1.3 million matters to the buyer. That trade-off is not an automatic approval.",
      "Trong bài, mỗi tháng khách có 10 triệu đồng tiền dùng được trước trả nợ ở kịch bản bất lợi. Nợ cũ phải trả 3 triệu/tháng. A thêm ba kỳ, mỗi kỳ 6,5 triệu; hệ số thấp nhất là 10/9,5 ≈ 1,05. B thêm bốn kỳ, mỗi kỳ 5,2 triệu; hệ số 10/8,2 ≈ 1,22. B đạt ngưỡng giả định 1,15 còn A không, nhưng tổng trả B là 20,8 triệu thay vì 19,5 triệu ở A. Thêm 1,3 triệu là đánh đổi khách cần hiểu, không phải tự động duyệt.",
    ),
    variation: t(
      "A deferred structure may look strong on early months while a final lump sum causes the weakest period. Use the full schedule. If timely cash is still lacking after adjustment, report that issue rather than passing the case based on the average ratio.",
      "Lịch trả dời có thể trông tốt ở tháng đầu nhưng khoản dồn cuối kỳ khiến cuối kỳ yếu nhất. Dùng toàn bộ lịch. Nếu vẫn thiếu tiền đúng hạn sau điều chỉnh, ghi rõ, không duyệt dựa trên hệ số bình quân.",
    ),
    practice: [
      t(
        "A shop's stressed cash available is 13 million VND per month. Existing monthly debt service is 4 million. X adds three payments of 7.5 million. Y adds four payments of 6.2 million. A fictional screen requires DSCR of at least 1.20. Find the ratios, added total repayment and difference. Name one additional check before recommending Y.",
        "Trong kịch bản bất lợi, quầy có 13 triệu đồng mỗi tháng để trả nợ. Nợ cũ đến hạn 4 triệu mỗi tháng. X thêm ba kỳ 7,5 triệu; Y thêm bốn kỳ 6,2 triệu. Điều kiện giả định yêu cầu hệ số từ 1,20. Tính hệ số, tổng trả thêm và chênh lệch. Nêu một kiểm tra nữa trước khi đề xuất Y.",
      ),
      t(
        "X gives 13/11.5 ≈ 1.13 and 22.5 million VND total; Y gives 13/10.2 ≈ 1.27 and 24.8 million total. Only Y clears the numerical screen, at 2.3 million more total repayment. Check dated cash timing and whether the borrower accepts and understands that cost; confirm the eligible use and approval requirements before any decision.",
        "X cho 13/11,5 ≈ 1,13 và tổng 22,5 triệu đồng. Y cho 13/10,2 ≈ 1,27 và tổng 24,8 triệu. Chỉ Y đạt ngưỡng số, nhưng trả thêm 2,3 triệu. Kiểm ngày tiền về và khách có hiểu, chấp nhận phần chi thêm không; xác nhận mục đích phù hợp và yêu cầu phê duyệt trước khi quyết định.",
      ),
    ],
    reading: source(
      sources.credit,
      "Basel CRI10, paragraphs 10.25 and 10.31: terms, capacity and collateral",
      t(
        "Explain why the alternative payment schedule must be examined even if a plausible recovery source exists.",
        "Giải thích vì sao vẫn phải kiểm lịch trả thay thế dù có nguồn thu hồi khả dĩ.",
      ),
    ),
    check: [
      t(
        "A restructuring lowers three early payments but adds a lump sum after the borrower needs to renew inventory. What is the strongest next check?",
        "Lịch điều chỉnh giảm ba khoản đầu nhưng thêm khoản lớn sau lúc khách phải nhập hàng. Nên kiểm gì tiếp?",
      ),
      t(
        "Test the final payment against dated cash after essential spending and include the total cost.",
        "So khoản cuối với tiền theo ngày sau chi thiết yếu và tính tổng chi phí.",
      ),
      t(
        "Approve from the average of the first three lower payments.",
        "Duyệt theo trung bình ba khoản đầu thấp hơn.",
      ),
      t(
        "Use the collateral valuation as cash expected in every month.",
        "Dùng định giá tài sản bảo đảm như tiền sẽ có mỗi tháng.",
      ),
    ],
    explanation: t(
      "Lower early payments do not prove the whole schedule is affordable. Include the weakest date and preserve ordinary cash needs.",
      "Khoản đầu thấp hơn chưa chứng minh trả được cả lịch. Xét thời điểm yếu nhất và giữ các nhu cầu tiền bình thường.",
    ),
    minutes: 23,
  }),
];
