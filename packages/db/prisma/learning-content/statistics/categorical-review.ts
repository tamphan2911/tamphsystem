import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const cases = [
  item(
    "An independent test of 100 lamps finds nine failures. The prespecified hypothesis is that the failure rate is higher than 3%.|Thử độc lập 100 bóng đèn cho chín bóng hỏng. Giả thuyết đối đã định trước là tỷ lệ hỏng cao hơn 3%.",
    "The expected failure count under the null is three, too few for the usual normal test.|Số bóng hỏng kỳ vọng theo H₀ là ba, quá ít để dùng kiểm định chuẩn thông thường.",
    "If the common-rate model holds under the null, sum binomial probabilities for nine failures or more.|Nếu mô hình có cùng xác suất theo H₀ phù hợp, cộng xác suất nhị thức từ chín bóng hỏng trở lên.",
    "Use nine as the expected failure count because it was measured.|Dùng chín làm số bóng hỏng kỳ vọng vì đó là số đã đo.",
    "Choose the lower tail of the null distribution to test an increase in failures.|Chọn đuôi trái của phân phối theo H₀ để kiểm định tỷ lệ hỏng tăng.",
  ),
  item(
    "A survey plans a 95% proportion interval with a margin of error no greater than five percentage points, with no credible prior estimate of the rate.|Một khảo sát dự định lập khoảng tin cậy 95% cho tỷ lệ, với biên sai số không quá năm điểm phần trăm, nhưng chưa có tỷ lệ dự kiến đáng tin cậy.",
    "A planning rate of 0.50 is conservative for the usual normal margin formula.|Tỷ lệ dự kiến 0,50 cho cỡ mẫu thận trọng theo công thức biên sai số chuẩn thông thường.",
    "Use a margin of 0.05 in the formula and round the required number of complete observations upward.|Dùng biên 0,05 trong công thức và làm tròn lên số quan sát hoàn tất cần có.",
    "A planning rate of 0.01 gives the largest possible required sample size.|Tỷ lệ dự kiến 0,01 cho cỡ mẫu cần thiết lớn nhất.",
    "Round the result downward to meet the maximum allowed margin.|Làm tròn kết quả xuống để đáp ứng biên sai số tối đa cho phép.",
  ),
  item(
    "Two independent random samples contain 45 on-time deliveries among 75 from carrier A and 95 among 190 from carrier B.|Hai mẫu ngẫu nhiên độc lập có 45 đơn giao đúng hạn trong 75 đơn của hãng A và 95 đơn trong 190 đơn của hãng B.",
    "The estimated A minus B difference is +10 percentage points.|Ước lượng chênh lệch A trừ B bằng +10 điểm phần trăm.",
    "Calculate the interval standard error using each carrier's own rate and sample size.|Tính sai số chuẩn của khoảng bằng tỷ lệ và cỡ mẫu riêng của từng hãng.",
    "The raw count of on-time deliveries proves carrier A has a lower on-time rate.|Số đơn đúng hạn ít hơn chứng minh hãng A có tỷ lệ giao đúng hạn thấp hơn.",
    "Divide each on-time count by the combined total before comparing the carriers.|Chia mỗi số đơn đúng hạn cho tổng chung trước khi so hai hãng.",
  ),
  item(
    "Each participant marks yes or no before and after a training session. An analyst proposes a comparison treating the two columns as independent groups.|Mỗi người chọn có hoặc không trước và sau một buổi tập huấn. Nhà phân tích đề xuất coi hai cột là hai nhóm độc lập.",
    "The responses are paired within person, so the independent-groups standard error is not justified by the design.|Hai câu trả lời được ghép theo từng người; thiết kế không cho phép dùng sai số chuẩn của hai nhóm độc lập.",
    "Preserve participant identifiers and count the two types of changes between yes and no.|Giữ mã người tham gia và đếm hai kiểu đổi từ có sang không hoặc ngược lại.",
    "Once the sample sizes match, the two groups can be treated as independent.|Khi cỡ mẫu bằng nhau, có thể coi hai nhóm độc lập.",
    "Randomly reorder the after responses to make the original before-and-after data independent.|Xáo ngẫu nhiên các câu trả lời sau buổi học để dữ liệu trước và sau ban đầu trở thành độc lập.",
  ),
  item(
    "Two independent samples have 36 successes among 60 units and 24 among 80. A normal test of equality of the underlying rates is planned.|Hai mẫu độc lập có 36 trường hợp cần đếm trong 60 và 24 trong 80. Dự kiến kiểm định chuẩn xem hai tỷ lệ tổng thể có bằng nhau không.",
    "The pooled null estimate is 60/140, not the simple mean of the two sample fractions.|Tỷ lệ gộp theo H₀ là 60/140, không phải trung bình đơn của hai tỷ lệ mẫu.",
    "Check each group's expected successes and failures using the pooled null rate.|Kiểm tra số có và không có kết quả kỳ vọng trong từng nhóm bằng tỷ lệ gộp theo H₀.",
    "Equality makes the pooled rate 0.45 regardless of unequal group sizes.|Giả thuyết bằng nhau làm tỷ lệ gộp bằng 0,45 bất kể cỡ nhóm khác nhau.",
    "Use the successes and failures of only the larger sample when checking both groups.|Chỉ dùng số có và không có kết quả của mẫu lớn hơn để kiểm tra cả hai nhóm.",
  ),
  item(
    "A team plans a two-group test with a null difference of +0.08, not zero.|Nhóm dự định kiểm định hai nhóm với chênh lệch theo H₀ là +0,08, không phải 0.",
    "The null does not posit a common rate, so the simple pooled equality test does not apply.|H₀ không giả định tỷ lệ chung, nên phép kiểm định bằng nhau dùng tỷ lệ gộp đơn giản không áp dụng được.",
    "Use an approach designed for a nonzero null contrast and check the design and count conditions.|Dùng phương pháp phù hợp với chênh lệch theo H₀ khác 0 và kiểm tra điều kiện về thiết kế và số đếm.",
    "The two rates are equal under any null hypothesis about their difference.|Hai tỷ lệ bằng nhau dưới mọi giả thuyết không về chênh lệch.",
    "Replace the actual benchmark with zero to use a familiar formula without changing the question.|Đổi mốc thật thành 0 để dùng công thức quen thuộc mà vẫn cho rằng câu hỏi không đổi.",
  ),
  item(
    "A depot samples 150 independent shipments to check a fixed three-class target mix of 20%, 50% and 30%.|Kho lấy mẫu 150 lô hàng độc lập để so với cơ cấu mục tiêu cố định gồm ba nhóm: 20%, 50% và 30%.",
    "A one-way goodness-of-fit test compares the counts with 30, 75 and 45.|Kiểm định độ phù hợp một chiều so các số đếm với 30, 75 và 45.",
    "Use two degrees of freedom if the target was specified rather than fitted to these data.|Dùng hai bậc tự do nếu cơ cấu được xác định trước, không ước lượng từ những dữ liệu này.",
    "A test of independence is required because there are three categories.|Cần kiểm định độc lập vì có ba nhóm.",
    "Use equal expected counts of 50 across the three classes, even though the target is unequal.|Dùng số kỳ vọng bằng nhau là 50 trong cả ba nhóm dù mục tiêu không chia đều.",
  ),
  item(
    "Two cells have the same absolute deviation of four from expectation; one expected count is 8 and the other is 32.|Hai ô cùng lệch bốn đơn vị về độ lớn so với số kỳ vọng; một ô kỳ vọng 8, ô kia kỳ vọng 32.",
    "The cell with expectation 8 contributes four times as much to the Pearson statistic.|Ô có số kỳ vọng 8 đóng góp gấp bốn lần vào thống kê Pearson.",
    "Inspect the sign of the original deviation before describing the direction.|Xem dấu của độ lệch ban đầu trước khi mô tả hướng chênh lệch.",
    "Equal absolute deviations produce the same contribution regardless of expected counts.|Cùng độ lệch tuyệt đối thì mức đóng góp giống nhau bất kể số kỳ vọng.",
    "Infer the sign from whether the squared contribution is above one.|Suy ra dấu dựa vào việc mức đóng góp đã bình phương có vượt một không.",
  ),
  item(
    "A goodness-of-fit table has one expected count of 2.5 despite a total sample size above 200.|Bảng kiểm định độ phù hợp có một số kỳ vọng là 2,5 dù tổng cỡ mẫu lớn hơn 200.",
    "The large overall total does not establish the textbook's chi-square approximation condition.|Tổng mẫu lớn không bảo đảm điều kiện xấp xỉ chi bình phương của giáo trình.",
    "Use a suitable small-count reference method or regroup only if a defensible category definition was planned.|Dùng phương pháp đối chiếu phù hợp với số đếm nhỏ, hoặc chỉ gộp nếu cách định nghĩa nhóm hợp lý đã được lập kế hoạch.",
    "All expected counts can be ignored once the sample total exceeds 200.|Có thể bỏ qua mọi số kỳ vọng nếu tổng mẫu vượt 200.",
    "Use a lower-tail p-value to compensate for the sparse cell.|Dùng giá trị p ở đuôi trái để bù cho ô có số kỳ vọng quá ít.",
  ),
  item(
    "A single random sample cross-classifies language preference and contact method. A row contains 90 of the 300 respondents, and a column contains 70.|Một mẫu ngẫu nhiên duy nhất phân loại người trả lời theo ngôn ngữ ưa dùng và cách liên hệ. Một hàng có 90 trong 300 người, một cột có 70.",
    "Independence gives an expected count of 21 at that intersection.|Theo giả định độc lập, số kỳ vọng ở ô giao là 21.",
    "Multiply the row total by the column share of 70/300.|Nhân tổng hàng với tỷ trọng của cột là 70/300.",
    "Independence makes the expected intersection equal to the entire column total of 70.|Giả định độc lập làm số kỳ vọng ở ô giao bằng cả tổng cột là 70.",
    "Divide the observed cell by its row total and use that result as the expected count.|Chia số quan sát của ô cho tổng hàng rồi dùng kết quả làm số kỳ vọng.",
  ),
  item(
    "A researcher separately samples clients from three offices and records one of four mutually exclusive satisfaction categories.|Nhà nghiên cứu lấy mẫu khách riêng ở ba văn phòng và ghi mỗi người vào đúng một trong bốn nhóm mức độ hài lòng.",
    "The question of whether the rating distribution is the same across offices is a homogeneity question.|Câu hỏi cơ cấu mức độ hài lòng có giống nhau giữa các văn phòng không là câu hỏi về tính đồng nhất.",
    "For a standard test with all cells possible and adequate expected counts, use six degrees of freedom.|Với kiểm định thông thường khi mọi ô đều có thể xuất hiện và số kỳ vọng đủ lớn, dùng sáu bậc tự do.",
    "The test compares raw group sizes rather than rating distributions.|Kiểm định so cỡ mẫu giữa các nhóm, không so cơ cấu mức độ hài lòng.",
    "Use 11 degrees of freedom simply because the table has 12 cells.|Dùng 11 bậc tự do chỉ vì bảng có 12 ô.",
  ),
  item(
    "A chi-square test rejects independence between membership category and transport mode in an observational survey.|Kiểm định chi bình phương bác bỏ tính độc lập giữa nhóm thành viên và phương tiện đi lại trong một khảo sát quan sát.",
    "There is evidence of an overall association under the test assumptions, not a proven causal effect.|Nếu các giả định của kiểm định thỏa, có bằng chứng về mối liên hệ chung chứ chưa chứng minh nhân quả.",
    "Describe row percentages and signed discrepancies to identify patterns for follow-up.|Mô tả tỷ lệ theo hàng và dấu của các độ lệch để xác định dạng chênh lệch cần tìm hiểu thêm.",
    "A significant table test proves every category of transport differs in every membership group.|Kiểm định cả bảng có ý nghĩa chứng minh mọi loại phương tiện đều khác ở mọi nhóm thành viên.",
    "Report the p-value as the fraction of trips caused by membership category.|Báo giá trị p như tỷ lệ chuyến đi do loại thành viên gây ra.",
  ),
] as const;

