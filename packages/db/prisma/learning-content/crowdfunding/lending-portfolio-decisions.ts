import { crowdLesson, t } from "./model";

export const readingCappedGuarantee = crowdLesson({
  key: "price-the-gap-left-by-a-capped-guarantee",
  title: t(
    "Test what a capped guarantee actually covers",
    "Kiểm tra bảo lãnh có giới hạn thực sự bù được bao nhiêu",
  ),
  concept: t(
    "A guarantee may cover only a share of principal loss and stop at a cap. It adds a conditional claim against the guarantor. It does not make the borrower's original payment or its timing certain.",
    "Bảo lãnh có thể chỉ bù một phần tổn thất gốc và dừng ở mức trần. Bên cho vay có thêm quyền yêu cầu bên bảo lãnh chi trả nếu đủ điều kiện, chứ không vì thế mà người vay chắc chắn trả đúng số, đúng ngày.",
  ),
  method: t(
    "For this fictional contract, start with outstanding principal and subtract principal actually recovered from the borrower. Apply the coverage share to that loss, then apply the payout cap. Interest and fees are excluded. Record the promise separately from cash received.",
    "Theo hợp đồng giả định, lấy dư nợ gốc trừ tiền gốc thực thu hồi từ bên vay. Nhân mức tổn thất đó với tỷ lệ bảo lãnh rồi áp trần chi trả. Không tính lãi và phí. Ghi riêng số được cam kết bù và số tiền đã thực nhận.",
  ),
  worked: t(
    "A borrower owes 90 million VND in principal. The lender recovers 42. The guarantor promises 60% of remaining principal loss, up to 25, payable 30 days after a complete claim. The loss before guarantee is 48; 60% of 48 is 28.8, so the cap limits payment to 25. If paid, the lender receives a total of 67 and loses 23 of principal. On the recovery date only 42 is available. The other 25 cannot fund a bill due before the guarantor pays.",
    "Bên vay còn nợ gốc 90 triệu đồng. Bên cho vay thu hồi được 42. Bên bảo lãnh cam kết bù 60% phần gốc còn mất, tối đa 25, và trả sau 30 ngày kể từ khi nhận hồ sơ đầy đủ. Tổn thất trước bảo lãnh là 48; 60% của 48 là 28,8 nên chỉ được bù tối đa 25. Nếu được trả đủ, bên cho vay nhận tổng cộng 67 và mất 23 tiền gốc. Vào ngày thu hồi mới có 42 để dùng. Không thể lấy 25 chưa về để trả một hóa đơn đến hạn trước ngày bên bảo lãnh chi trả.",
  ),
  variationTitle: t(
    "A lower loss may not reach the cap",
    "Tổn thất nhỏ hơn có thể chưa chạm trần",
  ),
  variation: t(
    "If the borrower repays 60 instead, the shortfall is 30 and the guarantee pays 18 if honored. The lender loses 12. Increasing the cap alone would not change this scenario because the coverage share, not the cap, determines payment.",
    "Nếu bên vay trả được 60 thì còn mất 30, bảo lãnh bù 18 nếu thực hiện đúng cam kết. Bên cho vay mất 12. Chỉ nâng trần không đổi kết quả trong tình huống này vì số tiền bù do tỷ lệ bảo lãnh quyết định, chưa chạm trần.",
  ),
  practice: [
    t(
      "A different loan has 70 outstanding and recovers 30 principal. A valid guarantee covers 50% up to 15. Compute loss if it pays in full and if no guarantee cash has arrived at the reporting date.",
      "Một khoản vay còn dư nợ 70, thu hồi được 30 tiền gốc. Bảo lãnh hợp lệ bù 50%, tối đa 15. Tính tổn thất gốc nếu bên bảo lãnh trả đủ, và phần gốc chưa thu bằng tiền tại ngày báo cáo nếu tiền bảo lãnh chưa về.",
    ),
    t(
      "The gross shortfall is 40. The promise is limited to 15, leaving 25 loss if paid. At the cutoff with no guarantee funds received, 40 of the original 70 is still unrecovered in cash; the promises and receipts must be shown separately.",
      "Thiếu 40 trước bảo lãnh. Cam kết bù tối đa 15, nên nếu được trả đủ sẽ mất 25. Tại ngày chốt chưa thu bảo lãnh, còn 40 trong số 70 chưa thu hồi bằng tiền. Trình bày riêng số được cam kết và số đã thực nhận.",
    ),
  ],
  check: [
    t(
      "What does the coverage percentage apply to under this contract?",
      "Theo hợp đồng này, tỷ lệ bảo lãnh tính trên số nào?",
    ),
    t(
      "Remaining principal loss after borrower recoveries, subject to the cap.",
      "Tổn thất gốc sau khi trừ tiền thu hồi từ bên vay, có áp trần.",
    ),
    t(
      "The original principal plus all future interest.",
      "Toàn bộ gốc ban đầu cộng lãi các kỳ sau.",
    ),
    t(
      "Whatever the lender needs to cover this month's bills.",
      "Số tiền bên cho vay cần để chi trong tháng.",
    ),
  ],
  minutes: 28,
});

