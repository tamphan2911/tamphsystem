import { crowdLesson, t } from "./model";

export const readingPartialInstallment = crowdLesson({
  key: "allocate-a-partial-installment-without-closing-it",
  title: t(
    "Record a partial payment without closing the installment",
    "Ghi nhận khoản trả một phần mà không đóng kỳ trả nợ",
  ),
  concept: t(
    "Cash can arrive on time without satisfying the installment. The loan ledger needs both the amount left due and the part of the cash that reduced principal. Neither is the same as the sum received.",
    "Tiền có thể về đúng ngày mà vẫn chưa đủ kỳ trả nợ. Sổ vay phải cho biết còn thiếu bao nhiêu tiền đến hạn và đã giảm được bao nhiêu nợ gốc. Cả hai đều khác số tiền thực nhận.",
  ),
  method: t(
    "In this fictional agreement, apply accepted money to due fees first, then interest, then due principal. Keep the due date for any unpaid amount. Do not add the unpaid amount to principal again if it is already part of outstanding principal. Other contracts can set a different order.",
    "Theo thỏa thuận giả định, dùng tiền đã nhận để trả phí đến hạn trước, rồi đến lãi và cuối cùng là gốc đến hạn. Phần chưa trả vẫn giữ ngày đến hạn ban đầu. Nếu phần gốc chưa trả đã nằm trong dư nợ thì không cộng thêm lần nữa. Hợp đồng khác có thể quy định thứ tự khác.",
  ),
  worked: t(
    "Principal outstanding is 36 million VND. On 5 June the installment is 0.2 fee, 0.8 interest and 5 principal. The workshop pays 4.2. Allocate 0.2 to fee, 0.8 to interest and 3.2 to principal. End-of-day principal is 32.8 and the installment is 1.8 short. If the missing 1.8 arrives on 8 June, with no new charges before then, the installment is now satisfied and principal is 31. The original record still shows that it was not fully paid by 5 June.",
    "Dư nợ gốc là 36 triệu đồng. Kỳ ngày 5/6 phải trả 0,2 tiền phí, 0,8 tiền lãi và 5 tiền gốc. Xưởng trả 4,2. Phân bổ 0,2 vào phí, 0,8 vào lãi và 3,2 vào gốc. Cuối ngày dư nợ gốc còn 32,8 và kỳ trả nợ còn thiếu 1,8. Nếu ngày 8/6 xưởng trả nốt 1,8 và chưa phát sinh phí hay lãi mới, kỳ đó đã trả đủ và dư nợ gốc còn 31. Sổ vẫn phải ghi nhận đến ngày 5/6 xưởng chưa trả đủ.",
  ),
  variationTitle: t(
    "Distinguish a waiver from a payment",
    "Phân biệt miễn phí với đã nộp phí",
  ),
  variation: t(
    "If the 0.2 fee was formally waived before the first payment, use 0.8 for interest and 3.4 for principal. The balance at the due date is 32.6 and the unpaid installment is 1.6. Show the 0.2 waiver as its own entry; no cash corresponds to it.",
    "Nếu phí 0,2 đã được miễn trước lần trả đầu, dùng 0,8 trả lãi và 3,4 trả gốc. Đến hạn dư nợ gốc còn 32,6; khoản đến hạn còn thiếu 1,6. Ghi miễn phí 0,2 thành nghiệp vụ riêng vì không có tiền thực thu tương ứng.",
  ),
  practice: [
    t(
      "A loan opens with principal of 28. The installment contains 0.3 fee, 0.7 interest and 4 principal. Cash of 2.5 clears today. Calculate the outstanding principal and the remaining amount due.",
      "Dư nợ đầu kỳ là 28. Kỳ này gồm 0,3 tiền phí, 0,7 tiền lãi và 4 tiền gốc. Hôm nay thực thu 2,5. Tính dư nợ gốc và khoản đến hạn còn thiếu.",
    ),
    t(
      "After 1 goes to fee and interest, 1.5 pays down principal. Outstanding principal is 26.5 and the installment is 2.5 short.",
      "Trả phí và lãi hết 1, còn 1,5 trả gốc. Dư nợ gốc là 26,5; kỳ này còn thiếu 2,5.",
    ),
  ],
  check: [
    t(
      "Does collecting some cash by the deadline prove that the installment was on time?",
      "Thu được một phần tiền đúng hạn có chứng minh kỳ đó đã trả đúng hạn không?",
    ),
    t(
      "No. Compare applied cash with the amount due and record the unpaid part.",
      "Không. Đối chiếu tiền đã phân bổ với tiền đến hạn và ghi phần còn thiếu.",
    ),
    t(
      "Yes, any cash receipt closes the installment.",
      "Có, nhận được tiền là đóng kỳ trả nợ.",
    ),
    t(
      "Yes, the amount received always reduces principal in full.",
      "Có, toàn bộ số nhận được luôn dùng để giảm nợ gốc.",
    ),
  ],
  minutes: 27,
});

