import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const cases = [
  item(
    "A library wants the fraction of all eligible resident cards renewed by their expiry date last year. It audits 800 eligible cards and finds 464 on-time renewals.|Thư viện cần biết tỷ lệ thẻ cư dân đủ điều kiện được gia hạn trước hoặc đúng ngày hết hạn trong năm qua. Họ kiểm tra 800 thẻ đủ điều kiện và thấy 464 thẻ gia hạn đúng hạn.",
    "The 58% from the audit is a sample estimate of the population fraction.|Mức 58% tính từ đợt kiểm tra là ước lượng mẫu của tỷ lệ tổng thể.",
    "Define the parameter using all eligible resident cards, including those not audited.|Định nghĩa tham số trên toàn bộ thẻ cư dân đủ điều kiện, kể cả thẻ không nằm trong mẫu kiểm tra.",
    "The population parameter is 464 because that many cards were renewed on time.|Tham số tổng thể là 464 vì có từng ấy thẻ gia hạn đúng hạn.",
    "Restrict the target denominator to cards that were eventually renewed.|Thu hẹp mẫu số của đại lượng đích vào các thẻ đã được gia hạn, dù đúng hay quá hạn.",
  ),
  item(
    "An auditor takes 500 independent samples of 80 orders under the same design and calculates a proportion for each sample.|Kiểm tra viên lấy 500 mẫu độc lập theo cùng một thiết kế, mỗi mẫu gồm 80 đơn, rồi tính một tỷ lệ cho mỗi mẫu.",
    "The 500 proportions approximate the sampling distribution at sample size 80.|500 tỷ lệ cho ta hình dung gần đúng về phân phối lấy mẫu ứng với cỡ mẫu 80.",
    "Use the spread of those 500 estimates to approximate the standard error for one sample of 80.|Dùng độ phân tán của 500 ước lượng để xấp xỉ sai số chuẩn của một mẫu 80 đơn.",
    "The standard error is the proportion of individual orders with the outcome.|Sai số chuẩn là tỷ lệ trong các đơn riêng lẻ có kết quả đang xét.",
    "Treat the 500 estimates as a single sample with one binary result per estimate.|Coi 500 ước lượng là một mẫu gồm 500 kết quả nhị phân.",
  ),
  item(
    "A school repeats an email-only survey four times as large as before. A large share of families has no email address on file.|Trường lặp lại khảo sát chỉ qua email với cỡ mẫu gấp bốn lần. Một phần lớn gia đình không có địa chỉ email trong hồ sơ.",
    "A larger sample can improve precision within the email frame without fixing undercoverage.|Mẫu lớn hơn có thể cho ước lượng ít dao động hơn trong khung email, nhưng không khắc phục việc bỏ sót nhóm khác.",
    "Use outreach that can include families without an email address before generalizing to all families.|Bổ sung cách liên hệ với gia đình không có email trước khi suy rộng ra tất cả gia đình.",
    "An estimate from a sample four times larger is necessarily closer to the target population value.|Ước lượng từ mẫu lớn gấp bốn chắc chắn gần giá trị tổng thể đích hơn.",
    "Report the shorter interval as proof that the email frame represents all families.|Dùng khoảng hẹp hơn làm bằng chứng rằng khung email đại diện cho mọi gia đình.",
  ),
  item(
    "A simple random sample of 500 parts from a register with 50,000 distinct parts finds only two with a missing mark.|Một mẫu ngẫu nhiên đơn gồm 500 linh kiện từ danh sách 50.000 linh kiện khác nhau chỉ thấy hai linh kiện thiếu dấu.",
    "The sampling fraction is small, but the observed success count is too low for the usual normal interval.|Tỷ lệ lấy mẫu nhỏ, nhưng số quan sát có kết quả cần đếm quá ít để dùng khoảng chuẩn thông thường.",
    "Choose a proportion method appropriate for a count of two rather than use the ordinary normal interval.|Chọn phương pháp ước lượng tỷ lệ phù hợp khi chỉ đếm được hai trường hợp, thay vì dùng khoảng chuẩn thông thường.",
    "A sample of 500 satisfies the normal count condition regardless of the observed outcomes.|Cỡ mẫu 500 luôn thỏa điều kiện số đếm của xấp xỉ chuẩn, bất kể kết quả quan sát.",
    "Set any negative endpoint to zero and keep the original nominal coverage claim unchanged.|Đưa đầu mút âm về 0 mà vẫn giữ nguyên tuyên bố về mức bao phủ của phương pháp cũ.",
  ),
  item(
    "A local survey with sound sampling reports a 90% proportion interval. The editor asks for a 99% interval from the same observations and method.|Khảo sát địa phương có cách lấy mẫu phù hợp và báo khoảng tin cậy 90% cho một tỷ lệ. Biên tập viên yêu cầu khoảng 99% từ cùng dữ liệu và phương pháp.",
    "The new interval is wider and centered at the same sample proportion.|Khoảng mới rộng hơn và vẫn có tâm tại cùng tỷ lệ mẫu.",
    "Change the normal critical multiplier, keeping the estimated standard error unchanged.|Đổi hệ số tới hạn chuẩn và giữ nguyên sai số chuẩn ước tính.",
    "A higher confidence level makes the point estimate more precise in that sample.|Mức tin cậy cao hơn làm ước lượng điểm của mẫu chính xác hơn.",
    "Shrink the margin to reflect the higher requested confidence level.|Thu hẹp biên sai số để phản ánh mức tin cậy cao hơn.",
  ),
  item(
    "A published 95% interval estimates the proportion of eligible vouchers redeemed by Friday.|Khoảng tin cậy 95% được công bố để ước lượng tỷ lệ phiếu đủ điều kiện đã được sử dụng tính đến thứ Sáu.",
    "The level describes repeated coverage of the fixed population proportion under the stated procedure.|Mức tin cậy nói về khả năng bao phủ tỷ lệ tổng thể cố định khi lặp lại phương pháp đã nêu.",
    "Report the eligible population, deadline and assumptions along with the interval.|Báo kèm tổng thể phiếu đủ điều kiện, hạn cuối và các giả định.",
    "Ninety-five percent of eligible vouchers necessarily have individual redemption probabilities within these endpoints.|Chắc chắn 95% số phiếu đủ điều kiện có xác suất sử dụng riêng nằm giữa hai đầu mút.",
    "Report that the parameter has a 95% probability of moving into this observed interval.|Báo rằng tham số có xác suất 95% dịch chuyển vào khoảng vừa tính.",
  ),
  item(
    "A district asks whether enrollment differs in either direction from a 30% policy benchmark. A preliminary sample estimate is 32%.|Quận hỏi tỷ lệ ghi danh có khác mốc chính sách 30% theo bất kỳ hướng nào không. Ước lượng sơ bộ từ mẫu là 32%.",
    "The hypothesis concerns the population share; 30%, not 32%, is the null benchmark.|Giả thuyết nói về tỷ lệ tổng thể và dùng mốc H₀ là 30%, không phải 32%.",
    "Write a two-sided alternative and use the benchmark proportion when computing the null standard error.|Viết giả thuyết đối hai phía và dùng tỷ lệ mốc khi tính sai số chuẩn theo H₀.",
    "The sample estimate of 32% should become the null benchmark.|Nên dùng ước lượng mẫu 32% làm mốc H₀.",
    "Use only the upper tail because the preliminary estimate is above the benchmark.|Chỉ dùng đuôi phải vì ước lượng sơ bộ cao hơn mốc.",
  ),
  item(
    "A non-rejection rule retains an existing label. Officials report that errors would be costly both when they remove a valid label and when they retain an invalid one.|Theo quy tắc, nếu không bác bỏ H₀ thì giữ chứng nhận hiện tại. Cả việc bỏ chứng nhận còn hiệu lực lẫn giữ chứng nhận không còn hiệu lực đều gây tổn thất.",
    "If H₀ corresponds to a valid label, retaining an invalid label is a Type II error.|Nếu H₀ nghĩa là chứng nhận còn hiệu lực, giữ chứng nhận không còn hiệu lực là sai lầm loại II.",
    "Estimate power at invalidity levels that matter before setting the sampling plan.|Ước tính lực kiểm định ở các mức sai lệch đủ làm mất ý nghĩa của chứng nhận trước khi lập kế hoạch lấy mẫu.",
    "Retaining an invalid label is a Type I error whenever H₀ means a valid label.|Giữ chứng nhận không còn hiệu lực là sai lầm loại I nếu H₀ nói chứng nhận còn hiệu lực.",
    "Treat every retained label as verified because the test did not reject.|Coi mọi chứng nhận được giữ lại là đã được xác nhận vì kiểm định không bác bỏ.",
  ),
  item(
    "A two-sided test gives p-value 0.08 at a prespecified significance level of 0.05.|Kiểm định hai phía cho giá trị p bằng 0,08; mức ý nghĩa đã định trước là 0,05.",
    "The result does not reach the threshold for rejecting the benchmark.|Kết quả chưa đạt ngưỡng để bác bỏ mốc.",
    "Report the estimate and uncertainty as well as the decision not to reject.|Báo cáo ước lượng, độ bất định và quyết định không bác bỏ.",
    "The p-value means there is an 8% probability that the benchmark is true.|Giá trị p cho biết xác suất mốc so sánh đúng bằng 8%.",
    "Declare that the population effect is zero and omit the interval.|Kết luận tác động trong tổng thể bằng 0 rồi bỏ khoảng tin cậy.",
  ),
  item(
    "A normal plug-in confidence interval and a test using a null standard error give different 5% decisions for the same proportion near the cutoff.|Khoảng tin cậy chuẩn dùng sai số chuẩn ước tính từ mẫu và kiểm định dùng sai số chuẩn theo H₀ cho quyết định khác nhau ở mức 5% với cùng một tỷ lệ gần ngưỡng.",
    "The methods can disagree because they estimate spread using different proportions.|Hai phương pháp có thể khác nhau vì dùng hai tỷ lệ khác nhau để tính độ phân tán.",
    "Compare the standard errors and use a confidence interval built by inverting the test if exact agreement is required.|So sánh hai sai số chuẩn; nếu cần kết luận khớp hoàn toàn, dùng khoảng lập từ các giá trị không bị chính kiểm định đó bác bỏ.",
    "Any 95% interval must give the same 5% decision as any test of the same parameter.|Mọi khoảng tin cậy 95% phải cho cùng quyết định 5% với mọi kiểm định của cùng tham số.",
    "Both methods must use the sample estimate in the standard error because the benchmark is not observed data.|Cả hai phương pháp phải dùng ước lượng mẫu để tính sai số chuẩn vì mốc không phải dữ liệu quan sát.",
  ),
  item(
    "A shipping study estimates a reduction of 0.3 percentage points, with an interval from 0.1 to 0.5 points. An investment requires a reduction of at least 1.5 points to be worthwhile.|Nghiên cứu vận chuyển ước tính mức giảm 0,3 điểm phần trăm, với khoảng từ 0,1 đến 0,5 điểm. Khoản đầu tư chỉ đáng thực hiện nếu giảm ít nhất 1,5 điểm.",
    "The observed evidence supports a reduction but not one large enough to reach the investment criterion.|Bằng chứng cho thấy có giảm, nhưng mức giảm chưa đủ để đáp ứng tiêu chí đầu tư.",
    "Report the estimated reduction and interval beside the stated 1.5-point criterion.|Báo mức giảm ước lượng và khoảng tin cậy bên cạnh tiêu chí 1,5 điểm.",
    "Because zero is outside the interval, the program meets the 1.5-point investment criterion.|Vì 0 nằm ngoài khoảng nên chương trình đạt tiêu chí đầu tư 1,5 điểm.",
    "Drop the point estimate and interval; the decision to reject no change is sufficient for the investment.|Bỏ ước lượng điểm và khoảng; chỉ cần bác bỏ giả thuyết không có thay đổi là đủ để đầu tư.",
  ),
  item(
    "A quality team declares before sampling that it will act only if the true breakage rate exceeds its cap. A rate lower than the cap does not trigger the action.|Trước khi lấy mẫu, nhóm chất lượng quy định chỉ can thiệp nếu tỷ lệ vỡ thật vượt mức trần. Nếu thấp hơn trần thì không can thiệp.",
    "An upper-tail alternative matches that prespecified action.|Giả thuyết đối phía trên phù hợp với điều kiện can thiệp đã định trước.",
    "Use the cap as the null boundary and choose the upper tail before seeing the sample estimate.|Dùng mức trần làm giá trị biên của H₀ và chọn đuôi phải trước khi xem ước lượng mẫu.",
    "A lower-tail alternative is appropriate because the team hopes to see fewer breaks.|Giả thuyết đối phía dưới phù hợp vì nhóm hy vọng có ít món vỡ hơn.",
    "Choose whichever tail follows the sign after the sample has been examined.|Sau khi xem mẫu, chọn phía trùng với dấu của chênh lệch.",
  ),
] as const;