export const readingOverdueBalances = crowdLesson({
  key: "separate-overdue-installments-from-exposed-loan-balances",
  title: t(
    "Measure late amounts and the balances exposed to arrears",
    "Đo số quá hạn và dư nợ của các khoản đang quá hạn",
  ),
  concept: t(
    "Amounts already overdue indicate how much cash was missed. Total principal outstanding on affected loans indicates how much principal remains exposed, including installments not yet due. Neither alone measures final credit loss.",
    "Số tiền đã quá hạn cho biết bao nhiêu tiền chưa thu đúng lịch. Tổng dư nợ gốc của các khoản đang quá hạn cho biết còn bao nhiêu vốn gốc liên quan, kể cả kỳ chưa đến hạn. Cả hai chưa phải tổn thất tín dụng cuối cùng.",
  ),
  method: t(
    "Use one month-end snapshot. In this exercise count loans with any principal past due by more than 30 days. Measure count share, overdue principal as a share of the entire outstanding balance, and all outstanding principal of affected loans as a share of the same balance. Exclude a loan at exactly 30 days from these measures.",
    "Dùng cùng một ảnh chụp sổ cuối tháng. Bài này xét khoản vay có phần gốc quá hạn trên 30 ngày. Tính tỷ lệ theo số khoản, tỷ lệ phần gốc quá hạn đó trên dư nợ toàn sổ và tỷ lệ toàn bộ dư nợ gốc của các khoản thuộc nhóm trên cùng mẫu số. Khoản chậm đúng 30 ngày chưa vào nhóm này.",
  ),
  worked: t(
    "Four loans have principal outstanding of 40, 35, 15 and 10 million VND. Loan A has 5 of principal 45 days overdue, loan C has 3 overdue by 31 days, loan D has 1 overdue by 30 days and B is current. Two of four loans meet the threshold (50%). Principal past the selected threshold is 8 of 100 (8%), while the full outstanding balances of those loans are 55 of 100 (55%). Tell the collections team about the 8 already missed, and the risk committee about the 55 still exposed on those loans.",
    "Bốn khoản có dư nợ gốc lần lượt 40, 35, 15 và 10 triệu đồng. Khoản A có 5 gốc quá hạn 45 ngày, C có 3 quá hạn 31 ngày, D có 1 quá hạn đúng 30 ngày, B không quá hạn. Có hai trên bốn khoản vượt ngưỡng (50%). Phần gốc quá hạn trên 30 ngày là 8 trên 100 (8%), còn tổng dư nợ của hai khoản này là 55 trên 100 (55%). Báo nhóm thu nợ về 8 chưa thu đúng lịch; báo nhóm quản trị rủi ro về 55 vốn gốc còn nằm ở hai khoản này.",
  ),
  variationTitle: t(
    "A small cure can move a whole balance out of the group",
    "Trả hết một phần quá hạn có thể đưa cả khoản vay ra khỏi nhóm",
  ),
  variation: t(
    "If C repays its 3 overdue principal before the cutoff and no other past-due part remains on C, total principal falls to 97. Only A remains in the selected group. The exposed-balance measure becomes 40/97, about 41.2%. The 55-to-40 numerator change is not a cash receipt of 15: the actual payment was 3.",
    "Nếu C trả đủ 3 tiền gốc quá hạn trước ngày chốt và C không còn khoản chậm nào khác, dư nợ toàn sổ còn 97. Chỉ A còn thuộc nhóm. Tỷ lệ dư nợ thuộc nhóm nay là 40/97, khoảng 41,2%. Tử số từ 55 xuống 40 không có nghĩa thu được 15 tiền mặt: thực tế chỉ thu 3.",
  ),
  practice: [
    t(
      "Take the original four balances and assume D's 1 is now 31 days overdue, with no other changes. Report the count share, overdue-principal share and affected-balance share.",
      "Giữ nguyên bốn mức dư nợ ban đầu, giả sử phần 1 của D nay quá hạn 31 ngày, các phần khác không đổi. Báo tỷ lệ số khoản, tỷ lệ phần gốc quá hạn và tỷ lệ dư nợ của các khoản thuộc nhóm.",
    ),
    t(
      "Three of four are affected (75%), 9 of 100 principal is over 30 days past due (9%), and 65 of 100 outstanding is on affected loans (65%). The balance-weighted measures move by different amounts even though the same loan changed category.",
      "Ba trên bốn khoản thuộc nhóm (75%), 9 trên 100 tiền gốc quá hạn trên 30 ngày (9%), và dư nợ của nhóm là 65 trên 100 (65%). Hai tỷ lệ tính theo số tiền tăng khác nhau dù cùng do một khoản vay chuyển nhóm.",
    ),
  ],
  check: [
    t(
      "What is the numerator of the affected-balance share?",
      "Tử số của tỷ lệ dư nợ thuộc nhóm quá hạn là gì?",
    ),
    t(
      "All principal outstanding on loans that meet the overdue threshold.",
      "Toàn bộ dư nợ gốc của các khoản thỏa điều kiện quá hạn.",
    ),
    t(
      "Only the missed cash of every loan, regardless of the threshold.",
      "Chỉ số thực thu bị thiếu ở tất cả khoản vay, bất kể ngưỡng.",
    ),
    t(
      "The number of loans originally listed on the site.",
      "Số khoản vay từng đăng trên trang.",
    ),
  ],
  minutes: 30,
});

