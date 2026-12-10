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
      "A level–level slope is −2.4 and both variables are measured in their original units.",
      "Hệ số góc là −2,4 và cả hai biến đều đo theo đơn vị gốc.",
    ),
    p(
      "One more unit of X corresponds to 2.4 fewer units of fitted Y.",
      "X cao hơn một đơn vị đi kèm Y dự đoán thấp hơn 2,4 đơn vị.",
    ),
    p(
      "Report both units rather than treating −2.4 as a percentage.",
      "Nêu đơn vị của cả hai biến, không đọc −2,4 thành phần trăm.",
    ),
    p(
      "The model predicts a 2.4% decrease in Y for any unit increase in X.",
      "Mỗi khi X tăng một đơn vị, mô hình dự đoán Y giảm 2,4%.",
    ),
    p(
      "Exponentiate the coefficient to obtain the exact number of outcome units.",
      "Lấy hàm mũ của hệ số để tính đúng số đơn vị Y.",
    ),
  ],
  [
    p(
      "A model fits cost in million đồng on log(distance in kilometers). The distance rises from 50 to 75 km.",
      "Mô hình dùng chi phí tính bằng triệu đồng và log quãng đường theo km. Quãng đường tăng từ 50 lên 75 km.",
    ),
    p(
      "The exact fitted cost difference is the slope times log(1.5).",
      "Chênh lệch chi phí dự đoán chính xác bằng hệ số góc nhân log(1,5).",
    ),
    p(
      "State the difference in million đồng.",
      "Báo mức chênh lệch theo triệu đồng.",
    ),
    p(
      "Multiply the slope by 25 because the distance grew by 25 km.",
      "Nhân hệ số với 25 vì quãng đường dài thêm 25 km.",
    ),
    p(
      "Treat the result as a percentage without changing the dependent variable scale.",
      "Coi kết quả là phần trăm dù biến phụ thuộc không đổi sang thang log.",
    ),
  ],
  [
    p(
      "A log–level model has a coefficient of 0.25 for one extra delivery shift.",
      "Mô hình log–mức có hệ số 0,25 khi thêm một ca giao hàng.",
    ),
    p(
      "The exact geometric-scale percentage change is 100 × (exp(0.25) − 1).",
      "Mức đổi chính xác trên thang trung bình nhân là 100 × (exp(0,25) − 1) phần trăm.",
    ),
    p(
      "Distinguish that result from the 25% small-change approximation.",
      "Phân biệt kết quả đó với xấp xỉ 25% dùng khi độ thay đổi nhỏ.",
    ),
    p(
      "The exact percentage change is 25 under any coefficient size.",
      "Tỷ lệ thay đổi chính xác là 25% bất kể cách tính hàm mũ.",
    ),
    p(
      "Read 0.25 as the change in the arithmetic mean of raw deliveries.",
      "Đọc 0,25 là mức đổi của trung bình cộng số lượt giao theo đơn vị gốc.",
    ),
  ],
  [
    p(
      "A log–level slope is −0.4. A report claims a 40% drop is exact.",
      "Hệ số góc trong mô hình log–mức là −0,4. Báo cáo nói mức giảm 40% là chính xác.",
    ),
    p(
      "The exact geometric-scale change is about −33%, not −40%.",
      "Mức đổi chính xác trên thang trung bình nhân khoảng −33%, không phải −40%.",
    ),
    p(
      "Calculate the percentage from the exponentiated log difference.",
      "Tính phần trăm từ hàm mũ của chênh lệch log.",
    ),
    p(
      "Taking an exponential makes a negative log difference imply an increase.",
      "Lấy hàm mũ làm chênh lệch log âm trở thành tỷ lệ tăng.",
    ),
    p(
      "Convert a negative log difference by multiplying by 100 without labeling it approximate.",
      "Chỉ nhân chênh lệch log âm với 100 mà không nêu đó là xấp xỉ.",
    ),
  ],
  [
    p(
      "A log–log model has slope 0.6 and X goes from 100 to 140.",
      "Mô hình log–log có hệ số góc 0,6 và X tăng từ 100 lên 140.",
    ),
    p(
      "Apply the ratio 1.4 raised to 0.6 to the exponentiated fitted outcome.",
      "Nhân giá trị dự đoán trên thang đã lấy hàm mũ với 1,4 mũ 0,6.",
    ),
    p(
      "Compute the exact change as 100 × (1.4^0.6 − 1).",
      "Tính phần trăm thay đổi chính xác bằng 100 × (1,4 mũ 0,6 − 1).",
    ),
    p(
      "The exact fitted percentage change is always elasticity times the percentage input change.",
      "Phần trăm thay đổi dự đoán luôn bằng đúng độ co giãn nhân phần trăm đổi của đầu vào.",
    ),
    p(
      "Apply the log–level formula using an increase of 40 raw units.",
      "Dùng công thức log–mức với mức tăng 40 đơn vị gốc.",
    ),
  ],
  [
    p(
      "Two observations report zero revenue, and the assignment asks about all operating shops.",
      "Hai quan sát có doanh thu bằng 0; bài toán hỏi về mọi cửa hàng đang hoạt động.",
    ),
    p(
      "Natural log revenue is undefined at those observations.",
      "Logarit tự nhiên của doanh thu không xác định ở các dòng đó.",
    ),
    p(
      "Choose how to handle zero outcomes and report what population the revised model describes.",
      "Chọn cách xử lý doanh thu bằng 0 và báo mô hình sau điều chỉnh mô tả tổng thể nào.",
    ),
    p(
      "Logging zero produces zero and keeps the observations unchanged.",
      "Lấy log của 0 cho 0 và giữ nguyên quan sát.",
    ),
    p(
      "Drop both zero rows without documenting the exclusion.",
      "Bỏ cả hai dòng có giá trị 0 mà không ghi lại.",
    ),
  ],
  [
    p(
      "A team adds one to every outcome before logging to retain the zeros.",
      "Nhóm phân tích cộng một vào mọi kết quả trước khi lấy log để giữ các giá trị 0.",
    ),
    p(
      "The new model fits log(Y + 1), not log Y.",
      "Mô hình mới ước lượng theo log(Y + 1), không phải log Y.",
    ),
    p(
      "Explain whether the revised scale answers the original question and state the units of the shift.",
      "Giải thích thang mới có trả lời được câu hỏi gốc không và nêu đơn vị của phần cộng thêm.",
    ),
    p(
      "Adding a constant leaves all original log elasticities unchanged.",
      "Cộng một hằng số giữ nguyên mọi độ co giãn của mô hình log ban đầu.",
    ),
    p(
      "Choose the constant only to maximize in-sample R-squared.",
      "Chọn hằng số chỉ để có R bình phương trong mẫu cao nhất.",
    ),
  ],
  [
    p(
      "A model gives a conditional fitted log revenue of 4, with nonzero log-error variance.",
      "Mô hình dự đoán log doanh thu có điều kiện bằng 4, với phương sai sai số log khác 0.",
    ),
    p(
      "The exponentiated prediction is on the geometric scale.",
      "Giá trị sau khi lấy hàm mũ nằm trên thang trung bình nhân.",
    ),
    p(
      "Account for the distribution of the log error if the target is original-scale arithmetic mean revenue.",
      "Tính đến phân phối sai số log nếu mục tiêu là doanh thu trung bình cộng trên thang gốc.",
    ),
    p(
      "Exp(4) equals arithmetic mean revenue regardless of the log error.",
      "Exp(4) bằng doanh thu trung bình cộng bất kể sai số log thế nào.",
    ),
    p(
      "Treat the arithmetic and geometric means as interchangeable positive outcomes.",
      "Coi trung bình cộng và trung bình nhân có thể dùng thay nhau vì kết quả dương.",
    ),
  ],
  [
    p(
      "Log errors have different spreads for two formats; the report proposes one common correction for arithmetic mean revenue.",
      "Sai số log có độ phân tán khác nhau giữa hai loại cửa hàng; báo cáo đề xuất dùng chung một hệ số hiệu chỉnh cho doanh thu trung bình cộng.",
    ),
    p(
      "The retransformation factor can differ across formats.",
      "Hệ số chuyển về thang gốc có thể khác giữa hai loại cửa hàng.",
    ),
    p(
      "Validate the chosen original-scale prediction separately on the relevant groups.",
      "Đánh giá cách dự đoán trên thang gốc riêng theo các nhóm liên quan.",
    ),
    p(
      "Zero mean log errors guarantee one universal factor.",
      "Trung bình sai số log bằng 0 bảo đảm có một hệ số chung cho mọi nhóm.",
    ),
    p(
      "Validate only on the fitted log scale to prove accuracy in original currency units.",
      "Chỉ đánh giá trên thang log để chứng minh dự đoán chính xác theo đơn vị tiền gốc.",
    ),
  ],
  [
    p(
      "A planning team compares level-model R-squared with log-model R-squared to choose a currency forecast.",
      "Nhóm lập kế hoạch so R bình phương của mô hình mức và mô hình log để chọn dự báo theo đơn vị tiền.",
    ),
    p(
      "The two fit scores describe errors on different outcome scales.",
      "Hai chỉ số độ khớp mô tả sai lệch trên hai thang đo Y khác nhau.",
    ),
    p(
      "Compare suitable forecasts on the same held-out rows and in the same original units.",
      "So các dự báo phù hợp trên cùng tập quan sát để riêng và theo cùng đơn vị gốc.",
    ),
    p(
      "The model with the larger R-squared necessarily predicts currency outcomes better.",
      "Mô hình có R bình phương cao hơn chắc chắn dự đoán tốt hơn theo đơn vị tiền.",
    ),
    p(
      "Compare squared errors before converting both sets of predictions to the decision scale.",
      "So sai lệch bình phương trước khi đưa cả hai bộ dự đoán về thang dùng để ra quyết định.",
    ),
  ],
  [
    p(
      "A wage model has an intercept and a weekend indicator, with no interactions.",
      "Mô hình tiền lương có hệ số chặn và biến chỉ báo cuối tuần, không có tương tác.",
    ),
    p(
      "The indicator coefficient is the fitted weekend minus non-weekend difference at fixed controls.",
      "Hệ số chỉ báo là chênh lệch dự đoán giữa cuối tuần và ngày thường khi giữ nguyên các biến kiểm soát.",
    ),
    p(
      "Name the zero group explicitly when reporting the contrast.",
      "Nêu rõ nhóm nhận giá trị 0 khi báo chênh lệch.",
    ),
    p(
      "The coefficient is a continuous rate of change for an additional weekend.",
      "Hệ số là tốc độ thay đổi liên tục khi thêm một ngày cuối tuần.",
    ),
    p(
      "Interpret the intercept as the weekend group even though the flag is zero otherwise.",
      "Diễn giải hệ số chặn cho nhóm cuối tuần dù cờ nhóm này nhận 1.",
    ),
  ],
  [
    p(
      "A model has an intercept and three indicators for three exhaustive, mutually exclusive sectors.",
      "Mô hình có hệ số chặn và ba biến chỉ báo của ba ngành không trùng nhau, bao quát mọi quan sát.",
    ),
    p(
      "The sum of the indicator columns duplicates the intercept.",
      "Tổng các cột chỉ báo trùng với cột hệ số chặn.",
    ),
    p(
      "When keeping the intercept, omit one sector indicator and identify the reference.",
      "Nếu giữ hệ số chặn, bỏ biến chỉ báo của một ngành và nêu đó là ngành chuẩn.",
    ),
    p(
      "A missing displayed coefficient proves one sector has no difference in outcome.",
      "Hệ số không hiện chứng minh một ngành không có chênh lệch kết quả.",
    ),
    p(
      "Add an identical fourth indicator to restore full rank.",
      "Thêm một biến chỉ báo giống hệt để khôi phục hạng đầy đủ.",
    ),
  ],
  [
    p(
      "Payment choices are wire, card and cash, encoded as 1, 2 and 3 in a numeric regressor.",
      "Ba hình thức chuyển khoản, thẻ và tiền mặt được mã hóa 1, 2 và 3 rồi dùng như biến số.",
    ),
    p(
      "The numeric slope imposes ordering and equal successive changes.",
      "Hệ số của biến số áp thứ tự và mức chênh lệch bằng nhau giữa các nhóm kế tiếp.",
    ),
    p(
      "Fit a factor with an explicit reference unless the ordering and spacing are justified.",
      "Dùng biến phân loại với nhóm chuẩn rõ ràng nếu không có căn cứ cho thứ tự và khoảng cách đó.",
    ),
    p(
      "Changing the arbitrary numbers never affects a numeric regression on the codes.",
      "Đổi các mã số tùy ý không bao giờ ảnh hưởng đến hồi quy coi mã là biến số.",
    ),
    p(
      "Add one to all codes to remove the implied ordering.",
      "Cộng một vào mọi mã để bỏ thứ tự bị áp đặt.",
    ),
  ],
  [
    p(
      "A model with no interactions has coefficients 5 for branch and 9 for partner, relative to direct.",
      "Mô hình không tương tác có hệ số 5 cho chi nhánh và 9 cho đối tác, so với kênh trực tiếp.",
    ),
    p(
      "Partner exceeds branch by four fitted outcome units at fixed controls.",
      "Kênh đối tác cao hơn chi nhánh bốn đơn vị Y dự đoán khi giữ nguyên các biến kiểm soát.",
    ),
    p(
      "Subtract the two coefficients or compare fitted values for the same control values.",
      "Trừ hai hệ số hoặc so các giá trị dự đoán khi các biến kiểm soát giống nhau.",
    ),
    p(
      "The partner–branch difference is 9 because partner is listed separately.",
      "Chênh lệch đối tác với chi nhánh bằng 9 vì hệ số đối tác được trình bày riêng.",
    ),
    p(
      "Change both the group and the controls in the comparison.",
      "Thay cả nhóm và biến kiểm soát khi so sánh.",
    ),
  ],
  [
    p(
      "The baseline for the same data and full factor model changes from weekday to weekend.",
      "Trên cùng dữ liệu và cùng mô hình phân loại đầy đủ, nhóm chuẩn đổi từ ngày thường sang cuối tuần.",
    ),
    p(
      "The displayed contrasts change but the fitted values do not.",
      "Chênh lệch hiển thị đổi, nhưng các giá trị dự đoán không đổi.",
    ),
    p(
      "Check both fits at identical predictor values, not just the intercepts.",
      "Đối chiếu hai dự đoán tại đúng cùng giá trị đầu vào, không chỉ so hệ số chặn.",
    ),
    p(
      "Releveling the complete factor adds independent information to the model.",
      "Đổi nhóm chuẩn của biến phân loại đầy đủ làm mô hình có thêm thông tin độc lập.",
    ),
    p(
      "Compare predictions for different groups and call the difference a coding error.",
      "So dự đoán ở hai nhóm khác nhau rồi gọi chênh lệch đó là lỗi mã hóa.",
    ),
  ],
  [
    p(
      "In a fitted equation 10 + 5X + 2D + 3XD, group one wants the fitted slope on X.",
      "Trong phương trình dự đoán 10 + 5X + 2D + 3XD, cần tìm hệ số góc của X cho nhóm 1.",
    ),
    p(
      "The group-one slope is 8, not the interaction coefficient 3.",
      "Hệ số góc của nhóm 1 bằng 8, không phải hệ số tương tác 3.",
    ),
    p(
      "Substitute D = 1 and collect terms multiplying X.",
      "Thay D = 1 rồi gộp các số hạng nhân với X.",
    ),
    p(
      "Group one's slope is 3 because D is included in the interaction.",
      "Hệ số góc của nhóm 1 bằng 3 vì có D trong biến tương tác.",
    ),
    p(
      "Read 2 as the extra slope because it multiplies D.",
      "Đọc 2 là phần tăng của hệ số góc vì nó nhân với D.",
    ),
  ],
  [
    p(
      "The model has group coefficient −2 and interaction coefficient 0.5 for the continuous input X.",
      "Mô hình có hệ số nhóm −2 và hệ số tương tác với biến liên tục X bằng 0,5.",
    ),
    p(
      "The conditional group gap is zero at X = 4 in the fitted equation.",
      "Trong phương trình dự đoán, chênh lệch nhóm bằng 0 tại X = 4.",
    ),
    p(
      "Check that X = 4 has support in both groups before giving it substantive meaning.",
      "Kiểm tra cả hai nhóm có dữ liệu phù hợp quanh X = 4 trước khi diễn giải thực tế.",
    ),
    p(
      "The fitted group gap is −2 at every value of X.",
      "Chênh lệch dự đoán giữa hai nhóm bằng −2 tại mọi mức X.",
    ),
    p(
      "Check the result by comparing the groups at different X values.",
      "Kiểm tra bằng cách so hai nhóm tại các mức X khác nhau.",
    ),
  ],
  [
    p(
      "A model replaces delivery distance X with X − 20 and keeps the same group interactions.",
      "Mô hình thay quãng đường X bằng X − 20 và giữ cùng cấu trúc tương tác nhóm.",
    ),
    p(
      "The displayed group coefficient now compares groups at 20 distance units.",
      "Hệ số nhóm trong bảng giờ so các nhóm tại quãng đường 20 đơn vị.",
    ),
    p(
      "Keep the same sample and check that predictions agree after the reparameterization.",
      "Giữ cùng mẫu và kiểm tra dự đoán khớp sau khi đổi cách biểu diễn tham số.",
    ),
    p(
      "Centering changes physical distances and must change the underlying fitted relationship.",
      "Đổi mốc làm đổi quãng đường thực nên chắc chắn đổi quan hệ dự đoán.",
    ),
    p(
      "Report the group coefficient as the gap at zero original distance.",
      "Báo hệ số nhóm là chênh lệch tại quãng đường gốc bằng 0.",
    ),
  ],
  [
    p(
      "No firms in the subsidy group have working capital near zero. The fitted model includes a subsidy–capital interaction.",
      "Không doanh nghiệp nào trong nhóm trợ cấp có vốn lưu động gần 0. Mô hình có tương tác giữa trợ cấp và vốn.",
    ),
    p(
      "The subsidy main coefficient is a modeled group gap at zero capital, which is poorly supported here.",
      "Hệ số riêng của trợ cấp là chênh lệch dự đoán giữa nhóm tại vốn bằng 0, nơi dữ liệu ở đây không đủ hỗ trợ.",
    ),
    p(
      "Report a contrast at a capital level plausibly observed in both groups.",
      "Báo chênh lệch tại mức vốn có dữ liệu phù hợp ở cả hai nhóm.",
    ),
    p(
      "The subsidy main coefficient is an average gap over all observed capital levels.",
      "Hệ số riêng của trợ cấp là chênh lệch trung bình trên mọi mức vốn quan sát.",
    ),
    p(
      "Use a contrast at the sample maximum even when only one group is observed there.",
      "Dùng chênh lệch tại mức cao nhất dù chỉ một nhóm được quan sát ở đó.",
    ),
  ],
  [
    p(
      "Group A has only one observed input value; group B has many. The model allows separate slopes.",
      "Nhóm A chỉ có một mức đầu vào được quan sát; nhóm B có nhiều mức. Mô hình cho phép hai hệ số góc riêng.",
    ),
    p(
      "There is no within-group input variation to estimate group A's separate slope.",
      "Không có biến thiên đầu vào trong nhóm A để ước lượng hệ số góc riêng của nhóm.",
    ),
    p(
      "Seek variation within group A or justify a model that does not estimate a separate slope there.",
      "Tìm thêm biến thiên trong nhóm A hoặc giải thích vì sao dùng mô hình không ước lượng hệ số riêng cho nhóm đó.",
    ),
    p(
      "Variation in group B alone identifies both separate slopes.",
      "Chỉ cần biến thiên trong nhóm B là xác định được cả hai hệ số riêng.",
    ),
    p(
      "Duplicate group A's only input value to create independent slope information.",
      "Lặp lại mức đầu vào duy nhất của nhóm A để tạo thông tin độc lập về hệ số góc.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("Level–log", "Mức–log"),
    p(
      "Raw Y change for a stated proportional X change",
      "Mức đổi Y theo đơn vị gốc khi X đổi theo một tỷ lệ đã nêu",
    ),
  ],
  [
    p("Log–level", "Log–mức"),
    p(
      "Fitted log Y change per one raw unit of X",
      "Mức đổi log Y dự đoán khi X tăng một đơn vị gốc",
    ),
  ],
  [
    p("Log–log", "Log–log"),
    p(
      "Slope interpreted as elasticity on the exponentiated outcome scale",
      "Hệ số góc được đọc là độ co giãn trên thang Y sau khi lấy hàm mũ",
    ),
  ],
  [
    p("Reference category", "Nhóm chuẩn"),
    p(
      "The category represented by all included category indicators equal to zero",
      "Nhóm có tất cả biến chỉ báo được đưa vào mô hình bằng 0",
    ),
  ],
  [
    p(
      "Continuous-by-group interaction coefficient",
      "Hệ số tương tác giữa biến liên tục và nhóm",
    ),
    p(
      "Difference between the two groups' fitted slopes",
      "Chênh lệch giữa hai hệ số góc dự đoán của hai nhóm",
    ),
  ],
  [
    p(
      "Exponentiated fitted conditional mean log outcome",
      "Hàm mũ của trung bình có điều kiện ước lượng trên thang log",
    ),
    p(
      "Conditional geometric mean under the fitted log specification",
      "Trung bình nhân có điều kiện theo đặc tả log đã ước lượng",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "Valid zero outcomes occur in a proposed log regression.",
      "Có kết quả bằng 0 hợp lệ trong mô hình dự kiến dùng log.",
    ),
    p(
      "Document the positive domain and choose a treatment consistent with the target population.",
      "Ghi rõ miền dương và chọn cách xử lý phù hợp với tổng thể cần nghiên cứu.",
    ),
  ],
  [
    p(
      "The target is expected revenue in original money units.",
      "Mục tiêu là doanh thu kỳ vọng theo đơn vị tiền gốc.",
    ),
    p(
      "Validate mean predictions on the original scale rather than using exp of the log fit mechanically.",
      "Đánh giá dự báo trung bình trên thang gốc, không chỉ lấy hàm mũ của dự báo log theo máy móc.",
    ),
  ],
  [
    p(
      "An intercept and all group indicators appear together.",
      "Hệ số chặn và mọi biến chỉ báo nhóm cùng xuất hiện.",
    ),
    p(
      "Choose one reference category and omit its indicator.",
      "Chọn một nhóm chuẩn rồi bỏ biến chỉ báo của nhóm đó.",
    ),
  ],
  [
    p(
      "A factor was releveled and the coefficient labels changed.",
      "Đã đổi nhóm chuẩn và tên hệ số trong bảng thay đổi.",
    ),
    p(
      "Verify predictions on the same inputs before inferring a model change.",
      "Đối chiếu dự đoán trên cùng đầu vào trước khi cho rằng mô hình đã đổi.",
    ),
  ],
  [
    p(
      "A group-zero contrast is evaluated at a continuous input value far from observed data.",
      "Chênh lệch so với nhóm chuẩn được tính tại một mức đầu vào liên tục rất xa dữ liệu.",
    ),
    p(
      "Pick a meaningful common-support value and compute the fitted contrast there.",
      "Chọn mức có ý nghĩa nằm trong phạm vi dữ liệu của cả hai nhóm rồi tính chênh lệch tại đó.",
    ),
  ],
  [
    p(
      "An elasticity is applied to a large finite input change.",
      "Dùng độ co giãn cho một thay đổi hữu hạn và lớn của đầu vào.",
    ),
    p(
      "Use the exact ratio implied by the fitted logarithmic equation.",
      "Dùng tỷ số chính xác suy từ phương trình log đã ước lượng.",
    ),
  ],
];

export function functionalFormsPool() {
  return interpretationPool("econometrics-forms", cases, match, diagnose);
}

export function functionalFormsReview() {
  return sectionReview(functionalFormsPool());
}
