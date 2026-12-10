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
      "A treasury survey records one value for each province in the same quarter.",
      "Khảo sát ngân sách ghi một giá trị cho mỗi tỉnh trong cùng một quý.",
    ),
    p(
      "This is a cross section of provinces.",
      "Đây là dữ liệu chéo theo tỉnh.",
    ),
    p(
      "State the common quarter and the unit represented by each row.",
      "Nêu rõ quý chung và đơn vị của từng dòng.",
    ),
    p(
      "This is a time series because the quarterly date is recorded.",
      "Đây là chuỗi thời gian vì có ghi mốc quý.",
    ),
    p(
      "Treat the province codes as successive time periods.",
      "Coi mã tỉnh là các mốc thời gian nối tiếp.",
    ),
  ],
  [
    p(
      "A market index is recorded once per trading day for a year.",
      "Một chỉ số thị trường được ghi một lần mỗi ngày giao dịch trong một năm.",
    ),
    p(
      "The data form a time series for one index.",
      "Đây là chuỗi thời gian của một chỉ số.",
    ),
    p(
      "Retain calendar order and distinguish missing observations from non-trading days.",
      "Giữ thứ tự ngày và phân biệt quan sát thiếu với ngày không giao dịch.",
    ),
    p(
      "Each date is a different firm in a cross section.",
      "Mỗi ngày là một doanh nghiệp khác trong mẫu chéo.",
    ),
    p(
      "Shuffle the days before studying a time pattern.",
      "Xáo trộn thứ tự ngày trước khi nghiên cứu diễn biến theo thời gian.",
    ),
  ],
  [
    p(
      "An agency observes many employers each year but cannot tell which employers repeat.",
      "Cơ quan khảo sát nhiều nơi sử dụng lao động mỗi năm nhưng không biết đơn vị nào lặp lại.",
    ),
    p(
      "The observations are repeated cross sections, not an identified employer panel.",
      "Đây là các mẫu chéo lặp lại, không phải dữ liệu bảng nhận diện được từng đơn vị.",
    ),
    p(
      "Limit the comparison to group summaries unless records can be linked reliably.",
      "Chỉ so các chỉ tiêu của nhóm nếu chưa thể ghép hồ sơ đáng tin cậy.",
    ),
    p(
      "Employers on the same row number necessarily match across years.",
      "Các đơn vị cùng số thứ tự dòng chắc chắn là một qua các năm.",
    ),
    p(
      "Assign individual growth rates using row order.",
      "Tính mức tăng từng đơn vị dựa vào thứ tự dòng.",
    ),
  ],
  [
    p(
      "Business IDs are carried forward, but some recorded firms entered halfway through the observation window.",
      "Mã doanh nghiệp được giữ qua các kỳ nhưng một số doanh nghiệp chỉ xuất hiện từ giữa thời gian quan sát.",
    ),
    p(
      "This can be an unbalanced panel.",
      "Đây có thể là dữ liệu bảng không cân bằng.",
    ),
    p(
      "Report the coverage by period and investigate why rows are absent.",
      "Báo phạm vi quan sát theo kỳ và tìm hiểu vì sao thiếu dòng.",
    ),
    p(
      "Every valid panel has identical coverage for every firm.",
      "Dữ liệu bảng hợp lệ luôn quan sát mọi doanh nghiệp ở đủ các kỳ giống nhau.",
    ),
    p(
      "Record zero profit for every unobserved year.",
      "Ghi lợi nhuận bằng 0 cho mọi năm không có quan sát.",
    ),
  ],
  [
    p(
      "A regional table repeats each city ID once for each observed month.",
      "Bảng theo vùng lặp mã mỗi thành phố ở từng tháng được quan sát.",
    ),
    p(
      "City plus month is a candidate key at the city-month level.",
      "Cặp thành phố và tháng có thể làm khóa ở cấp thành phố–tháng.",
    ),
    p(
      "Check that this pair is unique before merging another monthly table.",
      "Kiểm tra cặp này có duy nhất không trước khi ghép bảng tháng khác.",
    ),
    p(
      "Every occurrence after the first city row is a duplicate.",
      "Mọi dòng sau lần đầu xuất hiện mã thành phố đều là dòng trùng.",
    ),
    p(
      "Keep only the latest row for each city and call the result a monthly panel.",
      "Chỉ giữ dòng mới nhất mỗi thành phố rồi gọi kết quả là dữ liệu bảng theo tháng.",
    ),
  ],
  [
    p(
      "A cost model is intended for ordering decisions; a proposed variable is recorded after the order ships.",
      "Mô hình chi phí dùng khi đặt hàng; một biến được đề xuất chỉ được ghi sau khi hàng đã gửi.",
    ),
    p(
      "That variable is not available at the decision time.",
      "Biến đó chưa có khi phải ra quyết định.",
    ),
    p(
      "Compare predictive performance using only information known by the order date.",
      "So khả năng dự đoán khi chỉ dùng thông tin đã có vào ngày đặt hàng.",
    ),
    p(
      "Every recorded field can be used because it appears in the finished dataset.",
      "Có thể dùng mọi trường vì chúng đều xuất hiện trong tập dữ liệu hoàn chỉnh.",
    ),
    p(
      "Ignore recording dates when selecting the model inputs.",
      "Bỏ qua thời điểm ghi nhận khi chọn biến đầu vào.",
    ),
  ],
  [
    p(
      "Branches volunteering for new software also received larger maintenance budgets.",
      "Các chi nhánh tự nguyện dùng phần mềm mới cũng được cấp ngân sách bảo trì cao hơn.",
    ),
    p(
      "A simple post-adoption difference can reflect budget differences as well as software.",
      "Chênh lệch sau khi dùng phần mềm có thể phản ánh cả phần mềm lẫn chênh lệch ngân sách.",
    ),
    p(
      "Check how rollout and budgets were assigned before making a causal claim.",
      "Kiểm tra cách phân bổ phần mềm và ngân sách trước khi kết luận nhân quả.",
    ),
    p(
      "Voluntary adoption makes the causal effect identifiable immediately.",
      "Chỉ cần triển khai tự nguyện là xác định được tác động nhân quả ngay.",
    ),
    p(
      "Attribute all subsequent productivity differences to the software.",
      "Quy toàn bộ chênh lệch năng suất sau đó cho phần mềm.",
    ),
  ],
  [
    p(
      "The study targets all exporters. The average shipment size is computed from 42 exporters in a sample.",
      "Nghiên cứu hướng đến mọi doanh nghiệp xuất khẩu. Cỡ lô hàng bình quân được tính từ 42 doanh nghiệp trong mẫu.",
    ),
    p(
      "The computed average is a sample statistic.",
      "Mức bình quân vừa tính là thống kê mẫu.",
    ),
    p(
      "State the population quantity it is intended to estimate and how the 42 units were selected.",
      "Nêu đại lượng tổng thể mà nó dùng để ước lượng và cách chọn 42 đơn vị.",
    ),
    p(
      "The computed value is the known population parameter.",
      "Giá trị vừa tính là tham số đã biết của tổng thể.",
    ),
    p(
      "Omit sampling information because the sample mean always equals the population mean.",
      "Không cần nêu cách chọn mẫu vì trung bình mẫu luôn bằng trung bình tổng thể.",
    ),
  ],
  [
    p(
      "One exceptionally large shipment is added to a set of ordinary shipments.",
      "Một lô hàng lớn bất thường được thêm vào nhóm các lô hàng thông thường.",
    ),
    p(
      "The mean can increase substantially even if the median changes little.",
      "Trung bình có thể tăng mạnh dù trung vị chỉ đổi ít.",
    ),
    p(
      "Report both center measures and inspect the high end of the distribution.",
      "Báo cả hai thước đo trung tâm và xem nhóm giá trị cao.",
    ),
    p(
      "The median must be pulled upward by the entire size of the outlier.",
      "Trung vị chắc chắn tăng theo toàn bộ độ lớn của giá trị cực đoan.",
    ),
    p(
      "Use the mean alone as proof that most shipments became larger.",
      "Chỉ dùng trung bình để chứng minh phần lớn lô hàng lớn hơn.",
    ),
  ],
  [
    p(
      "Warehouse area is recoded from square meters to a unit 100 times smaller; the same areas receive numbers 100 times as large.",
      "Diện tích kho chuyển từ mét vuông sang đơn vị nhỏ hơn 100 lần, nên các giá trị số lớn gấp 100 lần.",
    ),
    p(
      "The area variance is multiplied by 10,000.",
      "Phương sai của diện tích nhân 10.000.",
    ),
    p(
      "Check that the standard deviation scales only by 100.",
      "Kiểm tra độ lệch chuẩn chỉ nhân 100.",
    ),
    p(
      "Variance is unitless and stays unchanged.",
      "Phương sai không có đơn vị nên không đổi.",
    ),
    p(
      "Compare variance values in the two scales without conversion.",
      "So phương sai ở hai thang đo mà không quy đổi.",
    ),
  ],
  [
    p(
      "The same positive conversion multiplies every reported expenditure by 1,000 while household sizes stay unchanged.",
      "Cùng một phép quy đổi dương nhân mọi giá trị chi tiêu với 1.000, còn quy mô hộ giữ nguyên.",
    ),
    p(
      "Expenditure covariance with household size is multiplied by 1,000.",
      "Hiệp phương sai giữa chi tiêu và quy mô hộ nhân 1.000.",
    ),
    p(
      "Use the correlation to report standardized co-movement; it is unchanged by that conversion.",
      "Dùng hệ số tương quan để báo chiều và độ mạnh của liên hệ tuyến tính đã chuẩn hóa; phép đổi trên không làm nó thay đổi.",
    ),
    p(
      "Correlation also becomes 1,000 times larger.",
      "Hệ số tương quan cũng lớn gấp 1.000 lần.",
    ),
    p(
      "Report the larger covariance as evidence of a stronger underlying relationship.",
      "Dùng hiệp phương sai lớn hơn để khẳng định mối liên hệ thực tế mạnh hơn.",
    ),
  ],
  [
    p(
      "A nearly symmetric U-shape is visible in paired cost and output data, but linear correlation is near zero.",
      "Đồ thị cặp chi phí và sản lượng gần đối xứng theo hình chữ U, nhưng tương quan tuyến tính gần 0.",
    ),
    p(
      "Near-zero correlation does not rule out a strong nonlinear relationship.",
      "Tương quan gần 0 không loại trừ mối quan hệ phi tuyến mạnh.",
    ),
    p(
      "Inspect the paired plot and evaluate a plausible curved relationship.",
      "Xem đồ thị theo cặp và đánh giá một dạng quan hệ cong hợp lý.",
    ),
    p(
      "Correlation near zero rules out all systematic relationships.",
      "Tương quan gần 0 loại trừ mọi quan hệ có hệ thống.",
    ),
    p(
      "Delete one arm of the curve before inspecting the relationship.",
      "Xóa một nhánh chữ U trước khi xem mối quan hệ.",
    ),
  ],
  [
    p(
      "Across repeated samples, the mean order size changes less than individual order sizes vary.",
      "Khi lấy mẫu lặp lại, lượng đặt trung bình dao động ít hơn mức chênh lệch giữa các đơn hàng riêng lẻ.",
    ),
    p(
      "Sampling spread of a statistic differs from spread of individual observations.",
      "Độ dao động của thống kê giữa các mẫu khác với độ phân tán giữa các quan sát riêng lẻ.",
    ),
    p(
      "Use a standard error to quantify uncertainty in the sample mean.",
      "Dùng sai số chuẩn để đo độ bất định của trung bình mẫu.",
    ),
    p(
      "The sample standard deviation is by definition the standard error of the mean.",
      "Theo định nghĩa, độ lệch chuẩn mẫu chính là sai số chuẩn của trung bình.",
    ),
    p(
      "Interpret the dispersion of individual orders as dispersion of repeated means.",
      "Diễn giải độ phân tán giữa các đơn như độ phân tán của các trung bình qua nhiều mẫu.",
    ),
  ],
  [
    p(
      "An auditor tests a normal population's mean using 12 independent measurements and an unknown population variance.",
      "Kiểm toán viên kiểm định trung bình của tổng thể chuẩn từ 12 số đo độc lập; phương sai tổng thể chưa biết.",
    ),
    p(
      "The classical t reference has 11 degrees of freedom.",
      "Phân phối t tham chiếu cổ điển có 11 bậc tự do.",
    ),
    p(
      "Use the sample standard deviation in the standard error.",
      "Dùng độ lệch chuẩn mẫu trong công thức sai số chuẩn.",
    ),
    p(
      "The exact reference is standard normal just because the population is normal.",
      "Chỉ cần tổng thể chuẩn thì phân phối tham chiếu chính xác là chuẩn tắc.",
    ),
    p(
      "Set the degrees of freedom equal to 12 without accounting for the estimated mean.",
      "Đặt bậc tự do bằng 12 mà không tính đến việc đã ước lượng trung bình.",
    ),
  ],
  [
    p(
      "The goal is to test a specified variance for a single independently sampled normal population.",
      "Mục tiêu là kiểm định một giá trị phương sai cụ thể cho một tổng thể chuẩn được lấy mẫu độc lập.",
    ),
    p(
      "The classical exact reference is chi-squared.",
      "Phân phối tham chiếu chính xác theo cách cổ điển là chi bình phương.",
    ),
    p(
      "Use the sample variance and the n − 1 degrees of freedom.",
      "Dùng phương sai mẫu và n − 1 bậc tự do.",
    ),
    p(
      "Use a one-sample t reference for the variance directly.",
      "Dùng trực tiếp phân phối t một mẫu làm tham chiếu cho phương sai.",
    ),
    p(
      "Replace squared deviations with the signed sum of deviations.",
      "Thay tổng bình phương độ lệch bằng tổng độ lệch có dấu.",
    ),
  ],
  [
    p(
      "Two independent samples come from normal populations; the question concerns equality of their variances.",
      "Hai mẫu độc lập lấy từ hai tổng thể chuẩn; câu hỏi là phương sai của hai tổng thể có bằng nhau không.",
    ),
    p(
      "The classical comparison uses an F reference for the ratio of sample variances.",
      "Cách kiểm định cổ điển dùng phân phối F cho tỷ số của hai phương sai mẫu.",
    ),
    p(
      "State the numerator and denominator and use their respective degrees of freedom.",
      "Nêu rõ phương sai ở tử và mẫu, rồi dùng bậc tự do tương ứng.",
    ),
    p(
      "A difference in sample means is the test statistic for equal variances.",
      "Chênh lệch trung bình mẫu là thống kê kiểm định hai phương sai bằng nhau.",
    ),
    p(
      "Use the population sample sizes interchangeably in the ratio's two degrees of freedom.",
      "Dùng lẫn cỡ hai mẫu khi xác định bậc tự do phía tử và phía mẫu.",
    ),
  ],
  [
    p(
      "Every machine is measured before and after maintenance, and both readings retain the same machine ID.",
      "Mỗi máy được đo trước và sau bảo trì, hai số đo giữ cùng mã máy.",
    ),
    p(
      "The quantitative mean comparison is paired by machine.",
      "So sánh trung bình định lượng là phép so sánh ghép cặp theo máy.",
    ),
    p(
      "Analyze the differences for the matched machines and check the distribution of differences.",
      "Phân tích chênh lệch ở các máy ghép được và kiểm tra phân phối của chênh lệch.",
    ),
    p(
      "Readings before and after are independent because their dates differ.",
      "Hai số đo trước và sau độc lập vì khác ngày.",
    ),
    p(
      "Discard IDs and compare the readings with an independent-samples formula.",
      "Bỏ mã máy và so số đo bằng công thức hai mẫu độc lập.",
    ),
  ],
  [
    p(
      "Quantitative response times are compared across two independently sampled service centers; their spreads differ.",
      "So sánh thời gian phản hồi định lượng của hai trung tâm lấy mẫu độc lập; độ phân tán của hai nhóm khác nhau.",
    ),
    p(
      "A Welch mean comparison need not impose equal variances.",
      "So sánh trung bình bằng Welch không cần áp đặt hai phương sai bằng nhau.",
    ),
    p(
      "Check sample sizes and skew before relying on its t approximation.",
      "Kiểm tra cỡ mẫu và độ lệch trước khi dựa vào xấp xỉ t.",
    ),
    p(
      "Independence implies equal population variances.",
      "Mẫu độc lập kéo theo phương sai hai tổng thể bằng nhau.",
    ),
    p(
      "Pair records simply because the two samples have the same size.",
      "Ghép cặp chỉ vì hai mẫu có cùng cỡ.",
    ),
  ],
  [
    p(
      "Success means approved within 48 hours, and the sample records approval status for every eligible request.",
      "Trường hợp đạt là yêu cầu được duyệt trong vòng 48 giờ; mẫu ghi trạng thái của mọi yêu cầu đủ điều kiện.",
    ),
    p(
      "A zero–one indicator can estimate the population proportion approved within that window.",
      "Biến chỉ báo 0–1 có thể dùng để ước lượng tỷ lệ yêu cầu được duyệt trong khoảng thời gian đó.",
    ),
    p(
      "Keep all eligible requests in the denominator, not only the requests approved quickly.",
      "Giữ mọi yêu cầu đủ điều kiện trong mẫu số, không chỉ các yêu cầu duyệt nhanh.",
    ),
    p(
      "Average the time of successful cases to estimate the approval proportion.",
      "Lấy thời gian trung bình của các hồ sơ đạt để ước lượng tỷ lệ được duyệt.",
    ),
    p(
      "Drop the non-successes before computing the sample proportion.",
      "Loại các trường hợp không đạt trước khi tính tỷ lệ mẫu.",
    ),
  ],
  [
    p(
      "A probability sample records 0 events in 18 eligible loans.",
      "Một mẫu chọn theo xác suất ghi 0 biến cố trong 18 khoản vay đủ điều kiện.",
    ),
    p(
      "The observed event proportion is zero, but the population rate is not thereby known to be zero.",
      "Tỷ lệ quan sát bằng 0, nhưng chưa thể biết tỷ lệ tổng thể cũng bằng 0.",
    ),
    p(
      "Use a count-based interval appropriate to the sampling assumptions rather than a zero-width normal interval.",
      "Dùng khoảng dựa trên số đếm phù hợp giả định lấy mẫu, thay vì khoảng chuẩn có độ rộng bằng 0.",
    ),
    p(
      "No events in the sample proves the event is impossible in the population.",
      "Không có biến cố trong mẫu chứng minh biến cố không thể xảy ra trong tổng thể.",
    ),
    p(
      "Report zero sampling uncertainty because the observed proportion is zero.",
      "Báo độ bất định bằng 0 vì tỷ lệ quan sát bằng 0.",
    ),
  ],
];