export const readingCashAndRemainingValue = crowdLesson({
  key: "separate-realized-proceeds-from-remaining-investment-value",
  title: t(
    "Separate received money from estimated value still held",
    "Tách tiền đã nhận khỏi giá trị ước tính của phần còn nắm giữ",
  ),
  concept: t(
    "An investment update may include both distributions already received and an estimate of remaining value. A combined measure can be useful, but only the first part is cash. Poor marketability, lower expected recoveries or a new valuation can change the estimate without moving money today.",
    "Báo cáo đầu tư có thể gồm cả tiền đã nhận lẫn giá trị ước tính của phần còn nắm giữ. Có thể xem tổng hai phần để đánh giá, nhưng chỉ phần đã nhận mới là tiền thực. Khó bán lại, dự kiến thu hồi thấp hơn hoặc thay đổi định giá đều có thể làm số ước tính đổi mà hôm nay không có khoản thu chi nào.",
  ),
  method: t(
    "Track cash invested, cash paid back to investors net of stated fees, and a dated estimate of value still held. Divide paid-back cash and combined value by contributed cash separately. Neither quotient is an annual return: the inputs do not capture when those cash flows occurred.",
    "Theo dõi vốn thực góp, tiền đã trả cho nhà đầu tư sau các khoản phí đã nêu và giá trị còn nắm giữ theo ước tính tại một ngày cụ thể. Tính riêng số lần thu hồi bằng tiền và số lần giá trị gộp so với vốn đã bỏ. Hai số này không phải tỷ suất sinh lời hằng năm vì phép tính không xét ngày thực thu hay thực chi.",
  ),
  worked: t(
    "Investors contributed 120 million VND and have received 54 net. The team estimates the remaining stake is worth 84 as of June close. The cash returned is 54/120 = 0.45 times invested capital. The combined measure is (54 + 84)/120 = 1.15 times. Reporting 1.15 as cash returned would imply 138 received rather than the actual 54. A cash commitment of 60 cannot be covered by the 54 distributions alone.",
    "Nhà đầu tư đã góp 120 triệu đồng và thực nhận 54 sau phí. Cuối tháng 6, nhóm ước tính phần còn nắm giữ trị giá 84. Tiền thu về bằng 54/120 = 0,45 lần vốn góp. Tính cả giá trị còn nắm giữ thì được (54 + 84)/120 = 1,15 lần. Nếu gọi 1,15 lần là tiền đã thu, người đọc sẽ tưởng đã nhận 138 thay vì 54. Chỉ 54 tiền đã nhận thì chưa đủ chi một khoản cam kết 60.",
  ),
  variationTitle: t(
    "A revised valuation is not a refund",
    "Giảm định giá không làm mất tiền đã nhận",
  ),
  variation: t(
    "If new evidence lowers the estimate from 84 to 60, combined value is now 114/120 = 0.95 times. The cash measure remains 0.45. Report who made the estimate, on what date and using what evidence; do not mark a sale that never took place.",
    "Nếu có thông tin mới khiến giá trị ước tính giảm từ 84 còn 60, giá trị gộp còn 114/120 = 0,95 lần vốn. Tiền thu về vẫn là 0,45 lần vốn. Ghi ai định giá, vào ngày nào và dựa trên chứng cứ gì; đừng ghi một giao dịch bán chưa hề xảy ra.",
  ),
  practice: [
    t(
      "Another project raised 100. It has paid out 36 net and remaining value is estimated at 80. Then it distributes another 20 from assets already included in the estimate, reducing the estimate by 20, with no fees or revaluation. What happens to both measures?",
      "Dự án khác huy động 100, đã trả ròng 36, phần còn giữ ước tính 80. Sau đó trả thêm 20 từ tài sản đã tính vào ước tính nên giá trị còn lại giảm đúng 20, không có phí hay thay đổi định giá. Hai chỉ tiêu đổi thế nào?",
    ),
    t(
      "Cash returned rises from 0.36 to 0.56 times. Combined value stays (56 + 60)/100 = 1.16. Reporting the additional 20 again in remaining value would double count it.",
      "Tiền thu về tăng từ 0,36 lên 0,56 lần. Giá trị gộp giữ nguyên ở (56 + 60)/100 = 1,16 lần. Nếu cộng 20 đã trả vào giá trị còn giữ thì tính trùng.",
    ),
  ],
  check: [
    t(
      "What would you need to compute an annualized money-weighted return?",
      "Muốn tính tỷ suất hằng năm theo dòng tiền thực góp và thu về, còn cần gì?",
    ),
    t(
      "The dates and amounts of investments and distributions, plus the dated residual value if still held.",
      "Ngày và số tiền của từng lần góp, từng lần nhận, cùng giá trị còn giữ tại mốc định giá nếu chưa thoái hết.",
    ),
    t(
      "Only the latest combined value multiple.",
      "Chỉ số lần giá trị gộp gần nhất.",
    ),
    t("Only the platform's original target.", "Chỉ mục tiêu gọi vốn ban đầu."),
  ],
  minutes: 27,
});

