import type { Text } from "./types";

type Topic = {
  concept: Text;
  steps: Text;
  source: { title: string; url: string };
};

const fpp = "https://otexts.com/fpp3";
const r = "https://stat.ethz.ch/R-manual/R-devel/library/stats/html";

export const seriesTopics = {
  calendar: {
    concept: [
      "A time index identifies when each observation belongs. A lag is a value displaced by a specified number of periods; lag 1 in trading data means the previous scheduled session, not necessarily the previous calendar day or the previous available quote. A duplicate date is a separate issue from a missing date. In a revised feed, more than one raw row can refer to the same underlying session.",
      "Chỉ mục thời gian xác định mốc của từng quan sát. Độ trễ là giá trị lùi một số kỳ xác định; trễ 1 trong dữ liệu giao dịch là phiên dự kiến trước đó, không nhất thiết là hôm trước theo lịch hay giá gần nhất còn quan sát được. Ngày trùng khác với ngày thiếu. Trong nguồn dữ liệu có hiệu chỉnh, nhiều dòng gốc có thể cùng chỉ một phiên.",
    ],
    steps: [
      "1. Parse calendar and quote dates to `Date`. Validate dates, positive prices and unique (date, revision) keys. Flag unexpected dates rather than silently inserting them into the calendar.\n2. Sort revisions newest first within each date. For this retrospective exercise take the highest confirmed revision. In a historical backtest, filter first to versions actually published by each forecast origin; the exercise CSV has revision order but no publication timestamps.\n3. Match the quotes to the full schedule. Preserve missing prices as `NA` before constructing lags. `match()` returns `NA` for an unmatched date, so the position remains visible without inventing a price.",
      "1. Đọc ngày lịch phiên và ngày giá thành `Date`. Kiểm tra ngày, giá dương và khóa (ngày, phiên bản) duy nhất. Gắn cờ ngày ngoài lịch thay vì âm thầm chèn vào lịch.\n2. Với mỗi ngày, xếp bản mới trước. Bài hồi cứu này lấy phiên bản xác nhận cao nhất. Khi kiểm định lịch sử, trước hết chỉ giữ bản đã công bố tại mốc dự báo; tệp bài học có thứ tự phiên bản nhưng không có thời điểm công bố.\n3. Ghép giá vào đầy đủ lịch phiên. Giữ giá thiếu là `NA` trước khi tạo độ trễ. `match()` trả `NA` cho ngày không khớp, nên vẫn thấy vị trí thiếu mà không tự tạo giá.",
    ],
    source: {
      title: "R base: Value Matching",
      url: "https://stat.ethz.ch/R-manual/R-devel/library/base/html/match.html",
    },
  },
  stationarity: {
    concept: [
      "Weak stationarity means the process has a constant mean and finite constant variance, and the covariance of two observations depends on their separation, not their calendar date. A first difference is Δyₜ = yₜ − yₜ₋₁, in the same units as y. It removes a constant additive trend from the mean, but does not necessarily remove seasonality, variance changes or a structural break. A window summary is evidence to investigate, not a statistical proof.",
      "Tính dừng yếu nghĩa là quá trình có kỳ vọng không đổi và phương sai hữu hạn không đổi; hiệp phương sai giữa hai quan sát phụ thuộc khoảng cách, không phụ thuộc ngày cụ thể. Sai phân bậc một Δyₜ = yₜ − yₜ₋₁ cùng đơn vị với y. Sai phân loại xu thế cộng tuyến tính khỏi kỳ vọng nhưng không nhất thiết loại mùa vụ, biến đổi phương sai hay gãy cấu trúc. Thống kê theo đoạn gợi ý để điều tra, không phải bằng chứng kiểm định.",
    ],
    steps: [
      "1. Validate a complete monthly calendar before using `diff()`. Align the differences with the later dates because a change uses two levels.\n2. Plot levels and differences with separate axes. Compare mean and standard deviation over like-length windows. Ask whether the object of interest is an absolute balance change or proportional growth; use log differences only for positive levels.\n3. Check timing of a known policy change before applying extra differences. Use a justified transformation or a documented policy indicator, then check serial dependence and evaluate on later dates.",
      "1. Kiểm tra đủ tháng trước khi gọi `diff()`. Gắn sai phân với tháng sau vì cần hai mức để tính một thay đổi.\n2. Vẽ mức và sai phân trên các trục riêng. So trung bình và độ lệch chuẩn trên các đoạn cùng độ dài. Xác định cần thay đổi tuyệt đối của số dư hay tăng trưởng tương đối; chỉ sai phân log khi mọi mức đều dương.\n3. Kiểm tra thời điểm chính sách thay đổi trước khi sai phân thêm. Chọn phép biến đổi có lý do hoặc biến chỉ báo cho chính sách đã ghi nhận, rồi kiểm phụ thuộc trễ và đánh giá trên kỳ sau.",
    ],
    source: {
      title: "Hyndman & Athanasopoulos: Stationarity and differencing",
      url: `${fpp}/arima.html#sec-stationarity`,
    },
  },
  serial: {
    concept: [
      "Autocorrelation measures linear association with past values of the same series. The autocorrelation function (ACF) displays that association at several lags. Lag 1 here is one month. A fitted residual is actual minus fitted value on training data; a holdout forecast error is actual minus a prediction made without that actual value. The two need not behave alike.",
      "Tự tương quan đo liên hệ tuyến tính với giá trị quá khứ của cùng chuỗi. Hàm tự tương quan (ACF) biểu diễn liên hệ ở nhiều độ trễ. Trễ 1 ở đây là một tháng. Phần dư là thực tế trừ giá trị khớp trên dữ liệu huấn luyện; sai số dự báo kiểm tra là thực tế trừ dự báo được tạo khi chưa biết thực tế đó. Hai đại lượng có thể rất khác nhau.",
    ],
    steps: [
      "1. Use a regular, finite series. Inspect its time plot before its ACF; a trending level can show high autocorrelations that do not justify fitting a stationary model to levels. Lag 0 is 1 by construction and is not evidence of persistence.\n2. Fit on training data and inspect the residual ACF beside the original transformed series. The dashed ACF bands are approximate, pointwise white-noise guides, not a simultaneous acceptance region.\n3. For residuals from a nonseasonal ARMA(p,q) model, choose a maximum lag H greater than p + q before looking at the test; use `Box.test(..., type = 'Ljung-Box', fitdf = p + q)` as an approximate joint test. A large p-value does not prove independence, normality, or forecast accuracy.",
      "1. Dùng chuỗi đều và hữu hạn. Xem đồ thị thời gian trước ACF; mức có xu thế có thể cho tự tương quan cao nhưng không biện minh mô hình dừng trên mức. Trễ 0 luôn bằng 1 theo định nghĩa, không phải bằng chứng dai dẳng.\n2. Khớp trên mẫu huấn luyện rồi so ACF phần dư với chuỗi đã biến đổi ban đầu. Dải đứt trên ACF là mốc xấp xỉ theo từng trễ dưới nhiễu trắng, không phải vùng chấp nhận đồng thời.\n3. Với phần dư ARMA(p,q) không mùa vụ, chọn trễ tối đa H lớn hơn p + q trước khi xem phép kiểm; dùng `Box.test(..., type = 'Ljung-Box', fitdf = p + q)` để kiểm chung xấp xỉ. Giá trị p lớn không chứng minh độc lập, chuẩn hay dự báo chính xác.",
    ],
    source: {
      title: "R stats: Box–Pierce and Ljung–Box Tests",
      url: `${r}/box.test.html`,
    },
  },
  ar: {
    concept: [
      "In autoregression of order one, AR(1), a response is regressed on its own immediately preceding value: xₜ = α + φxₜ₋₁ + eₜ. Here x is the monthly change in treasury balance (billion VND), not the balance level. α is the intercept, φ is the slope, and eₜ is the unexplained innovation. With |φ| < 1 and zero-mean innovations, the model's implied mean is μ = α/(1 − φ), so the conditional forecast can be written μ + φ(xₜ − μ) for next month's change.",
      "Trong tự hồi quy bậc một, AR(1), biến phụ thuộc được hồi quy theo chính giá trị ở kỳ liền trước: xₜ = α + φxₜ₋₁ + eₜ. Ở đây x là thay đổi số dư ngân quỹ theo tháng (tỷ đồng), không phải mức số dư. α là hệ số chặn, φ là hệ số góc, eₜ là nhiễu chưa giải thích. Nếu |φ| < 1 và nhiễu có kỳ vọng bằng 0, trung bình hàm ý là μ = α/(1 − φ), nên dự báo có điều kiện cho thay đổi tháng tới là μ + φ(xₜ − μ).",
    ],
    steps: [
      "1. Sort months, verify regularity and use only levels available by the forecast origin. Take first differences; pair each current change with the prior change, never a future one.\n2. Estimate `lm(now ~ previous)` by ordinary least squares: find the intercept and slope that minimize squared errors for the aligned training pairs. If changing the coefficient in a fixed-parameter example, hold the reference mean and last change fixed.\n3. When predicting, give `predict()` a one-row data frame named `previous` with the last observed change. Add the predicted change once to the last observed level. Keep full precision until reporting.",
      "1. Sắp xếp tháng, kiểm tính đều và chỉ dùng mức có tại mốc dự báo. Tính sai phân bậc một; ghép thay đổi hiện tại với kỳ trước, không dùng kỳ sau.\n2. Ước lượng `lm(now ~ previous)` bằng bình phương tối thiểu thông thường: tìm hệ số chặn và hệ số góc sao cho tổng bình phương sai số trên các cặp huấn luyện nhỏ nhất. Khi thay hệ số trong ví dụ tham số cho sẵn, giữ nguyên trung bình tham chiếu và thay đổi gần nhất.\n3. Đưa vào `predict()` khung dữ liệu một dòng tên `previous` chứa thay đổi quan sát cuối. Cộng thay đổi dự báo đúng một lần vào mức cuối. Chỉ làm tròn khi trình bày.",
    ],
    source: {
      title: "Hyndman & Athanasopoulos: Autoregressive models",
      url: `${fpp}/arima.html#sec-AR`,
    },
  },
  arima: {
    concept: [
      "An AR(p) model uses p past observations. An MA(q), or moving-average model, uses q past innovations, not the last q prices averaged together. ARMA combines those terms on an undifferenced series; autoregressive integrated moving average (ARIMA) applies them after d differences. The nonseasonal order in base R is `c(p, d, q)`. With p = q = 0 and d = 1, a model with no drift forecasts the latest level: it predicts zero change.",
      "Mô hình AR(p) dùng p quan sát quá khứ. Mô hình MA(q), hay trung bình trượt, dùng q nhiễu quá khứ, không lấy trung bình q mức giá gần nhất. ARMA kết hợp hai thành phần trên chuỗi chưa sai phân; ARIMA (tự hồi quy tích hợp trung bình trượt) áp dụng chúng sau d lần sai phân. Bậc không mùa vụ trong R cơ bản là `c(p, d, q)`. Với p = q = 0 và d = 1, mô hình không trôi dự báo bằng mức cuối vì dự báo thay đổi bằng 0.",
    ],
    steps: [
      "1. Choose candidate orders using the training segment and domain evidence. In `stats::arima()`, `include.mean` is ignored when there is differencing; the examples fit ARIMA(1,1,0) without drift. A separate drift baseline explicitly adds the mean historical change to the latest level.\n2. Fit to the level when d = 1; differencing in both the input and the model would difference twice. In contrast, fitting AR(1) to precomputed changes uses d = 0 and returns forecasts in change units.\n3. Predict with the same start date and horizon across candidates. `predict(fit, n.ahead = h)` on a level fit with d = 1 already returns levels. Don't add the last level again. Standard errors report forecast uncertainty under the fitted model, not prediction guarantees.",
      "1. Chọn các bậc ứng viên từ mẫu huấn luyện và căn cứ nghiệp vụ. Trong `stats::arima()`, `include.mean` bị bỏ qua khi có sai phân; ví dụ khớp ARIMA(1,1,0) không trôi. Chuẩn có trôi riêng cộng trung bình thay đổi lịch sử vào mức cuối.\n2. Khi d = 1, khớp trên mức; sai phân ở cả đầu vào và trong mô hình sẽ sai phân hai lần. Ngược lại, khớp AR(1) trên sai phân đã tính dùng d = 0 và dự báo ở đơn vị thay đổi.\n3. Giữ cùng ngày gốc và kỳ hạn cho mọi ứng viên. `predict(fit, n.ahead = h)` trên mô hình mức d = 1 đã trả mức; không cộng lại mức cuối. Sai số chuẩn biểu thị bất định theo mô hình, không bảo đảm dự báo.",
    ],
    source: {
      title: "R stats: ARIMA Modelling of Time Series",
      url: `${r}/arima.html`,
    },
  },
  validation: {
    concept: [
      "A forecast origin is the last time whose observations are available to a model. A holdout is a later period not used to choose the model. Expanding-window evaluation updates the history after each target is observed, and scores the next prediction on the same target for every model. It answers a one-month-ahead question, unlike a fixed-origin twelve-month plan.",
      "Mốc gốc dự báo là thời điểm cuối có quan sát sẵn cho mô hình. Mẫu kiểm tra là kỳ sau không dùng để chọn mô hình. Đánh giá cửa sổ mở rộng cập nhật lịch sử sau khi quan sát xong từng tháng đích, rồi chấm dự báo tiếp theo trên cùng tháng đích cho mọi mô hình. Cách này trả lời câu hỏi trước một tháng, khác với lập kế hoạch mười hai tháng từ một gốc cố định.",
    ],
    steps: [
      "1. Fix the candidate models, evaluation dates and loss before scoring. Use January 2019–December 2023 as initial history, then predict each month of 2024 using only the preceding observations. Re-estimation after seeing earlier targets is valid here, but using a target to predict itself is leakage.\n2. Compute errors as actual minus forecast. Mean absolute error (MAE) averages absolute errors; root mean squared error (RMSE) takes the square root of their mean square, penalizing large misses more. Both are in billion VND. Never average signed errors as an accuracy score.\n3. Compare against the last observed level and against a drift baseline on identical dates. Inspect month-by-month losses; 12 targets are too few to establish stable superiority. If you change candidate models after seeing their 2024 results, evaluate the revised choice on a new holdout.",
      "1. Chốt mô hình ứng viên, ngày đánh giá và hàm mất mát trước khi chấm. Dùng tháng 1/2019–12/2023 làm lịch sử ban đầu, rồi dự báo từng tháng 2024 chỉ từ các quan sát trước đó. Có thể ước lượng lại sau khi thấy các tháng đích trước; dùng tháng đích để tự dự báo là rò rỉ dữ liệu.\n2. Tính sai số bằng thực tế trừ dự báo. Sai số tuyệt đối trung bình (MAE) lấy trung bình trị tuyệt đối; căn sai số bình phương trung bình (RMSE) lấy căn của trung bình bình phương, phạt mạnh hơn sai số lớn. Cả hai theo tỷ đồng. Không lấy trung bình sai số có dấu làm điểm độ chính xác.\n3. So với mức quan sát cuối và chuẩn có trôi trên cùng ngày. Xem sai số từng tháng; 12 tháng đích quá ít để xác lập ưu thế ổn định. Nếu đổi ứng viên sau khi xem kết quả 2024, đánh giá lại trên một kỳ kiểm tra mới.",
    ],
    source: {
      title: "Hyndman & Athanasopoulos: Time series cross-validation",
      url: `${fpp}/toolbox.html#sec-tscv`,
    },
  },
} satisfies Record<string, Topic>;

export type SeriesTopic = keyof typeof seriesTopics;
