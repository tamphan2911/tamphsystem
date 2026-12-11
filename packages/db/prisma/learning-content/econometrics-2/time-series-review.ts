import { composeAssessment } from "../assessment-banks";
import { item, pairs } from "../econometrics/exam-design";
import { analyticsPool, both, one, type Text } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { timeSeriesKey } from "./time-series-data";

const cases = [
  item("A monthly dataset skips April but the code shifts the column by one row.|Dữ liệu tháng thiếu tháng Tư nhưng mã dịch cột đúng một dòng.",
    "The previous row need not be the previous calendar month.|Dòng trước chưa chắc là tháng lịch liền trước.",
    "Audit the calendar and handle the missing period before constructing lags.|Kiểm tra lịch và xử lý kỳ thiếu trước khi tạo biến trễ.",
    "Shifting by one row always makes a one-month lag.|Dịch một dòng luôn tạo biến trễ đúng một tháng.",
    "Ignore missing dates and label every shift as a one-month lag.|Bỏ qua ngày thiếu và gọi mọi giá trị dịch là trễ một tháng."),
  item("A price series labeled March is first published in May; the forecast origin is April 30.|Chuỗi giá ghi tháng Ba được công bố lần đầu vào tháng Năm; mốc dự báo là ngày 30 tháng Tư.",
    "The March value is not available at the April forecast origin.|Giá trị tháng Ba chưa có ở mốc dự báo cuối tháng Tư.",
    "Use an availability-aware data join or leave the information out.|Ghép dữ liệu theo mốc có thể biết hoặc bỏ thông tin chưa công bố.",
    "The March label proves the forecaster knew the value in March.|Nhãn tháng Ba chứng minh người dự báo đã biết giá trị trong tháng Ba.",
    "Use the revised March value without checking its release date.|Dùng số tháng Ba đã chỉnh mà không xem ngày công bố."),
  item("An AR(1) has a stable coefficient 0.9 and white-noise innovations.|AR(1) có hệ số ổn định 0,9 và nhiễu trắng.",
    "Shocks can fade slowly even when the stationary AR model is appropriate.|Cú sốc có thể tan chậm dù mô hình AR dừng phù hợp.",
    "Distinguish a large stable coefficient from a unit root and check for breaks.|Phân biệt hệ số ổn định lớn với nghiệm đơn vị và kiểm tra điểm gãy.",
    "Any persistent process necessarily has a unit root.|Mọi quá trình dai dẳng nhất thiết có nghiệm đơn vị.",
    "Assume a stationary AR(1) gives a permanent effect of every innovation.|Coi AR(1) dừng là mô hình cho mọi cú sốc tác động vĩnh viễn."),
  item("Two unrelated level series trend upward and the fitted regression has high R-squared.|Hai chuỗi mức không liên quan cùng tăng và hồi quy cho R bình phương cao.",
    "Fit in levels can be spurious when trends are not addressed.|Độ khớp theo mức có thể là giả khi chưa xử lý xu hướng.",
    "Audit levels, changes and the trend mechanism before interpreting the coefficient.|Kiểm tra chuỗi mức, thay đổi và cơ chế xu hướng trước khi đọc hệ số.",
    "High R-squared proves the two trends share a causal mechanism.|R bình phương cao chứng minh hai xu hướng có cùng cơ chế nhân quả.",
    "Use high in-sample fit as the only evidence for a stable relationship.|Dùng độ khớp trong mẫu cao làm bằng chứng duy nhất cho quan hệ ổn định."),
  item("An analyst randomly shuffles monthly rows before estimating and testing a forecasting model.|Người phân tích xáo trộn ngẫu nhiên các dòng tháng trước khi khớp và chấm mô hình dự báo.",
    "Future outcomes can enter training for a nominally earlier forecast.|Kết quả tương lai có thể lọt vào phần khớp của dự báo được gắn mốc sớm hơn.",
    "Evaluate at rolling origins using data available at each origin only.|Đánh giá theo mốc cuốn chiếu, chỉ dùng dữ liệu có tại từng mốc.",
    "Shuffling preserves the information available to the forecaster at each origin.|Xáo trộn giữ nguyên tập thông tin người dự báo có tại từng mốc.",
    "Fit every forecast on the entire panel and report the fitted residuals as out-of-sample errors.|Khớp mọi dự báo trên toàn bộ chuỗi rồi báo phần dư như sai số ngoài mẫu."),
  item("ADL beats a last-value benchmark early but loses after a process change.|ADL thắng mốc giá trị gần nhất lúc đầu nhưng thua sau khi cơ chế đổi.",
    "Predictive ranking can change across regimes and forecast dates.|Thứ hạng dự báo có thể đổi giữa các chế độ và mốc.",
    "Report errors by subperiod and retain a benchmark for comparison.|Báo sai số theo giai đoạn và giữ mô hình mốc để đối chiếu.",
    "The early winner must remain best forever when refit periodically.|Mô hình thắng trước nhất thiết luôn tốt nhất nếu được khớp lại định kỳ.",
    "Hide the later dates and market the early score as permanent performance.|Bỏ các kỳ sau rồi báo điểm giai đoạn đầu như hiệu quả lâu dài."),
  item("A lagged survey improves forecasts of demand growth.|Khảo sát trễ giúp dự báo tăng trưởng nhu cầu tốt hơn.",
    "Forecast skill alone does not show that changing survey responses causes demand growth.|Dự báo tốt chưa cho thấy thay câu trả lời khảo sát gây tăng trưởng nhu cầu.",
    "Use a separate source of exogenous variation if the question is causal.|Tìm nguồn biến động ngoại sinh riêng nếu câu hỏi là nhân quả.",
    "Any predictive gain guarantees that manipulating the signal changes demand.|Mọi lợi ích dự báo bảo đảm tác động vào tín hiệu sẽ đổi nhu cầu.",
    "Treat the historical RMSE reduction as an intervention effect size.|Coi mức giảm RMSE quá khứ là độ lớn của tác động can thiệp."),
  item("A finite lag model has current, one-period and two-period input terms and no lagged outcome.|Mô hình trễ hữu hạn có đầu vào hiện tại, trễ một và hai kỳ, không có kết quả trễ.",
    "The cumulative response to a one-time pulse is the sum of its lag coefficients under the model.|Tác động cộng dồn của cú tăng một lần là tổng các hệ số trễ theo mô hình.",
    "Name the input path and horizon before interpreting the impact or sum.|Ghi đường đi đầu vào và tầm kỳ trước khi diễn giải hệ số ngay hay tổng.",
    "The current coefficient always equals the cumulative response irrespective of all lag coefficients.|Hệ số hiện tại luôn bằng tác động cộng dồn bất kể các hệ số trễ.",
    "Report the sum as the total effect of a permanent change across infinitely many future periods.|Báo tổng hệ số là tổng tác động của thay đổi vĩnh viễn qua vô hạn kỳ sau."),
  item("Decision makers increase an input in response to an unobserved shock, and model residuals are serially correlated.|Người ra quyết định tăng đầu vào để phản ứng với cú sốc chưa đo, còn phần dư mô hình tự tương quan.",
    "HAC can address serial uncertainty under its conditions, not endogenous input choices.|HAC có thể xử lý độ bất định do phụ thuộc theo kỳ khi đủ điều kiện, không sửa việc chọn đầu vào nội sinh.",
    "Separate a better assignment design from a better variance estimator.|Tách việc cải thiện thiết kế phân bổ khỏi cải thiện bộ ước lượng phương sai.",
    "Changing to HAC standard errors makes the OLS coefficients exogenous.|Đổi sang sai số chuẩn HAC làm các hệ số OLS trở thành ngoại sinh.",
    "Interpret the new standard error as proof that feedback has been removed.|Dùng sai số chuẩn mới làm bằng chứng đã loại phản hồi."),
  item("A report sums several lag coefficients and adds their standard errors to quantify uncertainty.|Báo cáo cộng các hệ số trễ rồi cộng sai số chuẩn của chúng để đo độ bất định.",
    "The variance of a linear combination depends on covariances as well as variances.|Phương sai của tổ hợp tuyến tính phụ thuộc cả hiệp phương sai lẫn phương sai.",
    "Use the contrast vector and the full covariance matrix for the sum.|Dùng véc-tơ tổ hợp với toàn bộ ma trận hiệp phương sai khi tính cho tổng.",
    "Adding standard errors gives the exact standard error of a general sum.|Cộng sai số chuẩn cho chính xác sai số chuẩn của mọi tổng.",
    "Discard off-diagonal covariance terms without justifying zero covariance.|Bỏ các hạng ngoài đường chéo mà không giải thích vì sao hiệp phương sai bằng 0."),
] as const;