const match: readonly Pair[] = [
  [
    p("Parameter", "Tham số"),
    p(
      "A quantity defined for the target population",
      "Đại lượng được xác định cho tổng thể cần nghiên cứu",
    ),
  ],
  [
    p("Estimate", "Giá trị ước lượng"),
    p(
      "The numerical result from applying an estimator to the observed sample",
      "Kết quả bằng số khi áp dụng phương pháp ước lượng cho mẫu đã quan sát",
    ),
  ],
  [
    p("Repeated cross sections", "Các mẫu chéo lặp lại"),
    p(
      "Samples at multiple dates without necessarily tracking the same units",
      "Mẫu ở nhiều thời điểm, không nhất thiết theo dõi cùng đơn vị",
    ),
  ],
  [
    p("Panel key", "Khóa dữ liệu bảng"),
    p(
      "A combination that identifies the tracked unit and the period",
      "Tổ hợp xác định đơn vị được theo dõi và thời kỳ",
    ),
  ],
  [
    p("Standard error", "Sai số chuẩn"),
    p(
      "The standard deviation of a statistic's sampling distribution, often estimated",
      "Độ lệch chuẩn của phân phối lấy mẫu của một thống kê, thường phải ước lượng",
    ),
  ],
  [
    p("Correlation", "Hệ số tương quan"),
    p(
      "A unitless measure of linear co-movement when both variables vary",
      "Thước đo không có đơn vị về liên hệ tuyến tính khi cả hai biến có biến thiên",
    ),
  ],
];
const diagnose: readonly Pair[] = [
  [
    p(
      "A paired study has separate before and after files.",
      "Nghiên cứu ghép cặp có hai tệp trước và sau.",
    ),
    p(
      "Match by verified identifier before calculating within-unit differences.",
      "Ghép theo mã đã kiểm chứng rồi mới tính chênh lệch trong từng đơn vị.",
    ),
  ],
  [
    p(
      "A merge produces two records for one expected unit-period.",
      "Sau khi ghép, một đơn vị trong cùng kỳ xuất hiện hai dòng.",
    ),
    p(
      "Check key uniqueness and original table granularity before aggregation.",
      "Kiểm tra tính duy nhất của khóa và cấp độ của bảng gốc trước khi tổng hợp.",
    ),
  ],
  [
    p(
      "A ratio of two sample variances will be judged against a classical exact reference.",
      "Tỷ số hai phương sai mẫu sẽ được đối chiếu với phân phối tham chiếu cổ điển chính xác.",
    ),
    p(
      "Check normality and independent sampling for the two populations.",
      "Kiểm tra điều kiện chuẩn và lấy mẫu độc lập của hai tổng thể.",
    ),
  ],
  [
    p(
      "There are almost no recorded successes in a small probability sample.",
      "Mẫu xác suất nhỏ hầu như không có trường hợp đạt.",
    ),
    p(
      "Use a count-based method rather than assuming approximately normal proportion errors.",
      "Dùng phương pháp dựa trên số đếm thay vì giả định sai số của tỷ lệ gần chuẩn.",
    ),
  ],
  [
    p(
      "Forecast inputs include fields added after the decision deadline.",
      "Đầu vào dự báo chứa trường chỉ được bổ sung sau hạn ra quyết định.",
    ),
    p(
      "Rebuild the forecast inputs using only fields available at the deadline.",
      "Lập lại đầu vào và chỉ dùng trường có sẵn trước hạn.",
    ),
  ],
  [
    p(
      "Intervention and comparison groups had different eligibility rules.",
      "Nhóm can thiệp và nhóm so sánh áp dụng điều kiện tham gia khác nhau.",
    ),
    p(
      "Review selection and research design before attributing the difference to the intervention.",
      "Xem lại cách chọn nhóm và thiết kế nghiên cứu trước khi quy chênh lệch cho can thiệp.",
    ),
  ],
];

export function economicDataPool() {
  return interpretationPool("econometrics-review", cases, match, diagnose);
}

export function economicDataReview() {
  return sectionReview(economicDataPool());
}