export const readingFollowOnRound = crowdLesson({
  key: "budget-a-follow-on-purchase-to-sustain-ownership-percentage",
  title: t(
    "Work out the cash needed to preserve a stake in the next round",
    "Tính số tiền cần góp thêm để giữ tỷ lệ sở hữu ở vòng sau",
  ),
  concept: t(
    "Maintaining an ownership share in a new issue can require new cash. Having an opportunity to buy does not mean an investor has paid or that its percentage automatically stays the same.",
    "Muốn giữ tỷ lệ sở hữu khi công ty phát hành thêm, nhà đầu tư có thể phải bỏ thêm tiền. Có quyền đăng ký mua không có nghĩa đã nộp tiền hay tỷ lệ sở hữu tự động được giữ nguyên.",
  ),
  method: t(
    "Assume all shares give the same ownership rights. With a fixed number of new shares, multiply the current share percentage by that new count to find the purchase needed. Include that purchase in the total new issue, not as extra shares on top. Compare the cost with the investor's available cash. Read the actual terms for any fractions or limits.",
    "Giả sử mọi cổ phần có quyền sở hữu như nhau. Khi số cổ phần mới đã cố định, lấy tỷ lệ sở hữu hiện tại nhân số cổ phần phát hành mới để biết cần mua thêm bao nhiêu. Số mua thêm nằm trong đợt phát hành, không cộng vượt tổng số mới. So tiền phải chi với tiền nhà đầu tư có thể bỏ ra. Nếu có lẻ hoặc giới hạn mua, xem điều khoản cụ thể.",
  ),
  worked: t(
    "In a company with 1,200 shares, a group owns 240 (20%). The company issues 300 more at 500 thousand VND each. If the group buys none, it holds 240/1,500 = 16%. To maintain 20%, it needs 60 of the new shares, costing 30 million. Its resulting stake is 300/1,500 = 20%. The company raises 150 million before expenses either way if all 300 are sold; the allocation of the 300 changes which buyers supply that cash.",
    "Công ty có 1.200 cổ phần, một nhóm nắm 240 (20%). Công ty phát hành thêm 300 cổ phần giá 500 nghìn đồng mỗi cổ phần. Nếu không mua, nhóm còn 240/1.500 = 16%. Muốn giữ 20%, nhóm phải mua 60 cổ phần mới, tốn 30 triệu. Khi đó nhóm nắm 300/1.500 = 20%. Nếu bán hết 300 cổ phần, công ty vẫn thu 150 triệu trước chi phí dù nhóm có mua hay không; chỉ thay đổi bên nào bỏ tiền.",
  ),
  variationTitle: t(
    "A limited cash budget produces partial dilution",
    "Ngân sách có hạn vẫn dẫn đến pha loãng một phần",
  ),
  variation: t(
    "With only 18 million, the group can purchase 36 shares. It ends with 276/1,500 = 18.4%. Do not call this a 1.6% loss in investment value: ownership is down 1.6 percentage points, and the round alone does not establish the market value of the stake.",
    "Nếu chỉ có 18 triệu thì mua được 36 cổ phần. Nhóm nắm 276/1.500 = 18,4%. Không gọi đó là lỗ 1,6% giá trị đầu tư: tỷ lệ sở hữu giảm 1,6 điểm phần trăm, còn riêng đợt phát hành chưa xác định được giá trị thị trường của phần sở hữu.",
  ),
  practice: [
    t(
      "An investor starts with 150 of 1,000 shares. The company issues 200 shares at 400 thousand VND each. What does it cost to preserve 15%? If the investor can buy only 15 shares, what stake results?",
      "Nhà đầu tư có 150 trên 1.000 cổ phần. Công ty phát hành thêm 200, giá 400 nghìn đồng mỗi cổ phần. Cần chi bao nhiêu để giữ 15%? Nếu chỉ mua được 15 cổ phần thì còn tỷ lệ bao nhiêu?",
    ),
    t(
      "Buying 30 costs 12 million and preserves 15%. Buying 15 instead gives 165/1,200 = 13.75%, with 6 million of new cash invested.",
      "Mua 30 tốn 12 triệu và giữ được 15%. Nếu chỉ mua 15 thì nắm 165/1.200 = 13,75% sau khi bỏ thêm 6 triệu.",
    ),
  ],
  check: [
    t(
      "What fixed total goes in the denominator after the first issue above?",
      "Sau đợt phát hành ở ví dụ đầu, mẫu số cố định là bao nhiêu?",
    ),
    t(
      "1,500 shares, including every share in the 300-share issue.",
      "1.500 cổ phần, gồm đủ 300 cổ phần mới.",
    ),
    t(
      "1,560 shares, counting the group's 60 a second time.",
      "1.560 cổ phần, vì cộng thêm lần nữa 60 cổ phần nhóm mua.",
    ),
    t(
      "1,200 shares, since the group could decline its share of the offer.",
      "1.200 cổ phần, vì nhóm có thể không mua phần được chào.",
    ),
  ],
  minutes: 29,
});
