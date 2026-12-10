import { crowdLesson, t } from "./model";
import { lendingSource } from "./lending-cash";

export const readingLendingPricing = crowdLesson({
  key: "compare-quoted-yield-with-scenario-expected-credit-loss",
  title: t(
    "Compare the quoted yield with expected credit losses",
    "So lãi suất công bố với tổn thất tín dụng dự kiến",
  ),
  concept: t(
    "A higher quoted interest rate may compensate for risk, but it cannot remove default losses. In a two-outcome teaching model, compute the lender's expected net receipts from the repayment and default scenarios. Treat the default probability as a scenario input, not a prediction about an actual workshop.",
    "Lãi suất công bố cao hơn có thể để bù cho rủi ro, nhưng không xóa tổn thất khi bên vay không trả được. Trong mô hình hai tình huống, tính tiền ròng kỳ vọng từ trường hợp trả đủ và trường hợp vỡ nợ. Xác suất vỡ nợ là giả định của bài, không phải dự báo về một xưởng thật.",
  ),
  method: t(
    "The loan principal is 100 million VND. At the end of one year the lender receives either 110 million after fees if fully paid, or 40 million after recovery costs if it defaults. Assume default probability p = 10%, with both cash flows at year-end. Compare the expected net result with a hypothetical 5% one-year hurdle; ignore other costs.",
    "Khoản vay gốc 100 triệu đồng. Cuối năm, nếu trả đủ, bên cho vay nhận 110 triệu sau phí; nếu vỡ nợ, thu hồi ròng 40 triệu sau chi phí. Giả sử xác suất vỡ nợ p = 10%, cả hai khoản đều tính tại cuối năm. So kết quả ròng kỳ vọng với mức yêu cầu giả định 5% một năm; bỏ qua chi phí khác.",
  ),
  worked: t(
    "Expected receipt = (1 − p) × 110 + p × 40 = 99 + 4 = 103 million VND. Expected return on 100 invested is 3%, below the 5% hurdle. Relative to full contractual net receipt, the expected cash shortfall is 110 − 103 = 7 million. If measuring just loss on principal in this example, the expected principal loss is 10% × (100 − 40) = 6 million: it excludes the missed interest included in the cash shortfall.",
    "Tiền kỳ vọng nhận = (1 − p) × 110 + p × 40 = 99 + 4 = 103 triệu đồng. Bỏ ra 100 triệu thì tỷ suất kỳ vọng là 3%, thấp hơn mức yêu cầu 5%. So với khoản ròng nếu trả đủ, tiền thu kỳ vọng thiếu 110 − 103 = 7 triệu. Nếu chỉ đo phần mất trên tiền gốc trong ví dụ, tổn thất gốc kỳ vọng là 10% × (100 − 40) = 6 triệu, chưa gồm phần lãi bị mất.",
  ),
  variationTitle: t(
    "Test where your decision changes",
    "Tìm mốc khiến quyết định thay đổi",
  ),
  variation: t(
    "With the two payouts unchanged, the hurdle is reached when 110 − 70p = 105, or p = 1/14, about 7.14%. This threshold is conditional on recovery, fees and timing. It is not evidence that the true default probability is near 7%.",
    "Giữ hai khoản thu, đạt mức yêu cầu khi 110 − 70p = 105, tức p = 1/14, khoảng 7,14%. Mốc này phụ thuộc số thu hồi, phí và thời điểm thu. Nó không chứng minh xác suất vỡ nợ thật gần 7%.",
  ),
  practice: [
    t(
      "Set p to 8% but increase recovery to 55 million. Recalculate the expected return. Would changing recovery without checking how long it takes be enough for a real decision?",
      "Đặt p bằng 8% nhưng tăng thu hồi lên 55 triệu. Tính lại tỷ suất kỳ vọng. Khi quyết định thật, chỉ đổi số thu hồi mà không xem mất bao lâu có đủ không?",
    ),
    t(
      "Expected receipt is 0.92 × 110 + 0.08 × 55 = 105.6 million, a 5.6% expected return. If recovery takes longer, discounting and access to cash can change the comparison.",
      "Tiền kỳ vọng nhận là 0,92 × 110 + 0,08 × 55 = 105,6 triệu, tương ứng 5,6%. Nếu thu hồi lâu hơn, giá trị quy về hiện tại và khả năng dùng tiền đúng lúc có thể làm kết luận đổi.",
    ),
  ],
  check: [
    t(
      "Why is 10% net return in the full repayment branch not the expected return?",
      "Vì sao tỷ suất ròng 10% khi trả đủ không phải tỷ suất kỳ vọng?",
    ),
    t(
      "The expected return also weights the lower cash recovery in default.",
      "Tỷ suất kỳ vọng còn tính khoản thu hồi thấp khi vỡ nợ theo xác suất.",
    ),
    t(
      "Expected return must equal the advertised coupon.",
      "Tỷ suất kỳ vọng luôn bằng lãi suất công bố.",
    ),
    t("Recovery is always equal to principal.", "Thu hồi luôn bằng tiền gốc."),
  ],
  further: t(
    "[Source](" +
      lendingSource +
      "): Read “Risk Assessment in Crowdlending” and list two inputs that might bear on borrower risk. The chapter does not provide a default forecast for the synthetic case.",
    "[Source](" +
      lendingSource +
      "): Đọc mục “Risk Assessment in Crowdlending” (tiếng Anh), nêu hai dữ liệu có thể liên quan đến rủi ro của bên vay. Chương không dự báo xác suất cho ví dụ giả định.",
  ),
  minutes: 38,
});
