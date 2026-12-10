import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const cases = [
  item(
    "A random sample of nine independent measurements comes from an approximately normal process. The population standard deviation is unknown.|Chín số đo lấy ngẫu nhiên, độc lập, từ quy trình có phân phối gần chuẩn. Chưa biết độ lệch chuẩn tổng thể.",
    "Student's t with eight degrees of freedom accounts for estimating the standard deviation.|Dùng t Student với tám bậc tự do để tính đến việc phải ước tính độ lệch chuẩn.",
    "Estimate the sampling spread of the mean as s divided by the square root of nine.|Ước tính độ phân tán của trung bình mẫu bằng s chia căn bậc hai của chín.",
    "Use the standard normal distribution because the population standard deviation is unknown.|Dùng chuẩn tắc vì chưa biết độ lệch chuẩn tổng thể.",
    "Use the sample standard deviation itself as the standard error of the mean.|Dùng chính độ lệch chuẩn mẫu làm sai số chuẩn của trung bình.",
  ),
  item(
    "An independent sample of six shipment weights has five nearly identical values and one extremely heavy shipment confirmed to be real.|Mẫu độc lập gồm sáu khối lượng kiện hàng có năm giá trị gần nhau và một kiện rất nặng đã xác nhận là số đo thật.",
    "A standard small-sample t analysis can be sensitive to the extreme observation.|Suy luận t thông thường với mẫu nhỏ có thể nhạy với quan sát cực đoan này.",
    "Report the unusual shipment, inspect the data shape and qualify any model-dependent conclusion.|Báo rõ kiện khác thường, xem hình dạng dữ liệu và nêu giới hạn của kết luận dựa trên mô hình.",
    "Small sample size makes the t reference valid for any population shape.|Mẫu nhỏ làm phân phối t phù hợp với mọi hình dạng tổng thể.",
    "Discard the shipment solely to obtain an interval narrow enough for the target.|Loại kiện hàng chỉ để khoảng tin cậy đủ hẹp so với mục tiêu.",
  ),
  item(
    "A one-sample 95% t interval for mean energy use is 11 to 15 kWh, using a method with satisfied assumptions.|Khoảng t một mẫu 95% cho mức tiêu thụ điện trung bình là từ 11 đến 15 kWh; các giả định của phương pháp đều thỏa.",
    "The corresponding two-sided t test would reject a population mean of 16 kWh at 5%.|Kiểm định t hai phía tương ứng sẽ bác bỏ trung bình tổng thể bằng 16 kWh ở mức 5%.",
    "Describe the interval as uncertainty about the mean, keeping the kWh unit and the target population.|Mô tả khoảng là độ bất định của trung bình, kèm đơn vị kWh và tổng thể cần ước lượng.",
    "The interval proves that at least 95% of individual units use 11 to 15 kWh.|Khoảng chứng minh ít nhất 95% số đơn vị riêng lẻ tiêu thụ từ 11 đến 15 kWh.",
    "Use a two-sample test with 16 kWh entered as a second sample.|Dùng kiểm định hai mẫu và nhập 16 kWh làm mẫu thứ hai.",
  ),
  item(
    "A fleet logs fuel use before and after a tune-up on each of 16 trucks, with measurements only on trucks that returned for follow-up.|Đội xe ghi mức tiêu hao nhiên liệu trước và sau bảo dưỡng cho từng xe trong 16 xe có quay lại để đo lần sau.",
    "The measurements are paired within each truck, so the basic analysis uses 16 differences.|Hai số đo ghép theo xe, nên phân tích cơ bản dùng 16 chênh lệch.",
    "Check the shape of these differences and investigate whether trucks that did not return could differ systematically.|Xem hình dạng dãy chênh lệch và tìm hiểu xe không quay lại có thể khác một cách có hệ thống không.",
    "The 32 measurements are 32 independent observations because they were taken on different dates.|32 số đo là 32 quan sát độc lập vì được ghi vào các ngày khác nhau.",
    "Examine only the before column for normality and use its spread for the paired interval.|Chỉ xem cột trước có chuẩn không rồi dùng độ phân tán cột đó cho khoảng ghép cặp.",
  ),
  item(
    "Independent samples from two mills have 18 and 42 temperature readings. The smaller sample has the larger measured standard deviation.|Hai mẫu độc lập từ hai nhà máy có 18 và 42 số đo nhiệt độ. Mẫu nhỏ hơn có độ lệch chuẩn quan sát lớn hơn.",
    "A variance-pooled analysis needs an equal-population-variance assumption; these summaries do not guarantee it.|Phân tích gộp phương sai cần giả định phương sai tổng thể bằng nhau; các số tóm tắt này không bảo đảm điều đó.",
    "Use the separate variance terms with a Welch degrees-of-freedom calculation if assumptions are otherwise reasonable.|Dùng hai số hạng phương sai riêng với bậc tự do Welch nếu các giả định còn lại hợp lý.",
    "The two samples should be paired because both measure temperature in the same unit.|Nên ghép hai mẫu vì cả hai đo nhiệt độ bằng cùng đơn vị.",
    "Use only the spread of the larger sample to standardize the difference.|Chỉ dùng độ phân tán của mẫu lớn hơn để chuẩn hóa chênh lệch.",
  ),
  item(
    "Two independent groups yield a mean difference of −4 seconds for new process minus old, with interval [−7, −1] seconds.|Hai nhóm độc lập cho hiệu trung bình của quy trình mới trừ cũ bằng −4 giây, với khoảng [−7; −1] giây.",
    "In the old-minus-new order, the estimate is +4 seconds and the interval is [1, 7] seconds.|Nếu lấy cũ trừ mới, ước lượng bằng +4 giây và khoảng là [1; 7] giây.",
    "State the subtraction order in the report and keep the unit in seconds.|Nêu thứ tự trừ trong báo cáo và giữ đơn vị giây.",
    "Reversing group order leaves the interval [−7, −1] unchanged.|Đảo thứ tự hai nhóm không làm đổi khoảng [−7; −1].",
    "Report that the new process is 4% faster without knowing the original mean time.|Báo quy trình mới nhanh hơn 4% dù chưa biết thời gian trung bình ban đầu.",
  ),
  item(
    "Engineers plan a two-sample test with unchanged variance and significance level. They now want the same power for a change of two minutes instead of four.|Các kỹ sư lập kế hoạch kiểm định hai mẫu với phương sai và mức ý nghĩa giữ nguyên. Nay họ muốn giữ cùng lực kiểm định cho thay đổi hai phút thay vì bốn.",
    "Detecting the smaller change at the same power generally requires more data.|Muốn phát hiện thay đổi nhỏ hơn với cùng lực kiểm định thì thường cần nhiều dữ liệu hơn.",
    "In a balanced normal planning approximation, allow roughly four times as many units per group and verify for the intended analysis.|Khi tính sơ bộ theo xấp xỉ chuẩn với hai nhóm bằng nhau, dự kiến khoảng gấp bốn số đơn vị mỗi nhóm rồi kiểm tra bằng phân tích định dùng.",
    "The smaller target effect will automatically give higher power in the same sample.|Mức thay đổi mục tiêu nhỏ hơn tự làm lực kiểm định tăng trên cùng cỡ mẫu.",
    "Keep the size and claim 80% power no matter what effect or spread is assumed.|Giữ nguyên cỡ mẫu và tuyên bố lực 80% bất kể mức thay đổi hay độ phân tán giả định.",
  ),
  item(
    "Two experiments have the same group sizes and group means. Experiment 2 has much larger residual variation.|Hai thí nghiệm có cùng cỡ nhóm và trung bình nhóm. Thí nghiệm 2 có biến thiên phần dư lớn hơn nhiều.",
    "Experiment 2 has the smaller F statistic because its within-group mean square is larger.|Thí nghiệm 2 có F nhỏ hơn vì trung bình bình phương trong nhóm lớn hơn.",
    "Compare the between-group signal relative to the residual mean square rather than compare means alone.|So biến thiên giữa nhóm với trung bình bình phương phần dư, thay vì chỉ so các trung bình.",
    "The larger residual spread increases the F statistic while group means are held fixed.|Khi giữ nguyên trung bình nhóm, độ phân tán phần dư lớn hơn làm F tăng.",
    "Compute F by dividing within-group variation by total variation in the ANOVA table.|Tính F bằng biến thiên trong nhóm chia tổng biến thiên trong bảng ANOVA.",
  ),
  item(
    "An ANOVA output for five materials and 45 independent specimens lists an F statistic but omits the reference degrees of freedom.|Kết quả ANOVA cho năm vật liệu và 45 mẫu vật độc lập ghi F nhưng thiếu bậc tự do đối chiếu.",
    "The reference degrees of freedom are four in the numerator and 40 in the denominator.|Bậc tự do đối chiếu là bốn ở tử số và 40 ở mẫu số.",
    "Read the upper tail at the observed F using both reference degrees of freedom.|Đọc diện tích đuôi phải tại F quan sát với cả hai bậc tự do đối chiếu.",
    "The denominator degrees of freedom are 44 because that is the total degrees of freedom.|Bậc tự do mẫu số là 44 vì đó là bậc tự do toàn bộ.",
    "Use the lower tail because the alternative says at least one mean differs.|Dùng đuôi trái vì Hₐ nói có ít nhất một trung bình khác.",
  ),
  item(
    "Three separate classrooms use different exercises, with every student's score included. A plot shows approximately normal residuals within each class.|Ba lớp dùng ba bài luyện khác nhau và đưa điểm của từng học viên vào phân tích. Đồ thị cho phần dư gần chuẩn trong từng lớp.",
    "The residual shape does not establish independence or isolate the exercise from classroom effects.|Hình dạng phần dư không chứng minh độc lập, cũng không tách được ảnh hưởng bài luyện khỏi ảnh hưởng của lớp.",
    "Examine how exercises were assigned and whether students share a classroom-level source of variation.|Xem cách phân bài luyện và liệu học viên trong cùng lớp có chung nguồn biến thiên nào không.",
    "Normal-looking residuals prove the errors are independent across students.|Phần dư trông gần chuẩn chứng minh sai số độc lập giữa học viên.",
    "Use Welch ANOVA and assume that automatically corrects dependence within the classroom.|Dùng ANOVA Welch và coi như phương pháp tự sửa sự phụ thuộc trong lớp.",
  ),
  item(
    "An omnibus F test for three coating types rejects the equality null. The unadjusted p-value for one pair is 0.03.|Kiểm định F chung cho ba loại lớp phủ bác bỏ giả thuyết các trung bình bằng nhau. Giá trị p chưa điều chỉnh của một cặp là 0,03.",
    "A p-value of 0.03 does not pass a Bonferroni threshold for all three pairs at family level 0.05.|Giá trị p bằng 0,03 không đạt ngưỡng Bonferroni cho cả ba cặp ở mức chung 0,05.",
    "Report the pair's estimated difference with an adjusted comparison or corresponding interval.|Báo chênh lệch ước lượng của cặp cùng kết quả so sánh đã điều chỉnh hoặc khoảng tương ứng.",
    "Rejecting overall equality establishes that all three pairs differ.|Bác bỏ giả thuyết chung chứng minh cả ba cặp đều khác nhau.",
    "Use 0.05 for each pair because the significant omnibus test removes multiplicity.|Dùng 0,05 cho mỗi cặp vì kiểm định chung có ý nghĩa đã loại bỏ vấn đề so sánh nhiều lần.",
  ),
  item(
    "A student selects four group comparisons after inspecting the plot but reports each as the only test made at 5%.|Sinh viên chọn bốn phép so sánh sau khi xem đồ thị nhưng báo từng phép như thể đó là phép kiểm định duy nhất ở mức 5%.",
    "The reported rule ignores both the multiple comparisons and selection after viewing the data.|Cách báo cáo bỏ qua cả việc so sánh nhiều lần lẫn việc chọn sau khi xem dữ liệu.",
    "Label the findings exploratory and plan prespecified contrasts or an adjustment covering the candidate family for a confirmatory analysis.|Ghi rõ đây là kết quả thăm dò; để xác nhận, định trước các so sánh hoặc dùng điều chỉnh bao quát nhóm so sánh có thể được chọn.",
    "Testing related pairs keeps the chance of any false rejection exactly at 5%.|Kiểm định các cặp liên quan giữ xác suất bác bỏ nhầm ít nhất một lần đúng bằng 5%.",
    "Report only the smallest p-value, which eliminates the need to describe the selection.|Chỉ báo giá trị p nhỏ nhất để khỏi phải nêu cách chọn.",
  ),
] as const;

