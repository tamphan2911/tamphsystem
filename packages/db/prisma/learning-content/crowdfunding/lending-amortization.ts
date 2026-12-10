import { crowdLesson, t } from "./model";

export const readingLendingAmortization = crowdLesson({
  key: "compare-bullet-and-amortizing-loan-cash-flows",
  title: t(
    "Same principal and rate, different repayment calendar",
    "Cùng vốn gốc và lãi suất, khác lịch trả",
  ),
  concept: t(
    "Two loans with the same rate can generate different interest and different cash needs. With interest charged on opening principal each period, repaying principal earlier reduces later interest but uses cash sooner. Compare every date, not just the total amount due.",
    "Hai khoản cùng lãi suất có thể trả tổng tiền lãi và cần tiền ở từng lúc khác nhau. Nếu lãi tính trên gốc đầu mỗi kỳ, trả gốc sớm giúp giảm lãi về sau nhưng phải có tiền sớm hơn. Hãy so từng hạn trả, không chỉ nhìn tổng phải trả.",
  ),
  method: t(
    "A workshop borrows 60 million VND for three months. Both offers charge 1% each month on the opening principal, with no upfront fees and no rounding within the stated examples. Offer A repays all principal at month 3 and pays interest monthly. Offer B repays 20 million principal each month plus interest. Separate interest and principal, and subtract principal only when calculating next month's opening balance.",
    "Xưởng vay 60 triệu đồng trong ba tháng. Hai đề nghị đều tính 1% mỗi tháng trên dư nợ gốc đầu kỳ; không có phí đầu kỳ và chưa cần làm tròn trong ví dụ. Phương án A trả hết gốc tháng 3, lãi trả hằng tháng. Phương án B mỗi tháng trả 20 triệu gốc cộng lãi. Tách gốc và lãi; khi tính dư nợ đầu tháng sau chỉ trừ phần gốc.",
  ),
  worked: t(
    "| Month | A opening principal | A interest | A total payment | B opening principal | B interest | B total payment |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |\n| 1 | 60 | 0.60 | 0.60 | 60 | 0.60 | 20.60 |\n| 2 | 60 | 0.60 | 0.60 | 40 | 0.40 | 20.40 |\n| 3 | 60 | 0.60 | 60.60 | 20 | 0.20 | 20.20 |\n\nAll amounts are in million VND. Under B, month 2 interest is 40 × 1% = 0.40 and the next opening principal is 40 − 20 = 20. Both return 60 principal, but A pays 1.80 total interest and B pays 1.20. The tradeoff is a larger immediate obligation under B and a large final payment under A. A loan that costs less in total can still be impractical at the earlier dates.",
    "| Tháng | Gốc đầu kỳ A | Lãi A | Tổng trả A | Gốc đầu kỳ B | Lãi B | Tổng trả B |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |\n| 1 | 60 | 0,60 | 0,60 | 60 | 0,60 | 20,60 |\n| 2 | 60 | 0,60 | 0,60 | 40 | 0,40 | 20,40 |\n| 3 | 60 | 0,60 | 60,60 | 20 | 0,20 | 20,20 |\n\nĐơn vị: triệu đồng. Theo B, lãi tháng 2 là 40 × 1% = 0,40 và gốc đầu tháng sau là 40 − 20 = 20. Hai phương án đều trả 60 triệu gốc, nhưng A trả tổng lãi 1,80 triệu còn B trả 1,20 triệu. Đổi lại, B cần nhiều tiền ngay những tháng đầu; A dồn phần lớn tiền trả vào tháng cuối. Tổng lãi thấp hơn không có nghĩa xưởng trả được ở các kỳ đầu.",
  ),
  variationTitle: t(
    "Compare payment to cash available on that day",
    "So số đến hạn với tiền thực có trong ngày trả",
  ),
  variation: t(
    "If the first month's budget has 18 million available for debt service, B falls short by 2.60 million; A can make that month's payment. This does not settle the comparison. Before choosing A, test whether the business can accumulate 60.60 million by the final date without assuming sales arrive earlier than stated.",
    "Nếu tháng đầu chỉ có 18 triệu để trả nợ, B thiếu 2,60 triệu, còn A trả được kỳ đó. Chưa thể kết luận nên chọn A. Trước khi chọn, thử xem xưởng có gom đủ 60,60 triệu vào kỳ cuối không, không giả sử bán hàng thu tiền sớm hơn dự kiến.",
  ),
  practice: [
    t(
      "Keep the three dates and rate but change the loan to 90 million. Under B divide principal into equal parts. Build both rows of total payments and compare month 1 if only 27 million is available.",
      "Giữ ba kỳ và lãi suất nhưng đổi gốc thành 90 triệu. Theo B, chia gốc thành ba phần đều. Lập lịch tổng trả cho cả hai phương án và so tháng đầu nếu chỉ có 27 triệu.",
    ),
    t(
      "A pays 0.90, 0.90 and 90.90; B pays 30.90, 30.60 and 30.30, in million VND. B falls short by 3.90 in month 1. A fits then but still needs the large final payment.",
      "A trả 0,90; 0,90; 90,90 triệu. B trả 30,90; 30,60; 30,30 triệu. Tháng đầu B thiếu 3,90 triệu. A trả được kỳ đầu nhưng vẫn cần khoản lớn cuối kỳ.",
    ),
  ],
  check: [
    t(
      "How does earlier principal repayment reduce interest in this contract?",
      "Vì sao trả gốc sớm làm giảm tiền lãi theo hợp đồng trong bài?",
    ),
    t(
      "Later interest applies to a smaller opening principal.",
      "Các kỳ sau tính lãi trên dư nợ gốc đầu kỳ nhỏ hơn.",
    ),
    t(
      "The contractual monthly rate automatically becomes lower.",
      "Lãi suất tháng trong hợp đồng tự giảm.",
    ),
    t(
      "Repayment leaves the initial principal untouched.",
      "Trả nợ không làm thay đổi dư nợ gốc.",
    ),
  ],
  minutes: 38,
});
