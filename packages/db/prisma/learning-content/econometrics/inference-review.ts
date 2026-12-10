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
      "A regulator asks whether a coefficient differs from 1, but the printed p-value tests it against zero.",
      "Cơ quan quản lý hỏi hệ số có khác 1 không, nhưng giá trị p trong bảng dùng giả thuyết hệ số bằng 0.",
    ),
    p(
      "The printed test does not address the regulator's benchmark.",
      "Kiểm định trong bảng không trả lời câu hỏi về mốc cơ quan quản lý đặt ra.",
    ),
    p(
      "Subtract 1 from the fitted coefficient before dividing by its standard error.",
      "Lấy hệ số ước lượng trừ 1 rồi chia cho sai số chuẩn của hệ số.",
    ),
    p(
      "Any p-value for that coefficient answers the test against 1.",
      "Mọi giá trị p của hệ số này đều dùng được để kiểm định với mốc 1.",
    ),
    p(
      "Compare 1 with the residual standard error instead of the coefficient.",
      "So mốc 1 với sai số chuẩn của hồi quy thay vì xét hệ số.",
    ),
  ],
  [
    p(
      "Weekly demand was specified to be higher under the alternative before any results were seen.",
      "Trước khi xem kết quả, giả thuyết đối đã nêu lượng cầu theo tuần cao hơn.",
    ),
    p(
      "The prespecified alternative uses the upper tail of its t reference.",
      "Giả thuyết đối đã chọn dùng đuôi trên của phân phối t tham chiếu.",
    ),
    p(
      "Keep that direction even if the observed coefficient is negative.",
      "Giữ nguyên hướng đó kể cả khi hệ số quan sát được mang dấu âm.",
    ),
    p(
      "Use the lower tail whenever the fitted sign is negative.",
      "Dùng đuôi dưới mỗi khi hệ số ước lượng mang dấu âm.",
    ),
    p(
      "Choose whichever tail yields the smaller p-value after fitting.",
      "Sau khi ước lượng, chọn đuôi nào cho giá trị p nhỏ hơn.",
    ),
  ],
  [
    p(
      "A test returns p = 0.03 using a specified null and error model.",
      "Kiểm định cho p = 0,03 với giả thuyết không và mô hình sai số đã xác định.",
    ),
    p(
      "This is a tail probability for the statistic under the null and assumptions.",
      "Đây là xác suất ở phần đuôi của thống kê khi giả thuyết không và các giả định đúng.",
    ),
    p(
      "State the null, alternative, and significance level when reporting the decision.",
      "Khi báo quyết định, nêu giả thuyết không, giả thuyết đối và mức ý nghĩa.",
    ),
    p(
      "There is a 3% probability that the null hypothesis is true.",
      "Xác suất giả thuyết không đúng là 3%.",
    ),
    p(
      "Report only p and omit which population claim was tested.",
      "Chỉ báo p, không cho biết đã kiểm định nhận định nào về tổng thể.",
    ),
  ],
  [
    p(
      "A two-sided 95% confidence interval is [0.1, 0.4] deliveries per hour.",
      "Khoảng tin cậy hai phía 95% là [0,1; 0,4] lượt giao mỗi giờ.",
    ),
    p(
      "The corresponding two-sided 5% test rejects a zero coefficient.",
      "Kiểm định hai phía tương ứng ở mức 5% bác bỏ giả thuyết hệ số bằng 0.",
    ),
    p(
      "Check whether changes of those sizes matter in the application.",
      "Xem các mức thay đổi trong khoảng có đáng kể trong bài toán thực tế không.",
    ),
    p(
      "The interval gives the range covering 95% of individual delivery rates.",
      "Khoảng này chứa 95% tốc độ giao hàng của từng quan sát.",
    ),
    p(
      "Infer a large practical effect from rejecting zero alone.",
      "Chỉ dựa vào việc bác bỏ 0 để kết luận tác động thực tế lớn.",
    ),
  ],
  [
    p(
      "A 95% interval for a discount-response coefficient includes both zero and a practically large positive value.",
      "Khoảng tin cậy 95% của hệ số phản ứng với giảm giá chứa cả 0 và một giá trị dương lớn về mặt thực tiễn.",
    ),
    p(
      "The data and method do not reject zero, but they also do not rule out important effects.",
      "Theo dữ liệu và phương pháp đã dùng, chưa bác bỏ 0, nhưng cũng chưa loại trừ tác động đáng kể.",
    ),
    p(
      "Report the full interval and its units rather than labeling the effect absent.",
      "Báo cả khoảng và đơn vị thay vì nói không có tác động.",
    ),
    p(
      "The interval proves the effect is practically negligible.",
      "Khoảng này chứng minh tác động không đáng kể trong thực tế.",
    ),
    p(
      "Hide the positive endpoint because the null was not rejected.",
      "Bỏ đầu mút dương vì không bác bỏ giả thuyết không.",
    ),
  ],
  [
    p(
      "An outlet records a model residual standard error of 9 orders and coefficient standard error of 0.7 orders/hour.",
      "Một cửa hàng báo sai số chuẩn hồi quy là 9 đơn và sai số chuẩn của hệ số là 0,7 đơn/giờ.",
    ),
    p(
      "Only the second number measures sampling uncertainty for the hours coefficient.",
      "Chỉ số thứ hai đo độ bất định do lấy mẫu của hệ số số giờ.",
    ),
    p(
      "Use the coefficient's uncertainty and units in its confidence interval.",
      "Dùng độ bất định và đơn vị của chính hệ số đó trong khoảng tin cậy.",
    ),
    p(
      "Use 9 to standardize the fitted coefficient in its t test.",
      "Dùng số 9 để chuẩn hóa hệ số trong kiểm định t.",
    ),
    p(
      "Add both standard errors to get the uncertainty of the coefficient.",
      "Cộng hai sai số chuẩn để tính độ bất định của hệ số.",
    ),
  ],
  [
    p(
      "Two category effects are measured in minutes relative to the same reference, and the question is whether they are equal.",
      "Hai hệ số nhóm đều tính bằng phút so với cùng nhóm chuẩn; câu hỏi là hai hệ số có bằng nhau không.",
    ),
    p(
      "The null imposes one restriction on the difference between the effects.",
      "Giả thuyết không áp một ràng buộc lên chênh lệch giữa hai hệ số.",
    ),
    p(
      "Compute the contrast with both variances and their covariance.",
      "Tính chênh lệch và tính độ bất định từ hai phương sai cùng hiệp phương sai.",
    ),
    p(
      "A comparison involving two coefficients always imposes two restrictions.",
      "Cứ có hai hệ số trong phép so sánh thì luôn có hai ràng buộc.",
    ),
    p(
      "Decide equality solely from whether separate 95% intervals overlap.",
      "Chỉ xem hai khoảng tin cậy 95% riêng có chồng lên nhau không để kết luận bằng nhau.",
    ),
  ],
  [
    p(
      "The estimated covariance between two comparable coefficients is positive.",
      "Hiệp phương sai ước tính giữa hai hệ số có thể so sánh là dương.",
    ),
    p(
      "Their difference has lower estimated variance than the sum of their individual variances.",
      "Phương sai ước tính của chênh lệch nhỏ hơn tổng hai phương sai riêng.",
    ),
    p(
      "Subtract twice the covariance when forming the contrast variance.",
      "Trừ hai lần hiệp phương sai khi tính phương sai của chênh lệch.",
    ),
    p(
      "Add twice the covariance for the variance of the difference.",
      "Cộng hai lần hiệp phương sai khi tính phương sai của chênh lệch.",
    ),
    p(
      "Drop the covariance because the coefficients have the same units.",
      "Bỏ hiệp phương sai vì các hệ số có cùng đơn vị.",
    ),
  ],
  [
    p(
      "A team proposes testing whether two slopes, reported per hour and per minute, have the same numeric value.",
      "Nhóm phân tích muốn kiểm định hai hệ số có cùng giá trị số, dù một hệ số tính theo giờ, một hệ số tính theo phút.",
    ),
    p(
      "A numeric equality is not a meaningful equal-effect claim at those scales.",
      "Bằng nhau về số chưa phải là bằng nhau về ảnh hưởng khi hai thang đo khác nhau.",
    ),
    p(
      "Express the two increments on a common substantive scale before defining the contrast.",
      "Quy hai mức thay đổi về cùng thang có ý nghĩa rồi mới xác định phép so sánh.",
    ),
    p(
      "A hypothesis comparing regression slopes is invariant to all predictor unit changes.",
      "Giả thuyết so sánh hệ số hồi quy không đổi với mọi phép đổi đơn vị biến giải thích.",
    ),
    p(
      "Subtract the coefficients directly without unit conversion.",
      "Trừ hai hệ số trực tiếp mà không đổi đơn vị.",
    ),
  ],
  [
    p(
      "An unrestricted model contains four coefficients including the intercept; 30 rows enter both nested fits.",
      "Mô hình không ràng buộc có bốn hệ số kể cả hệ số chặn; cả hai mô hình lồng nhau dùng 30 dòng.",
    ),
    p(
      "The classical F denominator has 26 degrees of freedom.",
      "Bậc tự do phía mẫu của F cổ điển là 26.",
    ),
    p(
      "Count the independent restrictions separately for the numerator degrees of freedom.",
      "Đếm riêng các ràng buộc độc lập để xác định bậc tự do phía tử.",
    ),
    p(
      "The denominator degrees of freedom equal the number of restrictions.",
      "Bậc tự do phía mẫu bằng số ràng buộc.",
    ),
    p(
      "Subtract only the restricted model's coefficient count from 30.",
      "Lấy 30 trừ số hệ số của mô hình có ràng buộc.",
    ),
  ],
  [
    p(
      "A restricted fit leaves more squared error than an unrestricted fit of the same rows.",
      "Mô hình có ràng buộc có tổng bình phương phần dư lớn hơn mô hình không ràng buộc trên cùng các dòng.",
    ),
    p(
      "That increase is the loss of fit from imposing the restrictions.",
      "Phần tăng là mức mất độ khớp do áp ràng buộc.",
    ),
    p(
      "Scale the increase by the restriction count and the unrestricted residual variance estimate.",
      "Chia mức tăng theo số ràng buộc rồi so với phương sai sai số ước tính của mô hình không ràng buộc.",
    ),
    p(
      "Use unrestricted minus restricted squared errors to construct a negative F statistic.",
      "Lấy tổng bình phương phần dư không ràng buộc trừ phần có ràng buộc để tạo thống kê F âm.",
    ),
    p(
      "Use the restricted residual variance as the denominator without checking the formula.",
      "Dùng phương sai phần dư của mô hình có ràng buộc làm mẫu số mà không kiểm công thức.",
    ),
  ],
  [
    p(
      "The joint null says the delivery and weekend coefficients are both zero; the test rejects.",
      "Giả thuyết chung cho rằng hệ số giao hàng và hệ số cuối tuần đều bằng 0; kiểm định bác bỏ.",
    ),
    p(
      "The evidence is against the two zero restrictions taken together.",
      "Có bằng chứng chống lại hai ràng buộc bằng 0 khi xét chung.",
    ),
    p(
      "Use separately specified inference to discuss individual coefficients.",
      "Dùng suy diễn riêng phù hợp nếu muốn nhận xét từng hệ số.",
    ),
    p(
      "The F result proves the weekend and delivery coefficients are each nonzero.",
      "Kết quả F chứng minh riêng từng hệ số cuối tuần và giao hàng đều khác 0.",
    ),
    p(
      "Attribute the rejection to whichever estimate has the larger absolute value.",
      "Quy kết quả bác bỏ cho hệ số nào có trị tuyệt đối lớn hơn.",
    ),
  ],
  [
    p(
      "A joint test is replaced by rejecting whenever either of two separate ordinary 5% tests rejects.",
      "Thay kiểm định chung bằng quy tắc bác bỏ khi ít nhất một trong hai kiểm định riêng mức 5% bác bỏ.",
    ),
    p(
      "The replacement does not in general preserve the 5% joint rejection rule.",
      "Quy tắc thay thế nói chung không giữ được mức bác bỏ chung 5%.",
    ),
    p(
      "Use a joint test accounting for the covariance and the restrictions.",
      "Dùng kiểm định chung có tính đến hiệp phương sai và các ràng buộc.",
    ),
    p(
      "Two tests at 5% always produce a combined 5% test.",
      "Hai kiểm định mức 5% luôn hợp thành một kiểm định chung mức 5%.",
    ),
    p(
      "Ignore the covariance on the grounds that there are only two tests.",
      "Bỏ hiệp phương sai vì chỉ có hai kiểm định.",
    ),
  ],
  [
    p(
      "The classical t and F calculations use one restriction, the same variance estimate and the same fit.",
      "Hai phép tính t và F cổ điển dùng một ràng buộc, cùng ước lượng phương sai và cùng mô hình.",
    ),
    p(
      "The F statistic equals t squared.",
      "Thống kê F bằng bình phương thống kê t.",
    ),
    p(
      "Compare the F decision to the two-sided t decision.",
      "Đối chiếu quyết định của F với kiểm định t hai phía.",
    ),
    p(
      "A negative t produces a negative F with the same absolute magnitude.",
      "t âm cho F âm với cùng độ lớn tuyệt đối.",
    ),
    p(
      "Use the sign of F to infer the sign of the coefficient estimate.",
      "Dùng dấu của F để suy dấu của hệ số ước lượng.",
    ),
  ],
  [
    p(
      "The restricted model used a row the unrestricted model dropped because of a missing control.",
      "Mô hình có ràng buộc dùng một dòng mà mô hình đầy đủ bỏ vì thiếu biến kiểm soát.",
    ),
    p(
      "The reported residual sums of squares are not comparable for the classical nested F test.",
      "Không thể dùng trực tiếp hai tổng bình phương phần dư đó trong kiểm định F lồng nhau cổ điển.",
    ),
    p(
      "Refit both models on identical rows before forming the statistic.",
      "Ước lượng lại cả hai mô hình trên đúng cùng tập quan sát trước khi tính thống kê.",
    ),
    p(
      "Different estimation rows are harmless if the dependent variable has the same name.",
      "Khác tập quan sát không đáng ngại nếu tên biến phụ thuộc giống nhau.",
    ),
    p(
      "Use the smaller model's larger row count for both degrees of freedom calculations.",
      "Dùng số dòng lớn hơn của mô hình ít biến để tính cả hai bậc tự do.",
    ),
  ],
  [
    p(
      "A team fits two models on a common sample, but neither is a restriction of the other.",
      "Nhóm ước lượng hai mô hình trên cùng mẫu, nhưng không mô hình nào là trường hợp áp ràng buộc của mô hình kia.",
    ),
    p(
      "The usual nested F comparison does not apply.",
      "Không áp dụng phép so sánh F thông thường cho mô hình lồng nhau.",
    ),
    p(
      "Express the intended null as restrictions on a shared unrestricted specification or use another justified approach.",
      "Biểu diễn giả thuyết không bằng các ràng buộc trên một đặc tả đầy đủ chung hoặc dùng cách khác có căn cứ.",
    ),
    p(
      "A common sample is the only condition for the nested F formula.",
      "Dùng cùng mẫu là điều kiện duy nhất của công thức F lồng nhau.",
    ),
    p(
      "Treat the model with more coefficients as automatically nesting the other.",
      "Mặc nhiên coi mô hình nhiều hệ số hơn bao hàm mô hình kia.",
    ),
  ],
  [
    p(
      "A study states two algebraically redundant equations as its null restrictions.",
      "Nghiên cứu nêu hai phương trình ràng buộc nhưng một phương trình thừa về mặt đại số.",
    ),
    p(
      "The number of independent restrictions is smaller than the number of written equations.",
      "Số ràng buộc độc lập nhỏ hơn số phương trình đã viết.",
    ),
    p(
      "Check the restriction matrix rank before choosing the reference degrees of freedom.",
      "Kiểm tra hạng ma trận ràng buộc trước khi chọn bậc tự do tham chiếu.",
    ),
    p(
      "Every written restriction always adds one numerator degree of freedom.",
      "Mỗi ràng buộc viết ra luôn thêm một bậc tự do phía tử.",
    ),
    p(
      "Duplicate one restriction again to increase the evidence against the null.",
      "Lặp lại thêm một ràng buộc để tăng bằng chứng chống giả thuyết không.",
    ),
  ],
  [
    p(
      "Residual variation is larger for large firms, and the analyst plans a large-sample Wald test.",
      "Phần dư của doanh nghiệp lớn phân tán rộng hơn; chuyên viên dự định dùng kiểm định Wald mẫu lớn.",
    ),
    p(
      "A large sample does not justify a constant-variance covariance estimator.",
      "Cỡ mẫu lớn không biện minh cho ước lượng hiệp phương sai dựa trên phương sai không đổi.",
    ),
    p(
      "Use an appropriate consistent covariance estimate for the Wald restrictions.",
      "Dùng ước lượng hiệp phương sai nhất quán, phù hợp với các ràng buộc Wald.",
    ),
    p(
      "Once the sample is large, all covariance estimates yield the same inference.",
      "Khi mẫu lớn, mọi cách ước lượng hiệp phương sai đều cho suy diễn như nhau.",
    ),
    p(
      "Compare the large-sample statistic to a normal distribution regardless of the number of restrictions.",
      "So thống kê mẫu lớn với phân phối chuẩn bất kể có bao nhiêu ràng buộc.",
    ),
  ],
  [
    p(
      "The regression pools many invoices from each customer, and errors can share a customer shock.",
      "Hồi quy gộp nhiều hóa đơn của mỗi khách hàng; sai số có thể chịu chung một cú sốc theo khách.",
    ),
    p(
      "A large row count does not remove dependence between invoices.",
      "Nhiều dòng không làm mất sự phụ thuộc giữa các hóa đơn.",
    ),
    p(
      "Choose a covariance approach that accounts for within-customer dependence.",
      "Chọn cách ước lượng hiệp phương sai có tính đến phụ thuộc trong cùng khách hàng.",
    ),
    p(
      "Row-level independence follows from having many invoices.",
      "Có nhiều hóa đơn đồng nghĩa với các dòng độc lập.",
    ),
    p(
      "Treat each invoice as a separate customer to increase degrees of freedom.",
      "Coi mỗi hóa đơn là một khách hàng riêng để tăng bậc tự do.",
    ),
  ],
  [
    p(
      "More observations narrow an interval, but the same omitted cause still tracks the regressor.",
      "Thêm quan sát làm khoảng hẹp hơn, nhưng nguyên nhân bị bỏ sót vẫn biến thiên theo biến giải thích.",
    ),
    p(
      "The narrower interval need not be closer to the causal effect.",
      "Khoảng hẹp hơn chưa chắc gần tác động nhân quả hơn.",
    ),
    p(
      "Revisit the design or data needed to address the omitted cause.",
      "Xem lại thiết kế hoặc bổ sung dữ liệu cần để xử lý nguyên nhân bị bỏ sót.",
    ),
    p(
      "Precision alone corrects an omitted cause.",
      "Chỉ cần tăng độ chính xác là xử lý được nguyên nhân bị bỏ sót.",
    ),
    p(
      "Treat the narrowing interval as evidence that exogeneity now holds.",
      "Coi khoảng hẹp đi là bằng chứng rằng điều kiện ngoại sinh đã đúng.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("t statistic", "Thống kê t"),
    p(
      "Estimated gap from one benchmark scaled by its standard error",
      "Mức lệch ước tính với một mốc, chia cho sai số chuẩn tương ứng",
    ),
  ],
  [
    p("p-value", "Giá trị p"),
    p(
      "Probability of a statistic this extreme or more under the null and assumptions",
      "Xác suất thu được thống kê ít nhất cũng cực đoan như kết quả quan sát khi giả thuyết không và các giả định đúng",
    ),
  ],
  [
    p("Coefficient contrast", "Tổ hợp tuyến tính của các hệ số"),
    p(
      "A stated linear combination of fitted coefficients",
      "Tổ hợp tuyến tính đã xác định của các hệ số ước lượng",
    ),
  ],
  [
    p("Restricted fit", "Mô hình có ràng buộc"),
    p(
      "A fit imposing the stated null restrictions",
      "Kết quả ước lượng khi áp các ràng buộc của giả thuyết không",
    ),
  ],
  [
    p("Classical F denominator", "Mẫu số của F cổ điển"),
    p(
      "Unrestricted residual sum of squares per residual degree of freedom",
      "Tổng bình phương phần dư của mô hình đầy đủ trên mỗi bậc tự do phần dư",
    ),
  ],
  [
    p("Asymptotic Wald reference", "Phân phối tham chiếu tiệm cận của Wald"),
    p(
      "For a regular joint test, chi-squared with one degree of freedom per independent restriction",
      "Với kiểm định đồng thời thỏa các điều kiện cần thiết, chi bình phương có số bậc tự do bằng số ràng buộc độc lập",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "The software tests zero but the benchmark is 1.",
      "Phần mềm kiểm định với mốc 0, nhưng bài toán dùng mốc 1.",
    ),
    p(
      "Recenter the one-coefficient test at the stated benchmark.",
      "Tính thống kê cho một hệ số quanh đúng mốc đã nêu.",
    ),
  ],
  [
    p(
      "Two estimates covary and the null concerns their difference.",
      "Hai hệ số ước lượng có hiệp phương sai và giả thuyết xét chênh lệch của chúng.",
    ),
    p(
      "Use the covariance of the contrast, not just the two separate intervals.",
      "Dùng phương sai của phép so sánh có tính đến hiệp phương sai, không chỉ hai khoảng riêng.",
    ),
  ],
  [
    p(
      "A control is missing for a row used in the baseline.",
      "Một dòng trong mô hình gốc thiếu giá trị của biến kiểm soát.",
    ),
    p(
      "Refit both nested models on the common complete sample.",
      "Ước lượng lại cả hai mô hình lồng nhau trên cùng mẫu đủ dữ liệu.",
    ),
  ],
  [
    p(
      "Restrictions duplicate one another.",
      "Một số ràng buộc lặp lại thông tin của nhau.",
    ),
    p(
      "Count only the independent restrictions.",
      "Chỉ đếm các ràng buộc độc lập.",
    ),
  ],
  [
    p(
      "Variances differ but the usual classical reference was used.",
      "Phương sai thay đổi nhưng báo cáo dùng cách suy diễn cổ điển.",
    ),
    p(
      "Choose inference with a covariance estimate appropriate to unequal variance.",
      "Chọn cách suy diễn với ước lượng hiệp phương sai phù hợp cho phương sai thay đổi.",
    ),
  ],
  [
    p(
      "A statistically precise coefficient is being reported in unfamiliar units.",
      "Hệ số có độ chính xác thống kê cao nhưng được báo theo đơn vị khó hiểu.",
    ),
    p(
      "State a meaningful increment and report the size and interval in intelligible units.",
      "Chọn một mức thay đổi có ý nghĩa, rồi báo độ lớn và khoảng tin cậy theo đơn vị dễ hiểu.",
    ),
  ],
];

export function inferencePool() {
  return interpretationPool("econometrics-inference", cases, match, diagnose);
}

export function inferenceReview() {
  return sectionReview(inferencePool());
}
