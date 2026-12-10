import { crowdLesson, t } from "./model";

export const readingLendingLiquidity = crowdLesson({
  key: "separate-liquidity-from-the-value-of-a-credit-claim",
  title: t(
    "Check whether repayments arrive before cash is needed",
    "Kiểm tra tiền trả nợ có về trước lúc cần chi",
  ),
  concept: t(
    "Liquidity is the ability to obtain usable cash when needed. A claim can have a positive expected recovery and still be hard to turn into cash today. Separate scheduled payments, received payments and a possible resale. Do not count a marketplace listing as a completed sale.",
    "Thanh khoản là khả năng có tiền dùng được đúng lúc cần. Một khoản phải thu có thể còn giá trị thu hồi nhưng chưa chắc đổi được thành tiền hôm nay. Hãy tách khoản đến hạn, khoản đã nhận và khả năng bán lại. Đưa khoản vay lên chào bán chưa có nghĩa là đã bán được.",
  ),
  method: t(
    "A fictional lender holds two loans. It starts with 5 million VND in the bank and needs to pay a 30 million bill at the end of month 2. Loan A is due to pay 20 million in month 1 and loan B 25 million in month 3. Assume A pays, B has no approved buyer and there is no facility to borrow. Loan balances not due by month 2 are not cash for the bill.",
    "Một bên cho vay giả định nắm hai khoản. Ban đầu có 5 triệu đồng trong tài khoản và phải trả hóa đơn 30 triệu vào cuối tháng 2. Khoản A đến hạn trả 20 triệu ở tháng 1, khoản B trả 25 triệu ở tháng 3. Giả sử A trả đúng, B chưa có người mua đủ điều kiện và không có hạn mức vay thêm. Khoản chưa đến hạn ở tháng 2 không phải tiền để trả hóa đơn.",
  ),
  worked: t(
    "By the bill date, available cash is 5 + 20 = 25 million and the gap is 5 million. The later 25 million may still be collectible and valuable; it does not cover the earlier bill. If the lender obtains a firm transfer with 22 million net proceeds before the bill, cash before payment rises to 47 million. The 3 million difference from B's stated repayment is not a new receipt and B's month 3 payment no longer belongs to the seller.",
    "Đến hạn trả, có 5 + 20 = 25 triệu, còn thiếu 5 triệu. Khoản 25 triệu tháng sau có thể vẫn thu được và vẫn có giá trị, nhưng không trả được hóa đơn đến trước. Nếu bán được khoản B, nhận chắc 22 triệu ròng trước hạn, số tiền trước khi trả lên 47 triệu. Phần chênh 3 triệu so với số B phải trả không phải tiền nhận thêm; tiền tháng 3 của B không còn thuộc người bán.",
  ),
  variationTitle: t(
    "A sale price is useful only with a completed transfer",
    "Giá bán chỉ giúp trả hóa đơn khi giao dịch hoàn tất đúng lúc",
  ),
  variation: t(
    "If the proposed sale closes in month 3, it does not fix the month 2 gap. A late buyer, a transfer restriction or a processing delay can all matter. In a real portfolio, distinguish such a liquidity constraint from default risk and record whether any sale is binding.",
    "Nếu giao dịch bán chỉ chốt ở tháng 3 thì không bù được khoản thiếu tháng 2. Người mua đến trễ, hạn chế chuyển nhượng hay xử lý chậm đều có thể ảnh hưởng. Khi phân tích danh mục thật, tách trở ngại thanh khoản khỏi rủi ro vỡ nợ và ghi rõ đã có giao dịch ràng buộc chưa.",
  ),
  practice: [
    t(
      "Keep the bill date fixed. If A is delayed until month 3 and B remains unsold, what is the gap? Does that establish a permanent credit loss?",
      "Giữ hạn trả hóa đơn. Nếu A cũng lùi tới tháng 3 và B chưa bán được, thiếu bao nhiêu? Có thể kết luận đã mất vốn vĩnh viễn chưa?",
    ),
    t(
      "Only 5 million is available, leaving a 25 million gap. A timing delay does not establish that either borrower will ultimately pay nothing.",
      "Chỉ có 5 triệu, còn thiếu 25 triệu. Trả chậm không chứng minh bên vay cuối cùng sẽ không trả đồng nào.",
    ),
  ],
  check: [
    t(
      "Which item can enter the cash available by the bill date?",
      "Khoản nào được tính vào tiền dùng được lúc hóa đơn đến hạn?",
    ),
    t(
      "A sale that has actually settled before the bill date.",
      "Tiền từ giao dịch bán đã hoàn tất trước hạn trả.",
    ),
    t(
      "An unaccepted sale listing.",
      "Một khoản mới chào bán, chưa có người mua.",
    ),
    t(
      "A payment scheduled after the bill date.",
      "Khoản dự kiến thu sau hạn trả.",
    ),
  ],
  minutes: 30,
});
