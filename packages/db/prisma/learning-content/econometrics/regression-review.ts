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
      "A fitted slope of −4 uses weekly demand in units and price in thousands of đồng.",
      "Hệ số góc ước lượng là −4; lượng cầu theo tuần tính bằng sản phẩm, giá tính bằng nghìn đồng.",
    ),
    p(
      "The model predicts four fewer units of weekly demand per additional thousand đồng.",
      "Giá cao hơn một nghìn đồng đi kèm lượng cầu dự đoán thấp hơn bốn sản phẩm mỗi tuần.",
    ),
    p(
      "Report the association with units and the range of prices observed.",
      "Báo mối liên hệ, đơn vị và khoảng giá đã quan sát.",
    ),
    p(
      "The model predicts a 4% drop per additional đồng.",
      "Mô hình dự đoán lượng cầu giảm 4% khi giá tăng một đồng.",
    ),
    p(
      "Report the slope without the scale of the price variable.",
      "Báo hệ số mà không nêu thang đo của biến giá.",
    ),
  ],
  [
    p(
      "A model's intercept is 41, but every recorded store opened at least six days.",
      "Hệ số chặn bằng 41 nhưng mọi cửa hàng trong mẫu mở ít nhất sáu ngày.",
    ),
    p(
      "The intercept is the fitted outcome at zero days, outside the observed range.",
      "Hệ số chặn là dự đoán tại 0 ngày, nằm ngoài khoảng đã quan sát.",
    ),
    p(
      "Check observations near zero before making a claim about closed stores.",
      "Cần dữ liệu gần 0 ngày trước khi đưa ra nhận định về cửa hàng không mở cửa.",
    ),
    p(
      "The sample shows that closed stores generate 41 units.",
      "Mẫu cho thấy cửa hàng không mở cửa tạo ra 41 đơn vị.",
    ),
    p(
      "Use the sample minimum as if it were zero.",
      "Coi giá trị nhỏ nhất trong mẫu là 0.",
    ),
  ],
  [
    p(
      "An estimated output is 30 crates, but the farm delivered 26.",
      "Mô hình dự đoán 30 thùng, nhưng trang trại giao 26 thùng.",
    ),
    p(
      "The fitted residual is −4 crates; the model predicted too high.",
      "Phần dư là −4 thùng; mô hình dự đoán cao hơn thực tế.",
    ),
    p(
      "Use observed minus fitted to check the sign and report crates.",
      "Lấy số quan sát trừ số dự đoán để kiểm dấu và ghi đơn vị thùng.",
    ),
    p("The fitted residual is +4 crates.", "Phần dư là +4 thùng."),
    p(
      "Subtract the outcome from the fitted value to report the residual.",
      "Lấy số dự đoán trừ số quan sát để báo phần dư.",
    ),
  ],
  [
    p(
      "A candidate line has residuals +6 and −6; another has residuals +2 and −2.",
      "Một đường đang xét có phần dư +6 và −6; đường kia có phần dư +2 và −2.",
    ),
    p(
      "The second line has the smaller sum of squared residuals for those two observations.",
      "Với hai quan sát đó, đường thứ hai có tổng bình phương phần dư nhỏ hơn.",
    ),
    p(
      "Compare squared residuals across every fitted observation before choosing a line.",
      "So tổng bình phương phần dư trên tất cả quan sát trước khi chọn đường.",
    ),
    p(
      "The two lines tie because the signed residual sums are both zero.",
      "Hai đường ngang nhau vì tổng phần dư có dấu đều bằng 0.",
    ),
    p(
      "Let positive and negative residuals cancel in the fitting criterion.",
      "Để phần dư dương và âm triệt tiêu nhau trong tiêu chí chọn đường.",
    ),
  ],
  [
    p(
      "A sample records identical transport distances but different fares.",
      "Mẫu ghi nhận các chuyến đi cùng quãng đường nhưng giá vé khác nhau.",
    ),
    p(
      "The sample cannot identify a unique slope for fare on distance.",
      "Mẫu không xác định được một hệ số góc duy nhất của giá vé theo quãng đường.",
    ),
    p(
      "Obtain observations at different distances using the same fare units.",
      "Thu thập chuyến đi ở nhiều quãng đường, dùng cùng đơn vị giá vé.",
    ),
    p(
      "A higher fare variance is enough to identify the distance slope.",
      "Chỉ cần phương sai giá vé lớn hơn là xác định được hệ số góc.",
    ),
    p(
      "Add more fares at the same distance to create distance variation.",
      "Thêm giá vé ở đúng quãng đường cũ để tạo biến thiên về quãng đường.",
    ),
  ],
  [
    p(
      "A regression with an intercept has average observed input 4 and average observed output 18.",
      "Hồi quy có hệ số chặn; đầu vào quan sát trung bình là 4 và kết quả quan sát trung bình là 18.",
    ),
    p("The OLS line passes through (4, 18).", "Đường OLS đi qua điểm (4; 18)."),
    p(
      "Use the fitted slope and intercept to verify that the fitted outcome at input 4 is 18.",
      "Dùng hệ số góc và hệ số chặn đã ước lượng để kiểm tra dự đoán tại đầu vào 4 bằng 18.",
    ),
    p("The intercept must be 18.", "Hệ số chặn chắc chắn bằng 18."),
    p(
      "Check the property using the largest input instead of the mean input.",
      "Dùng đầu vào lớn nhất thay cho đầu vào trung bình để kiểm tra tính chất này.",
    ),
  ],
  [
    p(
      "Monthly output is recoded from thousands of units to units; the same model is refit on the same rows.",
      "Sản lượng tháng đổi từ nghìn sản phẩm sang sản phẩm; mô hình được ước lượng lại trên đúng các dòng cũ.",
    ),
    p(
      "Both fitted outputs and residuals are multiplied by 1,000.",
      "Giá trị dự đoán và phần dư đều nhân 1.000.",
    ),
    p(
      "Check that R-squared is unchanged because the two sums of squares scale together.",
      "Kiểm tra R bình phương không đổi vì hai tổng bình phương đổi theo cùng tỷ lệ.",
    ),
    p(
      "The refit has 1,000 times higher R-squared.",
      "R bình phương của mô hình mới cao gấp 1.000 lần.",
    ),
    p(
      "Compare residual magnitudes without converting them to the same unit.",
      "So độ lớn phần dư mà không quy về cùng đơn vị.",
    ),
  ],
  [
    p(
      "An in-sample R-squared of 0.86 comes from a regression with an intercept.",
      "Hồi quy có hệ số chặn cho R bình phương trong mẫu bằng 0,86.",
    ),
    p(
      "The fit removes 86% of squared error relative to predicting the sample mean.",
      "So với dự đoán bằng trung bình mẫu, đường hồi quy làm giảm 86% tổng bình phương sai lệch.",
    ),
    p(
      "Measure errors on held-out observations for a claim about prediction on new data.",
      "Đo sai số trên những quan sát để riêng nếu muốn kết luận về khả năng dự đoán dữ liệu mới.",
    ),
    p(
      "Exactly 86% of future outputs will be predicted correctly.",
      "Chắc chắn dự đoán đúng 86% kết quả trong tương lai.",
    ),
    p(
      "Use the same fitted rows as independent validation evidence.",
      "Dùng chính các dòng đã ước lượng làm bằng chứng đánh giá độc lập.",
    ),
  ],
  [
    p(
      "Residuals are positive at low and high inputs but mostly negative in the middle.",
      "Phần dư dương ở đầu vào thấp và cao nhưng thường âm ở vùng giữa.",
    ),
    p(
      "The pattern suggests curvature that the straight line does not capture.",
      "Dạng phần dư gợi ý quan hệ cong mà đường thẳng chưa mô tả.",
    ),
    p(
      "Inspect a scatterplot and compare a plausible alternative on separate validation observations.",
      "Xem đồ thị phân tán rồi so mô hình hợp lý khác trên các quan sát dùng riêng để đánh giá.",
    ),
    p(
      "A line with an intercept rules out residual patterns.",
      "Có hệ số chặn thì phần dư không thể có quy luật.",
    ),
    p(
      "Remove all positive residuals before comparing fit.",
      "Loại mọi phần dư dương trước khi so độ khớp.",
    ),
  ],
  [
    p(
      "One data point is far from all other observations on the horizontal axis.",
      "Một điểm nằm rất xa các quan sát khác trên trục hoành.",
    ),
    p(
      "Its unusual predictor value can give it high leverage on the fitted line.",
      "Giá trị biến giải thích rất khác thường có thể khiến điểm này tác động mạnh đến vị trí đường hồi quy.",
    ),
    p(
      "Verify the record and report how conclusions change when comparing fits with and without it.",
      "Kiểm tra bản ghi, rồi báo kết luận thay đổi thế nào khi ước lượng có và không có điểm đó.",
    ),
    p(
      "A high-leverage point necessarily has the largest residual.",
      "Điểm có đòn bẩy cao chắc chắn có phần dư lớn nhất.",
    ),
    p(
      "Delete the record automatically without checking its source.",
      "Tự động xóa bản ghi mà không kiểm tra nguồn.",
    ),
  ],
  [
    p(
      "A study relates fuel use to payload but trucks on heavy routes are systematically older.",
      "Nghiên cứu liên hệ nhiên liệu tiêu thụ với tải trọng, nhưng xe trên các tuyến chở nặng thường cũ hơn.",
    ),
    p(
      "If age matters for fuel use, the payload slope can reflect both payload and vehicle age.",
      "Nếu tuổi xe ảnh hưởng đến nhiên liệu tiêu thụ, hệ số tải trọng có thể phản ánh cả tải trọng lẫn tuổi xe.",
    ),
    p(
      "Check how assignment to routes relates to age before interpreting the slope causally.",
      "Kiểm tra cách phân xe theo tuyến có liên quan đến tuổi xe không trước khi diễn giải nhân quả.",
    ),
    p(
      "Estimating the regression by OLS separates these influences automatically.",
      "Ước lượng OLS tự tách hai yếu tố này.",
    ),
    p(
      "Use a small p-value as proof that truck age does not confound the estimate.",
      "Dùng giá trị p nhỏ để chứng minh tuổi xe không gây nhiễu cho ước lượng.",
    ),
  ],
  [
    p(
      "Several price records come from the same store, and all its prices change after the same restocking decision.",
      "Nhiều mức giá đến từ cùng một cửa hàng và đồng thời đổi sau một quyết định nhập hàng.",
    ),
    p(
      "Those observations may share a disturbance and need not be independent.",
      "Các quan sát có thể chịu chung yếu tố ngoài mô hình nên không nhất thiết độc lập.",
    ),
    p(
      "Document the store grouping and use an uncertainty method appropriate to the design.",
      "Ghi rõ các nhóm cửa hàng và dùng cách tính độ bất định phù hợp với thiết kế.",
    ),
    p(
      "Different row numbers guarantee independent observations.",
      "Số thứ tự dòng khác nhau bảo đảm các quan sát độc lập.",
    ),
    p(
      "Treat every extra recorded price as a separate independent store.",
      "Coi mỗi mức giá ghi thêm là một cửa hàng độc lập khác.",
    ),
  ],
  [
    p(
      "A model's disturbances are wider at higher X, but assume their conditional mean remains zero and the sample is otherwise appropriate.",
      "Sai số của mô hình phân tán rộng hơn ở X cao, nhưng giả sử trung bình có điều kiện vẫn bằng 0 và cách lấy mẫu phù hợp.",
    ),
    p(
      "Unequal variance alone does not bias OLS under these conditions.",
      "Trong các điều kiện này, chỉ riêng phương sai thay đổi không làm OLS bị chệch.",
    ),
    p(
      "Revisit the standard errors instead of assuming the constant-variance formula applies.",
      "Xem lại cách tính sai số chuẩn thay vì mặc nhiên dùng công thức phương sai không đổi.",
    ),
    p(
      "The slope is necessarily biased just because the variance changes.",
      "Chỉ cần phương sai thay đổi thì hệ số góc chắc chắn bị chệch.",
    ),
    p(
      "Use constancy of the residual sum as a variance test.",
      "Dùng việc tổng phần dư không đổi để kiểm định phương sai.",
    ),
  ],
  [
    p(
      "A fitted slope is 0.6 with a conventional standard error of 0.4 and a residual standard error of 5.",
      "Hệ số góc ước lượng là 0,6, sai số chuẩn cổ điển của hệ số là 0,4 và sai số chuẩn của hồi quy là 5.",
    ),
    p(
      "The value 0.4 measures estimated sampling uncertainty for the slope.",
      "Mức 0,4 đo độ bất định ước tính của hệ số góc do lấy mẫu.",
    ),
    p(
      "Use 0.4 in the conventional slope interval calculation if its assumptions apply.",
      "Dùng 0,4 khi tính khoảng tin cậy cổ điển cho hệ số góc nếu các giả định phù hợp.",
    ),
    p(
      "The value 5 is the uncertainty term for the slope.",
      "Dùng mức 5 làm sai số chuẩn của hệ số góc.",
    ),
    p(
      "Replace the slope standard error with R-squared.",
      "Thay sai số chuẩn của hệ số bằng R bình phương.",
    ),
  ],
  [
    p(
      "A reported two-sided 95% slope interval is [0.2, 1.7] minutes per unit.",
      "Khoảng tin cậy hai phía 95% cho hệ số góc là [0,2; 1,7] phút trên mỗi đơn vị.",
    ),
    p(
      "The matching two-sided test rejects a zero slope at the 5% level.",
      "Kiểm định hai phía tương ứng bác bỏ hệ số góc bằng 0 ở mức 5%.",
    ),
    p(
      "Report the full interval and whether the values matter in the application.",
      "Báo cả khoảng và xem các mức này có ý nghĩa thực tiễn không.",
    ),
    p(
      "The interval shows that 95% of observed durations are between 0.2 and 1.7.",
      "Khoảng cho thấy 95% thời gian quan sát nằm từ 0,2 đến 1,7.",
    ),
    p(
      "Declare the association practically large from the rejection alone.",
      "Chỉ dựa vào việc bác bỏ để kết luận mối liên hệ đủ lớn trong thực tế.",
    ),
  ],
  [
    p(
      "A conventional 95% slope interval is [−2.1, 1.4] applications per hour.",
      "Khoảng tin cậy cổ điển 95% của hệ số góc là [−2,1; 1,4] hồ sơ mỗi giờ.",
    ),
    p(
      "The corresponding two-sided test does not reject a zero slope at the 5% level.",
      "Kiểm định hai phía tương ứng không bác bỏ hệ số góc bằng 0 ở mức 5%.",
    ),
    p(
      "Keep the range visible when discussing substantively negative or positive values.",
      "Giữ cả khoảng khi thảo luận những giá trị âm hoặc dương có ý nghĩa thực tiễn.",
    ),
    p(
      "The estimated association is necessarily exactly zero.",
      "Mối liên hệ ước lượng chắc chắn bằng đúng 0.",
    ),
    p(
      "Report only that the null is not rejected and suppress the endpoints.",
      "Chỉ báo không bác bỏ giả thuyết không rồi bỏ hai đầu mút.",
    ),
  ],
  [
    p(
      "Two models use the same outcome units. One has a residual standard error of 3 after excluding difficult records; the other has 4 on the full sample.",
      "Hai mô hình dùng cùng đơn vị kết quả. Một mô hình có sai số chuẩn hồi quy bằng 3 sau khi loại các hồ sơ khó; mô hình kia có mức 4 trên toàn bộ mẫu.",
    ),
    p(
      "The difference in residual scales combines model and sample differences.",
      "Chênh lệch độ lớn phần dư phản ánh cả khác biệt về mô hình lẫn về tập quan sát.",
    ),
    p(
      "Compare the models on identical eligible records and document exclusions.",
      "So sánh mô hình trên cùng những hồ sơ đủ điều kiện và giải thích phần đã loại.",
    ),
    p(
      "The first model necessarily predicts better for all eligible records.",
      "Mô hình thứ nhất chắc chắn dự đoán tốt hơn trên mọi hồ sơ đủ điều kiện.",
    ),
    p(
      "Exclude a different difficult group for each model to equalize sample size.",
      "Loại một nhóm khó khác nhau ở mỗi mô hình để có cùng số dòng.",
    ),
  ],
  [
    p(
      "A fitted line uses spending measured from 20 to 60; a report predicts at spending 150.",
      "Đường hồi quy dùng dữ liệu chi tiêu từ 20 đến 60; báo cáo đưa ra dự đoán ở mức 150.",
    ),
    p(
      "The report extrapolates well beyond the observed predictor range.",
      "Báo cáo ngoại suy xa ngoài khoảng biến giải thích đã quan sát.",
    ),
    p(
      "Find data near 150 or state that the fitted relationship there is unverified.",
      "Tìm dữ liệu gần 150 hoặc nêu rằng quan hệ ước lượng tại đó chưa được kiểm chứng.",
    ),
    p(
      "Interpolation and extrapolation require the same evidence here.",
      "Nội suy và ngoại suy ở đây đòi hỏi bằng chứng như nhau.",
    ),
    p(
      "Use the large in-sample R-squared as evidence that extrapolation is reliable.",
      "Dùng R bình phương cao trong mẫu để khẳng định ngoại suy đáng tin.",
    ),
  ],
  [
    p(
      "The classical linear model holds except that errors are skewed. A colleague claims OLS is no longer BLUE solely for that reason.",
      "Mô hình tuyến tính cổ điển thỏa các điều kiện Gauss–Markov nhưng sai số bị lệch. Một đồng nghiệp nói chỉ vì thế mà OLS không còn là ước lượng tuyến tính không chệch tốt nhất.",
    ),
    p(
      "Normality is not a requirement for the Gauss–Markov conclusion.",
      "Tính chuẩn không phải điều kiện của kết quả Gauss–Markov.",
    ),
    p(
      "Distinguish efficiency among linear unbiased estimators from exact small-sample t inference.",
      "Phân biệt hiệu quả trong lớp ước lượng tuyến tính không chệch với suy diễn t chính xác trong mẫu nhỏ.",
    ),
    p(
      "Gauss–Markov requires every disturbance to be normally distributed.",
      "Gauss–Markov đòi hỏi sai số phải có phân phối chuẩn.",
    ),
    p(
      "Use a normal-looking residual plot to establish exogeneity.",
      "Dùng đồ thị phần dư trông gần chuẩn để khẳng định tính ngoại sinh.",
    ),
  ],
  [
    p(
      "For a line with an intercept, output is constant in every observation but X varies.",
      "Đường hồi quy có hệ số chặn; kết quả Y bằng nhau ở mọi quan sát nhưng X thay đổi.",
    ),
    p(
      "A horizontal fitted line is possible, but ordinary centered R-squared is undefined.",
      "Có thể khớp một đường nằm ngang, nhưng R bình phương theo độ lệch quanh trung bình không xác định.",
    ),
    p(
      "Check the total sum of squares and report the absence of observed outcome variation.",
      "Kiểm tra tổng bình phương độ lệch quanh trung bình và báo rằng Y không biến thiên trong mẫu.",
    ),
    p(
      "R-squared must be one because the fitted line hits every point.",
      "R bình phương chắc chắn bằng một vì đường đi qua mọi điểm.",
    ),
    p(
      "Divide zero residual variation by zero total variation and report it as evidence of excellent prediction.",
      "Lấy biến động phần dư bằng 0 chia biến động tổng bằng 0 rồi dùng kết quả để kết luận dự đoán rất tốt.",
    ),
  ],
];