export const readingEarlyPayoff = crowdLesson({
  key: "reconcile-an-early-payoff-quote-to-actual-receipts",
  title: t(
    "Replace future receipts after an early payoff",
    "Cập nhật dòng tiền khi bên vay tất toán sớm",
  ),
  concept: t(
    "An early payoff can reduce total interest even though the lender receives principal sooner. A portfolio forecast must replace the canceled installments after collection, not add the payoff to the old schedule.",
    "Tất toán sớm có thể làm tổng lãi giảm dù bên cho vay thu gốc sớm hơn. Khi đã thu tiền tất toán, dự báo danh mục phải bỏ các kỳ bị hủy, không cộng tiền tất toán vào nguyên lịch cũ.",
  ),
  method: t(
    "At the quote date, separate principal outstanding, interest already accrued, and any agreed payoff charge. Track the quote and receipt as different events. Once the payment clears in full and the loan is closed, remove the future contractual receipts from that forecast.",
    "Tại ngày báo số tất toán, tách dư nợ gốc, lãi đã phát sinh và phí tất toán nếu có thỏa thuận. Ghi báo số và thực thu là hai sự kiện khác nhau. Khi đã thu đủ và đóng khoản vay, bỏ các khoản dự thu sau đó khỏi dự báo.",
  ),
  worked: t(
    "A workshop has 40 million VND outstanding. At the end of month 2, interest of 0.4 is due. The next two scheduled installments are 20.4 and 20.2. The agreement permits immediate payoff for principal plus the 0.4 already due and a 0.1 charge. If 40.5 clears now, there are no later installments. On the original schedule, receipts from today forward were 0.4 + 20.4 + 20.2 = 41.0. The lender receives 0.5 less in nominal cash, but receives principal up to two months earlier. Interest or return on reinvestment is not included.",
    "Xưởng còn nợ gốc 40 triệu đồng. Cuối tháng 2 đến hạn trả 0,4 tiền lãi. Hai khoản theo lịch kế tiếp là 20,4 và 20,2. Theo thỏa thuận, có thể tất toán ngay bằng gốc, cộng 0,4 lãi đã đến hạn và 0,1 phí. Nếu thu đủ 40,5 ngay thì không thu thêm các kỳ sau. Theo lịch cũ, dòng tiền từ hôm nay trở đi là 0,4 + 20,4 + 20,2 = 41,0. Bên cho vay thu ít hơn 0,5 tính theo số tiền danh nghĩa, nhưng lấy lại gốc sớm tới hai tháng. Chưa tính tiền lãi hay lợi nhuận nếu đem vốn thu sớm đi đầu tư lại.",
  ),
  variationTitle: t(
    "Do not close a loan from a quote alone",
    "Chưa đóng khoản vay chỉ vì đã báo số tất toán",
  ),
  variation: t(
    "If the workshop requests a quote but sends only the regular 0.4 payment, record the interest receipt and keep the remaining schedule. If the actual payoff occurs later, calculate the balance on the new date rather than reusing an expired quote.",
    "Nếu xưởng xin báo số nhưng chỉ chuyển 0,4 lãi kỳ này, ghi thực thu lãi và giữ lịch còn lại. Nếu tất toán sau đó, tính lại số cần trả theo ngày mới, không dùng báo số đã hết hiệu lực.",
  ),
  practice: [
    t(
      "At another due date, unpaid principal is 30, interest due now is 0.3, and future interest under the original schedule totals 0.9. The agreement adds 0.2 for a payoff today. What clears today, and what is the nominal difference versus staying on schedule?",
      "Ở một ngày đến hạn khác, còn 30 gốc, 0,3 lãi đến hạn và 0,9 lãi sẽ trả trong các kỳ sau nếu giữ lịch. Tất toán hôm nay thêm phí 0,2. Hôm nay thu bao nhiêu và chênh lệch danh nghĩa với giữ lịch là bao nhiêu?",
    ),
    t(
      "The payoff is 30.5 versus 31.2 on schedule. Receipts are 0.7 lower in total. The payoff fee offsets part of the interest not collected, and there is no later interest in the updated forecast.",
      "Tất toán thu 30,5 so với 31,2 nếu giữ lịch. Tổng thu giảm 0,7. Phí tất toán bù một phần lãi không còn thu; dự báo mới không tính lãi ở các kỳ sau.",
    ),
  ],
  check: [
    t(
      "When should the projection cancel later installments?",
      "Khi nào dự báo bỏ các kỳ trả nợ còn lại?",
    ),
    t(
      "After full payoff is confirmed and the loan is closed.",
      "Sau khi đã xác nhận thu đủ tiền tất toán và đóng khoản vay.",
    ),
    t(
      "As soon as the borrower asks what a payoff would cost.",
      "Ngay khi người vay hỏi số tiền tất toán.",
    ),
    t(
      "Never; add the payoff on top of scheduled receipts.",
      "Không bao giờ; cứ cộng tất toán vào lịch thu cũ.",
    ),
  ],
  minutes: 26,
});

