import { examUnit } from "./exam-material";

export const inferenceExamMaterial = {
  "foundations-for-inference": examUnit(
    [
      [
        "A survey estimates the share of all eligible subscribers using autopay this quarter from a sample of 320.|Khảo sát dùng mẫu 320 để ước lượng tỷ lệ người đăng ký đủ điều kiện dùng thanh toán tự động trong quý này.",
        "The autopay share in the sample is an estimate, not the population parameter.|Tỷ lệ dùng thanh toán tự động trong mẫu là ước lượng, không phải tham số tổng thể.",
      ],
      [
        "An analyst takes repeated samples of size 40 and records one average waiting time per sample.|Nhà phân tích lấy nhiều mẫu cỡ 40 và ghi một thời gian chờ trung bình cho mỗi mẫu.",
        "The spread of the recorded averages estimates the standard error for that design and size.|Độ phân tán của các trung bình ghi lại ước tính sai số chuẩn ứng với thiết kế và cỡ đó.",
      ],
      [
        "The size of an independent random sample is quadrupled while the population proportion stays fixed.|Cỡ mẫu ngẫu nhiên độc lập tăng gấp bốn, còn tỷ lệ tổng thể giữ nguyên.",
        "The standard error of the proportion is halved.|Sai số chuẩn của tỷ lệ giảm còn một nửa.",
      ],
      [
        "With standard error and estimate unchanged, a report switches from 95% to 90% confidence using the same normal method.|Khi giữ nguyên ước lượng và sai số chuẩn, báo cáo đổi mức tin cậy từ 95% sang 90% bằng cùng phương pháp chuẩn.",
        "The interval becomes narrower because the critical multiplier is smaller.|Khoảng hẹp hơn vì hệ số tới hạn nhỏ hơn.",
      ],
      [
        "A 95% confidence interval for the true mean rent is computed from one valid random sample.|Khoảng tin cậy 95% cho tiền thuê trung bình thật được tính từ một mẫu ngẫu nhiên hợp lệ.",
        "The 95% level describes interval coverage over repetitions, not the fraction of rents inside the interval.|Mức 95% nói về khả năng bao phủ khi lập nhiều khoảng, không phải tỷ lệ tiền thuê nằm trong khoảng.",
      ],
      [
        "A two-sided test compares a new response rate with 40%; the sample rate is 43% and near the center of the reference curve.|Kiểm định hai phía so tỷ lệ phản hồi mới với 40%. Tỷ lệ mẫu là 43% và gần tâm đường cong đối chiếu.",
        "The null benchmark remains 40%, even if the sample estimate is close.|Mốc H₀ vẫn là 40%, dù ước lượng mẫu khá gần.",
      ],
      [
        "A preplanned test reports p = 0.14 at a significance level of 0.05.|Kiểm định lập kế hoạch trước cho p = 0,14 tại mức ý nghĩa 0,05.",
        "The result does not justify rejecting the null but does not prove it true.|Kết quả không đủ để bác bỏ H₀, nhưng không chứng minh H₀ đúng.",
      ],
      [
        "An alarm rule rejects a no-change null when in fact the process has not changed.|Quy tắc báo động bác bỏ H₀ không thay đổi trong khi quy trình thực tế chưa đổi.",
        "The alarm is a Type I error under that null.|Nếu H₀ đúng như vậy, báo động là sai lầm loại I.",
      ],
      [
        "The sample is very large. A precise interval puts the gain at 0.1 to 0.3 points; the minimum useful gain is two points.|Mẫu rất lớn. Khoảng hẹp cho mức tăng từ 0,1 đến 0,3 điểm, còn mức tăng tối thiểu có ích là hai điểm.",
        "The evidence can support a positive difference that is too small to meet the stated benefit criterion.|Bằng chứng có thể cho thấy chênh lệch dương nhưng quá nhỏ để đạt tiêu chí lợi ích.",
      ],
      [
        "The stated rule is to intervene only if the fault rate rises above its benchmark, and the direction was chosen before sampling.|Quy tắc là chỉ can thiệp nếu tỷ lệ lỗi vượt mốc, hướng đã được chọn trước khi lấy mẫu.",
        "The planned alternative points to an upper-tail test.|Giả thuyết đối đã định tương ứng với kiểm định đuôi phải.",
      ],
    ],
    [
      [
        "A single unknown numerical summary of the entire target population.|Một đại lượng chưa biết tóm tắt toàn bộ tổng thể đích.",
        "Population parameter|Tham số tổng thể",
      ],
      [
        "The distribution of the statistic over repetitions of the same design.|Phân phối của thống kê khi lặp lại cùng cách lấy mẫu.",
        "Sampling distribution|Phân phối lấy mẫu",
      ],
      [
        "The repeated-sample standard deviation of an estimate.|Độ lệch chuẩn của ước lượng qua những mẫu lặp lại.",
        "Standard error|Sai số chuẩn",
      ],
      [
        "The probability under H₀ of a result at least as extreme in the chosen direction or directions.|Xác suất theo H₀ để có kết quả ít nhất cũng cực đoan như quan sát theo hướng đã chọn.",
        "p-value|Giá trị p",
      ],
      [
        "The chance of detecting a specified false-null alternative.|Khả năng phát hiện một mức thay đổi xác định khi H₀ sai.",
        "Power|Lực kiểm định",
      ],
      [
        "Failing to reject when a particular alternative is true.|Không bác bỏ H₀ khi một giá trị cụ thể của giả thuyết đối là thật.",
        "Type II error|Sai lầm loại II",
      ],
    ],
    [
      [
        "A narrow interval from a website poll is claimed to solve the exclusion of offline users.|Khoảng hẹp từ khảo sát trên trang web được coi là đã xử lý việc bỏ sót người không lên mạng.",
        "Improve coverage in the design rather than equate precision with absence of bias.|Cải thiện phạm vi bao phủ của thiết kế, đừng coi độ chính xác là không chệch.",
      ],
      [
        "A report says its 95% interval contains 95% of future individuals' values.|Báo cáo cho rằng khoảng tin cậy 95% chứa giá trị của 95% cá thể tương lai.",
        "State that the procedure targets coverage of a fixed population summary.|Nêu phương pháp nhằm bao phủ một tham số tổng thể cố định.",
      ],
      [
        "A rate at the null benchmark is replaced by the sample estimate while computing a normal null test.|Khi tính kiểm định chuẩn theo H₀, tỷ lệ mốc bị thay bằng ước lượng mẫu.",
        "Use the benchmark rate to calculate the null sampling spread and expected counts.|Dùng tỷ lệ mốc để tính độ phân tán lấy mẫu và số đếm kỳ vọng theo H₀.",
      ],
      [
        "After inspecting the data, a team chooses the smaller of the two tails and reports a prespecified one-sided test.|Sau khi xem dữ liệu, nhóm chọn đuôi nhỏ hơn rồi báo là kiểm định một phía đã định trước.",
        "Use the original direction or mark the new test as exploratory.|Giữ hướng ban đầu hoặc ghi kiểm định mới chỉ để thăm dò.",
      ],
      [
        "The point estimate is omitted because the report's p-value is below the published threshold.|Ước lượng điểm bị bỏ vì giá trị p thấp hơn ngưỡng công bố.",
        "Report the estimate and uncertainty to distinguish existence from practical size.|Báo ước lượng và độ bất định để phân biệt có chênh lệch với độ lớn thực tế.",
      ],
      [
        "A team quotes 90% power without specifying how large a change matters.|Nhóm nêu lực 90% nhưng không nói mức thay đổi nào có ý nghĩa.",
        "State the alternative effect and model used for the power calculation.|Nêu mức thay đổi theo Hₐ và mô hình đã dùng để tính lực.",
      ],
    ],
  ),
  "inference-for-categorical-data": examUnit(
    [
      [
        "A random sample of 150 has eight replacements. The null rate in a one-proportion test is 2%.|Mẫu ngẫu nhiên 150 có tám trường hợp thay mới. Tỷ lệ theo H₀ trong kiểm định một tỷ lệ là 2%.",
        "Use three expected replacements to assess the normal null approximation.|Dùng số kỳ vọng là ba trường hợp thay mới để xét xấp xỉ chuẩn theo H₀.",
      ],
      [
        "A survey plans a normal confidence interval for a proportion but has no credible prior information about the rate.|Khảo sát dự định lập khoảng tin cậy chuẩn cho tỷ lệ nhưng không có thông tin đáng tin cậy về tỷ lệ dự kiến.",
        "A planning rate of 0.50 maximizes the usual variance term.|Tỷ lệ dự kiến 0,50 làm số hạng phương sai thông thường lớn nhất.",
      ],
      [
        "A comparison shows 38 completions among 50 assigned to A and 63 among 90 assigned to B.|So sánh cho 38 trường hợp hoàn tất trong 50 được phân vào A và 63 trong 90 được phân vào B.",
        "A minus B is 76% minus 70%, or six percentage points.|A trừ B là 76% trừ 70%, tức sáu điểm phần trăm.",
      ],
      [
        "Two separate groups are used for a confidence interval on the difference of their success rates.|Dùng hai nhóm tách biệt để lập khoảng tin cậy cho hiệu tỷ lệ thành công.",
        "Estimate spread using the two group's own rates rather than imposing equality.|Ước tính độ phân tán theo tỷ lệ riêng từng nhóm, không ép hai tỷ lệ bằng nhau.",
      ],
      [
        "An equality test compares groups with 24/40 and 36/120 successes.|Kiểm định bằng nhau so hai nhóm có tỷ số thành công 24/40 và 36/120.",
        "The common null rate estimate is 60/160.|Ước lượng tỷ lệ chung theo H₀ là 60/160.",
      ],
      [
        "A shelf audit counts three brands and compares them with an externally specified 20%, 30%, 50% target.|Kiểm tra kệ đếm ba nhãn hiệu rồi so với mục tiêu quy định từ trước là 20%, 30%, 50%.",
        "Use a one-way goodness-of-fit question against fixed probabilities.|Dùng kiểm định độ phù hợp một chiều so với xác suất cố định.",
      ],
      [
        "A table contains 250 cases, with 80 in one row and 75 in one column.|Một bảng có 250 trường hợp, một hàng có 80 và một cột có 75.",
        "Under independence the expected intersection is 24 cases.|Theo giả định độc lập, số kỳ vọng tại ô giao là 24.",
      ],
      [
        "A 3-by-4 table with no structural zeros is compared to the ordinary chi-square independence reference.|Bảng 3 hàng, 4 cột không có ô bất khả thi được so với phân phối chi bình phương thông thường cho kiểm định độc lập.",
        "The reference has six degrees of freedom.|Phân phối đối chiếu có sáu bậc tự do.",
      ],
      [
        "A chi-square test with several expected counts below five produces a nominally small p-value.|Kiểm định chi bình phương có vài số kỳ vọng dưới năm nhưng cho giá trị p danh nghĩa nhỏ.",
        "The standard chi-square reference may be unreliable even though the reported p-value is small.|Phân phối chi bình phương đối chiếu có thể thiếu tin cậy dù giá trị p báo cáo nhỏ.",
      ],
      [
        "A test finds an association between service plan and rating in one observational sample.|Kiểm định tìm thấy mối liên hệ giữa gói dịch vụ và đánh giá trong một mẫu quan sát.",
        "A global result is not evidence that any particular pair differs or that one variable causes the other.|Kết quả chung không chỉ ra cặp cụ thể nào khác và không chứng minh biến này gây ra biến kia.",
      ],
    ],
    [
      [
        "Use the observed binary outcome in one group to estimate a population fraction.|Dùng kết quả nhị phân quan sát trong một nhóm để ước lượng tỷ lệ tổng thể.",
        "One-proportion interval|Khoảng tin cậy cho một tỷ lệ",
      ],
      [
        "Estimate a common rate from both groups under a null of equal proportions.|Ước lượng tỷ lệ chung từ hai nhóm khi H₀ cho hai tỷ lệ bằng nhau.",
        "Pooled estimate|Ước lượng gộp",
      ],
      [
        "Compare one categorical distribution with a fixed target distribution.|So phân phối của một biến phân loại với phân phối mục tiêu cố định.",
        "Goodness of fit|Độ phù hợp",
      ],
      [
        "Two categorical characteristics of the same sampled units are checked for association.|Xét mối liên hệ giữa hai đặc điểm phân loại của cùng các đơn vị trong một mẫu.",
        "Independence test|Kiểm định độc lập",
      ],
      [
        "Separate independent samples are compared on the distribution of one categorical outcome.|So cơ cấu của cùng một kết quả phân loại giữa các mẫu độc lập lấy riêng.",
        "Homogeneity test|Kiểm định đồng nhất",
      ],
      [
        "The cell's observed-minus-expected difference is squared and divided by the expectation.|Lấy số quan sát trừ số kỳ vọng, bình phương rồi chia số kỳ vọng của ô.",
        "Pearson contribution|Mức đóng góp vào thống kê Pearson",
      ],
    ],
    [
      [
        "The same 60 people answer a binary question twice, and their two rates are tested as independent.|Cùng 60 người trả lời câu hỏi nhị phân hai lần, nhưng hai tỷ lệ được kiểm định như độc lập.",
        "Preserve the respondent links and use a paired categorical analysis.|Giữ liên kết theo người trả lời và dùng phân tích phân loại ghép cặp.",
      ],
      [
        "A confidence interval for a difference uses the pooled equality-test rate in both SE terms.|Khoảng tin cậy cho chênh lệch dùng tỷ lệ gộp của kiểm định bằng nhau trong cả hai số hạng sai số chuẩn.",
        "Use each observed group rate in its own contribution to interval variance.|Dùng tỷ lệ quan sát riêng của từng nhóm để tính phần phương sai tương ứng.",
      ],
      [
        "An equality test with unequal sample sizes uses the simple average of the two group percentages.|Kiểm định bằng nhau với cỡ nhóm khác nhau dùng trung bình đơn của hai phần trăm.",
        "Divide the total successes by the combined sample size.|Chia tổng số thành công cho cỡ mẫu gộp.",
      ],
      [
        "A model's reference probabilities were estimated from the same data but its fit is tested as if the probabilities were fixed independently.|Các xác suất đối chiếu được ước lượng từ chính dữ liệu nhưng kiểm định độ phù hợp như thể chúng ấn định độc lập.",
        "Check the reference distribution and degrees of freedom for the fitting step.|Kiểm tra lại phân phối đối chiếu và bậc tự do có tính đến bước ước lượng.",
      ],
      [
        "A researcher labels a cell as excessive without comparing observed and expected counts.|Nhà nghiên cứu gọi một ô là dư mà chưa so số quan sát với số kỳ vọng.",
        "Use the sign of observed minus expected, not the squared contribution.|Dùng dấu của số quan sát trừ số kỳ vọng, không dùng phần đã bình phương.",
      ],
      [
        "A team compares raw counts from different-size departments to locate an association.|Nhóm so số đếm thô giữa các phòng khác cỡ để tìm mối liên hệ.",
        "Check within-department rates with the appropriate denominator for each row.|Dùng tỷ lệ trong từng phòng với mẫu số đúng của từng hàng.",
      ],
    ],
  ),
} as const;