const match = pairs([
  [
    "Spread estimated for an average of n independent observations.|Độ phân tán ước tính của trung bình từ n quan sát độc lập.",
    "Standard error of one mean|Sai số chuẩn của một trung bình",
  ],
  [
    "Treat a within-unit difference as one observation.|Coi chênh lệch trong một đơn vị là một quan sát.",
    "Paired t analysis|Phân tích t ghép cặp",
  ],
  [
    "Separate variances and approximate degrees of freedom for independent means.|Dùng phương sai riêng và bậc tự do xấp xỉ cho hai trung bình độc lập.",
    "Welch method|Phương pháp Welch",
  ],
  [
    "Probability of rejecting at a stated alternative.|Xác suất bác bỏ tại một giá trị đã nêu của giả thuyết đối.",
    "Power|Lực kiểm định",
  ],
  [
    "Between-group mean square divided by residual mean square.|Trung bình bình phương giữa nhóm chia trung bình bình phương phần dư.",
    "One-way F statistic|Thống kê F một yếu tố",
  ],
  [
    "A family level divided by the number of tests.|Mức chung chia cho số phép kiểm định.",
    "Bonferroni cutoff|Ngưỡng Bonferroni",
  ],
]);
const diagnose = pairs([
  [
    "A six-unit sample uses a standard normal cutoff even though its standard deviation is estimated from those six observations.|Mẫu sáu đơn vị dùng ngưỡng chuẩn tắc dù độ lệch chuẩn được ước tính từ chính sáu quan sát.",
    "If the design and data shape support it, use a t reference with five degrees of freedom.|Nếu thiết kế và hình dạng dữ liệu phù hợp, dùng phân phối t với năm bậc tự do.",
  ],
  [
    "A before-and-after dataset loses the link between each case's measurements.|Dữ liệu trước và sau bị mất liên kết giữa các số đo của từng đơn vị.",
    "Recover the pair identifiers and analyze one difference per complete case.|Khôi phục mã ghép cặp và phân tích một chênh lệch cho mỗi đơn vị có đủ hai số đo.",
  ],
  [
    "The target power is quoted without saying which difference is to be detected.|Báo lực kiểm định mục tiêu mà không nêu chênh lệch cần phát hiện.",
    "State a meaningful effect and assumed spread before computing a sample size.|Nêu mức thay đổi có ý nghĩa và độ phân tán giả định rồi mới tính cỡ mẫu.",
  ],
  [
    "An ANOVA calculation puts total mean square in the denominator of F.|Phép tính ANOVA dùng trung bình bình phương toàn bộ làm mẫu số của F.",
    "Use the residual mean square, obtained by dividing within-group SS by its own df.|Dùng trung bình bình phương phần dư: chia tổng bình phương trong nhóm cho bậc tự do tương ứng.",
  ],
  [
    "A single pooled histogram looks roughly bell-shaped but group spreads differ strongly.|Một biểu đồ gộp trông gần hình chuông nhưng độ phân tán giữa các nhóm rất khác nhau.",
    "Inspect spread and shape by group before relying on classical ANOVA.|Xem độ phân tán và hình dạng theo từng nhóm trước khi dùng ANOVA cổ điển.",
  ],
  [
    "A report treats a significant omnibus test as confirmation of a particular pair without testing it.|Báo cáo coi kiểm định chung có ý nghĩa là xác nhận một cặp cụ thể dù không kiểm định cặp đó.",
    "Estimate the chosen pair's contrast and account for testing multiple comparisons if appropriate.|Ước lượng chênh lệch của cặp cần so và điều chỉnh theo số phép so sánh khi phù hợp.",
  ],
]);

export const numericalReview = () =>
  bisReview("statistics-inference-for-numerical-data", cases, match, diagnose);