export const readingDeferralTerms = crowdLesson({
  key: "distinguish-interest-waiver-from-capitalized-deferral",
  title: t(
    "Compare two payment pauses with different interest terms",
    "So hai cách tạm hoãn trả nợ có điều khoản lãi khác nhau",
  ),
  concept: t(
    "A payment pause solves a cash problem today, but a pause may waive interest or move it into the balance that earns future interest. Two offers with the same cash due this month can cost different amounts next month.",
    "Tạm hoãn trả nợ giúp giảm áp lực tiền mặt hôm nay, nhưng có thể miễn lãi hoặc nhập lãi vào dư nợ để kỳ sau tiếp tục tính lãi trên đó. Hai đề nghị cùng không thu tiền tháng này vẫn có thể đòi số tiền khác nhau vào tháng sau.",
  ),
  method: t(
    "Compare offers on the same dates. Record cash paid and closing principal separately. Read whether interest is waived, paid later without increasing the balance used for interest, or actually added to that balance. This example uses 2% per month and no fees; the two fictional offers permit the specified treatment.",
    "So các đề nghị trên cùng mốc thời gian. Ghi riêng tiền đã trả và dư nợ gốc cuối kỳ. Xem lãi được miễn, để trả sau mà không đưa vào số dư tính lãi, hay nhập hẳn vào số dư đó. Ví dụ dùng lãi suất 2% mỗi tháng, không có phí. Hai đề nghị giả định áp dụng đúng cách xử lý đã nêu.",
  ),
  worked: t(
    "Opening principal is 50 million VND. Both offers require no cash in month 1 and repayment in full at the end of month 2. Offer W waives month-1 interest: month 2 starts at 50 and ends with a payment of 51. Offer C adds month-1 interest of 1 to principal: month 2 starts at 51 and ends with 51 × 1.02 = 52.02. Although both give the same immediate relief, C costs 1.02 more at the common payment date. Of that difference, 0.02 is interest on the interest added to principal.",
    "Dư nợ đầu kỳ là 50 triệu đồng. Cả hai phương án đều không thu tiền tháng 1 và yêu cầu trả hết cuối tháng 2. Phương án W miễn lãi tháng 1: đầu tháng 2 vẫn nợ 50, cuối tháng trả 51. Phương án C nhập 1 tiền lãi tháng 1 vào gốc: đầu tháng 2 nợ 51, cuối tháng trả 51 × 1,02 = 52,02. Tháng này hai bên đều chưa thu tiền, nhưng đến cùng ngày trả, C đòi thêm 1,02. Trong phần chênh đó có 0,02 là lãi tính trên lãi đã nhập gốc.",
  ),
  variationTitle: t(
    "Defer interest without charging interest on it",
    "Dời ngày trả lãi nhưng không tính lãi trên khoản đó",
  ),
  variation: t(
    "A third contract keeps month-1 interest of 1 in a separate payable, due at the end of month 2. Month-2 interest is calculated on 50, so the final payment is 50 + 1 + 1 = 52. It costs more than a waiver and 0.02 less than capitalization.",
    "Hợp đồng thứ ba để riêng 1 tiền lãi tháng 1, đến cuối tháng 2 mới trả. Lãi tháng 2 vẫn tính trên 50, nên cuối kỳ trả 50 + 1 + 1 = 52. Số này cao hơn phương án miễn lãi nhưng thấp hơn nhập gốc 0,02.",
  ),
  practice: [
    t(
      "Repeat with principal 80 and monthly interest 1.5%. No payment in month 1. Compute the final payment with a waiver, a separate accrued amount, and capitalization. Suppose cash available at the final date is 82.4: which fit exactly or better?",
      "Tính lại với gốc 80 và lãi suất 1,5% mỗi tháng. Tháng 1 không trả. Tính tiền tất toán khi miễn lãi tháng 1, ghi lãi riêng để trả sau và nhập lãi vào gốc. Nếu đến hạn có 82,4 thì phương án nào đủ trả?",
    ),
    t(
      "The totals are 81.2, 82.4, and 82.418, respectively. The waiver fits with cash left over and the separate payable fits exactly. Capitalization exceeds 82.4 by 0.018 million, or 18,000 VND, before any contract rounding.",
      "Theo thứ tự, phải trả 81,2; 82,4; và 82,418. Miễn lãi thì còn dư tiền; ghi lãi riêng thì vừa đủ. Nhập lãi vào gốc còn thiếu 0,018 triệu, tức 18.000 đồng, chưa tính quy tắc làm tròn của hợp đồng.",
    ),
  ],
  check: [
    t(
      "What determines whether month 2 charges interest on the unpaid month-1 interest?",
      "Điều gì quyết định tháng 2 có tính lãi trên phần lãi tháng 1 chưa trả không?",
    ),
    t(
      "Whether the agreement adds that unpaid interest to the interest-bearing balance.",
      "Thỏa thuận có đưa phần lãi chưa trả vào số dư tính lãi hay không.",
    ),
    t(
      "Whether any money changed hands in month 1.",
      "Tháng 1 có chuyển tiền hay không.",
    ),
    t(
      "Whether the titles of the offers both say payment pause.",
      "Tên hai đề nghị có cùng ghi tạm hoãn trả nợ hay không.",
    ),
  ],
  minutes: 28,
});
