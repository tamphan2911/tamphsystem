import { bisReview } from "../business-information-systems/review";
import { item, pairs } from "../econometrics/exam-design";

const scenarios = [
  item(
    "Two machines' lengths follow normal distributions with the same mean. Machine A has the larger standard deviation.|Chiều dài sản phẩm của hai máy có phân phối chuẩn với cùng trung bình. Máy A có độ lệch chuẩn lớn hơn.",
    "Machine A's measurements are less concentrated around the common mean.|Số đo của máy A ít tập trung quanh trung bình chung hơn.",
    "Compare areas over the same length interval on both distributions.|So sánh diện tích trên cùng một khoảng chiều dài ở hai phân phối.",
    "The larger standard deviation shifts the center to a higher length.|Độ lệch chuẩn lớn hơn dời tâm tới chiều dài cao hơn.",
    "Compare probabilities at just the exact common mean to rank the machines.|Chỉ so xác suất tại đúng trung bình chung để xếp hạng hai máy.",
  ),
  item(
    "A normal model gives a z-score of −1.4 for a measured temperature.|Một mô hình chuẩn cho điểm z bằng −1,4 với một giá trị nhiệt độ.",
    "The temperature is 1.4 standard deviations below its mean.|Nhiệt độ thấp hơn trung bình 1,4 độ lệch chuẩn.",
    "For the percentage below that temperature, read the left area at z = −1.4.|Muốn biết phần trăm thấp hơn mức đó, đọc diện tích bên trái tại z = −1,4.",
    "The temperature is 1.4 degrees below its mean regardless of the standard deviation.|Nhiệt độ thấp hơn trung bình 1,4 độ bất kể độ lệch chuẩn.",
    "Use the z-score itself as the percentage below the temperature.|Dùng chính điểm z làm phần trăm thấp hơn mức nhiệt độ đó.",
  ),
  item(
    "A team wants to set a normal-model time limit that 90% of calls would finish within.|Một nhóm muốn đặt giới hạn thời gian theo mô hình chuẩn sao cho 90% cuộc gọi kết thúc trong giới hạn.",
    "The desired threshold is the 90th percentile, above the mean.|Ngưỡng cần tìm là phân vị thứ 90, nằm trên trung bình.",
    "Find the z-score with 0.90 to its left, then convert it to time units.|Tìm điểm z có diện tích bên trái bằng 0,90, rồi đổi về đơn vị thời gian.",
    "A limit that covers 90% lies below the median.|Giới hạn bao quát 90% nằm dưới trung vị.",
    "Multiply the model mean by 0.90 to obtain the time limit.|Nhân trung bình của mô hình với 0,90 để có giới hạn thời gian.",
  ),
  item(
    "Response times have a long right tail. The times are standardized to z-scores with mean 0 and standard deviation 1.|Thời gian phản hồi có đuôi phải dài. Người phân tích chuẩn hóa thời gian thành điểm z có trung bình 0 và độ lệch chuẩn 1.",
    "The rescaled values can still be right-skewed.|Sau khi đổi thang đo, các giá trị vẫn có thể lệch phải.",
    "Inspect the distribution's shape before using normal tail areas.|Kiểm tra hình dạng phân phối trước khi dùng xác suất ở đuôi chuẩn.",
    "A mean of 0 and standard deviation of 1 guarantee standard normal behavior.|Trung bình 0 và độ lệch chuẩn 1 bảo đảm dữ liệu có phân phối chuẩn tắc.",
    "Ignore the upper tail because its z-scores are positive by definition.|Bỏ qua đuôi trên vì điểm z ở đó dương theo định nghĩa.",
  ),
  item(
    "A meter reports whether each item passes a test. After a failure the tester recalibrates, which changes the chance that the next item fails.|Máy đo báo từng món đạt hay không đạt. Sau một lần không đạt, người kiểm hiệu chuẩn lại máy, làm xác suất lần kế tiếp không đạt thay đổi.",
    "A binary output alone does not justify a sequence of independent trials with fixed probability.|Kết quả nhị phân chưa đủ để coi chuỗi phép thử là độc lập và có xác suất cố định.",
    "Check pass and fail rates under the different calibration histories.|Kiểm tra tỷ lệ đạt và không đạt theo các trạng thái hiệu chuẩn trước đó.",
    "Coding pass as 1 and fail as 0 guarantees independent trials.|Mã hóa đạt là 1 và không đạt là 0 bảo đảm các phép thử độc lập.",
    "Replace all recorded failures with pass values after a recalibration.|Sau mỗi lần hiệu chuẩn, đổi mọi kết quả không đạt đã ghi thành đạt.",
  ),
  item(
    "A recruiter records how many independent contacts are needed until the first response, with a common positive response probability.|Người tuyển dụng đếm số lượt liên hệ độc lập cho đến phản hồi đầu tiên. Xác suất phản hồi chung của mỗi lượt là dương.",
    "The random outcome is a waiting count, so a geometric model fits the stated assumptions.|Kết quả ngẫu nhiên là số lượt phải chờ, nên phân phối hình học phù hợp với các giả định đã nêu.",
    "For first response on contact four, require three failures, then a response.|Để có phản hồi đầu tiên ở lượt bốn, ba lượt đầu phải không phản hồi và lượt bốn có phản hồi.",
    "An ordinary binomial count measures the trial of the first response.|Số đếm nhị thức thông thường đo lượt có phản hồi đầu tiên.",
    "Count every order with one response in the first four contacts as a first response on contact four.|Coi mọi thứ tự có một phản hồi trong bốn lượt đầu là phản hồi đầu tiên ở lượt bốn.",
  ),
  item(
    "A gardener plants 15 seeds under conditions that give each seed the same germination probability, independently.|Người làm vườn gieo 15 hạt trong điều kiện mỗi hạt có cùng xác suất nảy mầm và các hạt độc lập.",
    "The number of seeds that germinate is binomial because the number planted is fixed.|Số hạt nảy mầm có phân phối nhị thức vì số hạt gieo đã cố định.",
    "For exactly three sprouting seeds, include all sets of three positions among the 15 seeds.|Để tính đúng ba hạt nảy mầm, tính mọi bộ ba vị trí trong số 15 hạt.",
    "The count follows a geometric model because the seeds germinate at different times.|Số đếm có phân phối hình học vì các hạt nảy mầm vào những lúc khác nhau.",
    "For exactly three sprouts, compute only the order where the first three seeds sprout.|Để tính đúng ba hạt nảy mầm, chỉ xét thứ tự ba hạt đầu nảy mầm.",
  ),
  item(
    "A factory runs 20 independent tests; each fails with probability 0.02. A normal approximation is proposed for the failure count.|Nhà máy làm 20 phép thử độc lập; mỗi phép có xác suất không đạt là 0,02. Có đề xuất dùng xấp xỉ chuẩn cho số lần không đạt.",
    "The expected failure count is below one, making a normal approximation a poor default.|Số lần không đạt kỳ vọng nhỏ hơn một, nên không nên mặc định dùng xấp xỉ chuẩn.",
    "Compute the exact binomial probabilities under the stated trial assumptions.|Tính xác suất nhị thức chính xác theo các giả định đã nêu cho phép thử.",
    "Twenty trials alone are sufficient for a normal approximation.|Chỉ cần có hai mươi phép thử là đủ để dùng xấp xỉ chuẩn.",
    "Use a geometric count of trials instead without changing what the outcome means.|Dùng số lần thử theo phân phối hình học mà không thay đổi ý nghĩa của kết quả.",
  ),
  item(
    "A continuity-corrected normal approximation is planned for a binomial count of at most eight; expected successes and failures both exceed 10.|Dự kiến dùng xấp xỉ chuẩn có hiệu chỉnh liên tục cho số đếm nhị thức không quá tám; số thành công và thất bại kỳ vọng đều lớn hơn 10.",
    "The interval assigned to the count eight should be fully included.|Dải đại diện cho số đếm tám phải được tính hết.",
    "Read the normal left-tail probability using the cutoff 8.5.|Đọc xác suất đuôi trái của phân phối chuẩn tại ngưỡng 8,5.",
    "A cutoff at 7.5 includes all outcomes up to eight.|Ngưỡng 7,5 tính đủ các kết quả đến tám.",
    "For at most eight, read the area to the right of 8.5.|Để tính không quá tám, đọc diện tích bên phải 8,5.",
  ),
  item(
    "An inspector samples independent components with fixed pass probability and stops when four have passed.|Nhân viên kiểm các linh kiện độc lập với xác suất đạt cố định rồi dừng khi có bốn linh kiện đạt.",
    "The total number inspected follows a negative binomial model with a target of four.|Tổng số linh kiện phải kiểm có phân phối nhị thức âm với mục tiêu bốn lần đạt.",
    "For stopping at trial nine, count exactly three passes in trials one through eight and a pass at nine.|Để dừng ở lần chín, tính đúng ba lần đạt trong tám lần đầu và lần chín đạt.",
    "The total number inspected is binomial because four passes are specified.|Tổng số linh kiện phải kiểm có phân phối nhị thức vì đã ấn định bốn lần đạt.",
    "For stopping at nine, allow the fourth pass anywhere among the nine trials.|Để dừng ở lần chín, cho phép lần đạt thứ tư nằm ở bất cứ vị trí nào trong chín lần.",
  ),
  item(
    "A communications line averages six arrivals per hour under a constant-rate Poisson model. The question concerns a 20-minute window.|Một đường dây có trung bình sáu lượt đến mỗi giờ theo mô hình Poisson cường độ không đổi. Câu hỏi xét khoảng 20 phút.",
    "The expected count in a 20-minute window is two, not six.|Số lượt kỳ vọng trong 20 phút là hai, không phải sáu.",
    "Use λ = 2 in a Poisson probability for that window.|Dùng λ = 2 khi tính xác suất Poisson cho khoảng đó.",
    "The expected count is six for every window because the rate stays constant.|Số lượt kỳ vọng là sáu trong mọi khoảng vì cường độ không đổi.",
    "Change to the normal model solely because time is measured continuously.|Đổi sang mô hình chuẩn chỉ vì thời gian được đo liên tục.",
  ),
  item(
    "A transit desk logs requests in equal windows before and after a scheduled event. Counts are much higher after the event and often cluster within windows.|Quầy điều phối ghi số yêu cầu trong những khoảng bằng nhau trước và sau một sự kiện. Số yêu cầu cao hơn hẳn sau sự kiện và thường đến thành cụm trong mỗi khoảng.",
    "One constant-rate Poisson model across both periods is questionable.|Cần xem lại việc dùng một mô hình Poisson cường độ không đổi cho cả hai giai đoạn.",
    "Compare rates by period and investigate clustering before reporting predicted probabilities.|So sánh cường độ theo giai đoạn rồi kiểm tra hiện tượng đến thành cụm trước khi báo xác suất dự báo.",
    "Equal window lengths guarantee identical count distributions in both periods.|Các khoảng dài bằng nhau bảo đảm phân phối số đếm giống nhau ở cả hai giai đoạn.",
    "Only compute the pooled average; differences in arrival patterns do not matter.|Chỉ tính trung bình gộp; khác biệt về cách yêu cầu đến không quan trọng.",
  ),
] as const;

