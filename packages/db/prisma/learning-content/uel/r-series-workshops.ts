import { check } from "./r-returns-examples";
import {
  printSeriesAnswer as print,
  type SeriesLesson,
} from "./r-series-lessons";

export const seriesWorkshops: Record<string, SeriesLesson> = {
  "serial-concept": {
    topic: "serial",
    title: [
      "Interpret the autocorrelation of monthly changes",
      "Diễn giải tự tương quan của thay đổi tháng",
    ],
    minutes: 19,
    example: "acf",
    context: [
      "The treasury desk wants to know whether a positive move tends to be followed by another positive move relative to the usual movement. Use the 59 monthly changes through December 2023, not all 72 levels; the later observations remain outside this diagnostic.",
      "Bộ phận ngân quỹ muốn biết một biến động dương có thường đi sau bởi biến động dương khác so với mức thông thường hay không. Dùng 59 thay đổi tháng đến 12/2023, không dùng cả 72 mức; giữ các quan sát sau ngoài chẩn đoán này.",
    ],
    result: [
      "Lag 1 is 0.741, lag 2 is 0.453, and lag 6 is −0.121. The first two are above the approximate ±0.255 pointwise white-noise guide. That suggests short-lag persistence worth testing in a model. It does not mean a one-billion rise guarantees a 0.741-billion rise next month; the ACF is a standardized association, not a unit-for-unit forecast rule.",
      "Trễ 1 là 0,741; trễ 2 là 0,453; trễ 6 là −0,121. Hai số đầu cao hơn mốc nhiễu trắng xấp xỉ ±0,255 theo từng trễ. Có căn cứ xem xét dai dẳng ngắn hạn trong mô hình. Không có nghĩa tăng 1 tỷ chắc chắn kéo theo tăng 0,741 tỷ tháng tới; ACF là liên hệ chuẩn hóa, không phải quy tắc dự báo theo đơn vị.",
    ],
    contrast: [
      "If reporting is quarterly rather than monthly, lag 1 means one quarter. A missing month also breaks the monthly sequence; do not drop it and then read neighboring rows as exactly one month apart.",
      "Nếu báo cáo theo quý thay vì tháng, trễ 1 là một quý. Thiếu một tháng cũng làm đứt chuỗi tháng; không bỏ dòng rồi đọc hai dòng kề là cách nhau đúng một tháng.",
    ],
    task: [
      "Using the sample size shown, calculate the white-noise guide. Would a lag-6 reading of +0.27 prove a six-month business cycle?",
      "Dùng cỡ mẫu đã in để tính mốc nhiễu trắng. Nếu trễ 6 là +0,27 thì có chứng minh chu kỳ kinh doanh sáu tháng không?",
    ],
    solution: [
      "1.96/√59 ≈ 0.255. The hypothetical point is just above that per-lag guide. Inspect repeated seasonal lags, the time plot and how many lags were checked; one bar is not proof of a cycle.",
      "1,96/√59 ≈ 0,255. Điểm giả định chỉ vượt nhẹ mốc của một trễ. Cần xem các trễ mùa vụ lặp lại, đồ thị thời gian và số trễ đã kiểm tra; một cột không chứng minh chu kỳ.",
    ],
    check: check(
      [
        "Print the ACF value at lag 2. The vector starts with lag 0.",
        "In giá trị ACF ở trễ 2. Vectơ bắt đầu từ trễ 0.",
      ],
      "acf_values <- c(1, .62, .35, -.15, -.31)",
      print,
      "0.35",
      "acf_values[2 + 1]",
    ),
  },
  "serial-worked": {
    topic: "serial",
    title: [
      "Compare residual ACF with the original changes",
      "So ACF phần dư với chuỗi thay đổi ban đầu",
    ],
    minutes: 21,
    example: "residual",
    context: [
      "Compare the training changes with what an AR(1) model on those changes leaves unexplained. The model predicts from the previous change, plus a mean term. Use the same display scales so a smaller residual bar is not just a visual trick.",
      "So chuỗi thay đổi huấn luyện với phần còn lại sau mô hình AR(1) trên chuỗi đó. Mô hình dự báo từ thay đổi kỳ trước và thành phần trung bình. Dùng cùng thang vẽ để cột phần dư nhỏ hơn không phải hiệu ứng trình bày.",
    ],
    result: [
      "Lag 1 drops from 0.741 in the changes to 0.141 in fitted residuals, a reduction of 0.600 in correlation units. The estimated AR coefficient is 0.760. The two panels share a vertical scale and lag units; lag 0 still equals 1 in both. This fit accounts for much of the first-lag association, but diagnostics must also inspect later lags and later forecast errors.",
      "Trễ 1 giảm từ 0,741 ở sai phân xuống 0,141 ở phần dư, giảm 0,600 đơn vị tương quan. Hệ số AR ước lượng là 0,760. Hai ô dùng cùng thang đứng và đơn vị trễ; trễ 0 vẫn là 1 ở cả hai. Mô hình giải thích phần lớn liên hệ trễ đầu, nhưng vẫn phải xem các trễ sau và sai số dự báo kỳ sau.",
    ],
    contrast: [
      "The training residual for a month is not a sealed historical forecast error: coefficient estimates use all months in the training segment. Residual ACF is a specification diagnostic. It cannot replace a chronological holdout.",
      "Phần dư huấn luyện của một tháng không phải sai số của dự báo lịch sử đã khóa: hệ số dùng tất cả tháng trong mẫu huấn luyện. ACF phần dư chẩn đoán đặc tả, không thay cho mẫu kiểm tra theo thời gian.",
    ],
    task: [
      "Fit `arima(change, order = c(0, 0, 0), method = 'ML')` in a copy and compare lag 1 residual ACF with the raw ACF. Explain why subtracting an estimated constant does not remove persistence.",
      "Khớp `arima(change, order = c(0, 0, 0), method = 'ML')` trong bản sao rồi so ACF trễ 1 phần dư với chuỗi gốc. Giải thích vì sao trừ hằng số ước lượng không loại dai dẳng.",
    ],
    solution: [
      "A mean-only model subtracts a constant, leaving the same lag-1 ACF to rounding (0.741), because ACF centers the series anyway. It has no term for dependence on the previous change.",
      "Mô hình chỉ có trung bình trừ một hằng số; ACF trễ 1 vẫn 0,741 sau làm tròn vì ACF vốn định tâm chuỗi. Mô hình không có thành phần phụ thuộc thay đổi trước.",
    ],
    check: check(
      [
        "Print observed minus fitted values in their original time order.",
        "In thực tế trừ khớp theo thứ tự thời gian ban đầu.",
      ],
      "observed <- c(2.7, 1.4, -1)\nfitted <- c(2.1, 2.1, 0.2)",
      print,
      "0.6 -0.7 -1.2",
      "observed - fitted",
    ),
  },
  "serial-practice": {
    topic: "serial",
    title: [
      "Use a joint residual test without overclaiming",
      "Dùng kiểm định chung phần dư mà không kết luận quá mức",
    ],
    minutes: 20,
    example: "ljung",
    context: [
      "The Ljung–Box statistic combines several squared sample autocorrelations with a finite-sample weighting. Its null for this diagnostic is no serial autocorrelation at the tested lags; use it as a test of linear dependence, not a guarantee of independence. Here the preselected group is lags 1 through 6.",
      "Thống kê Ljung–Box gộp bình phương nhiều tự tương quan mẫu với trọng số theo cỡ mẫu. Giả thuyết không trong chẩn đoán này là không có tự tương quan ở các trễ xét; phép kiểm liên hệ tuyến tính, không bảo đảm độc lập. Ở đây chọn trước nhóm từ trễ 1 đến 6.",
    ],
    result: [
      "Raw changes give Q = 53.619 on 6 degrees of freedom. AR(1) residuals give Q = 4.413 on 6 − 1 = 5 degrees of freedom, with p = 0.492. At a 5% significance level there is insufficient evidence of remaining linear autocorrelation at these lags. That is compatible with a useful model; it is not a guarantee of low holdout errors or constant variance.",
      "Chuỗi thay đổi gốc cho Q = 53,619 với 6 bậc tự do. Phần dư AR(1) cho Q = 4,413 với 6 − 1 = 5 bậc tự do, p = 0,492. Ở mức ý nghĩa 5%, chưa đủ bằng chứng còn tự tương quan tuyến tính tại các trễ này. Kết quả phù hợp với mô hình có ích nhưng không bảo đảm sai số kiểm tra thấp hay phương sai không đổi.",
    ],
    contrast: [
      "Choosing the maximum lag after trying many values until one p-value looks good changes the interpretation. Choose it based on frequency, plausible cycles and sample size, and show sensitivity separately if comparing several choices.",
      "Thử nhiều giá trị tới khi p trông thuận lợi rồi mới chọn trễ tối đa làm đổi cách diễn giải. Chọn theo tần suất, chu kỳ có cơ sở và cỡ mẫu; nếu so nhiều lựa chọn thì trình bày độ nhạy riêng.",
    ],
    task: [
      "For a fitted ARMA(2,1), consider maximum lag 3 and then 8. Identify an invalid adjusted test and state the usable degrees of freedom.",
      "Với ARMA(2,1) đã khớp, xét trễ tối đa 3 rồi 8. Chỉ ra phép kiểm hiệu chỉnh không hợp lệ và nêu bậc tự do còn dùng được.",
    ],
    solution: [
      "The adjustment is p + q = 3. At lag 3 there are zero degrees of freedom, so do not use it. At lag 8 there are 8 − 3 = 5. Even then the approximation needs a defensible sample size and finite residuals.",
      "Điều chỉnh là p + q = 3. Tại trễ 3 còn 0 bậc tự do nên không dùng. Tại trễ 8 còn 8 − 3 = 5. Dù vậy phép xấp xỉ vẫn cần cỡ mẫu phù hợp và phần dư hữu hạn.",
    ],
    check: check(
      [
        "Print the adjusted Ljung–Box degrees of freedom for this maximum lag and ARMA order.",
        "In bậc tự do Ljung–Box đã hiệu chỉnh cho trễ tối đa và bậc ARMA đã cho.",
      ],
      "H <- 10\np <- 2\nq <- 3",
      print,
      "5",
      "H - p - q",
    ),
  },
  "uel-finance-r-r-series-practice": {
    topic: "ar",
    title: [
      "Construct lagged training pairs without leakage",
      "Tạo cặp huấn luyện có độ trễ mà không rò rỉ dữ liệu",
    ],
    minutes: 19,
    example: "lags",
    context: [
      "First differences and lags cost observations. To predict March change, use February change, computed from February and January levels. The feature must already exist in February. A lead uses a later observation and is not admissible for a forecast before that observation arrives.",
      "Sai phân bậc một và độ trễ làm mất bớt quan sát. Dự báo thay đổi tháng 3 phải dùng thay đổi tháng 2, tính từ mức tháng 2 và tháng 1. Biến đầu vào đã phải tồn tại ở tháng 2. Giá trị dẫn dùng quan sát tương lai, không hợp lệ cho dự báo trước khi có quan sát đó.",
    ],
    result: [
      "January has no predecessor, and February has a change of −0.888 but no previous change. The March row pairs its own change −1.155 with the February change −0.888. April pairs −2.076 with −1.155. The file has 72 levels and 70 potentially usable pairs. For the held-out 2024 comparison, cut the history at December 2023 first: only 58 of those pairs belong to initial training.",
      "Tháng 1 không có kỳ trước; tháng 2 có thay đổi −0,888 nhưng chưa có thay đổi trễ. Dòng tháng 3 ghép thay đổi −1,155 với −0,888 của tháng 2. Tháng 4 ghép −2,076 với −1,155. Tệp có 72 mức và 70 cặp dùng được nếu xét cả tệp. Khi giữ 2024 để kiểm tra, cắt lịch sử tại 12/2023 trước: chỉ 58 cặp thuộc huấn luyện ban đầu.",
    ],
    contrast: [
      "`c(tail(change, -1), NA)` would align tomorrow's change with today's row. In-sample fit might improve, but that feature would not exist when issuing a real forecast. Inspect a dated table to catch this off-by-one error.",
      "`c(tail(change, -1), NA)` sẽ ghép thay đổi kỳ sau với dòng kỳ này. Độ khớp nội mẫu có thể tốt hơn nhưng biến đó chưa tồn tại khi phát hành dự báo thật. Xem bảng có ngày để phát hiện lỗi lệch một kỳ.",
    ],
    task: [
      "Construct two lag columns instead of one on the complete file. Predict the first response month with both lags available, and the number of complete rows.",
      "Tạo hai cột trễ thay vì một trên tệp đầy đủ. Dự đoán tháng phản hồi đầu tiên có đủ hai độ trễ và số dòng đầy đủ.",
    ],
    solution: [
      "April 2019 is the first response: its lag 1 is March's −1.155 and lag 2 is February's −0.888. The first three rows are unavailable for fitting, leaving 72 − 3 = 69 complete rows.",
      "Tháng 4/2019 là phản hồi đầu tiên: trễ 1 là −1,155 của tháng 3, trễ 2 là −0,888 của tháng 2. Ba dòng đầu chưa đủ để khớp, còn 72 − 3 = 69 dòng.",
    ],
    check: check(
      [
        "From the complete level vector, print the number of usable response rows after differencing once and requiring two past changes.",
        "Từ vectơ mức đầy đủ, in số dòng phản hồi dùng được sau sai phân một lần và cần hai thay đổi quá khứ.",
      ],
      "y <- c(80, 86, 87, 85, 84, 88, 91)",
      print,
      "4",
      "length(diff(y)) - 2",
    ),
  },
  "r-series-r-trace": {
    topic: "ar",
    title: [
      "Trace a prediction from its origin to a level",
      "Theo vết dự báo từ mốc gốc đến mức số dư",
    ],
    minutes: 20,
    example: "trace",
    context: [
      "At the December 2023 origin you have just observed a 2.458-billion increase. A regression fitted to change values returns a change, not a level. In base R, `newdata` must have the training predictor name so the model knows which input it is predicting from.",
      "Tại mốc 12/2023 vừa quan sát số dư tăng 2,458 tỷ. Hồi quy khớp trên thay đổi sẽ trả thay đổi, không phải mức. Trong R cơ bản, `newdata` phải có đúng tên biến giải thích đã dùng khi khớp để mô hình nhận đầu vào.",
    ],
    result: [
      "The script restricts training first. `tail(change, 1)` is the December change, placed under `previous`. `predict()` produces the fitted conditional January change, 1.898 billion VND; adding it to the December level 73.003 gives 74.901. To evaluate the prediction only after January is over, compare it to the actual 75.431, yielding a positive error of about 0.530 billion VND.",
      "Mã giới hạn huấn luyện trước. `tail(change, 1)` là thay đổi tháng 12, đặt dưới cột `previous`. `predict()` cho thay đổi tháng 1 có điều kiện 1,898 tỷ đồng; cộng mức tháng 12 là 73,003 được 74,901. Chỉ sau khi hết tháng 1 mới đối chiếu thực tế 75,431, cho sai số dương xấp xỉ 0,530 tỷ.",
    ],
    contrast: [
      "Predicting the last row of the training pairs answers a different question: it uses November's change to fit December. Using the full CSV's last change for the January forecast leaks eleven additional months and the target itself.",
      "Dự đoán dòng cuối trong cặp huấn luyện trả lời câu hỏi khác: nó dùng thay đổi tháng 11 để khớp tháng 12. Dùng thay đổi cuối cả CSV để dự báo tháng 1 làm rò thêm mười một tháng và cả tháng đích.",
    ],
    task: [
      "Use the reported January prediction and actual to write its signed and absolute errors. Would replacing the December level with the January actual when reconstructing the level be legitimate?",
      "Dùng mức dự báo và thực tế tháng 1 để viết sai số có dấu và trị tuyệt đối. Khi dựng lại mức, thay số dư tháng 12 bằng số thực tế tháng 1 có hợp lệ không?",
    ],
    solution: [
      "75.431 − 74.901 ≈ +0.530 billion VND, so the absolute error is about 0.530. No: the reconstruction uses the last known December level; January can only be used to score the forecast afterward.",
      "75,431 − 74,901 ≈ +0,530 tỷ đồng; trị tuyệt đối xấp xỉ 0,530. Không: dựng mức phải dùng tháng 12 đã biết; tháng 1 chỉ dùng chấm dự báo sau đó.",
    ],
    check: check(
      [
        "Predict the next level from intercept, AR slope, and last change; then print actual level minus forecast level.",
        "Dự báo mức tới từ hệ số chặn, hệ số AR và thay đổi cuối; rồi in mức thực tế trừ mức dự báo.",
      ],
      "alpha <- .35\nphi <- .6\nprev <- -2\nlast_level <- 83\nactual <- 81.7",
      print,
      "-0.45",
      "actual - (last_level + alpha + phi * prev)",
    ),
  },
  "r-series-r-code": {
    topic: "validation",
    title: [
      "Code forecasts with a fixed origin and explicit targets",
      "Viết dự báo gốc cố định và xác định tháng đích",
    ],
    minutes: 22,
    example: "horizon",
    context: [
      "Riverbank has two different questions: an operational one-month forecast updated every month, and a twelve-month budget made once in December. This script answers the budget question. An h-step forecast predicts the level h months after the last observation in the training segment.",
      "Riverbank có hai câu hỏi: dự báo vận hành một tháng cập nhật mỗi tháng và ngân sách mười hai tháng lập một lần trong tháng 12. Mã này trả lời câu hỏi ngân sách. Dự báo h bước đo mức ở tháng cách quan sát huấn luyện cuối h tháng.",
    ],
    result: [
      "At the December 2023 origin, the ARIMA(1,1,0) January level is 74.876 and December 2024 level is 80.568. After evaluation their errors are +0.555 and +6.294, respectively. Those errors are for horizons 1 and 12 of one run. They are not twelve independent one-step tests; do not compare their average with a rolling one-step score as if the horizons matched.",
      "Tại gốc 12/2023, mức dự báo ARIMA(1,1,0) cho tháng 1 là 74,876 và cho 12/2024 là 80,568. Khi đối chiếu, sai số lần lượt +0,555 và +6,294. Hai sai số thuộc kỳ hạn 1 và 12 của một lần chạy. Chúng không phải mười hai phép thử một bước độc lập; không so trung bình với điểm cuốn chiếu một bước như thể kỳ hạn giống nhau.",
    ],
    contrast: [
      "With a naïve, no-drift baseline, every fixed-origin target gets the December 2023 level. For rolling one-step evaluation, the naïve baseline for December 2024 gets November 2024's observed level. Reusing the fixed-origin baseline for only one model is an unfair comparison.",
      "Với chuẩn ngây thơ không trôi, mọi tháng đích của gốc cố định nhận mức 12/2023. Khi đánh giá cuốn chiếu một bước, chuẩn cho 12/2024 nhận mức quan sát 11/2024. Chỉ một mô hình dùng chuẩn gốc cố định sẽ làm phép so không công bằng.",
    ],
    task: [
      "Use the supplied file and last level 73.003 to score the fixed-origin naïve baseline for January and December 2024. Which has a larger positive error?",
      "Dùng tệp và mức cuối 73,003 để chấm chuẩn ngây thơ gốc cố định cho tháng 1 và 12/2024. Tháng nào sai số dương lớn hơn?",
    ],
    solution: [
      "January actual 75.431 gives 2.428; December actual 86.862 gives 13.859 billion VND. The December error is larger. This is one forecast at each of two horizons, not a conclusion about performance over future years.",
      "Thực tế tháng 1 là 75,431, sai số 2,428; thực tế tháng 12 là 86,862, sai số 13,859 tỷ đồng. Tháng 12 sai số lớn hơn. Đây là một dự báo ở mỗi kỳ hạn, không phải kết luận về các năm tới.",
    ],
    check: check(
      [
        "Use the level at origin index k for every naïve fixed-origin forecast. Print the error at horizon h and the average absolute error over the first h horizons, in that order.",
        "Dùng mức tại chỉ số gốc k cho mọi dự báo ngây thơ gốc cố định. In sai số tại kỳ hạn h rồi đến trung bình sai số tuyệt đối của h kỳ hạn đầu.",
      ],
      "levels <- c(83, 84, 80, 85, 89)\nk <- 3\nh <- 2",
      print,
      "9 7",
      "c(levels[k + h] - levels[k], mean(abs(levels[k + seq_len(h)] - levels[k])))",
    ),
  },
  "arima-concept": {
    topic: "arima",
    title: [
      "Read the p, d and q in an ARIMA forecast",
      "Đọc p, d và q trong dự báo ARIMA",
    ],
    minutes: 22,
    example: "arima",
    context: [
      "The last observed December 2023 balance is 73.003 billion VND and its monthly change is +2.458. Compare a no-drift random walk with an ARIMA(1,1,0) candidate that uses the most recent change to forecast the next one. Give both the same three target months.",
      "Số dư quan sát cuối 12/2023 là 73,003 tỷ đồng, thay đổi tháng +2,458. So bước ngẫu nhiên không trôi với ARIMA(1,1,0) dùng thay đổi gần nhất để dự báo thay đổi tiếp. Cả hai có cùng ba tháng đích.",
    ],
    result: [
      "The random walk gives 73.003 at horizons 1, 2 and 3. ARIMA gives 74.876, 76.303 and 77.390. Its predicted increases shrink, but they accumulate into the level. The forecast standard errors rise from 1.136 to 3.519 because several uncertain future changes accumulate. The figures are estimates from a small simulated dataset, not safety margins.",
      "Bước ngẫu nhiên cho 73,003 ở kỳ hạn 1, 2 và 3. ARIMA cho 74,876; 76,303 và 77,390. Các mức tăng dự báo nhỏ dần nhưng cộng dồn vào số dư. Sai số chuẩn dự báo tăng từ 1,136 lên 3,519 vì nhiều thay đổi tương lai bất định tích lũy. Các số là ước lượng từ dữ liệu giả lập nhỏ, không phải biên an toàn.",
    ],
    contrast: [
      "If you fit `arima(diff(train), order = c(1, 0, 0))`, the returned forecast is a change. Reconstruct levels with the cumulative sum of forecast changes, not by adding the latest level separately to each future change. The fitted specification can also differ if the model on differences estimates a nonzero mean.",
      "Nếu khớp `arima(diff(train), order = c(1, 0, 0))`, dự báo trả về là thay đổi. Dựng mức bằng tổng lũy kế các thay đổi dự báo, không cộng riêng mức cuối vào từng thay đổi. Đặc tả ước lượng cũng có thể khác nếu mô hình sai phân ước lượng trung bình khác 0.",
    ],
    task: [
      "Compute the three implied changes from ARIMA's reported level forecasts. Which is closest to zero? Contrast that with the changes implied by the flat baseline.",
      "Tính ba thay đổi hàm ý từ các mức dự báo ARIMA đã in. Giá trị nào gần 0 nhất? So với thay đổi hàm ý của chuẩn đường phẳng.",
    ],
    solution: [
      "The changes are about 1.873, 1.427 and 1.087 billion VND. The third is closest to zero; the random walk predicts zero for every future change. Neither model requires future prices as inputs.",
      "Ba thay đổi lần lượt khoảng 1,873; 1,427 và 1,087 tỷ đồng. Kỳ ba gần 0 nhất; bước ngẫu nhiên dự báo mọi thay đổi tương lai bằng 0. Không mô hình nào cần giá tương lai làm đầu vào.",
    ],
    check: check(
      [
        "These are predicted changes, not levels. Print the level at horizon 3.",
        "Đây là thay đổi dự báo, không phải mức. In mức tại kỳ hạn 3.",
      ],
      "last <- 68\nchange <- c(1.6, 1.2, .9)",
      print,
      "71.7",
      "last + sum(change)",
    ),
  },
  "arima-worked": {
    topic: "arima",
    title: [
      "Separate an MA model from a trailing average",
      "Phân biệt mô hình MA với trung bình các kỳ gần nhất",
    ],
    minutes: 20,
    example: "ma",
    context: [
      "A colleague averages the three latest monthly changes and calls it MA(3). A trailing mean smooths observed values. An MA(1) model instead writes change xₜ = μ + eₜ + θeₜ₋₁, with mean μ, innovation e and coefficient θ. For one-step prediction the next innovation has conditional mean zero; the last estimated innovation may still matter.",
      "Đồng nghiệp lấy trung bình ba thay đổi tháng mới nhất rồi gọi MA(3). Trung bình các kỳ gần nhất làm trơn giá trị quan sát. Mô hình MA(1) viết thay đổi xₜ = μ + eₜ + θeₜ₋₁, với trung bình μ, nhiễu e và hệ số θ. Khi dự báo một bước, nhiễu tới có kỳ vọng có điều kiện bằng 0; nhiễu vừa ước lượng vẫn có thể ảnh hưởng.",
    ],
    result: [
      "For the fitted MA(1), μ is about −0.202, θ is 0.606 and the last estimated innovation is 0.828. The one-step forecast is −0.202 + 0.606 × 0.828 ≈ 0.300 billion VND. Two steps ahead, both innovations in the MA equation are in the future relative to the origin, so the forecast is the mean −0.202. The trailing mean 2.695 is a different statistic and is neither of those forecasts.",
      "Với MA(1) đã khớp, μ khoảng −0,202, θ là 0,606 và nhiễu ước lượng cuối 0,828. Dự báo một bước là −0,202 + 0,606 × 0,828 ≈ 0,300 tỷ đồng. Sau hai bước, cả hai nhiễu trong phương trình MA đều ở sau gốc, nên dự báo bằng trung bình −0,202. Trung bình gần nhất 2,695 là thống kê khác, không phải một trong hai dự báo.",
    ],
    contrast: [
      "A centered moving average uses observations on each side of a date; the forward half is not known when predicting at that date. A trailing average can be a valid benchmark if it only uses the past, but it still is not an MA innovation model.",
      "Trung bình trượt giữa dùng quan sát hai bên ngày; phần tương lai chưa biết ở mốc dự báo. Trung bình các kỳ gần nhất có thể làm chuẩn hợp lệ nếu chỉ dùng quá khứ, nhưng vẫn không phải mô hình MA theo nhiễu.",
    ],
    task: [
      "Hold μ = 0.5 and θ = 0.4 fixed. If the last innovation were −2, calculate forecasts for one and two steps ahead. Which horizon retains that shock?",
      "Giữ μ = 0,5 và θ = 0,4. Nếu nhiễu cuối là −2, tính dự báo một và hai bước. Kỳ hạn nào còn ảnh hưởng cú sốc đó?",
    ],
    solution: [
      "One step: 0.5 + 0.4 × (−2) = −0.3. Two steps: 0.5. The observed shock enters only the first forecast because the nonseasonal model has one lagged innovation.",
      "Một bước: 0,5 + 0,4 × (−2) = −0,3. Hai bước: 0,5. Cú sốc đã quan sát chỉ vào dự báo đầu vì mô hình không mùa vụ có một độ trễ nhiễu.",
    ],
    check: check(
      [
        "Print the MA(1) one-step forecast and two-step forecast, in that order.",
        "In dự báo MA(1) một bước rồi hai bước.",
      ],
      "mu <- 1.2\ntheta <- -.5\ninnovation <- 2",
      print,
      "0.2 1.2",
      "c(mu + theta * innovation, mu)",
    ),
  },
  "arima-practice": {
    topic: "validation",
    title: [
      "Backtest three models on the same monthly targets",
      "Kiểm định ba mô hình trên cùng các tháng đích",
    ],
    minutes: 25,
    example: "rolling",
    context: [
      "The desk will update its operational forecast every month. For January 2024, each model knows only January 2019–December 2023. Once January is observed, all models can use it for a February prediction. Repeat through December without selecting the best-looking months.",
      "Bộ phận sẽ cập nhật dự báo vận hành mỗi tháng. Để dự báo 1/2024, mỗi mô hình chỉ biết 1/2019–12/2023. Khi có thực tế tháng 1, mọi mô hình được dùng để dự báo tháng 2. Lặp đến tháng 12 mà không chọn riêng tháng thuận lợi.",
    ],
    result: [
      "The 12 one-step targets produce MAEs of 1.315 for the last-level baseline, 1.369 for drift and 0.782 for ARIMA(1,1,0). Their RMSEs are 1.588, 1.663 and 1.167. Both averages favor ARIMA on this dataset, but the error chart includes months where a baseline does better. Look at both the average scale and the larger individual misses.",
      "Mười hai tháng đích một bước cho MAE 1,315 với chuẩn mức cuối, 1,369 với chuẩn có trôi và 0,782 với ARIMA(1,1,0). RMSE lần lượt 1,588; 1,663 và 1,167. Hai mức trung bình có lợi cho ARIMA trên bộ này, nhưng hình sai số có tháng chuẩn làm tốt hơn. Xem cả mức trung bình và các lần sai lệch lớn.",
    ],
    contrast: [
      "Testing thousands of orders on those same 12 points and reporting only the best would tune to the holdout. Use earlier rolling folds to choose orders, then a later untouched window for the final comparison. Do not read the better result in synthetic data as investment advice.",
      "Thử hàng nghìn bậc trên cùng 12 điểm rồi chỉ báo mô hình tốt nhất là tinh chỉnh theo mẫu kiểm tra. Chọn bậc trên các cửa sổ cuốn chiếu sớm hơn, rồi giữ kỳ sau chưa dùng để so cuối. Không diễn giải kết quả tốt hơn trên dữ liệu giả lập thành khuyến nghị đầu tư.",
    ],
    task: [
      "Compute the approximate reduction in MAE of ARIMA relative to the naïve baseline. Write one sentence with the units, evaluation horizon and period.",
      "Tính mức giảm MAE xấp xỉ của ARIMA so với chuẩn ngây thơ. Viết một câu nêu đơn vị, kỳ hạn dự báo và kỳ đánh giá.",
    ],
    solution: [
      "1.315 − 0.782 = 0.533 billion VND; 0.533/1.315 ≈ 40.5%. ARIMA reduced one-month-ahead MAE by about 0.533 billion VND over the 12 targets in 2024, relative to the last observed level.",
      "1,315 − 0,782 = 0,533 tỷ đồng; 0,533/1,315 ≈ 40,5%. ARIMA giảm MAE dự báo trước một tháng khoảng 0,533 tỷ đồng trên 12 tháng đích năm 2024, so với mức quan sát gần nhất.",
    ],
    check: check(
      [
        "For each model's aligned errors, compute MAE. Print model A's MAE minus model B's MAE.",
        "Từ sai số theo cùng tháng đích, tính MAE từng mô hình. In MAE mô hình A trừ MAE mô hình B.",
      ],
      "a <- c(-2, 0, 4)\nb <- c(1, -1, .5)",
      print,
      "1.1667",
      "mean(abs(a)) - mean(abs(b))",
    ),
  },
  "r-series-decision-memo": {
    topic: "validation",
    title: [
      "Write a recommendation that survives a forecast miss",
      "Viết khuyến nghị có tính đến lần dự báo sai lớn",
    ],
    minutes: 24,
    example: "extremes",
    context: [
      "The committee wants a practical recommendation, not a winning score without context. In this exercise choose between the latest level, latest level plus historical average change, and ARIMA(1,1,0): an autoregression of order one after one difference, with no moving-average term or drift. Use input that was available at each origin.",
      "Hội đồng cần khuyến nghị có thể hành động, không chỉ một điểm số thắng. Trong bài này so mức cuối, mức cuối cộng thay đổi trung bình lịch sử và ARIMA(1,1,0): tự hồi quy bậc một sau một sai phân, không có thành phần trung bình trượt hay độ trôi. Dùng dữ liệu có tại từng mốc gốc.",
    ],
    result: [
      "The largest ARIMA miss is in June 2024: 78.984 actual vs 75.986 forecast, so actual minus forecast is +2.998 billion VND. The naïve baseline error is +2.907 that month: it also missed, but by less. ARIMA has a smaller absolute error than naïve on 7 of 12 targets. That count describes wins, not the size of errors. From the same error matrix, MAE is about 0.782 vs 1.315 billion VND.",
      "Lần ARIMA sai lớn nhất là 6/2024: thực tế 78,984 so với dự báo 75,986, sai số thực tế trừ dự báo +2,998 tỷ. Tháng đó chuẩn ngây thơ sai +2,907: cũng thấp hơn thực tế nhưng ít hơn. ARIMA có trị tuyệt đối sai số nhỏ hơn chuẩn ở 7 trong 12 tháng. Số tháng thắng mô tả tần suất, không phải độ lớn. Từ cùng ma trận sai số, MAE khoảng 0,782 so với 1,315 tỷ.",
    ],
    contrast: [
      "If an underestimate threatens liquidity more than an overestimate, a symmetric MAE is not the only decision criterion. Define an asymmetric cost or forecast quantile before a new evaluation, keep a simple benchmark, and investigate the large June error without assuming its cause.",
      "Nếu dự báo thiếu đe dọa thanh khoản hơn dự báo thừa, MAE đối xứng không thể là tiêu chí duy nhất. Xác định chi phí bất đối xứng hoặc phân vị dự báo trước đánh giá mới, giữ chuẩn đơn giản và điều tra sai số tháng 6 mà không đoán nguyên nhân.",
    ],
    task: [
      "Add `print(round(mae, 3))` and `print(round(rmse, 3))` to the script. Write a short memo with the target, cutoff, 2024 scores, June miss, and a condition for adopting a model. Explain why the other months must not be removed after viewing their errors.",
      "Thêm `print(round(mae, 3))` và `print(round(rmse, 3))` vào mã. Viết ghi chú ngắn nêu biến đích, mốc cắt, điểm 2024, sai lệch tháng 6 và điều kiện dùng mô hình. Giải thích vì sao không loại tháng sau khi đã xem sai số.",
    ],
    solution: [
      "Example: 'ARIMA is worth piloting for the monthly treasury balance: training starts with data through December 2023 and the 12 one-step targets in 2024 give MAE 0.782 vs naïve 1.315, RMSE 1.167 vs 1.588 billion VND. In June ARIMA underestimated by 2.998. Keep the baseline, test on new months, and agree an underestimate cost before adoption.' Removing targets by their errors would bias the evaluation.",
      "Ví dụ: “Có thể thử ARIMA cho số dư tháng: huấn luyện ban đầu đến 12/2023; 12 tháng đích một bước năm 2024 cho MAE 0,782 so với 1,315 và RMSE 1,167 so với 1,588 tỷ đồng của chuẩn. Tháng 6 ARIMA thấp hơn thực tế 2,998. Giữ chuẩn, kiểm trên tháng mới và thống nhất chi phí dự báo thiếu trước triển khai.” Loại tháng theo sai số làm lệch đánh giá.",
    ],
    check: check(
      [
        "An underestimate (positive error) costs twice as much per billion as an overestimate. Print the mean weighted absolute loss.",
        "Dự báo thấp (sai số dương) có chi phí trên một tỷ gấp đôi dự báo cao. In mất mát tuyệt đối có trọng số trung bình.",
      ],
      "error <- c(1, -2, 4, 0)",
      print,
      "3",
      "mean(ifelse(error > 0, 2, 1) * abs(error))",
    ),
  },
};