const match = pairs([
  [
    "One binary rate compared with a preset benchmark.|So một tỷ lệ nhị phân với một mốc đã định.",
    "One-proportion hypothesis test|Kiểm định giả thuyết cho một tỷ lệ",
  ],
  [
    "Total successes across groups divided by the combined group size under an equality null.|Tổng số có kết quả cần đếm chia tổng cỡ nhóm khi H₀ giả định bằng nhau.",
    "Pooled null proportion|Tỷ lệ gộp theo H₀",
  ],
  [
    "Intervals for a contrast combine the variances estimated at the two observed rates.|Khoảng cho chênh lệch cộng hai phương sai ước tính từ hai tỷ lệ quan sát.",
    "Unpooled standard error|Sai số chuẩn không gộp",
  ],
  [
    "One categorical outcome compared with a prespecified probability distribution.|So một kết quả phân loại với cơ cấu xác suất ấn định trước.",
    "Goodness-of-fit test|Kiểm định độ phù hợp",
  ],
  [
    "Two characteristics cross-tabulated within one sample; ask if their distributions are related.|Lập bảng chéo hai đặc điểm trong một mẫu để hỏi chúng có liên hệ không.",
    "Test of independence|Kiểm định độc lập",
  ],
  [
    "Separate independent samples from different populations; compare the distribution of the same outcome.|Lấy mẫu độc lập từ các tổng thể khác nhau và so phân phối của cùng một kết quả.",
    "Test of homogeneity|Kiểm định đồng nhất",
  ],
]);
const diagnose = pairs([
  [
    "A proportion interval is planned with no credible prior rate and with a precision target in percentage points.|Dự định lập khoảng cho tỷ lệ khi chưa có tỷ lệ dự kiến đáng tin, và mục tiêu độ chính xác đo bằng điểm phần trăm.",
    "Use 0.50 for conservative planning and convert the target margin to proportion units.|Dùng 0,50 để tính thận trọng và đổi biên mục tiêu sang đơn vị tỷ lệ.",
  ],
  [
    "A one-proportion hypothesis test uses the observed successes to check normality even though the null benchmark is known.|Kiểm định một tỷ lệ dùng số thành công quan sát để xét gần chuẩn dù đã có mốc H₀.",
    "Check the expected success and failure counts at the null benchmark.|Kiểm tra số thành công và thất bại kỳ vọng theo mốc H₀.",
  ],
  [
    "A two-group confidence interval uses the common rate from the equality test.|Khoảng tin cậy cho hai nhóm dùng tỷ lệ chung của phép kiểm định bằng nhau.",
    "Estimate the uncertainty in each group at its own rate before adding the variances.|Ước tính độ bất định của từng nhóm theo tỷ lệ riêng rồi cộng phương sai.",
  ],
  [
    "A one-way table uses equal expectations when the reference mix was stated as unequal.|Bảng một chiều dùng số kỳ vọng bằng nhau dù cơ cấu đối chiếu đã nêu không đều.",
    "Compute each expected count from the published share and the sample total.|Tính số kỳ vọng theo tỷ trọng đã nêu của từng nhóm và tổng cỡ mẫu.",
  ],
  [
    "A two-way expected table does not reproduce the observed row margins.|Bảng kỳ vọng hai chiều không khớp tổng hàng quan sát.",
    "For each row, apply the same set of overall column shares to its actual row size.|Trong mỗi hàng, áp cùng bộ tỷ trọng cột chung vào cỡ hàng quan sát.",
  ],
  [
    "An analyst reports that a cell is overrepresented solely because its squared contribution is large.|Nhà phân tích nói một ô cao hơn kỳ vọng chỉ vì mức đóng góp đã bình phương lớn.",
    "Check whether the observed count exceeds its expectation before claiming a surplus.|Kiểm tra số quan sát có lớn hơn số kỳ vọng không trước khi nói ô đó dư.",
  ],
]);

export const categoricalReview = () =>
  bisReview(
    "statistics-inference-for-categorical-data",
    cases,
    match,
    diagnose,
  );
