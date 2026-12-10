import { crowdLesson, t } from "./model";

export const calibrationSource =
  "https://scikit-learn.org/stable/modules/calibration.html#calibration-curves";
const calibrationFigure = "\n\n::reading-figure crowd-risk-calibration";

export const readingOutcomesCalibration = crowdLesson({
  key: "check-risk-probabilities-before-using-them-in-a-budget",
  title: t(
    "Good ranking does not make a score a reliable probability",
    "Xếp hạng tốt chưa chắc cho xác suất đáng tin",
  ),
  concept: t(
    "A ranking asks which cases are likelier than others. Calibration asks whether cases assigned about a given probability actually show that event about that often in a comparable evaluated population. A score advertised as a probability needs this check before it is used to budget expected losses.",
    "Xếp hạng hỏi trường hợp nào rủi ro hơn. Hiệu chỉnh xác suất hỏi trong nhóm được dự báo một xác suất nhất định, sự kiện có xảy ra xấp xỉ tỷ lệ đó khi đánh giá trên nhóm phù hợp không. Trước khi lấy điểm gọi là xác suất để lập dự toán tổn thất kỳ vọng, cần kiểm tra điều này.",
  ),
  method: t(
    "A frozen model gives the following forecasts of a late final payment. Within each band all loans have the stated same predicted probability. The validation outcomes are complete at the same six-month horizon. Use count times predicted probability for expected late loans and count times observed frequency to recover the actual count. Equal exposure is not assumed, so these are counts, not money losses.",
    "Mô hình đã chốt đưa ra xác suất trả trễ kỳ cuối. Trong mỗi nhóm điểm, mọi khoản có cùng xác suất ghi trong bảng. Kết quả trên nhóm đánh giá đã có đủ tại cùng mốc sáu tháng. Nhân số khoản với xác suất dự báo để ra số trả trễ kỳ vọng; nhân với tỷ lệ quan sát để đối chiếu số thực tế. Không giả định vốn từng khoản bằng nhau, nên đây là số khoản, không phải tiền mất.",
  ),
  worked: t(
    "| Predicted probability | Loans | Observed late | Observed frequency | Expected late |\n| --- | ---: | ---: | ---: | ---: |\n| 10% | 40 | 6 | 15% | 4 |\n| 30% | 30 | 6 | 20% | 9 |\n| 60% | 10 | 5 | 50% | 6 |\n\nObserved frequency increases across the bands, but the forecast is low in the first band and high in the others. In total expected late count is 19, versus 17 observed. A small net difference does not erase opposite errors inside bands. These are small samples; report band counts, and do not read one observed gap as proof that the true event probability changed." + calibrationFigure,
    "| Xác suất dự báo | Số khoản | Thực tế trả trễ | Tỷ lệ quan sát | Số trả trễ kỳ vọng |\n| --- | ---: | ---: | ---: | ---: |\n| 10% | 40 | 6 | 15% | 4 |\n| 30% | 30 | 6 | 20% | 9 |\n| 60% | 10 | 5 | 50% | 6 |\n\nTỷ lệ quan sát tăng theo các nhóm xác suất, nhưng nhóm đầu dự báo thấp còn hai nhóm sau dự báo cao. Tổng dự báo là 19 khoản, thực tế có 17. Chênh lệch tổng nhỏ không xóa được sai lệch ngược chiều giữa các nhóm. Mẫu nhỏ: phải báo số khoản từng nhóm và không lấy một chênh lệch làm bằng chứng xác suất thật đã thay đổi." + calibrationFigure,
  ),
  variationTitle: t(
    "Fit any correction on separate data",
    "Tìm cách sửa xác suất trên dữ liệu riêng",
  ),
  variation: t(
    "If you fit a monotonic recalibration on a separate validation dataset, ranking may stay nearly unchanged while estimated probabilities change. Recheck calibration on a later untouched cohort. Do not fit the observed rates above and then describe the same numbers as independent validation.",
    "Nếu tìm cách hiệu chỉnh không làm đảo thứ tự trên tập dữ liệu riêng, thứ hạng có thể gần như giữ nguyên trong khi xác suất thay đổi. Kiểm tra lại trên nhóm về sau chưa dùng đến. Không dùng tỷ lệ quan sát trên để sửa mô hình rồi gọi chính các số đó là kiểm tra độc lập.",
  ),
  practice: [
    t(
      "A later band has 25 loans each forecast at 20%; seven pay late. Compare expected count with observed frequency. Does this alone establish that all borrowers were ranked poorly?",
      "Nhóm về sau có 25 khoản cùng dự báo 20%; bảy khoản trả trễ. So số kỳ vọng với tỷ lệ quan sát. Chỉ số này có đủ để kết luận mô hình xếp hạng mọi người vay kém không?",
    ),
    t(
      "Expected count is five; observed frequency is 7 / 25 = 28%. There is an observed calibration gap for the band, but it says nothing by itself about separation between this and other bands.",
      "Kỳ vọng năm khoản; tỷ lệ quan sát là 7 / 25 = 28%. Có chênh giữa dự báo và thực tế trong nhóm này, nhưng riêng nó không nói được mô hình phân biệt nhóm này với nhóm khác ra sao.",
    ),
  ],
  check: [
    t(
      "What belongs on a calibration comparison?",
      "Khi kiểm tra xác suất, phải đặt hai số nào cạnh nhau?",
    ),
    t(
      "The predicted probability and observed event rate for the same group of eligible cases.",
      "Xác suất dự báo và tỷ lệ sự kiện quan sát trên cùng nhóm đủ điều kiện.",
    ),
    t(
      "The rank number and the amount of fees charged.",
      "Thứ hạng và số phí nền tảng thu.",
    ),
    t(
      "The training sample size and the latest advertising budget.",
      "Cỡ mẫu phát triển và ngân sách quảng cáo mới nhất.",
    ),
  ],
  further: t(
    "Read the definition of a calibration curve ([Source](" +
      calibrationSource +
      ")). Identify the two axes and the extra information in the bin counts.",
    "Đọc phần giải thích đồ thị hiệu chỉnh xác suất (tiếng Anh, [Source](" +
      calibrationSource +
      ")). Xác định hai trục và thông tin bổ sung từ số khoản trong từng nhóm.",
  ),
  minutes: 37,
});