const ask = (s: Text, en: string, vi: string) => p(`${s[0]} ${en}`, `${s[1]} ${vi}`);
const code = "\n\n\x60\x60\x60r\nfit <- lm(y ~ y_lag + released_signal, data = monthly)\npredict(fit, monthly[i, ])\n\x60\x60\x60";
export const timeSeriesPool = analyticsPool(timeSeriesKey, {
  easy: [
    { key: "interpret", cases: cases.map(([s, fact, , wrong, action]) => one(ask(s, "Which statement is correct?", "Nhận định nào đúng?"), fact, wrong, action, p("Time ordering alone guarantees a causal interpretation.", "Chỉ thứ tự thời gian bảo đảm cách đọc nhân quả."))) },
    { key: "next-check", cases: cases.map(([s, , next, wrong, action]) => one(ask(s, "What should the analyst do?", "Người phân tích nên làm gì?"), next, action, wrong, p("Omit the timing assumptions and comparison from the report.", "Bỏ giả định thời điểm và phép so khỏi báo cáo."))) },
  ],
  medium: [
    { key: "audit", cases: cases.flatMap(([s, fact, next, wrong, action]) => [
      both(ask(s, "Select a supported conclusion and a suitable response.", "Chọn kết luận có căn cứ và cách xử lý phù hợp."), fact, next, wrong, action),
      both(ask(s, "Select two statements or actions to reject.", "Chọn hai nhận định hoặc cách làm cần bác bỏ."), wrong, action, fact, next),
    ]) },
    { key: "repair-origin-r", cases: [both(
      p("The forecast for row i is made at the end of month i−1, before month i's signal is known. Which two changes are needed?" + code, "Dự báo dòng i được lập cuối tháng i−1, trước khi biết tín hiệu tháng i. Cần sửa hai chỗ nào?" + code),
      p("Fit using only rows indexed before i.", "Chỉ khớp trên các dòng đứng trước i."),
      p("Replace the current signal by its lag known at the origin.", "Thay tín hiệu hiện tại bằng tín hiệu trễ đã có ở mốc."),
      p("Use the realized y at i as a predictor for itself.", "Dùng y thực tế tại i để dự báo chính nó."),
      p("Randomly move later rows into training for earlier dates.", "Đưa ngẫu nhiên các dòng tương lai vào phần khớp cho kỳ trước."),
    )] },
  ],
  hard: [{ key: "audit-two-designs", cases: cases.flatMap(([a, , next, , reject], i) => cases.slice(i + 1).map(([b, , follow, , other]) => both(
    p(`Study A: ${a[0]} Study B: ${b[0]} Choose a suitable response for each.`, `Nghiên cứu A: ${a[1]} Nghiên cứu B: ${b[1]} Chọn cách xử lý phù hợp cho mỗi nghiên cứu.`), next, follow, reject, other,
  ))) }],
  match: pairs([
    ["Forecast origin|Mốc dự báo", "The date at which the prediction is made|Thời điểm lập dự báo"],
    ["Last-value benchmark|Mốc giá trị gần nhất", "Predicts the next observation with the latest known outcome|Dự báo kỳ tiếp theo bằng kết quả đã biết gần nhất"],
    ["Covariance stationarity|Dừng theo hiệp phương sai", "Mean and variance are stable, and covariance depends on lag|Trung bình và phương sai ổn định, hiệp phương sai phụ thuộc độ trễ"],
    ["Structural break|Điểm gãy cấu trúc", "A change in the process or regression relationship|Thay đổi trong cơ chế tạo dữ liệu hoặc quan hệ hồi quy"],
    ["Cumulative pulse response|Phản ứng cộng dồn với cú tăng một lần", "Sum of dynamic responses over the stated horizon|Tổng các phản ứng theo thời gian trong khoảng kỳ đã nêu"],
    ["HAC covariance|Hiệp phương sai HAC", "Adjusts inference for serial dependence and heteroskedasticity under stated conditions|Điều chỉnh suy luận cho phụ thuộc theo kỳ và phương sai thay đổi trong điều kiện đã nêu"],
  ]),
  diagnose: cases.slice(4).map(([s, , next]) => [s, next]),
});

export const timeSeriesReview = () => composeAssessment(`${timeSeriesKey}-review`, [timeSeriesPool], "SECTION_REVIEW");
