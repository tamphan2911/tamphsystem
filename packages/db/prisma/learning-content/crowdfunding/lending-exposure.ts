import { crowdLesson, t } from "./model";

export const readingLendingExposure = crowdLesson({
  key: "distinguish-default-probability-exposure-and-loss-severity",
  title: t(
    "A credit line can lose more than today's drawn balance suggests",
    "Tổn thất hạn mức tín dụng có thể lớn hơn mức đã rút hôm nay",
  ),
  concept: t(
    "A simple expected principal loss model multiplies probability of default by balance exposed at default and the fraction of that balance not recovered. The current draw, the permitted limit, and the expected balance at default are different quantities. Use the same horizon and state whether costs, timing and interest are excluded.",
    "Mô hình đơn giản tính tổn thất gốc kỳ vọng bằng xác suất vỡ nợ nhân dư nợ tại lúc vỡ nợ và tỷ lệ không thu hồi trên dư nợ đó. Số đã rút hôm nay, hạn mức được phép và dư nợ dự kiến lúc vỡ nợ là ba số khác nhau. Dùng cùng một kỳ tính và nói rõ có bỏ qua chi phí, thời điểm thu và lãi không.",
  ),
  method: t(
    "A one-year revolving line has a limit of 100 million VND, of which 40 is drawn. In this single-default-scenario exercise, assume an additional 30 is drawn before default. The one-year default probability is 8% and 45% of the balance at default is recovered, with no interest or recovery costs. The draw assumption is conditional on default, not an average from all accounts.",
    "Hạn mức quay vòng một năm là 100 triệu đồng, hiện đã rút 40 triệu. Bài chỉ xét một tình huống vỡ nợ: giả sử rút thêm 30 triệu trước lúc vỡ nợ. Xác suất vỡ nợ một năm là 8% và thu hồi 45% dư nợ tại lúc đó, chưa tính lãi hay chi phí thu hồi. Mức rút thêm là giả định trong tình huống vỡ nợ, không lấy trung bình từ mọi tài khoản.",
  ),
  worked: t(
    "| Quantity | Result |\n| --- | ---: |\n| Exposure at default | 40 + 30 = 70 million VND |\n| Loss fraction given default | 1 − 45% = 55% |\n| Loss if the scenario occurs | 70 × 0.55 = 38.50 million |\n| Expected one-year loss | 0.08 × 38.50 = 3.08 million |\n\nUsing today's 40 million alone gives 1.76 million and leaves out the assumed draw. Using the full 100 million gives 4.40 million under the same loss fraction and probability; that assumes the whole line is drawn at default. Neither is the stated 70-million exposure.",
    "| Đại lượng | Kết quả |\n| --- | ---: |\n| Dư nợ tại lúc vỡ nợ | 40 + 30 = 70 triệu đồng |\n| Tỷ lệ mất khi vỡ nợ | 1 − 45% = 55% |\n| Số tiền mất nếu xảy ra tình huống | 70 × 0,55 = 38,50 triệu |\n| Tổn thất kỳ vọng một năm | 0,08 × 38,50 = 3,08 triệu |\n\nNếu chỉ dùng 40 triệu đã rút hôm nay thì ra 1,76 triệu và bỏ qua phần giả định rút thêm. Dùng toàn bộ hạn mức 100 triệu thì ra 4,40 triệu với cùng tỷ lệ mất và xác suất, nhưng như vậy là giả sử rút hết trước khi vỡ nợ. Cả hai khác với dư nợ 70 triệu của bài.",
  ),
  variationTitle: t(
    "Keep an adverse exposure scenario separate",
    "Tách kịch bản rút vốn bất lợi khỏi mức cơ sở",
  ),
  variation: t(
    "If the borrower instead draws 50 more, exposure becomes 90 and loss in default is 49.50 million. Holding probability and recovery fixed for comparison gives expected loss of 3.96 million under that alternate assumption. If recovery also worsens when drawdowns rise, do not assume the two changes are independent.",
    "Nếu bên vay rút thêm 50 triệu thì dư nợ thành 90 và mất 49,50 triệu nếu vỡ nợ. Giữ nguyên xác suất và tỷ lệ thu hồi chỉ để so, tổn thất kỳ vọng theo giả định mới là 3,96 triệu. Nếu rút nhiều hơn cũng thường đi kèm thu hồi thấp hơn, không mặc định hai yếu tố độc lập.",
  ),
  practice: [
    t(
      "Another line has 60 million drawn and 15 more assumed drawn before default. Its one-year default probability is 4%, and recovery is 60% of the exposed principal. Find conditional loss and expected loss.",
      "Hạn mức khác đã rút 60 triệu, giả sử rút thêm 15 triệu trước vỡ nợ. Xác suất vỡ nợ một năm là 4%; thu hồi 60% vốn gốc tại thời điểm đó. Tính số mất nếu vỡ nợ và tổn thất kỳ vọng.",
    ),
    t(
      "Exposure is 75; the loss fraction is 40%. Conditional loss is 30 million and expected loss is 0.04 × 30 = 1.20 million.",
      "Dư nợ là 75 triệu; tỷ lệ mất là 40%. Nếu vỡ nợ thì mất 30 triệu, còn tổn thất kỳ vọng là 0,04 × 30 = 1,20 triệu.",
    ),
  ],
  check: [
    t(
      "Which balance is the multiplier in the stated expected loss model?",
      "Hệ số tính tổn thất kỳ vọng trong bài nhân với số dư nào?",
    ),
    t(
      "The balance assumed at default, including the stated additional draw.",
      "Dư nợ giả định tại lúc vỡ nợ, gồm phần rút thêm đã nêu.",
    ),
    t(
      "Always the credit limit, regardless of draws.",
      "Luôn là hạn mức, bất kể đã rút bao nhiêu.",
    ),
    t("Only the most recent installment.", "Chỉ khoản trả gần nhất."),
  ],
  minutes: 38,
});