const match = pairs([
  [
    "The area from the far left of a normal curve to a specified value.|Diện tích từ đầu trái đường cong chuẩn đến một giá trị cho trước.",
    "Cumulative normal probability|Xác suất tích lũy chuẩn",
  ],
  [
    "One binary observation coded as zero or one.|Một quan sát nhị phân mã hóa bằng 0 hoặc 1.",
    "Bernoulli variable|Biến Bernoulli",
  ],
  [
    "Trials counted through the first success.|Số lần thử tính đến và gồm lần thành công đầu tiên.",
    "Geometric stopping count|Số lần thử đến khi dừng theo phân phối hình học",
  ],
  [
    "Successes counted across a fixed number of independent, equal-probability trials.|Số thành công trong số lần thử cố định, độc lập và cùng xác suất.",
    "Binomial count|Số đếm nhị thức",
  ],
  [
    "Trials counted through the fourth success.|Số lần thử tính đến và gồm lần thành công thứ tư.",
    "Negative binomial stopping count|Số lần thử đến khi dừng theo phân phối nhị thức âm",
  ],
  [
    "Arrivals counted over a fixed time window under a constant-rate process.|Số lượt đến trong khoảng thời gian cố định với cường độ không đổi.",
    "Poisson count|Số đếm Poisson",
  ],
]);
const diagnose = pairs([
  [
    "An upper limit is evaluated using the normal area to its left rather than its exceedance area.|Khi cần xác suất vượt ngưỡng, báo cáo lại dùng diện tích chuẩn phía trái.",
    "Subtract the cumulative probability at the limit from one.|Lấy 1 trừ xác suất tích lũy tại ngưỡng.",
  ],
  [
    "A report scales skewed data to unit standard deviation and then assumes normal tails.|Báo cáo đổi dữ liệu lệch về độ lệch chuẩn bằng 1 rồi mặc định hai đuôi chuẩn.",
    "Assess shape separately; a change of scale does not remove skew.|Kiểm tra hình dạng riêng; đổi thang đo không làm hết lệch.",
  ],
  [
    "A first-success calculation says the wait is zero if trial one succeeds, but its variable is defined as trials used.|Phép tính nói chờ 0 lần nếu thành công ngay, dù biến được định nghĩa là số lần thử đã dùng.",
    "Include the successful trial in the wait count.|Tính cả lần thử thành công vào số lần đã dùng.",
  ],
  [
    "A fixed-batch count uses a normal approximation even though expected failures are very few.|Bài đếm trong nhóm cố định dùng xấp xỉ chuẩn dù số lần thất bại kỳ vọng rất ít.",
    "Prefer the exact binomial probability with the same trial assumptions.|Dùng xác suất nhị thức chính xác với cùng giả định về các lần thử.",
  ],
  [
    "A calculation for the fifth success at trial 12 counts sequences where the fifth occurred before trial 12.|Bài tính lần thành công thứ năm ở lần thử 12 lại tính cả thứ tự đã đủ năm lần trước đó.",
    "Require success at trial 12 and exactly four successes earlier.|Buộc lần thử 12 thành công và trước đó chỉ có đúng bốn lần thành công.",
  ],
  [
    "A one-hour Poisson parameter is applied unchanged to ten minutes.|Tham số Poisson cho một giờ được dùng nguyên cho mười phút.",
    "Scale the hourly rate by the window in hours to get the expected count.|Nhân cường độ theo giờ với độ dài khoảng tính bằng giờ để có số đếm kỳ vọng.",
  ],
]);

export const distributionsReview = () =>
  bisReview("statistics-probability-distributions", scenarios, match, diagnose);
