import { fintechLesson, source, sources, t } from "./model";

type Text = ReturnType<typeof t>;
export function originationLesson(
  key: string,
  title: Text,
  theory: readonly [definition: Text, mechanism: Text, limits: Text],
  example: readonly [worked: Text, comparison: Text],
  practice: readonly [question: Text, solution: Text],
  quick: readonly [question: Text, correct: Text, wrong1: Text, wrong2: Text],
  explanation: Text,
  reading: readonly [section: string, focus: Text],
) {
  return fintechLesson({
    key,
    title,
    concept: theory[0],
    method: theory[1],
    limits: theory[2],
    worked: example[0],
    variation: example[1],
    practice,
    check: quick,
    explanation,
    reading: source(sources.credit, "Basel CRI10, " + reading[0], reading[1]),
    readingBeforeExample: true,
    minutes: 20,
  });
}

const terms = [
  "§10.25",
  t(
    "Read the listed factors on repayment sources and proposed terms. Use them as a bank benchmark, not as a rule for the fictional pilot.",
    "Đọc các yếu tố về nguồn trả nợ và điều khoản đề xuất. Dùng làm chuẩn tham khảo dành cho ngân hàng, không coi là quy định áp dụng cho đợt thử giả định.",
  ),
] as const;

export const originationTerms = [
  originationLesson(
    "match-credit-purpose-to-the-repayment-source",
    t(
      "Credit purpose, primary repayment, and fallback recovery",
      "Mục đích vay, nguồn trả nợ chính và nguồn thu hồi dự phòng",
    ),
    [
      t(
        "The credit purpose is the activity funded by the loan. The primary repayment source is the cash expected to settle scheduled payments in normal operation. A fallback is a recovery source used if normal repayment fails. Good credit design identifies all three; the purpose alone is not proof that cash will arrive in time.",
        "Mục đích vay là hoạt động sử dụng vốn vay. Nguồn trả nợ chính là dòng tiền dự kiến dùng để trả các kỳ nợ trong điều kiện hoạt động bình thường. Nguồn thu hồi dự phòng chỉ được dùng khi không trả được theo kế hoạch. Thẩm định cần xác định cả ba; biết mục đích vay chưa chứng minh tiền sẽ về kịp.",
      ),
      t(
        "Trace the funded asset or activity through production or sale, collection, and cash available for debt. Identify who pays, when, and what costs and prior claims are paid first. Assess fallback proceeds separately because their timing, cost, and reliability differ.",
        "Lần từ tài sản hoặc hoạt động được tài trợ qua khâu sản xuất hay bán hàng, thu tiền, rồi đến phần tiền còn lại để trả nợ. Xác định ai trả, khi nào trả, và khoản chi hay nghĩa vụ nào phải thanh toán trước. Đánh giá riêng khoản thu hồi dự phòng vì thời điểm, chi phí và độ chắc chắn khác nhau.",
      ),
      t(
        "Receivables, collateral and guarantees are not interchangeable. An invoice is a claim, not received cash. A guarantee is someone else's promise and may be affected by the same event as the borrower.",
        "Khoản phải thu, tài sản bảo đảm và bảo lãnh không thay thế được cho nhau. Hóa đơn là quyền đòi tiền, không phải tiền đã thu. Bảo lãnh là cam kết của bên khác; bên đó cũng có thể chịu cùng cú sốc với người vay.",
      ),
    ],
    [
      t(
        "A stall borrows to replenish inventory. Paid customer orders normally generate cash over the next two weeks; an oven pledged against nonpayment is not part of those sales collections. The loan purpose is inventory, the primary source is collected operating cash, and a sale of the oven would be fallback recovery.",
        "Một quầy vay để nhập thêm hàng. Tiền khách thực trả trong hai tuần tới là nguồn tiền từ hoạt động. Lò nướng dùng để bảo đảm không nằm trong tiền thu bán hàng. Mục đích vay là nhập hàng, nguồn trả chính là tiền thu hoạt động, còn bán lò chỉ là phương án thu hồi dự phòng.",
      ),
      t(
        "If the seller switches from cash sales to invoicing with 30-day payment terms, sales may stay the same but cash arrives later. The original schedule must be tested again.",
        "Nếu quầy chuyển từ thu ngay sang xuất hóa đơn cho khách trả sau 30 ngày, doanh số có thể không đổi nhưng tiền về muộn hơn. Phải kiểm tra lại lịch trả nợ cũ.",
      ),
    ],
    [
      t(
        "A bakery borrows for a mixer. Existing paid orders can fund regular installments; a relative offers a guarantee if it stops paying. Label the purpose, repayment source and fallback. Name one record to verify the primary source.",
        "Một tiệm bánh vay mua máy trộn. Tiền thu từ các đơn hiện có có thể trả nợ định kỳ; một người thân hứa bảo lãnh nếu tiệm không trả. Xác định mục đích, nguồn trả chính, nguồn dự phòng và một chứng từ để xác minh nguồn chính.",
      ),
      t(
        "Purpose: the mixer. Primary source: collectible cash from orders after operating costs. Fallback: the guarantee, subject to separate review. Reconcile orders to dated receipts or bank deposits to verify collection.",
        "Mục đích: mua máy trộn. Nguồn chính: tiền thực thu từ đơn hàng sau chi phí hoạt động. Dự phòng: bảo lãnh, cần đánh giá riêng. Đối chiếu đơn hàng với phiếu thu có ngày hay tiền vào tài khoản để xác minh.",
      ),
    ],
    [
      t(
        "Which item best verifies cash from current trading?",
        "Chứng từ nào phù hợp nhất để xác minh tiền thu từ bán hàng hiện tại?",
      ),
      t(
        "Dated receipts matched to sales and deposits.",
        "Phiếu thu có ngày được đối chiếu với đơn bán và tiền vào tài khoản.",
      ),
      t(
        "The original purchase price of pledged equipment.",
        "Giá mua ban đầu của thiết bị bảo đảm.",
      ),
      t("The stated purpose in the application.", "Mục đích ghi trên đơn vay."),
    ],
    t(
      "Only the matched receipts trace sales into collected cash; the other items describe different parts of the credit file.",
      "Chỉ phiếu thu đã đối chiếu mới nối giao dịch bán hàng với tiền thực thu; hai mục kia phục vụ phần khác của hồ sơ.",
    ),
    terms,
  ),
  originationLesson(
    "read-the-dated-debt-service-schedule",
    t(
      "Principal, interest, fees, and dated debt service",
      "Tiền gốc, lãi, phí và nghĩa vụ trả theo từng ngày",
    ),
    [
      t(
        "Principal is the amount borrowed that must be repaid. Interest is the charge for using the funds, and fees are separate charges when the contract specifies them. Debt service is the amount due in a defined period under the stated convention. In this lesson include scheduled principal, interest, and any mandatory fee payable during that period.",
        "Tiền gốc là khoản vay phải hoàn trả. Lãi là khoản trả cho việc sử dụng vốn; phí là khoản thu riêng theo điều khoản. Nghĩa vụ trả nợ là số đến hạn trong một kỳ theo cách tính đã nêu. Bài này tính gốc, lãi và mọi khoản phí bắt buộc phải trả trong kỳ.",
      ),
      t(
        "Build a schedule by date and component. Keep the opening principal, new draw, principal paid, and closing principal separate from cash charges. An upfront fee deducted at disbursement reduces cash received without necessarily reducing principal owed. Align each repayment with collectible cash before its actual due date.",
        "Lập lịch theo ngày và từng thành phần. Tách số gốc đầu kỳ, giải ngân thêm, gốc đã trả và gốc cuối kỳ khỏi lãi, phí. Phí khấu trừ khi giải ngân làm giảm tiền nhận nhưng không nhất thiết giảm gốc phải trả. Đối chiếu từng kỳ với tiền có thể thu trước đúng ngày đến hạn.",
      ),
      t(
        "Do not infer interest convention from the periodic payment alone. Check the contract's day-count and base, and do not compare two payment schedules by total interest if the amounts, dates, and net proceeds differ.",
        "Không suy ra cách tính lãi chỉ từ số tiền trả định kỳ. Kiểm tra căn cứ tính lãi và quy ước số ngày trong hợp đồng. Không so hai lịch chỉ bằng tổng lãi nếu số tiền, ngày trả và số giải ngân ròng khác nhau.",
      ),
    ],
    [
      t(
        "A 12 million VND loan deducts a 0.4 million upfront fee. Cash received is 11.6 million. On day 30, 4 million principal, 0.3 million interest and a 0.1 million mandatory collection fee are due. Day-30 service is 4.4 million and paying it leaves 8 million principal.",
        "Khoản vay 12 triệu đồng khấu trừ phí ban đầu 0,4 triệu, nên thực nhận 11,6 triệu. Ngày 30 phải trả 4 triệu gốc, 0,3 triệu lãi và 0,1 triệu phí thu nợ bắt buộc. Tổng đến hạn ngày 30 là 4,4 triệu. Trả đủ kỳ đó thì còn 8 triệu gốc.",
      ),
      t(
        "If the 0.1 million fee is due on day 45 instead, remove it from day 30 and record it on day 45. Closing principal on day 30 is unchanged.",
        "Nếu phí 0,1 triệu đến hạn ngày 45, bỏ khoản đó khỏi ngày 30 và ghi vào ngày 45. Số gốc cuối ngày 30 không đổi.",
      ),
    ],
    [
      t(
        "A loan of 15 million VND withholds 0.5 million when paid out. On day 28 the borrower pays 5 million principal, 0.25 million interest and a 0.15 million scheduled fee. Report net proceeds, day-28 debt service and principal remaining.",
        "Khoản vay 15 triệu đồng bị khấu trừ 0,5 triệu khi giải ngân. Ngày 28 khách trả 5 triệu gốc, 0,25 triệu lãi và 0,15 triệu phí. Tính số thực nhận, nghĩa vụ ngày 28 và gốc còn lại.",
      ),
      t(
        "Net proceeds: 14.5 million. Service: 5 + 0.25 + 0.15 = 5.4 million. Principal remaining: 15 − 5 = 10 million. Neither interest nor either fee repays principal.",
        "Thực nhận: 14,5 triệu. Nghĩa vụ ngày 28: 5 + 0,25 + 0,15 = 5,4 triệu. Gốc còn lại: 15 − 5 = 10 triệu. Lãi và các khoản phí không làm giảm gốc.",
      ),
    ],
    [
      t(
        "Which payment directly reduces principal outstanding?",
        "Khoản thanh toán nào trực tiếp làm giảm số gốc còn nợ?",
      ),
      t(
        "The portion applied to principal.",
        "Phần được hạch toán vào tiền gốc.",
      ),
      t(
        "Every fee paid during the month.",
        "Mọi khoản phí thanh toán trong tháng.",
      ),
      t("The amount charged as interest.", "Khoản thu lãi."),
    ],
    t(
      "Closing principal reflects amounts applied to principal, not all payment outflows.",
      "Gốc còn lại thay đổi theo số dùng để trả gốc, không theo toàn bộ tiền chi.",
    ),
    terms,
  ),
  originationLesson(
    "distinguish-tenor-grace-and-balloon-payments",
    t(
      "Loan maturity, grace periods, and final lump sums",
      "Thời hạn vay, ân hạn và khoản trả lớn cuối kỳ",
    ),
    [
      t(
        "Tenor is the time from origination to contractual maturity. A grace period defers a specified kind of payment; a principal grace period does not automatically defer interest. A balloon payment leaves a larger amount due near the end. Amortization is the scheduled reduction of principal over time.",
        "Thời hạn vay là khoảng từ khi cấp khoản vay đến ngày đáo hạn trong hợp đồng. Ân hạn hoãn một loại nghĩa vụ đã nêu; ân hạn gốc không mặc nhiên hoãn lãi. Khoản trả dồn làm số phải thanh toán cuối kỳ lớn hơn các kỳ trước. Trả dần là việc giảm tiền gốc theo lịch.",
      ),
      t(
        "Check whether the change moves a payment, changes its amount, or adds unpaid charges to principal. A lighter early schedule may align with delayed collections, but shifts more risk to later cash flows. Test the maturity payment using identified collections, not an assumed refinancing.",
        "Kiểm tra điều khoản làm dời ngày, đổi số tiền phải trả hay cộng chi phí chưa thanh toán vào gốc. Lịch nhẹ hơn ban đầu có thể phù hợp khi tiền về chậm, nhưng dồn rủi ro vào dòng tiền về sau. Kiểm tra khả năng trả cuối kỳ bằng nguồn thu đã xác định, không mặc định sẽ vay được khoản mới để trả.",
      ),
      t(
        "A longer tenor may reduce periodic principal payments but can raise cumulative interest and extend exposure to uncertain demand. Compare complete dated schedules before labeling one offer safer.",
        "Thời hạn dài hơn có thể giảm gốc từng kỳ nhưng làm tăng tổng lãi và kéo dài thời gian chịu biến động nhu cầu. Chỉ so mức an toàn sau khi đối chiếu toàn bộ lịch trả có ngày cụ thể.",
      ),
    ],
    [
      t(
        "A 9 million VND contract defers principal in month 1 but requires 0.2 million interest. The remaining principal is due 3 million in month 2 and 6 million in month 3. Payment in month 1 is not zero, and month 3 has the largest principal obligation.",
        "Khoản vay 9 triệu đồng ân hạn gốc tháng 1 nhưng vẫn thu 0,2 triệu lãi. Tháng 2 đến hạn 3 triệu gốc, tháng 3 đến hạn 6 triệu. Tháng 1 không phải kỳ miễn thanh toán hoàn toàn, còn tháng 3 có nghĩa vụ gốc lớn nhất.",
      ),
      t(
        "If the month-3 cash source arrives in month 4, the lighter month-1 payment cannot establish coverage at maturity.",
        "Nếu tiền dùng để trả tháng 3 thực tế về tháng 4, việc trả ít hơn trong tháng 1 không chứng minh trả được khi đáo hạn.",
      ),
    ],
    [
      t(
        "Offer X schedules principal of 3, 3, and 3 million in months 1–3. Y schedules 0, 2, and 7 million. Both still charge interest each month. Expected cash available for principal after interest is 2, 4, and 5 million; unused cash cannot carry between months. Identify the failing month for each offer.",
        "Phương án X trả gốc 3, 3 và 3 triệu trong ba tháng. Y trả 0, 2 và 7 triệu. Cả hai vẫn trả lãi hằng tháng. Sau lãi, tiền còn để trả gốc lần lượt là 2, 4 và 5 triệu; tiền dư không chuyển kỳ. Xác định tháng thiếu tiền của mỗi phương án.",
      ),
      t(
        "X fails in month 1, short by 1 million. Y fails in month 3, short by 2 million. The grace period in Y changes timing, not the total principal or the stated interest obligation.",
        "X thiếu tháng 1, thiếu 1 triệu. Y thiếu tháng 3, thiếu 2 triệu. Ân hạn ở Y đổi thời điểm trả gốc chứ không đổi tổng gốc hay nghĩa vụ lãi đã nêu.",
      ),
    ],
    [
      t(
        "What must a principal grace period state to establish whether early cash payments are zero?",
        "Cần biết thêm gì về ân hạn gốc để kết luận kỳ đầu không phải trả tiền?",
      ),
      t(
        "Which interest and fee obligations still fall due.",
        "Lãi và phí nào vẫn đến hạn.",
      ),
      t("Only the name of the borrower.", "Chỉ cần tên người vay."),
      t(
        "Only the loan's final maturity date.",
        "Chỉ cần ngày đáo hạn cuối cùng.",
      ),
    ],
    t(
      "Deferring principal says nothing about the due dates of interest or fees.",
      "Hoãn trả gốc không cho biết lãi và phí phải trả khi nào.",
    ),
    terms,
  ),
];