const fitCards: readonly Pair[] = [
  [
    p("Fitted value", "Giá trị dự đoán"),
    p(
      "Outcome read from the estimated line at a stated X",
      "Giá trị Y đọc từ đường ước lượng tại một X xác định",
    ),
  ],
  [
    p("Fitted residual", "Phần dư"),
    p(
      "Observed outcome minus its fitted value",
      "Lấy kết quả quan sát trừ giá trị dự đoán",
    ),
  ],
  [
    p("Population disturbance", "Sai số tổng thể"),
    p(
      "Outcome minus the unknown population line at that X",
      "Lấy kết quả trừ giá trị trên đường tổng thể chưa biết tại X đó",
    ),
  ],
  [
    p("Fitted slope", "Hệ số góc ước lượng"),
    p(
      "Change in fitted Y per one-unit increase in X",
      "Mức đổi của Y dự đoán khi X tăng một đơn vị",
    ),
  ],
  [
    p("Centered R-squared", "R bình phương dùng độ lệch quanh trung bình"),
    p(
      "Proportional reduction in squared error against the mean-only baseline",
      "Tỷ lệ giảm của tổng bình phương sai lệch so với mốc dự đoán bằng trung bình",
    ),
  ],
  [
    p("Slope standard error", "Sai số chuẩn của hệ số góc"),
    p(
      "Estimated sampling spread of the slope estimator",
      "Độ phân tán ước tính của hệ số góc qua các mẫu lặp",
    ),
  ],
];
const diagnosisCards: readonly Pair[] = [
  [
    p("Input is constant across all rows.", "Đầu vào bằng nhau ở mọi dòng."),
    p(
      "Collect observations at more than one input level.",
      "Thu thập quan sát tại nhiều mức đầu vào.",
    ),
  ],
  [
    p(
      "The fitted input–output plot curves systematically.",
      "Đồ thị đầu vào và kết quả có dạng cong rõ rệt.",
    ),
    p(
      "Check a substantively plausible nonlinear mean specification.",
      "Kiểm tra dạng hàm phi tuyến có căn cứ cho trung bình có điều kiện.",
    ),
  ],
  [
    p(
      "Residual spread fans out even around a sensible mean line.",
      "Phần dư xòe rộng dù đường trung bình có vẻ phù hợp.",
    ),
    p(
      "Inspect the variance assumption and revise the standard errors if needed.",
      "Kiểm tra giả định phương sai và điều chỉnh sai số chuẩn nếu cần.",
    ),
  ],
  [
    p(
      "Observations from each firm share a shock.",
      "Các quan sát của cùng doanh nghiệp chịu chung một cú sốc.",
    ),
    p(
      "Account for the group structure when estimating uncertainty.",
      "Tính đến cấu trúc nhóm khi ước lượng độ bất định.",
    ),
  ],
  [
    p(
      "The target is outside the range of recorded X.",
      "Điểm cần dự đoán nằm ngoài khoảng X đã quan sát.",
    ),
    p(
      "Obtain suitable data near the target before relying on the extrapolation.",
      "Tìm dữ liệu phù hợp gần điểm dự đoán trước khi tin vào kết quả ngoại suy.",
    ),
  ],
  [
    p(
      "Input assignment also tracks an omitted cause of Y.",
      "Cách phân bổ đầu vào liên quan đến một nguyên nhân của Y nhưng nguyên nhân đó bị bỏ sót.",
    ),
    p(
      "Review the research design before making an effect claim.",
      "Xem lại thiết kế nghiên cứu trước khi kết luận về tác động.",
    ),
  ],
];

export function simpleRegressionPool() {
  return interpretationPool(
    "econometrics-ols",
    cases,
    fitCards,
    diagnosisCards,
  );
}

export function simpleRegressionReview() {
  return sectionReview(simpleRegressionPool());
}
