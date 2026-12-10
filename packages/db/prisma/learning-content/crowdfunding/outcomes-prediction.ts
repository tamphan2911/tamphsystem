import { crowdLesson, t } from "./model";

export const thresholdSource =
  "https://developers.google.com/machine-learning/crash-course/classification/thresholding";

export const readingOutcomesPrediction = crowdLesson({
  key: "freeze-a-credit-review-rule-before-the-test",
  title: t(
    "Choose a review rule before seeing future outcomes",
    "Chọn quy tắc rà soát trước khi biết kết quả trả nợ",
  ),
  concept: t(
    "Foundry can offer manual follow-up to some borrowers before the final installment. A ranking is useful only if its inputs were available when the decision was made, and if the later outcomes were checked for the same population. A risk score used for ranking need not be a calibrated probability.",
    "Foundry có thể chủ động liên hệ một số người vay trước kỳ trả cuối. Điểm xếp hạng chỉ có ích nếu đầu vào đã có lúc ra quyết định và kết quả về sau được kiểm tra trên đúng nhóm người vay đó. Điểm dùng để xếp thứ tự chưa chắc là xác suất đã hiệu chỉnh.",
  ),
  method: t(
    "Define the baseline review date as 14 days before the original due date. Define a positive outcome as the installment not being settled in full by that due date. Consider earlier payment history and the amount still due at review, but not the later collection notes or final settlement status. Train on older cohorts with known outcomes, test thresholds on the next closed cohort, and leave the newest closed cohort untouched until the rule is fixed. A missing outcome is not a negative example.",
    "Chọn ngày rà soát là 14 ngày trước hạn trả ban đầu. Gắn nhãn 1 nếu đến hạn vẫn chưa thanh toán đủ tiền kỳ đó. Có thể dùng lịch sử trả nợ và số tiền còn phải trả tại ngày rà soát, không dùng ghi chú đòi nợ về sau hay trạng thái tất toán cuối cùng. Dùng các nhóm cũ đã biết kết quả để xây mô hình, so ngưỡng trên nhóm kết thúc tiếp theo và giữ nguyên nhóm mới nhất cho đến khi chốt quy tắc. Khoản chưa rõ kết quả không được gán nhãn 0.",
  ),
  worked: t(
    "| Cutoff (flag if score >= cutoff) | Flagged for review | Actually late among flagged | Total actually late |\n| --- | ---: | ---: | ---: |\n| 80 | 3 | 2 | 5 |\n| 60 | 6 | 4 | 5 |\n\nThe validation cohort contains 12 loans. With a capacity of four contacts, only 80 is feasible among these candidates. Its precision is 2 / 3 and its recall is 2 / 5; it misses three late loans and contacts one borrower who would have paid on time. The lower threshold would raise recall to 4 / 5 but exceed capacity. Predicting 'on time' for everyone would be right for 7 / 12 yet catch none of the five late cases. Log the cutoff, capacity and contact policy before opening the test cohort.",
    "| Ngưỡng (chọn nếu điểm >= ngưỡng) | Số khoản được chọn | Trả trễ trong số đã chọn | Tổng số trả trễ |\n| --- | ---: | ---: | ---: |\n| 80 | 3 | 2 | 5 |\n| 60 | 6 | 4 | 5 |\n\nNhóm chọn ngưỡng có 12 khoản. Nếu chỉ liên hệ tối đa bốn người, trong hai ngưỡng trên chỉ 80 đáp ứng được. Trong số khoản được chọn, 2 / 3 thực sự trả trễ; trong số khoản trễ, quy tắc tìm được 2 / 5. Vì vậy bỏ sót ba khoản trễ và liên hệ một người vẫn trả đúng hạn. Hạ ngưỡng thì tìm được 4 / 5 nhưng vượt số người có thể liên hệ. Nếu đoán tất cả đúng hạn, vẫn đúng 7 / 12 nhưng không phát hiện khoản trễ nào. Lưu ngưỡng, năng lực xử lý và quy tắc liên hệ trước khi mở nhóm kiểm tra.",
  ),
  variationTitle: t(
    "Plan for ties and excess demand",
    "Chuẩn bị cho trường hợp bằng điểm hoặc vượt số chỗ",
  ),
  variation: t(
    "If five later loans clear the cutoff and only four can be reviewed, use the secondary ranking specified in advance. For this simulation, rank by score descending then by stable synthetic loan ID. Evaluate the combined rule as deployed, not just the cutoff. In a real review explain and check the secondary ranking; a deterministic ID rule is not necessarily fair.",
    "Nếu nhóm sau có năm khoản đạt ngưỡng mà chỉ xử lý được bốn, dùng thứ tự phụ đã quy định trước. Trong bài mô phỏng, xếp điểm từ cao xuống thấp, rồi xếp theo mã khoản vay giả định nếu bằng điểm. Đánh giá toàn bộ quy tắc được dùng, không chỉ ngưỡng. Với quy trình thật, phải giải thích và kiểm tra tiêu chí phụ; xếp theo mã một cách nhất quán chưa chắc đã công bằng.",
  ),
  practice: [
    t(
      "A tester proposes using a reminder opened five days before payment as a feature. What is wrong, and what information could replace it?",
      "Có người muốn dùng việc người vay mở lời nhắc năm ngày trước hạn làm đầu vào. Sai ở đâu và có thể thay bằng dữ liệu nào?",
    ),
    t(
      "Review decisions occur 14 days before the due date, so the later reminder outcome is unavailable then. Use an earlier verified reminder history available at the review timestamp, or drop the feature if that history does not exist.",
      "Quyết định được đưa ra trước hạn 14 ngày, nên lúc đó chưa biết người vay có mở lời nhắc về sau hay không. Dùng lịch sử tương tác trước thời điểm rà soát nếu đã xác minh được, hoặc bỏ biến nếu không có dữ liệu phù hợp.",
    ),
  ],
  check: [
    t(
      "Which records are used to choose the score threshold?",
      "Dùng nhóm hồ sơ nào để chọn ngưỡng điểm?",
    ),
    t(
      "A validation cohort after training and before the final test.",
      "Nhóm chọn ngưỡng sau nhóm phát triển mô hình và trước nhóm kiểm tra cuối.",
    ),
    t(
      "The final test labels, repeatedly until capacity looks right.",
      "Dùng nhãn nhóm kiểm tra cuối nhiều lần đến khi vừa năng lực xử lý.",
    ),
    t(
      "Future notes that were unavailable at the review time.",
      "Ghi chú về sau chưa có tại ngày rà soát.",
    ),
  ],
  further: t(
    "Read [Thresholds and the confusion matrix](" +
      thresholdSource +
      ") and map the four cells to a missed late loan, an unnecessary contact, a found late loan and an on-time loan left alone.",
    "Đọc [Ngưỡng và ma trận nhầm lẫn](" +
      thresholdSource +
      ") rồi gắn bốn ô với bốn trường hợp: bỏ sót khoản trễ, liên hệ không cần thiết, phát hiện khoản trễ và không liên hệ người trả đúng hạn.",
  ),
  minutes: 37,
});
