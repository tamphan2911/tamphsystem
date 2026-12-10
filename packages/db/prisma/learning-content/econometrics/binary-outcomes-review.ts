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
      "The event is payment within 30 days, but one invoice is only ten days old.",
      "Biến cố là thanh toán trong 30 ngày, nhưng một hóa đơn mới phát hành mười ngày.",
    ),
    p(
      "An unpaid invoice at day ten does not yet establish a 30-day non-event.",
      "Chưa thanh toán ở ngày thứ mười chưa đủ để kết luận không thanh toán trong 30 ngày.",
    ),
    p(
      "Handle incomplete observation windows explicitly before assigning the binary labels.",
      "Xử lý rõ thời gian theo dõi chưa đủ trước khi gán nhãn nhị phân.",
    ),
    p(
      "Every invoice unpaid today must be labeled 0.",
      "Mọi hóa đơn chưa thanh toán hôm nay đều phải nhận nhãn 0.",
    ),
    p(
      "Change the deadline retrospectively for just those still outstanding.",
      "Đổi hạn sau khi đã thấy dữ liệu, chỉ cho các hóa đơn còn nợ.",
    ),
  ],
  [
    p(
      "Among 50 eligible applications with the same profile, 35 are approved.",
      "Trong 50 hồ sơ đủ điều kiện có cùng tổ hợp đặc điểm, 35 hồ sơ được duyệt.",
    ),
    p(
      "The sample mean of a 0–1 approval variable for the profile is 0.70.",
      "Trung bình mẫu của biến duyệt 0–1 tại tổ hợp đó là 0,70.",
    ),
    p(
      "State the eligible denominator and the approval window.",
      "Nêu mẫu số gồm các hồ sơ đủ điều kiện và khoảng theo dõi duyệt hồ sơ.",
    ),
    p(
      "The mean of a binary variable counts the number of approvals, not the share.",
      "Trung bình của biến nhị phân là số hồ sơ duyệt, không phải tỷ lệ.",
    ),
    p(
      "Exclude the nonapprovals from the denominator when calculating approval probability.",
      "Loại hồ sơ không được duyệt khỏi mẫu số khi tính xác suất duyệt.",
    ),
  ],
  [
    p(
      "A model uses 1 for late shipments; a second report labels on-time shipments 1 instead.",
      "Mô hình gán 1 cho lô hàng trễ; báo cáo thứ hai gán 1 cho lô đúng hạn.",
    ),
    p(
      "The event probability in the second report is the complement if these are exhaustive categories.",
      "Xác suất biến cố ở báo cáo thứ hai là phần bù nếu hai nhóm bao quát toàn bộ quan sát.",
    ),
    p(
      "Align coding before comparing reported probabilities.",
      "Đồng nhất cách mã hóa trước khi so các xác suất trong báo cáo.",
    ),
    p(
      "The coded event is identical because both variables are binary.",
      "Biến cố được mã hóa giống nhau vì cả hai biến đều nhị phân.",
    ),
    p(
      "Combine the probabilities under both labels without checking which event they refer to.",
      "Gộp hai xác suất mà không xem từng số nói về biến cố nào.",
    ),
  ],
  [
    p(
      "A modeled event probability rises from 0.20 to 0.30.",
      "Xác suất mô hình hóa tăng từ 0,20 lên 0,30.",
    ),
    p(
      "The absolute increase is ten percentage points.",
      "Mức tăng tuyệt đối là mười điểm phần trăm.",
    ),
    p(
      "Name the scale explicitly; the proportional increase relative to 0.20 is 50%.",
      "Nêu rõ thang đo; mức tăng tương đối so với 0,20 là 50%.",
    ),
    p(
      "The relative probability increases by 10%.",
      "Xác suất tăng tương đối 10%.",
    ),
    p("Report 0.10 as an odds ratio.", "Báo 0,10 là tỷ số odds."),
  ],
  [
    p(
      "An LPM gives a slope of −0.04 per additional hour at fixed controls.",
      "Mô hình xác suất tuyến tính cho hệ số −0,04 với mỗi giờ tăng thêm khi giữ các biến kiểm soát không đổi.",
    ),
    p(
      "One additional hour shifts fitted event probability down four percentage points.",
      "Thêm một giờ đi kèm xác suất dự đoán giảm bốn điểm phần trăm.",
    ),
    p(
      "Keep other predictors fixed and report the usable range.",
      "Giữ nguyên các biến giải thích khác và nêu phạm vi có thể diễn giải.",
    ),
    p(
      "An additional hour changes log-odds by −0.04.",
      "Thêm một giờ làm log odds đổi −0,04.",
    ),
    p(
      "Assume the same decrement remains feasible at any number of hours.",
      "Mặc định mức giảm vẫn cho xác suất hợp lệ với mọi số giờ.",
    ),
  ],
  [
    p(
      "An LPM returns 1.12 for a predictor profile.",
      "Mô hình xác suất tuyến tính trả 1,12 cho một tổ hợp biến giải thích.",
    ),
    p(
      "The numerical prediction is outside the permissible probability range.",
      "Giá trị dự đoán nằm ngoài khoảng xác suất hợp lệ.",
    ),
    p(
      "Review support and specification instead of reporting 112% as a probability.",
      "Kiểm tra phạm vi dữ liệu và đặc tả, không báo 112% là xác suất.",
    ),
    p(
      "A linear probability model always keeps fitted values between zero and one.",
      "Mô hình xác suất tuyến tính luôn cho giá trị dự đoán giữa 0 và 1.",
    ),
    p(
      "Clip 1.12 to one and conclude the model is validated.",
      "Cắt 1,12 về 1 rồi kết luận mô hình đã được kiểm chứng.",
    ),
  ],
  [
    p(
      "The conditional event probability differs substantially between risk groups.",
      "Xác suất biến cố có điều kiện khác rõ giữa các nhóm rủi ro.",
    ),
    p(
      "For a binary response, the conditional variance is p(1−p) and can vary with the group.",
      "Với Y nhị phân, phương sai có điều kiện là p(1−p) và có thể khác giữa các nhóm.",
    ),
    p(
      "Check whether equal-variance standard errors are justified in the LPM.",
      "Kiểm tra giả định phương sai bằng nhau trước khi dùng sai số chuẩn cổ điển cho mô hình tuyến tính.",
    ),
    p(
      "A binary response always has constant conditional variance.",
      "Kết quả nhị phân luôn có phương sai có điều kiện không đổi.",
    ),
    p(
      "Determine predictor usefulness solely from the raw event share.",
      "Chỉ dùng tỷ lệ biến cố thô để quyết định biến giải thích có ích không.",
    ),
  ],
  [
    p(
      "The probability of on-time delivery is 0.75.",
      "Xác suất giao đúng hạn là 0,75.",
    ),
    p("Event odds equal 3 to 1.", "Odds biến cố bằng 3 trên 1."),
    p(
      "Calculate odds by dividing the event probability by its complement.",
      "Tính odds bằng xác suất biến cố chia xác suất phần bù.",
    ),
    p(
      "The event odds equal 0.75 because odds are probabilities.",
      "Odds biến cố bằng 0,75 vì odds chính là xác suất.",
    ),
    p(
      "Take the logarithm of p alone to calculate log-odds.",
      "Chỉ lấy log của p để tính log odds.",
    ),
  ],
  [
    p(
      "A logit has no interactions and the slope for a one-unit change is b.",
      "Logit không có tương tác và hệ số cho mức tăng một đơn vị là b.",
    ),
    p(
      "The associated odds multiplier for that unit change is exp(b).",
      "Hệ số nhân odds ứng với mức tăng đó là exp(b).",
    ),
    p(
      "Use both predicted probabilities if the requested comparison is in percentage points.",
      "Nếu cần so theo điểm phần trăm, hãy dùng cả hai xác suất dự đoán.",
    ),
    p(
      "The fitted probability always increases by exp(b).",
      "Xác suất dự đoán luôn tăng exp(b).",
    ),
    p(
      "Interpret the odds ratio as a risk difference without converting scales.",
      "Đọc tỷ số odds thành chênh lệch xác suất mà không đổi thang.",
    ),
  ],
  [
    p(
      "Logit and probit fitted to the same rows report slopes of different magnitudes.",
      "Logit và probit ước lượng trên cùng các dòng nhưng hệ số có độ lớn khác nhau.",
    ),
    p(
      "The two coefficients are on different index scales.",
      "Hai hệ số nằm trên hai thang điểm số khác nhau.",
    ),
    p(
      "Compare probabilities over the same input profiles.",
      "So xác suất tại cùng tổ hợp đầu vào.",
    ),
    p(
      "The model with the larger raw slope has the larger probability change at every profile.",
      "Hệ số lớn hơn luôn cho mức đổi xác suất lớn hơn ở mọi tổ hợp.",
    ),
    p(
      "Rank the models by raw coefficient magnitude.",
      "Xếp hạng mô hình theo trị tuyệt đối của hệ số thô.",
    ),
  ],
  [
    p(
      "A probit score is reported by software without a probability transformation.",
      "Phần mềm trả điểm số probit mà chưa chuyển sang xác suất.",
    ),
    p(
      "Apply the standard normal cumulative distribution to the score.",
      "Áp dụng hàm phân phối tích lũy chuẩn tắc cho điểm số.",
    ),
    p(
      "Use response-scale predictions for comparison with observed shares.",
      "Dùng dự đoán trên thang xác suất để so với tỷ lệ quan sát.",
    ),
    p(
      "Exponentiating the score alone returns its probit probability.",
      "Chỉ lấy hàm mũ của điểm số sẽ cho xác suất probit.",
    ),
    p(
      "Use the raw score as an event fraction.",
      "Dùng điểm số gốc làm tỷ lệ biến cố.",
    ),
  ],
  [
    p(
      "In the training data, a predictor combination perfectly separates the event and nonevent labels.",
      "Trong tập ước lượng, một tổ hợp biến giải thích tách hoàn toàn nhãn có và không có biến cố.",
    ),
    p(
      "Binary maximum likelihood may fail to have finite estimates for the separating direction.",
      "Ước lượng hợp lý cực đại nhị phân có thể không có hệ số hữu hạn theo hướng tách hai nhóm.",
    ),
    p(
      "Inspect overlap, convergence warnings, and the design before interpreting the fit.",
      "Xem mức chồng lấn, cảnh báo hội tụ và thiết kế trước khi diễn giải kết quả.",
    ),
    p(
      "Perfect training separation guarantees reliable finite coefficients.",
      "Tách hoàn hảo trên tập ước lượng bảo đảm hệ số hữu hạn và đáng tin.",
    ),
    p(
      "Ignore convergence warnings because the fitted classifications match exactly.",
      "Bỏ cảnh báo hội tụ vì phân loại trên tập ước lượng khớp hoàn toàn.",
    ),
  ],
  [
    p(
      "An analyst wants the difference between no email and an email at a fixed delivery distance.",
      "Chuyên viên muốn biết chênh lệch giữa không gửi và có gửi email tại cùng quãng đường giao.",
    ),
    p(
      "Compare two predicted probabilities that differ only in the email indicator.",
      "So hai xác suất dự đoán chỉ khác biến chỉ báo gửi email.",
    ),
    p(
      "Keep distance and all other relevant inputs fixed.",
      "Giữ nguyên quãng đường và các đầu vào liên quan còn lại.",
    ),
    p(
      "Read the logit's email coefficient directly in percentage points.",
      "Đọc trực tiếp hệ số email của logit theo điểm phần trăm.",
    ),
    p(
      "Use the average distance in one group and the maximum in the other.",
      "Dùng quãng đường trung bình của nhóm này và mức tối đa của nhóm kia.",
    ),
  ],
  [
    p(
      "A nonlinear model has a reminder flag but no explicit interaction with wait time.",
      "Mô hình phi tuyến có cờ lời nhắc nhưng không có tương tác riêng với thời gian chờ.",
    ),
    p(
      "The probability gap between flag values can still differ across wait times.",
      "Chênh lệch xác suất giữa hai trạng thái cờ vẫn có thể khác theo thời gian chờ.",
    ),
    p(
      "Compute both predictions again at each relevant wait time.",
      "Tính lại cả hai dự đoán tại từng mức thời gian chờ liên quan.",
    ),
    p(
      "No interaction implies an identical gap on the probability scale for every wait.",
      "Không có tương tác nghĩa là chênh lệch trên thang xác suất giống nhau ở mọi mức chờ.",
    ),
    p(
      "Copy the percentage-point gap at one wait to all profiles.",
      "Dùng nguyên chênh lệch điểm phần trăm của một mức chờ cho mọi tổ hợp.",
    ),
  ],
  [
    p(
      "A logit compares how a small increase in a continuous input affects profiles with probabilities near 0.50 and 0.99.",
      "Logit so tác động của mức tăng nhỏ của đầu vào liên tục ở hai tổ hợp có xác suất gần 0,50 và 0,99.",
    ),
    p(
      "For the same index slope without interactions, the local probability change is larger in absolute value near 0.50.",
      "Với cùng hệ số trên thang điểm số và không có tương tác, độ lớn thay đổi xác suất cục bộ lớn hơn ở gần 0,50.",
    ),
    p(
      "Use the local factor p(1−p) when calculating the derivative.",
      "Dùng thừa số cục bộ p(1−p) khi tính đạo hàm.",
    ),
    p(
      "The probability derivative equals the coefficient everywhere.",
      "Đạo hàm của xác suất ở đâu cũng bằng hệ số.",
    ),
    p(
      "Use a local derivative as an exact prediction for an arbitrarily large change.",
      "Dùng đạo hàm tại một điểm làm dự đoán chính xác cho mức đổi lớn tùy ý.",
    ),
  ],
  [
    p(
      "A team averages probability contrasts over the eligible observations.",
      "Nhóm lấy trung bình chênh lệch xác suất qua các quan sát đủ điều kiện.",
    ),
    p(
      "The result can differ from the contrast evaluated at mean predictors.",
      "Kết quả có thể khác chênh lệch tính tại các giá trị trung bình của biến giải thích.",
    ),
    p(
      "Report which profiles and weights were used in the average.",
      "Báo các tổ hợp đầu vào và quyền số dùng khi tính trung bình.",
    ),
    p(
      "A nonlinear link guarantees that averaging before and after prediction gives the same result.",
      "Hàm liên kết phi tuyến bảo đảm trung bình trước và sau dự đoán cho cùng kết quả.",
    ),
    p(
      "Omit the eligible sample definition when publishing the average.",
      "Không nêu định nghĩa mẫu đủ điều kiện khi công bố trung bình.",
    ),
  ],
  [
    p(
      "No participating farms occur above a loan size of 500, but a comparison is made at a size of 800.",
      "Không trang trại tham gia nào có khoản vay trên 500, nhưng báo cáo so sánh tại mức 800.",
    ),
    p(
      "At least one profile is an extrapolation even if the predicted probability is bounded.",
      "Ít nhất một tổ hợp là ngoại suy dù xác suất dự đoán nằm trong giới hạn.",
    ),
    p(
      "Check the range separately for both participation groups.",
      "Kiểm tra phạm vi quan sát riêng cho cả hai nhóm tham gia.",
    ),
    p(
      "A prediction inside the unit interval establishes common support.",
      "Dự đoán nằm trong khoảng 0 đến 1 chứng minh hai nhóm có phạm vi dữ liệu chung.",
    ),
    p(
      "Use only the combined-sample range to approve any group comparison.",
      "Chỉ dùng phạm vi gộp toàn mẫu để chấp nhận mọi phép so nhóm.",
    ),
  ],
  [
    p(
      "A model is selected by comparing logit probabilities from one eligibility definition with LPM fits from another.",
      "Nhóm chọn mô hình bằng cách so xác suất logit theo một điều kiện đủ tiêu chuẩn với mô hình tuyến tính dùng tiêu chuẩn khác.",
    ),
    p(
      "The comparison confounds model choice and population choice.",
      "Phép so trộn ảnh hưởng của chọn mô hình với chọn tổng thể.",
    ),
    p(
      "Use common eligible fitting rows and the same response coding for validation.",
      "Dùng chung các dòng đủ điều kiện để ước lượng và cùng cách mã hóa Y khi đánh giá.",
    ),
    p(
      "The models compare directly whenever both produce numbers near zero or one.",
      "Có thể so trực tiếp miễn cả hai cho giá trị gần 0 hoặc 1.",
    ),
    p(
      "Choose the larger difference in raw coefficients across models.",
      "Chọn mô hình có chênh lệch hệ số thô lớn hơn.",
    ),
  ],
  [
    p(
      "A service center changes its alert threshold from 0.4 to 0.6 without changing the fitted model.",
      "Trung tâm dịch vụ đổi ngưỡng cảnh báo từ 0,4 sang 0,6 mà không đổi mô hình đã ước lượng.",
    ),
    p(
      "Classification decisions can change without changing fitted probabilities.",
      "Quyết định phân loại có thể đổi dù xác suất dự đoán không đổi.",
    ),
    p(
      "Assess costs of missed cases and unnecessary alerts separately from the fit.",
      "Đánh giá chi phí bỏ sót và cảnh báo thừa riêng với chất lượng mô hình.",
    ),
    p(
      "Changing the threshold changes all probability contrasts.",
      "Đổi ngưỡng làm đổi mọi chênh lệch xác suất.",
    ),
    p(
      "Report the threshold increase as the estimated effect of the input.",
      "Báo mức tăng ngưỡng là tác động ước lượng của đầu vào.",
    ),
  ],
  [
    p(
      "Patients opt into a reminder service, and fitted completion probabilities differ by reminder status.",
      "Bệnh nhân tự chọn nhận lời nhắc; xác suất hoàn tất dự đoán khác theo trạng thái nhận nhắc.",
    ),
    p(
      "The fitted difference is conditional association unless the design supports causality.",
      "Chênh lệch dự đoán là liên hệ có điều kiện nếu thiết kế chưa hỗ trợ kết luận nhân quả.",
    ),
    p(
      "Check what determines opt-in and whether those factors also predict completion.",
      "Xem yếu tố nào quyết định việc đăng ký, và chúng có đồng thời dự đoán việc hoàn tất không.",
    ),
    p(
      "Using probit instead of LPM establishes the reminder effect.",
      "Dùng probit thay cho mô hình tuyến tính sẽ xác định được tác động của lời nhắc.",
    ),
    p(
      "Treat all unmeasured opt-in differences as removed by the nonlinear link.",
      "Coi hàm liên kết phi tuyến đã loại mọi khác biệt chưa đo giữa người đăng ký và không đăng ký.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p(
      "Conditional mean of a binary response",
      "Trung bình có điều kiện của Y nhị phân",
    ),
    p(
      "Event probability at a stated input profile",
      "Xác suất biến cố tại một tổ hợp đầu vào xác định",
    ),
  ],
  [
    p(
      "LPM slope without an interaction",
      "Hệ số góc mô hình xác suất tuyến tính không tương tác",
    ),
    p(
      "Constant probability-unit change per unit increase in that input",
      "Mức đổi xác suất không đổi khi đầu vào tăng một đơn vị",
    ),
  ],
  [
    p("Odds", "Odds"),
    p(
      "Ratio of event probability to nonevent probability",
      "Tỷ số xác suất có biến cố trên xác suất không có biến cố",
    ),
  ],
  [
    p("Probit inverse link", "Hàm nghịch đảo của liên kết probit"),
    p(
      "Standard normal cumulative distribution function applied to the score",
      "Hàm phân phối tích lũy chuẩn tắc áp dụng lên điểm số",
    ),
  ],
  [
    p("Discrete probability contrast", "Chênh lệch xác suất rời rạc"),
    p(
      "Difference of two fitted probabilities after changing a category and fixing other inputs",
      "Hiệu hai xác suất dự đoán khi đổi nhóm và giữ nguyên đầu vào khác",
    ),
  ],
  [
    p("Calibration", "Độ khớp giữa xác suất dự đoán và tỷ lệ quan sát"),
    p(
      "Agreement between predicted probabilities and observed event rates on relevant data",
      "Mức phù hợp giữa xác suất dự đoán và tỷ lệ biến cố trên dữ liệu thích hợp",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p("The follow-up period is not complete.", "Thời gian theo dõi chưa đủ."),
    p(
      "Do not call the outcome a non-event before the defined window closes.",
      "Không gán nhãn không xảy ra trước khi hết khoảng theo dõi.",
    ),
  ],
  [
    p(
      "A linear model returns a negative probability.",
      "Mô hình tuyến tính trả xác suất âm.",
    ),
    p(
      "Flag the bounds violation and inspect the model and input support.",
      "Báo vi phạm giới hạn và kiểm tra mô hình cùng phạm vi đầu vào.",
    ),
  ],
  [
    p(
      "The status coefficient is reported in log-odds.",
      "Hệ số của biến trạng thái được báo theo log odds.",
    ),
    p(
      "Predict both statuses on the probability scale to report a percentage-point contrast.",
      "Dự đoán hai trạng thái trên thang xác suất rồi báo chênh lệch điểm phần trăm.",
    ),
  ],
  [
    p(
      "The fitting routine reports perfect prediction.",
      "Hàm ước lượng báo dự đoán hoàn hảo.",
    ),
    p(
      "Inspect overlap and evidence of separation before interpreting the coefficient.",
      "Kiểm tra mức chồng lấn và khả năng tách nhãn trước khi đọc hệ số.",
    ),
  ],
  [
    p(
      "A predicted profile is outside the observed wait ranges.",
      "Một tổ hợp dự đoán nằm ngoài phạm vi chờ đã quan sát.",
    ),
    p(
      "Label the prediction as extrapolation and obtain comparable validation data.",
      "Ghi rõ đây là ngoại suy và tìm dữ liệu tương đương để đánh giá.",
    ),
  ],
  [
    p(
      "The study must decide whether to send an operational alert.",
      "Nghiên cứu phải quyết định có gửi cảnh báo vận hành không.",
    ),
    p(
      "Choose a threshold using decision costs; do not interpret it as a coefficient change.",
      "Chọn ngưỡng theo chi phí quyết định; không đọc ngưỡng thành mức đổi hệ số.",
    ),
  ],
];

export function binaryOutcomesPool() {
  return interpretationPool("econometrics-binary", cases, match, diagnose);
}

export function binaryOutcomesReview() {
  return sectionReview(binaryOutcomesPool());
}