const match = pairs([
  [
    "Fixed proportion for the specified target population.|Tỷ lệ cố định của tổng thể đích đã xác định.",
    "Population parameter|Tham số tổng thể",
  ],
  [
    "Spread of a statistic over repeated samples of the same size and design.|Độ phân tán của thống kê qua nhiều mẫu cùng cỡ và thiết kế.",
    "Standard error|Sai số chuẩn",
  ],
  [
    "Long-run proportion of intervals that contain a fixed parameter.|Tỷ lệ khoảng chứa tham số cố định khi lập khoảng nhiều lần.",
    "Confidence coverage|Mức bao phủ của khoảng tin cậy",
  ],
  [
    "Probability under the null of a statistic at least as extreme in the specified direction or directions.|Xác suất theo H₀ thu được thống kê ít nhất cũng cực đoan như kết quả quan sát ở phía đã chọn.",
    "p-value|Giá trị p",
  ],
  [
    "Chance of rejection at a specified alternative value.|Xác suất bác bỏ tại một giá trị cụ thể của giả thuyết đối.",
    "Power|Lực kiểm định",
  ],
  [
    "Smallest change that would matter for a stated decision.|Mức thay đổi nhỏ nhất đủ ảnh hưởng đến quyết định đã nêu.",
    "Threshold of practical importance|Ngưỡng có ý nghĩa thực tế",
  ],
]);
const diagnose = pairs([
  [
    "A histogram of raw order amounts is called the sampling distribution of the mean.|Biểu đồ giá trị từng đơn được gọi là phân phối lấy mẫu của trung bình.",
    "Plot one mean per repeated sample rather than one entry per order.|Vẽ một trung bình cho mỗi mẫu lặp lại, không phải một giá trị cho mỗi đơn.",
  ],
  [
    "A 95% interval is reported as covering 95% of future individuals.|Khoảng tin cậy 95% được báo là chứa 95% cá nhân trong tương lai.",
    "Explain interval coverage of the fixed parameter; individual prediction is a different task.|Giải thích mức bao phủ của khoảng đối với tham số cố định; dự đoán cho cá nhân là câu hỏi khác.",
  ],
  [
    "A test for a benchmark proportion uses the observed rate when checking expected counts under H₀.|Kiểm định một tỷ lệ mốc lấy tỷ lệ quan sát để kiểm tra số đếm kỳ vọng theo H₀.",
    "Check approximate normality with the success and failure counts expected at the null proportion.|Kiểm tra xấp xỉ chuẩn bằng số thành công và thất bại kỳ vọng tại tỷ lệ theo H₀.",
  ],
  [
    "A large p-value is presented as proof the benchmark is true.|Giá trị p lớn được đưa ra làm bằng chứng rằng mốc so sánh đúng.",
    "Report insufficient evidence to reject and describe the uncertainty or power.|Báo chưa đủ bằng chứng bác bỏ và mô tả độ bất định hoặc lực kiểm định.",
  ],
  [
    "A two-sided test is changed to upper-tail after a favorable estimate is seen.|Kiểm định hai phía được đổi sang đuôi phải sau khi thấy ước lượng thuận lợi.",
    "Keep the planned test or label the new comparison exploratory.|Giữ kiểm định đã định hoặc ghi rõ so sánh mới chỉ để thăm dò.",
  ],
  [
    "A very small p-value is promoted as a large operational benefit.|Giá trị p rất nhỏ được quảng bá là lợi ích vận hành lớn.",
    "Compare the estimate and interval with the minimum change that matters.|So ước lượng và khoảng tin cậy với mức thay đổi nhỏ nhất có ích.",
  ],
]);

export const inferenceReview = () =>
  bisReview("statistics-foundations-for-inference", cases, match, diagnose);
