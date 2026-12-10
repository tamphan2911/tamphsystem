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
      "A residual plot is centered near zero, but the band widens as forecast sales rise.",
      "Đồ thị phần dư có trung tâm gần 0 nhưng dải điểm mở rộng khi doanh số dự đoán tăng.",
    ),
    p(
      "The plot suggests unequal conditional spread.",
      "Đồ thị gợi ý độ phân tán có điều kiện không đều.",
    ),
    p(
      "Investigate variance assumptions before using the conventional standard errors.",
      "Kiểm tra giả định phương sai trước khi dùng sai số chuẩn cổ điển.",
    ),
    p(
      "The plot proves the mean slope is biased.",
      "Đồ thị chứng minh hệ số góc của mô hình trung bình bị chệch.",
    ),
    p(
      "Treat the residual center as proof that the regressor is exogenous.",
      "Coi trung tâm của phần dư là bằng chứng biến giải thích ngoại sinh.",
    ),
  ],
  [
    p(
      "Residuals are negative in the middle of the predictor range but mostly positive at both ends.",
      "Phần dư âm ở giữa khoảng biến giải thích, nhưng chủ yếu dương ở cả hai đầu.",
    ),
    p(
      "There may be curvature missing from the mean specification.",
      "Mô hình trung bình có thể đã bỏ sót độ cong.",
    ),
    p(
      "Compare a plausible nonlinear mean specification on suitably matched data.",
      "So với đặc tả trung bình phi tuyến có căn cứ trên dữ liệu phù hợp.",
    ),
    p(
      "Changing from conventional to robust standard errors alone removes the curve.",
      "Chỉ đổi từ sai số chuẩn cổ điển sang sai số chuẩn vững là xóa được đường cong.",
    ),
    p(
      "Read the pattern as evidence of equal variance without further inspection.",
      "Coi mẫu hình là bằng chứng phương sai không đổi mà không xem thêm.",
    ),
  ],
  [
    p(
      "A report recomputes HC1 uncertainty from exactly the same fitted model.",
      "Báo cáo tính lại độ bất định theo HC1 từ đúng cùng mô hình đã ước lượng.",
    ),
    p(
      "The coefficient estimates and fitted values are unchanged.",
      "Các hệ số ước lượng và giá trị dự đoán không đổi.",
    ),
    p(
      "Update interval and test calculations using the new variance estimates.",
      "Tính lại khoảng tin cậy và kiểm định bằng các ước lượng phương sai mới.",
    ),
    p(
      "HC1 replaces the fitted line with a more robust fitted line.",
      "HC1 thay đường hồi quy bằng một đường ước lượng vững hơn.",
    ),
    p(
      "Compare the two coefficient vectors as if the sample or regressors changed.",
      "So hai vectơ hệ số như thể mẫu hoặc biến giải thích đã thay đổi.",
    ),
  ],
  [
    p(
      "The HC1 standard error for an intercept is lower than its conventional counterpart.",
      "Sai số chuẩn HC1 của hệ số chặn nhỏ hơn sai số chuẩn cổ điển tương ứng.",
    ),
    p(
      "The ordering is possible; robust standard errors need not always be larger.",
      "Điều này có thể xảy ra; sai số chuẩn vững không phải lúc nào cũng lớn hơn.",
    ),
    p(
      "Report which covariance method was used for each set of results.",
      "Nêu rõ cách ước lượng hiệp phương sai của từng bộ kết quả.",
    ),
    p(
      "Every valid robust standard error must be at least as large as the conventional one.",
      "Mọi sai số chuẩn vững hợp lệ đều phải lớn hơn hoặc bằng loại cổ điển.",
    ),
    p(
      "Replace every smaller robust result with the larger conventional number without justification.",
      "Đổi mọi sai số chuẩn vững nhỏ hơn thành số cổ điển lớn hơn mà không có căn cứ.",
    ),
  ],
  [
    p(
      "The residuals for invoices from the same branch likely share operational shocks.",
      "Phần dư của các hóa đơn cùng chi nhánh có thể chịu chung cú sốc vận hành.",
    ),
    p(
      "A row-level HC1 adjustment does not address that dependence by itself.",
      "Điều chỉnh HC1 theo dòng không tự xử lý sự phụ thuộc đó.",
    ),
    p(
      "Choose an uncertainty method that reflects dependence within branches.",
      "Chọn cách tính độ bất định phản ánh sự phụ thuộc trong chi nhánh.",
    ),
    p(
      "HC1 is automatically robust to every kind of within-branch correlation.",
      "HC1 tự động vững với mọi dạng tương quan trong cùng chi nhánh.",
    ),
    p(
      "Split invoices from the same branch into artificial clusters to increase the cluster count.",
      "Chia hóa đơn của cùng chi nhánh thành các cụm giả để tăng số cụm.",
    ),
  ],
  [
    p(
      "Bigger households have more variable spending, but assume the conditional mean and sampling conditions otherwise hold.",
      "Hộ đông người có mức chi tiêu phân tán hơn; giả sử các điều kiện về trung bình có điều kiện và lấy mẫu vẫn thỏa.",
    ),
    p(
      "Unequal variance alone does not bias the OLS slope under these conditions.",
      "Trong các điều kiện này, riêng phương sai thay đổi không làm hệ số góc OLS bị chệch.",
    ),
    p(
      "Consider suitable robust inference for the existing coefficient estimate.",
      "Xem xét cách suy diễn vững phù hợp cho hệ số đã ước lượng.",
    ),
    p(
      "Increasing variance must create positive bias in the OLS slope.",
      "Phương sai tăng chắc chắn làm hệ số góc OLS chệch dương.",
    ),
    p(
      "Change the research target just because the conventional standard error is questionable.",
      "Đổi mục tiêu nghiên cứu chỉ vì sai số chuẩn cổ điển đáng nghi.",
    ),
  ],
  [
    p(
      "A residual sum is exactly zero and the model includes an intercept.",
      "Tổng phần dư đúng bằng 0 và mô hình có hệ số chặn.",
    ),
    p(
      "This is a property of the fitted least-squares model.",
      "Đây là tính chất của mô hình bình phương tối thiểu đã ước lượng.",
    ),
    p(
      "Use design and subject knowledge to evaluate the zero conditional mean assumption separately.",
      "Dựa vào thiết kế và kiến thức chuyên môn để đánh giá riêng giả định trung bình có điều kiện bằng 0.",
    ),
    p(
      "The result verifies that the population disturbance is uncorrelated with every possible omitted factor.",
      "Kết quả xác nhận sai số tổng thể không tương quan với bất kỳ yếu tố bị bỏ sót nào.",
    ),
    p(
      "Replace research design checks with this fitted identity.",
      "Dùng đẳng thức này thay cho các bước kiểm tra thiết kế nghiên cứu.",
    ),
  ],
  [
    p(
      "The sample correlation between a fitted residual and an included regressor is zero.",
      "Tương quan mẫu giữa phần dư và một biến giải thích đã có trong mô hình bằng 0.",
    ),
    p(
      "Orthogonality to included regressors follows from OLS fitting.",
      "Trực giao với các biến giải thích đã đưa vào là hệ quả của cách ước lượng OLS.",
    ),
    p(
      "Look for threats such as unobserved confounding rather than treating the identity as verification.",
      "Tìm nguy cơ như yếu tố gây nhiễu chưa quan sát, không coi đẳng thức là phép xác nhận.",
    ),
    p(
      "A zero residual correlation establishes conditional mean independence in the population.",
      "Tương quan phần dư bằng 0 chứng minh trung bình sai số có điều kiện độc lập trong tổng thể.",
    ),
    p(
      "Claim a causal effect without examining the variables' data-generating process.",
      "Kết luận tác động nhân quả mà không xem quá trình tạo ra các biến.",
    ),
  ],
  [
    p(
      "Retailers respond to low sales by cutting current orders; a regression treats orders as if sales never affected them.",
      "Nhà bán lẻ giảm đơn đặt hàng khi doanh số thấp; hồi quy mặc định doanh số không tác động ngược đến đơn hàng.",
    ),
    p(
      "Feedback can make the regressor endogenous.",
      "Tác động ngược có thể làm biến giải thích nội sinh.",
    ),
    p(
      "Review timing and the decision process before claiming a causal effect.",
      "Xem lại thời điểm và quy trình ra quyết định trước khi kết luận nhân quả.",
    ),
    p(
      "Feedback is only a problem for the variance of the disturbance.",
      "Tác động ngược chỉ gây vấn đề cho phương sai sai số.",
    ),
    p(
      "Raise the confidence level to remove simultaneity.",
      "Tăng mức tin cậy để loại vấn đề đồng thời.",
    ),
  ],
  [
    p(
      "Sales records exclude every store without an online account, but the intended population is all stores.",
      "Dữ liệu bán hàng loại tất cả cửa hàng không có tài khoản trực tuyến, nhưng tổng thể mục tiêu là mọi cửa hàng.",
    ),
    p(
      "The sample may not answer the stated population question.",
      "Mẫu có thể không trả lời được câu hỏi về tổng thể đã nêu.",
    ),
    p(
      "Document the selection rule and collect or justify evidence for excluded stores.",
      "Ghi rõ quy tắc chọn mẫu và thu thập hoặc giải thích căn cứ cho các cửa hàng bị loại.",
    ),
    p(
      "A large number of included stores eliminates the selection problem automatically.",
      "Số cửa hàng trong mẫu đủ lớn sẽ tự loại vấn đề chọn mẫu.",
    ),
    p(
      "Report an unbiased estimate for all stores solely because the online subset fits well.",
      "Báo ước lượng không chệch cho mọi cửa hàng chỉ vì mô hình khớp tốt với nhóm trực tuyến.",
    ),
  ],
  [
    p(
      "A classical RESET variant adds squared fitted values to a baseline.",
      "Một biến thể RESET cổ điển thêm bình phương giá trị dự đoán vào mô hình gốc.",
    ),
    p(
      "It checks whether the augmentation improves the fitted conditional mean model.",
      "Phép thử xét phần bổ sung có cải thiện mô hình trung bình có điều kiện không.",
    ),
    p(
      "Keep the same rows during the baseline and augmented fits.",
      "Dùng cùng các dòng khi ước lượng mô hình gốc và mô hình mở rộng.",
    ),
    p(
      "It uses squared residuals to test whether the error variance is constant.",
      "Phép thử dùng bình phương phần dư để kiểm định phương sai sai số không đổi.",
    ),
    p(
      "Drop difficult observations only from the augmented fit to improve the comparison.",
      "Chỉ loại quan sát khó khỏi mô hình mở rộng để cải thiện phép so sánh.",
    ),
  ],
  [
    p(
      "RESET rejects after fitted powers are added, and several explanations could account for the pattern.",
      "RESET bác bỏ sau khi thêm lũy thừa của giá trị dự đoán; có nhiều lý do có thể giải thích mẫu hình này.",
    ),
    p(
      "The result is evidence against the tested baseline, not a unique diagnosis.",
      "Kết quả là bằng chứng chống lại mô hình gốc đã kiểm, không chỉ ra duy nhất nguyên nhân.",
    ),
    p(
      "Use substantive reasoning to compare candidate specifications.",
      "Dùng lập luận chuyên môn để so các đặc tả có thể dùng.",
    ),
    p(
      "The test has identified the actual omitted variable and its causal effect.",
      "Kiểm định đã chỉ ra đúng biến bị bỏ sót và tác động nhân quả của nó.",
    ),
    p(
      "Declare the augmented form unquestionably correct.",
      "Kết luận mô hình mở rộng chắc chắn đúng.",
    ),
  ],
  [
    p(
      "A test does not reject the chosen RESET augmentation in a small sample.",
      "Kiểm định không bác bỏ với phần bổ sung RESET đã chọn trong một mẫu nhỏ.",
    ),
    p(
      "This is limited evidence under the tested form, not proof of correct specification.",
      "Đây là bằng chứng có giới hạn cho dạng đã thử, không chứng minh mô hình đúng.",
    ),
    p(
      "Check whether the design and sample have information to detect important alternatives.",
      "Xem thiết kế và mẫu có đủ thông tin để phát hiện các dạng sai lệch quan trọng không.",
    ),
    p(
      "A non-rejection validates every part of the data-generating model.",
      "Không bác bỏ xác nhận mọi phần của mô hình tạo dữ liệu.",
    ),
    p(
      "Stop checking exogeneity because RESET did not reject.",
      "Dừng kiểm tra ngoại sinh vì RESET không bác bỏ.",
    ),
  ],
  [
    p(
      "A reviewer plans to interpret a classical nested RESET F p-value despite evident unequal variance.",
      "Người rà soát muốn đọc giá trị p F cổ điển của RESET dù phương sai rõ ràng thay đổi.",
    ),
    p(
      "The usual classical reference may not apply to those errors.",
      "Phân phối tham chiếu cổ điển có thể không phù hợp với sai số đó.",
    ),
    p(
      "Use a justified variance-aware test before treating the p-value as evidence.",
      "Dùng kiểm định có tính đến phương sai và có căn cứ trước khi diễn giải giá trị p.",
    ),
    p(
      "Any regression coefficient estimated by OLS makes the classical F reference exact.",
      "Chỉ cần hệ số được ước lượng bằng OLS là phân phối F cổ điển chính xác.",
    ),
    p(
      "Treat RESET as a direct test of whether variance is constant.",
      "Coi RESET là phép thử trực tiếp xem phương sai có không đổi không.",
    ),
  ],
  [
    p(
      "A Q–Q plot has pronounced departures in its tails.",
      "Hai đầu đồ thị Q–Q lệch rõ khỏi đường tham chiếu.",
    ),
    p(
      "The fitted residual distribution warrants inspection for tails or outlying records.",
      "Cần kiểm tra phân phối phần dư xem có đuôi dày hoặc bản ghi ngoại lệ không.",
    ),
    p(
      "Review the data and mean and variance specifications before attributing the pattern to one cause.",
      "Kiểm tra dữ liệu và đặc tả trung bình, phương sai trước khi quy mẫu hình cho một nguyên nhân.",
    ),
    p(
      "The plot demonstrates exact linear dependence among predictors.",
      "Đồ thị chứng minh các biến giải thích phụ thuộc tuyến tính hoàn toàn.",
    ),
    p(
      "Delete both tail groups without recording which observations were removed.",
      "Bỏ hai nhóm ở đuôi mà không ghi lại các quan sát đã bỏ.",
    ),
  ],
  [
    p(
      "The classical model's errors are non-normal, but its Gauss–Markov conditions still hold.",
      "Sai số của mô hình không chuẩn nhưng các điều kiện Gauss–Markov vẫn thỏa.",
    ),
    p(
      "OLS can remain best among linear unbiased estimators.",
      "OLS vẫn có thể tốt nhất trong lớp ước lượng tuyến tính không chệch.",
    ),
    p(
      "Review exact small-sample t and F statements separately from that efficiency claim.",
      "Xem lại suy diễn t và F chính xác trong mẫu nhỏ, tách khỏi nhận định về hiệu quả ước lượng.",
    ),
    p(
      "OLS coefficients become undefined without normally distributed errors.",
      "Không có sai số chuẩn thì hệ số OLS không xác định.",
    ),
    p(
      "Use the efficiency result as proof of an exact normal reference in small samples.",
      "Dùng kết quả hiệu quả để chứng minh phân phối tham chiếu chuẩn chính xác trong mẫu nhỏ.",
    ),
  ],
  [
    p(
      "An auxiliary regression of X on the other regressors has R-squared 0.90.",
      "Hồi quy phụ của X theo các biến giải thích còn lại có R bình phương bằng 0,90.",
    ),
    p(
      "The variance inflation factor for X is 10 in this specification.",
      "Hệ số phóng đại phương sai của X trong đặc tả này bằng 10.",
    ),
    p(
      "Use the auxiliary regression value in 1/(1 − R²), not the outcome model's R-squared.",
      "Dùng R bình phương của hồi quy phụ trong 1/(1 − R²), không dùng R bình phương của mô hình Y.",
    ),
    p(
      "VIF is 0.90 because it equals the auxiliary R-squared.",
      "VIF bằng 0,90 vì trùng với R bình phương của hồi quy phụ.",
    ),
    p(
      "Interpret high VIF as proof that X is endogenous.",
      "Diễn giải VIF cao là bằng chứng X nội sinh.",
    ),
  ],
  [
    p(
      "Predictors are nearly, but not exactly, linear copies of each other.",
      "Các biến giải thích gần như là bản sao tuyến tính của nhau, nhưng không trùng hoàn toàn.",
    ),
    p(
      "Separate slopes can exist yet be imprecise.",
      "Có thể ước lượng riêng các hệ số nhưng độ chính xác thấp.",
    ),
    p(
      "Report uncertainty and check whether more independent variation can be measured.",
      "Báo độ bất định và xem có thể thu thập thêm biến thiên độc lập không.",
    ),
    p(
      "The model necessarily has no unique least-squares solution.",
      "Mô hình chắc chắn không có nghiệm bình phương tối thiểu duy nhất.",
    ),
    p(
      "Remove any substantively relevant control solely to make a p-value smaller.",
      "Loại biến kiểm soát có ý nghĩa chỉ để làm giá trị p nhỏ hơn.",
    ),
  ],
  [
    p(
      "Both an exact duplication of a predictor and skewed residuals occur in the same report.",
      "Trong cùng báo cáo có một biến giải thích bị sao chép y hệt và phần dư có phân phối lệch.",
    ),
    p(
      "The duplicate affects coefficient identification; residual skew raises a different inference issue.",
      "Cột trùng gây vấn đề tách hệ số; phần dư lệch liên quan đến vấn đề suy diễn khác.",
    ),
    p(
      "Address the exact redundancy and review inference assumptions separately.",
      "Xử lý cột thừa trùng chính xác và kiểm tra giả định suy diễn một cách riêng biệt.",
    ),
    p(
      "A robust standard error makes both duplicate coefficients uniquely estimable.",
      "Dùng sai số chuẩn vững sẽ ước lượng riêng được cả hai hệ số của cột trùng.",
    ),
    p(
      "Change the residual distribution by recoding only one of the identical columns.",
      "Đổi phân phối phần dư bằng cách mã hóa lại chỉ một trong hai cột giống nhau.",
    ),
  ],
  [
    p(
      "An influential observation may be either a verified large contract or a unit-entry error.",
      "Một quan sát có ảnh hưởng lớn có thể là hợp đồng lớn đã xác minh hoặc là lỗi nhập đơn vị.",
    ),
    p(
      "Influence alone is not proof that the observation is invalid.",
      "Ảnh hưởng lớn không tự chứng minh quan sát không hợp lệ.",
    ),
    p(
      "Verify the source and report a transparent sensitivity comparison if both cases matter.",
      "Kiểm tra nguồn và báo phép so sánh độ nhạy rõ ràng nếu cần xét cả hai trường hợp.",
    ),
    p(
      "All observations with large influence are data errors.",
      "Mọi quan sát có ảnh hưởng lớn đều là lỗi dữ liệu.",
    ),
    p(
      "Remove the row solely because the preferred model fits better without it.",
      "Xóa dòng chỉ vì mô hình ưa thích khớp tốt hơn khi bỏ dòng đó.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("Heteroskedasticity", "Phương sai thay đổi"),
    p(
      "Conditional error variance is not constant",
      "Phương sai có điều kiện của sai số không cố định",
    ),
  ],
  [
    p("HC1", "HC1"),
    p(
      "Covariance estimate allowing unequal error variance with a degrees-of-freedom scaling",
      "Cách ước lượng hiệp phương sai cho phương sai sai số không đều và có điều chỉnh bậc tự do",
    ),
  ],
  [
    p("Zero conditional mean", "Trung bình có điều kiện bằng 0"),
    p(
      "The population disturbance has mean zero given the included inputs",
      "Sai số tổng thể có trung bình bằng 0 khi biết các đầu vào trong mô hình",
    ),
  ],
  [
    p("RESET", "RESET"),
    p(
      "Checks whether a chosen augmentation improves the baseline mean fit",
      "Kiểm tra phần bổ sung đã chọn có cải thiện mô hình trung bình gốc không",
    ),
  ],
  [
    p("VIF", "VIF"),
    p(
      "Uses auxiliary fit of one predictor on the others to measure inflation from collinearity",
      "Dùng hồi quy phụ của một biến theo các biến còn lại để đo mức phóng đại do đa cộng tuyến",
    ),
  ],
  [
    p("Normal Q–Q plot", "Đồ thị Q–Q theo phân phối chuẩn"),
    p(
      "Compares ordered residual quantiles against a normal reference pattern",
      "So các phân vị phần dư đã sắp xếp với mẫu hình tham chiếu chuẩn",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "The same entity supplies a group of related rows.",
      "Cùng một đơn vị cung cấp một nhóm dòng có liên quan.",
    ),
    p(
      "Select an uncertainty method appropriate for within-entity dependence.",
      "Chọn cách tính độ bất định phù hợp với sự phụ thuộc trong cùng đơn vị.",
    ),
  ],
  [
    p(
      "The residual center curves across observed inputs.",
      "Trung tâm của dải phần dư uốn cong theo đầu vào.",
    ),
    p(
      "Check a theoretically justified change to the mean function.",
      "Kiểm tra một cách sửa hàm trung bình có căn cứ lý thuyết.",
    ),
  ],
  [
    p(
      "The residuals fan out but the mean specification is retained.",
      "Dải phần dư xòe rộng nhưng vẫn giữ mô hình trung bình.",
    ),
    p(
      "Review heteroskedasticity and the covariance estimate without assuming coefficients must change.",
      "Xem lại phương sai thay đổi và ước lượng hiệp phương sai, không mặc định hệ số phải đổi.",
    ),
  ],
  [
    p(
      "Two inputs are exact encodings of the same quantity.",
      "Hai đầu vào mã hóa chính xác cùng một đại lượng.",
    ),
    p(
      "Use one encoding to remove the exact redundancy.",
      "Chỉ dùng một cách mã hóa để bỏ trùng lặp hoàn toàn.",
    ),
  ],
  [
    p(
      "The outcome may affect the regressor used to explain it.",
      "Kết quả có thể tác động ngược đến biến giải thích của chính nó.",
    ),
    p(
      "Revisit timing and identification before making a causal interpretation.",
      "Xem lại thời điểm và thiết kế xác định tác động trước khi diễn giải theo nhân quả.",
    ),
  ],
  [
    p(
      "The test reports rejection but does not name an omitted cause.",
      "Kiểm định bác bỏ nhưng không nêu nguyên nhân bị bỏ sót.",
    ),
    p(
      "Document the tested augmentation and compare alternatives justified by theory.",
      "Ghi rõ thành phần được thêm để kiểm định rồi so các phương án có cơ sở lý thuyết.",
    ),
  ],
];

export function diagnosticsPool() {
  return interpretationPool("econometrics-diagnostics", cases, match, diagnose);
}

export function diagnosticsReview() {
  return sectionReview(diagnosticsPool());
}
