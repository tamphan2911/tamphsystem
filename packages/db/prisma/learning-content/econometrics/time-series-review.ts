import type { Pair } from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import {
  interpretationPool,
  sectionReview,
  type InterpretationCase,
} from "./review-tools";

const cases: readonly InterpretationCase[] = [
  [
    p(
      "February is absent from a monthly inventory table; the row before March is January.",
      "Bảng tồn kho tháng thiếu tháng 2; dòng ngay trước tháng 3 là tháng 1.",
    ),
    p(
      "The one-month lag for March is unavailable.",
      "Không có giá trị trễ một tháng cho tháng 3.",
    ),
    p(
      "Join by month and leave unmatched lags missing.",
      "Ghép theo tháng và giữ giá trị trễ bị thiếu nếu không ghép được.",
    ),
    p(
      "January is the one-month lag because its row is adjacent.",
      "Tháng 1 là độ trễ một tháng vì nằm ở dòng liền trước.",
    ),
    p(
      "Fill the absent February record with zero inventory without checking.",
      "Điền tồn kho tháng 2 bằng 0 mà không kiểm nguồn.",
    ),
  ],
  [
    p(
      "A table records exchange closes on trading sessions only.",
      "Bảng ghi tỷ giá đóng cửa theo các phiên giao dịch.",
    ),
    p(
      "A previous-session lag can cross a weekend without representing a one-calendar-day lag.",
      "Độ trễ một phiên có thể đi qua cuối tuần nhưng không phải độ trễ một ngày lịch.",
    ),
    p(
      "Specify the calendar and validate the session sequence before aligning lags.",
      "Nêu loại lịch rồi kiểm tra thứ tự phiên trước khi ghép độ trễ.",
    ),
    p(
      "Weekend dates are necessarily missing records from the stated trading-session series.",
      "Ngày cuối tuần chắc chắn là dữ liệu bị thiếu của chuỗi theo phiên.",
    ),
    p(
      "Insert weekend values copied from Monday to preserve a calendar-day lag.",
      "Chép giá trị thứ Hai vào cuối tuần để giữ độ trễ một ngày lịch.",
    ),
  ],
  [
    p(
      "Two records share a month for what is supposed to be one national total.",
      "Hai bản ghi có cùng tháng trong bảng dự kiến chỉ chứa một tổng toàn quốc mỗi tháng.",
    ),
    p(
      "The time key is not unique for the intended observation unit.",
      "Mốc thời gian không duy nhất ở cấp quan sát dự kiến.",
    ),
    p(
      "Check the source to distinguish a duplicated total from separate components.",
      "Kiểm tra nguồn để phân biệt tổng bị ghi trùng với các thành phần riêng.",
    ),
    p(
      "The lag is unambiguous as long as the records are sorted.",
      "Độ trễ xác định duy nhất miễn là các dòng được sắp xếp.",
    ),
    p(
      "Always take the last duplicate without checking what it measures.",
      "Luôn giữ dòng trùng cuối cùng mà không kiểm nó đo gì.",
    ),
  ],
  [
    p(
      "An order forecast for May uses an April survey published in June.",
      "Dự báo đơn hàng tháng 5 dùng khảo sát tháng 4 nhưng đến tháng 6 mới công bố.",
    ),
    p(
      "The survey was unavailable at the forecast date despite its April label.",
      "Khảo sát chưa có tại thời điểm dự báo dù mang nhãn tháng 4.",
    ),
    p(
      "Use publication dates to build the available-information sample.",
      "Dùng ngày công bố để lập tập thông tin thực sự có sẵn.",
    ),
    p(
      "The April date alone guarantees no look-ahead.",
      "Chỉ cần mang nhãn tháng 4 là chắc chắn không dùng thông tin tương lai.",
    ),
    p(
      "Evaluate using later data revisions as though they were available in May.",
      "Đánh giá bằng số liệu chỉnh sửa sau này như thể đã có vào tháng 5.",
    ),
  ],
  [
    p(
      "A series reports electricity use in kWh and the analysis takes current minus previous month.",
      "Chuỗi ghi điện năng theo kWh và phép tính lấy tháng hiện tại trừ tháng trước.",
    ),
    p(
      "The result is a monthly change measured in kWh.",
      "Kết quả là mức thay đổi theo tháng, tính bằng kWh.",
    ),
    p(
      "Divide by the earlier comparable value only if a relative change is the goal.",
      "Chỉ chia thêm cho mức kỳ trước có thể so sánh nếu mục tiêu là thay đổi tương đối.",
    ),
    p(
      "The first difference is a percentage by definition.",
      "Theo định nghĩa, sai phân bậc nhất là tỷ lệ phần trăm.",
    ),
    p(
      "Report the difference in percentage points even though the underlying series is a quantity.",
      "Báo sai phân theo điểm phần trăm dù chuỗi gốc đo số lượng.",
    ),
  ],
  [
    p(
      "A model uses last month's sales to predict this month's sales.",
      "Mô hình dùng doanh số tháng trước để dự đoán doanh số tháng này.",
    ),
    p(
      "The predictor is a lag of the outcome, so this is an autoregressive component.",
      "Biến giải thích là giá trị trễ của chính Y, nên đây là thành phần tự hồi quy.",
    ),
    p(
      "Align the lag by month before interpreting the estimated association.",
      "Ghép đúng độ trễ theo tháng trước khi đọc mối liên hệ ước lượng.",
    ),
    p(
      "The model uses only contemporaneous information.",
      "Mô hình chỉ dùng thông tin cùng kỳ.",
    ),
    p(
      "Replace the previous month with the next month to estimate the same forecast.",
      "Thay tháng trước bằng tháng sau để ước lượng cùng dự báo.",
    ),
  ],
  [
    p(
      "The response is current production, and fuel prices from the current and two prior months are predictors.",
      "Kết quả là sản lượng hiện tại; đầu vào gồm giá nhiên liệu tháng này và hai tháng trước.",
    ),
    p(
      "This includes a distributed lag of fuel prices.",
      "Mô hình có phân phối trễ của giá nhiên liệu.",
    ),
    p(
      "Interpret one fuel-price coefficient holding the other included dates fixed.",
      "Diễn giải hệ số giá tại một kỳ khi giữ nguyên giá ở các kỳ còn lại đã đưa vào.",
    ),
    p(
      "Each lag coefficient alone describes the complete response to a permanent price change.",
      "Mỗi hệ số trễ riêng đã mô tả toàn bộ phản ứng với thay đổi giá kéo dài.",
    ),
    p(
      "Sum lag coefficients and assume that causality has thereby been established.",
      "Cộng hệ số trễ rồi coi như đã xác định được quan hệ nhân quả.",
    ),
  ],
  [
    p(
      "Managers order inventory one month before promotions, using private estimates of promotion demand.",
      "Quản lý đặt tồn kho trước khuyến mãi một tháng dựa trên dự báo cầu nội bộ.",
    ),
    p(
      "Past orders and later demand can share information about planned promotions.",
      "Đơn đặt trước và cầu sau đó có thể cùng phản ánh thông tin về khuyến mãi dự kiến.",
    ),
    p(
      "Investigate the decision process before calling the lag coefficient causal.",
      "Kiểm tra quy trình ra quyết định trước khi gọi hệ số trễ là tác động nhân quả.",
    ),
    p(
      "The earlier order date rules out all omitted common factors.",
      "Ngày đặt hàng sớm hơn loại trừ mọi yếu tố chung bị bỏ sót.",
    ),
    p(
      "Use the causal description only because the input was lagged.",
      "Chọn cách diễn giải nhân quả chỉ vì đầu vào là biến trễ.",
    ),
  ],
  [
    p(
      "A model trained on randomly selected rows through 2025 is tested on a month in early 2024.",
      "Mô hình huấn luyện trên các dòng chọn ngẫu nhiên đến hết 2025 rồi kiểm tra ở một tháng đầu 2024.",
    ),
    p(
      "The split can let future conditions influence the over-time evaluation.",
      "Cách chia có thể đưa điều kiện tương lai vào đánh giá dự báo theo thời gian.",
    ),
    p(
      "Use a historical training cutoff and compare a benchmark at the same horizon.",
      "Dùng mốc cắt huấn luyện theo thời gian và so với mốc dự báo ở cùng chân trời.",
    ),
    p(
      "Random row sampling is sufficient because the test month was withheld.",
      "Chọn dòng ngẫu nhiên là đủ vì tháng kiểm tra đã để riêng.",
    ),
    p(
      "Compare the model's one-month forecast with a benchmark's one-year forecast.",
      "So dự báo trước một tháng với mốc dự báo trước một năm.",
    ),
  ],
  [
    p(
      "A process has stable mean and variance and lag-one covariance 2 at each calendar date, with all other covariances depending only on lag.",
      "Quá trình có trung bình và phương sai ổn định; hiệp phương sai ở độ trễ một kỳ bằng 2 tại mọi mốc, còn các hiệp phương sai khác chỉ phụ thuộc độ trễ.",
    ),
    p(
      "Its nonzero lag covariance is compatible with weak stationarity.",
      "Hiệp phương sai trễ khác 0 vẫn phù hợp với tính dừng yếu.",
    ),
    p(
      "Separate the stationarity claim from the claim of independent observations.",
      "Phân biệt nhận định về tính dừng với nhận định các quan sát độc lập.",
    ),
    p(
      "Any nonzero lag covariance violates weak stationarity.",
      "Hiệp phương sai tại bất kỳ độ trễ nào khác 0 đều vi phạm tính dừng yếu.",
    ),
    p(
      "Ignore the dependence when estimating uncertainty because the moments are stable.",
      "Bỏ qua sự phụ thuộc khi tính độ bất định vì các đặc trưng ổn định.",
    ),
  ],
  [
    p(
      "A series follows a fixed linear time trend around disturbances with stable mean.",
      "Chuỗi có xu hướng tuyến tính cố định theo thời gian, cộng sai số có trung bình ổn định.",
    ),
    p(
      "The level series can have a changing mean despite stable disturbances.",
      "Chuỗi mức có thể có trung bình thay đổi dù sai số ổn định.",
    ),
    p(
      "Distinguish removing the deterministic trend from modeling innovations in a random walk.",
      "Phân biệt loại xu hướng tất định với mô hình hóa đổi mới trong bước ngẫu nhiên.",
    ),
    p(
      "A fixed slope trend guarantees the levels have constant mean.",
      "Xu hướng có hệ số góc cố định bảo đảm mức gốc có trung bình không đổi.",
    ),
    p(
      "Assume every trend is generated by a unit root from the plot alone.",
      "Chỉ nhìn đồ thị rồi cho rằng mọi xu hướng đều do nghiệm đơn vị.",
    ),
  ],
  [
    p(
      "In a random walk, this month's value is last month's value plus an independent mean-zero shock.",
      "Trong bước ngẫu nhiên, giá trị tháng này bằng tháng trước cộng một cú sốc độc lập có trung bình 0.",
    ),
    p(
      "Shocks accumulate in the level series.",
      "Các cú sốc được tích lũy vào chuỗi mức.",
    ),
    p(
      "Check that the first difference equals the new shock under the stated model.",
      "Kiểm tra sai phân bậc nhất bằng cú sốc mới theo mô hình đã nêu.",
    ),
    p(
      "Each past shock disappears from the level after one month.",
      "Mỗi cú sốc cũ biến mất khỏi mức của chuỗi sau một tháng.",
    ),
    p(
      "Treat same-year levels as independent because the monthly shocks are independent.",
      "Coi các mức trong năm là độc lập vì các cú sốc hằng tháng độc lập.",
    ),
  ],
  [
    p(
      "The average recorded wait changes abruptly when the reporting definition is revised.",
      "Thời gian chờ trung bình ghi nhận đổi đột ngột khi định nghĩa báo cáo được sửa.",
    ),
    p(
      "The observed break may be caused by a measurement change.",
      "Điểm gãy quan sát được có thể do thay đổi cách đo.",
    ),
    p(
      "Verify the old and new definitions before interpreting the jump economically.",
      "Đối chiếu định nghĩa cũ và mới trước khi diễn giải bước nhảy về mặt kinh tế.",
    ),
    p(
      "The jump necessarily reflects a change in the underlying service.",
      "Bước nhảy chắc chắn phản ánh thay đổi của dịch vụ thực.",
    ),
    p(
      "Fit one model across the date and assume all observations have the same meaning.",
      "Ước lượng chung qua mốc đó rồi mặc định mọi quan sát có cùng ý nghĩa.",
    ),
  ],
  [
    p(
      "Local rents and an unrelated regional production index trend upward for years and fit well in a levels regression.",
      "Giá thuê địa phương và một chỉ số sản xuất vùng không liên quan đều tăng nhiều năm; hồi quy theo mức khớp cao.",
    ),
    p(
      "Shared upward movement can generate an apparent relationship.",
      "Cùng đi lên có thể tạo ra mối liên hệ bề ngoài.",
    ),
    p(
      "Examine the time paths and test whether a substantive mechanism supports the relationship.",
      "Xem diễn biến từng chuỗi và kiểm tra có cơ chế thực tế nào giải thích mối liên hệ không.",
    ),
    p(
      "High R-squared proves production caused the rent growth.",
      "R bình phương cao chứng minh sản xuất làm giá thuê tăng.",
    ),
    p(
      "Report only the high fit and omit the trends.",
      "Chỉ báo độ khớp cao và bỏ qua xu hướng.",
    ),
  ],
  [
    p(
      "One model predicts exchange-rate levels; another predicts first differences.",
      "Một mô hình dự đoán mức tỷ giá; mô hình kia dự đoán sai phân bậc nhất.",
    ),
    p(
      "Their R-squared values pertain to different outcome variables.",
      "Các giá trị R bình phương thuộc về hai biến kết quả khác nhau.",
    ),
    p(
      "If levels are the target, express both sets of predictions on the level scale and compare on the same dates.",
      "Nếu mục tiêu là dự đoán mức, đưa cả hai bộ dự đoán về thang mức rồi so trên cùng các ngày.",
    ),
    p(
      "The larger R-squared determines which forecasts levels better.",
      "R bình phương lớn hơn quyết định mô hình nào dự báo mức tốt hơn.",
    ),
    p(
      "Compare level errors with change errors directly without reconstructing levels.",
      "So sai số mức với sai số sai phân trực tiếp mà không chuyển về mức.",
    ),
  ],
  [
    p(
      "Two month-to-month changes appear related after the level series are differenced.",
      "Hai mức thay đổi theo tháng có vẻ liên hệ sau khi lấy sai phân các chuỗi mức.",
    ),
    p(
      "The fitted change association is not a long-run level relationship or proof of causality.",
      "Liên hệ ước lượng giữa các mức thay đổi không phải quan hệ mức dài hạn hay bằng chứng nhân quả.",
    ),
    p(
      "State that the model concerns changes and examine the remaining dependence.",
      "Nêu mô hình xét mức thay đổi rồi kiểm tra phần phụ thuộc còn lại.",
    ),
    p(
      "Differencing automatically establishes exogeneity and ensures stationarity.",
      "Lấy sai phân tự bảo đảm ngoại sinh và tính dừng.",
    ),
    p(
      "Interpret the coefficient as the effect of a permanent level difference.",
      "Diễn giải hệ số là tác động của chênh lệch mức kéo dài.",
    ),
  ],
  [
    p(
      "A residual series jumps from January to March after February is dropped.",
      "Chuỗi phần dư nhảy từ tháng 1 sang tháng 3 sau khi bỏ tháng 2.",
    ),
    p(
      "Those two residuals do not belong to a lag-one monthly pair.",
      "Hai phần dư đó không tạo thành cặp trễ một tháng.",
    ),
    p(
      "Count only genuinely consecutive calendar pairs for the lag-one diagnostic.",
      "Chỉ tính các cặp tháng lịch liên tiếp khi chẩn đoán trễ một kỳ.",
    ),
    p(
      "Deleting February makes March exactly one month after January.",
      "Bỏ tháng 2 làm tháng 3 cách tháng 1 đúng một tháng.",
    ),
    p(
      "Fill February with a zero residual to create a pair without a fitted observation.",
      "Điền phần dư tháng 2 bằng 0 để tạo cặp dù không có quan sát đã ước lượng.",
    ),
  ],
  [
    p(
      "Monthly regression errors appear positively related across time; the report uses HC1.",
      "Sai số hồi quy tháng có vẻ tương quan dương theo thời gian; báo cáo chỉ dùng HC1.",
    ),
    p(
      "HC1 for independent observations does not handle cross-period dependence by itself.",
      "HC1 cho quan sát độc lập không tự xử lý phụ thuộc giữa các kỳ.",
    ),
    p(
      "Consider a dependence-aware covariance estimate with a stated lag rule and its conditions.",
      "Xem xét cách ước lượng hiệp phương sai tính đến sự phụ thuộc, nêu quy tắc chọn độ trễ và điều kiện áp dụng.",
    ),
    p(
      "HC1 is automatically robust to serially dependent observations.",
      "HC1 tự động vững với quan sát phụ thuộc theo thời gian.",
    ),
    p(
      "Treat adjacent monthly records as independent because there are many of them.",
      "Coi các dòng theo tháng là độc lập chỉ vì có nhiều dòng.",
    ),
  ],
  [
    p(
      "An analyst switches a fixed OLS fit from independent-observation standard errors to HAC.",
      "Chuyên viên giữ nguyên mô hình OLS đã ước lượng nhưng chuyển sai số chuẩn từ loại giả định độc lập sang HAC.",
    ),
    p(
      "The fitted coefficient and residual values do not change solely because of that switch.",
      "Hệ số và phần dư không đổi chỉ vì đổi cách tính sai số chuẩn.",
    ),
    p(
      "Report the covariance method and justify its bandwidth or lag rule.",
      "Báo cách ước lượng hiệp phương sai và giải thích băng thông hoặc quy tắc chọn độ trễ.",
    ),
    p(
      "HAC inserts lags into the regression equation and re-estimates the slopes automatically.",
      "HAC tự thêm độ trễ vào phương trình hồi quy rồi ước lượng lại hệ số.",
    ),
    p(
      "Omit the lag rule because all HAC settings yield identical uncertainty.",
      "Không cần báo quy tắc chọn độ trễ vì mọi thiết lập HAC cho cùng độ bất định.",
    ),
  ],
  [
    p(
      "Today's advertising responds to today's demand shock, and the analyst applies HAC to the same regression.",
      "Quảng cáo hôm nay phản ứng với cú sốc cầu hôm nay; chuyên viên dùng HAC cho đúng mô hình đó.",
    ),
    p(
      "Replacing the covariance estimate does not fix feedback-related endogeneity.",
      "Đổi ước lượng hiệp phương sai không khắc phục nội sinh do tác động ngược.",
    ),
    p(
      "Review timing and identification before interpreting the slope as causal.",
      "Xem lại thời điểm và thiết kế xác định tác động trước khi diễn giải nhân quả.",
    ),
    p(
      "HAC makes the current advertising variable independent of the demand shock.",
      "HAC làm quảng cáo hiện tại độc lập với cú sốc cầu.",
    ),
    p(
      "Use a smaller HAC standard error as proof the feedback problem is gone.",
      "Dùng sai số chuẩn HAC nhỏ hơn để chứng minh tác động ngược đã được xử lý.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("One-period lag", "Độ trễ một kỳ"),
    p(
      "Value belonging to the immediately preceding period in the stated calendar",
      "Giá trị thuộc đúng kỳ trước theo lịch đã xác định",
    ),
  ],
  [
    p("First difference", "Sai phân bậc nhất"),
    p("Current level minus the one-period lag", "Mức kỳ này trừ độ trễ một kỳ"),
  ],
  [
    p("Autoregression", "Tự hồi quy"),
    p(
      "A model with past values of its own outcome as predictors",
      "Mô hình dùng các giá trị quá khứ của chính biến kết quả làm biến giải thích",
    ),
  ],
  [
    p("Weak stationarity", "Tính dừng yếu"),
    p(
      "Constant first and second moments with covariance determined by separation in time",
      "Trung bình và phương sai không đổi, hiệp phương sai chỉ phụ thuộc khoảng cách thời gian",
    ),
  ],
  [
    p("Spurious levels fit", "Độ khớp giả trong hồi quy theo mức"),
    p(
      "Seemingly strong fit that can arise between otherwise unrelated trending series",
      "Độ khớp có vẻ cao giữa các chuỗi cùng xu hướng nhưng không có cơ chế liên hệ",
    ),
  ],
  [
    p("HAC covariance", "Hiệp phương sai HAC"),
    p(
      "An uncertainty estimate accounting for heteroskedasticity and lagged dependence under suitable conditions",
      "Cách ước lượng độ bất định có tính đến phương sai thay đổi và phụ thuộc theo độ trễ khi thỏa điều kiện",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "The selected time key appears twice for one monthly series.",
      "Mốc thời gian đã chọn xuất hiện hai lần trong một chuỗi tháng.",
    ),
    p(
      "Resolve observation units and key duplication before taking lags.",
      "Xác định đơn vị quan sát và xử lý khóa trùng trước khi tính độ trễ.",
    ),
  ],
  [
    p(
      "A past-labeled value was not published by the forecast date.",
      "Giá trị mang nhãn kỳ trước chưa được công bố vào ngày dự báo.",
    ),
    p(
      "Rebuild the predictor information set using publication dates.",
      "Lập lại tập thông tin đầu vào theo ngày công bố.",
    ),
  ],
  [
    p(
      "A discontinuity coincides with a new reporting definition.",
      "Một bước nhảy trùng thời điểm đổi định nghĩa báo cáo.",
    ),
    p(
      "Check the comparability of the series across the measurement break.",
      "Kiểm tra chuỗi có thể so sánh qua mốc đổi cách đo hay không.",
    ),
  ],
  [
    p(
      "A high in-sample fit is driven by common time trends.",
      "Độ khớp trong mẫu cao chủ yếu do xu hướng chung theo thời gian.",
    ),
    p(
      "Investigate the time patterns and distinguish a levels question from a changes question.",
      "Xem diễn biến theo thời gian và phân biệt câu hỏi theo mức với câu hỏi theo sai phân.",
    ),
  ],
  [
    p(
      "Months were randomly split even though forecasting must be chronological.",
      "Các tháng được chia ngẫu nhiên dù dự báo phải theo thứ tự thời gian.",
    ),
    p(
      "Use an earlier training window and later evaluation dates.",
      "Dùng giai đoạn huấn luyện sớm hơn và các kỳ đánh giá muộn hơn.",
    ),
  ],
  [
    p(
      "Dependent errors invalidate an independence-based covariance calculation.",
      "Sai số phụ thuộc làm cách tính hiệp phương sai dựa vào độc lập không phù hợp.",
    ),
    p(
      "Choose and document a covariance method that accounts for temporal dependence.",
      "Chọn và ghi rõ cách tính hiệp phương sai có tính đến phụ thuộc theo thời gian.",
    ),
  ],
];

export function timeSeriesPool() {
  return interpretationPool("econometrics-time", cases, match, diagnose);
}

export function timeSeriesReview() {
  return sectionReview(timeSeriesPool());
}
