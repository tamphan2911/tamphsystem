import { p } from "../textbook-path/model";
import { workshopContent } from "./chapter-tools";
import { inferenceConcepts } from "./inference-concepts";
import { bookPassage, statisticsChapter } from "./model";

export const inference = statisticsChapter({
  key: "foundations-for-inference",
  title: p(
    "Foundations for statistical inference",
    "Nền tảng suy luận thống kê",
  ),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 5, §§5.1–5.3.",
    "OpenIntro Statistics, ấn bản 4, chương 5, mục 5.1–5.3.",
  ),
  map: p(
    "Use the difference between samples and populations, plus the normal curve and its tail areas. Start with the variability of a sample estimate. Next learn to construct and interpret intervals, then state a hypothesis and use the null model to make and explain a testing decision.",
    "Vận dụng cách phân biệt mẫu với tổng thể, cùng kiến thức về đường cong chuẩn và diện tích đuôi. Trước hết, tìm hiểu vì sao ước lượng dao động giữa các mẫu. Sau đó học cách lập và đọc khoảng tin cậy, rồi đặt giả thuyết và dùng mô hình giả thuyết không để ra quyết định và giải thích kết quả.",
  ),
  outcomes: [
    p(
      "Distinguish a parameter, a point estimate, a data distribution, and a sampling distribution.",
      "Phân biệt tham số, ước lượng điểm, phân phối dữ liệu và phân phối lấy mẫu.",
    ),
    p(
      "Check design and count conditions, then explain what a confidence interval estimates and what its level means.",
      "Kiểm tra thiết kế và số lượng theo từng nhóm kết quả, rồi giải thích khoảng tin cậy ước lượng gì và mức tin cậy nói lên điều gì.",
    ),
    p(
      "Write population hypotheses, interpret p-values and errors, and separate a statistically detectable difference from a useful difference.",
      "Viết giả thuyết về tổng thể, giải thích giá trị p và các sai lầm kiểm định, rồi phân biệt chênh lệch phát hiện được về thống kê với chênh lệch có ích.",
    ),
  ],
  concepts: inferenceConcepts,
  practice: [
    [
      p(
        "A report asks what fraction of June orders took more than two days. What parameter should it estimate?",
        "Báo cáo cần biết bao nhiêu phần đơn hàng tháng Sáu mất hơn hai ngày. Cần ước lượng tham số nào?",
      ),
      p(
        "Estimate the population proportion of all eligible June orders taking more than two days. The average number of days is a different parameter; the fraction in the sample is an estimate, not the target itself.",
        "Ước lượng tỷ lệ trên toàn bộ đơn hàng đủ điều kiện của tháng Sáu mất hơn hai ngày. Số ngày trung bình là tham số khác; tỷ lệ tính trên mẫu là ước lượng, không phải đại lượng đích.",
      ),
    ],
    [
      p(
        "What does a dot represent on a sampling-distribution plot of average delivery time?",
        "Mỗi chấm trên đồ thị phân phối lấy mẫu của thời gian giao hàng trung bình đại diện cho gì?",
      ),
      p(
        "One average per sample under the defined sampling design. The standard deviation of these averages is the standard error, unlike the standard deviation of individual delivery times.",
        "Mỗi chấm là một giá trị trung bình tính từ một mẫu theo thiết kế đã nêu. Độ lệch chuẩn của các trung bình này là sai số chuẩn, khác với độ lệch chuẩn của thời gian giao từng đơn.",
      ),
    ],
    [
      p(
        "With 200 independent observations and a true event rate of 1%, should a normal model for the sample proportion be the default?",
        "Với 200 quan sát độc lập và tỷ lệ sự kiện thật bằng 1%, có nên mặc định dùng phân phối chuẩn cho tỷ lệ mẫu không?",
      ),
      p(
        "No. Expected successes are 2, well below 10, even though expected failures are 198. A large total does not imply both outcomes occur often enough. Consider a small-count method appropriate to the design.",
        "Không. Chỉ kỳ vọng 2 trường hợp có sự kiện, thấp hơn nhiều so với 10, dù kỳ vọng có 198 trường hợp không có sự kiện. Tổng mẫu lớn không có nghĩa cả hai nhóm kết quả đều đủ lớn. Nên cân nhắc phương pháp phù hợp với số đếm nhỏ và thiết kế lấy mẫu.",
      ),
    ],
    [
      p(
        "What changes if the confidence level rises from 90% to 95% but the same observations and method are used?",
        "Nếu tăng mức tin cậy từ 90% lên 95% mà giữ nguyên dữ liệu và phương pháp, điều gì thay đổi?",
      ),
      p(
        "The point estimate and estimated standard error stay the same. The critical multiplier rises, making the interval wider. A higher confidence level does not make the data more precise.",
        "Ước lượng điểm và sai số chuẩn ước tính giữ nguyên. Hệ số tới hạn tăng làm khoảng rộng hơn. Tăng mức tin cậy không làm dữ liệu chính xác hơn.",
      ),
    ],
    [
      p(
        "A survey reports a 95% confidence interval for the share of renters using a portal. Does this describe 95% of individual renters?",
        "Khảo sát báo khoảng tin cậy 95% cho tỷ lệ người thuê dùng cổng trực tuyến. Khoảng này có mô tả 95% số người thuê riêng lẻ không?",
      ),
      p(
        "No. The interval targets one population proportion, not a range of individual values. In repeated samples from the same valid procedure, about 95% of the intervals would include that proportion.",
        "Không. Khoảng này ước lượng một tỷ lệ tổng thể, không mô tả khoảng giá trị của từng cá nhân. Nếu lặp lấy mẫu và lập khoảng theo cùng phương pháp hợp lệ, khoảng 95% số khoảng sẽ chứa tỷ lệ tổng thể đó.",
      ),
    ],
    [
      p(
        "A supplier wants to know whether the long-run defect rate differs from its 6% benchmark. The observed rate is 4%. Which rates belong in the hypotheses?",
        "Nhà cung cấp muốn biết tỷ lệ lỗi thực tế về lâu dài có khác mốc 6% không. Tỷ lệ quan sát là 4%. Dùng tỷ lệ nào để viết giả thuyết?",
      ),
      p(
        "Use H₀: p = 0.06 and Hₐ: p ≠ 0.06 for the population defect rate p. The 4% sample estimate is observed evidence, not a value to substitute for the unknown parameter in the hypotheses.",
        "Dùng H₀: p = 0,06 và Hₐ: p khác 0,06 với p là tỷ lệ lỗi tổng thể. Mức 4% là ước lượng từ mẫu dùng làm bằng chứng, không phải giá trị thay tham số chưa biết khi đặt giả thuyết.",
      ),
    ],
    [
      p(
        "A team sets a lower false-alarm threshold while keeping its design, sample size and target effect. What is the possible cost?",
        "Nhóm hạ ngưỡng báo động nhầm nhưng giữ thiết kế, cỡ mẫu và mức thay đổi cần phát hiện. Có thể phải đánh đổi điều gì?",
      ),
      p(
        "Rejecting less often under the null generally means rejecting less often at that alternative too. The Type I error rate falls, but a real change of the target size may be missed more often. A larger valid sample can help recover power.",
        "Quy tắc ít bác bỏ hơn khi H₀ đúng thường cũng ít bác bỏ hơn ở mức thay đổi đang xét. Tỷ lệ sai lầm loại I giảm, nhưng có thể bỏ sót thay đổi thật thường xuyên hơn. Tăng cỡ mẫu mà vẫn giữ thiết kế hợp lệ có thể lấy lại lực kiểm định.",
      ),
    ],
    [
      p(
        "What does a two-sided p-value of 0.03 say, and what does it not say?",
        "Giá trị p hai phía bằng 0,03 nói lên điều gì và không nói lên điều gì?",
      ),
      p(
        "Under the null model, a statistic at least as extreme as observed in either direction would occur about 3% of the time. It does not say there is a 3% chance the null is true or a 97% chance the effect matters.",
        "Theo mô hình giả thuyết không, một thống kê ít nhất cũng cực đoan như kết quả quan sát ở một trong hai phía sẽ xuất hiện khoảng 3% số lần. Không thể suy ra H₀ có xác suất đúng 3% hay thay đổi có xác suất hữu ích 97%.",
      ),
    ],
    [
      p(
        "A change is estimated at +0.4 percentage points, with a 95% interval from +0.2 to +0.6. The minimum useful improvement is +2 points. How should both findings be reported?",
        "Mức thay đổi ước lượng là +0,4 điểm phần trăm, khoảng tin cậy 95% từ +0,2 đến +0,6. Mức cải thiện tối thiểu có ích là +2 điểm. Nên báo cáo hai kết quả ra sao?",
      ),
      p(
        "The interval supports a modest positive difference but is entirely below the useful threshold. Report detection and practical value separately; the estimate should not be sold as meeting the target.",
        "Khoảng cho thấy chênh lệch dương nhỏ, nhưng toàn bộ khoảng nằm dưới ngưỡng có ích. Báo riêng việc phát hiện chênh lệch và giá trị thực tế. Không nói kết quả đã đạt mục tiêu.",
      ),
    ],
    [
      p(
        "A team planned a two-sided test, then saw a favorable sign. Can it switch to one-sided and keep the same stated error rate?",
        "Nhóm dự định kiểm định hai phía, rồi thấy kết quả đi theo hướng mong muốn. Có thể chuyển sang một phía mà vẫn giữ mức sai lầm đã công bố không?",
      ),
      p(
        "No. Choosing a tail because of the observed sign is a different testing rule. Keep the planned test. A one-sided test must come from the question and decision criteria before examining the data.",
        "Không. Chọn phía dựa trên dấu vừa quan sát là đổi quy tắc kiểm định. Hãy giữ kiểm định đã định. Kiểm định một phía phải xuất phát từ câu hỏi và tiêu chí ra quyết định trước khi xem dữ liệu.",
      ),
    ],
  ],
  practiceSource: p(
    "Try 5.1–5.3 and 5.5–5.6 to identify parameters and reason about repeated samples. Use 5.8, 5.10 and 5.14 for interpreting intervals and changes in confidence or precision. Try 5.15–5.16 to write hypotheses, 5.26 to compare scenarios, and 5.34–5.36 for the central limit theorem, practical importance and sample size. These book exercises are in English.",
    "Dùng câu 5.1–5.3 và 5.5–5.6 để xác định tham số và suy luận về các mẫu lặp lại. Làm câu 5.8, 5.10 và 5.14 để đọc khoảng tin cậy và xem khi nào mức tin cậy hoặc độ chính xác thay đổi. Thử câu 5.15–5.16 để viết giả thuyết, 5.26 để so sánh các tình huống và 5.34–5.36 để ôn định lý giới hạn trung tâm, ý nghĩa thực tế và cỡ mẫu. Các bài trong sách bằng tiếng Anh.",
  ),
  links: [
    bookPassage(200, "§5.1 exercises: parameters and repeated sampling"),
    bookPassage(209, "§5.2 exercises: confidence intervals"),
    bookPassage(210, "§5.2 exercises continued: widths and precision"),
    bookPassage(227, "§5.3 exercises: hypotheses and testing"),
    bookPassage(228, "§5.3 exercises continued: testing decisions"),
    bookPassage(
      230,
      "Chapter 5 review: CLT, practical importance and sample size",
    ),
  ],
  workshop: {
    key: "workshop-precision-and-practical-value",
    title: p(
      "Report a real difference without overselling it",
      "Báo cáo chênh lệch mà không phóng đại kết quả",
    ),
    minutes: 25,
    content: workshopContent(
      p(
        "A fictional fulfillment center logged 300,000 eligible orders in April. An audit drew a simple random sample of 10,000 distinct orders from the full register. Every selected order had complete timing data; 5,200 were packed within two hours of payment. Before collecting data, the team chose 50% as the historical benchmark, a two-sided test at α = 0.05, and 55% as a separate operational target. Use 1.96 for a 95% interval and take the normal right-tail area beyond z = 4 to be 0.0000317.",
        "Một trung tâm xử lý đơn hàng giả lập ghi nhận 300.000 đơn đủ điều kiện trong tháng Tư. Đợt kiểm tra lấy mẫu ngẫu nhiên đơn gồm 10.000 đơn khác nhau từ danh sách đầy đủ. Mọi đơn được chọn đều có thời gian xử lý đầy đủ; 5.200 đơn được đóng gói trong vòng hai giờ kể từ khi thanh toán. Trước khi thu dữ liệu, nhóm chọn 50% làm mốc lịch sử, dùng kiểm định hai phía ở mức α = 0,05 và đặt mục tiêu vận hành riêng là 55%. Dùng hệ số 1,96 cho khoảng tin cậy 95% và lấy diện tích đuôi phải sau z = 4 bằng 0,0000317.",
      ),
      p(
        "1. Define the population proportion and find the sample estimate. Check approximate independence and the two count conditions for constructing an interval.\n2. Calculate the 95% normal interval. Explain its level without assigning a probability to the fixed parameter.\n3. Test the 50% benchmark. Check the counts under the null, calculate the null standard error and z, and use the supplied tail area.\n4. Write a two-sentence report that distinguishes evidence against 50%, whether 55% was reached, and what this audit cannot establish about the cause of any difference.",
        "1. Xác định tỷ lệ tổng thể cần biết rồi tính tỷ lệ mẫu. Kiểm tra tính độc lập gần đúng và số lượng ở hai nhóm kết quả để lập khoảng.\n2. Tính khoảng tin cậy 95% theo xấp xỉ chuẩn. Giải thích mức tin cậy mà không gán xác suất cho tham số cố định.\n3. Kiểm định mốc 50%. Kiểm tra số lượng kỳ vọng theo H₀, tính sai số chuẩn theo H₀ và điểm z, rồi dùng diện tích đuôi đã cho.\n4. Viết hai câu báo cáo: phân biệt bằng chứng bác bỏ mốc 50%, việc đã đạt hay chưa đạt 55% và giới hạn của đợt kiểm tra khi muốn giải thích nguyên nhân.",
      ),
      p(
        "Let p be the fraction of the 300,000 eligible April orders packed within two hours of payment. p̂ = 5,200/10,000 = 0.52. The sample is about 3.33% of the population, so the 10% guideline supports approximate independence for this simple random sample without replacement. The observed counts, 5,200 and 4,800, both exceed 10.\n\nThe estimated SE is √(0.52 × 0.48 / 10,000) ≈ 0.004996. The 95% interval is about [0.5102, 0.5298], or 51.02% to 52.98%. Under repeated valid use of the method, about 95% of these intervals cover p; that claim concerns the procedure.\n\nFor H₀: p = 0.50 against Hₐ: p ≠ 0.50, both expected counts are 5,000. SE_null = √(0.50 × 0.50 / 10,000) = 0.005; z = (0.52 − 0.50) / 0.005 = 4. The two-sided p-value is 2 × 0.0000317 = 0.0000634, below 0.05, so reject the benchmark.\n\nExample report: The share was estimated at 52.00% (95% CI 51.02% to 52.98%), above the 50% benchmark with strong evidence of a difference, but the entire interval is below the 55% operational target. The audit estimates the share for April orders and does not establish what caused the difference.",
        "Gọi p là tỷ lệ trong 300.000 đơn đủ điều kiện tháng Tư được đóng gói trong hai giờ kể từ lúc thanh toán. p̂ = 5.200/10.000 = 0,52. Mẫu chiếm khoảng 3,33% tổng thể, nên với cách lấy mẫu ngẫu nhiên đơn không hoàn lại có thể coi các quan sát gần độc lập theo quy tắc 10%. Hai số đếm quan sát, 5.200 và 4.800, đều lớn hơn 10.\n\nSai số chuẩn ước tính bằng √(0,52 × 0,48 / 10.000) ≈ 0,004996. Khoảng tin cậy 95% xấp xỉ [0,5102; 0,5298], tức từ 51,02% đến 52,98%. Nếu lặp lại phương pháp đúng điều kiện, khoảng 95% số khoảng như vậy sẽ chứa p. Mức tin cậy nói về phương pháp lập khoảng.\n\nVới H₀: p = 0,50 và Hₐ: p khác 0,50, mỗi số đếm kỳ vọng là 5.000. Sai số chuẩn theo H₀ bằng √(0,50 × 0,50 / 10.000) = 0,005; z = (0,52 − 0,50) / 0,005 = 4. Giá trị p hai phía là 2 × 0,0000317 = 0,0000634, thấp hơn 0,05, nên bác bỏ mốc 50%.\n\nBáo cáo mẫu: Tỷ lệ ước lượng là 52,00% (khoảng tin cậy 95%: 51,02% đến 52,98%), cao hơn mốc 50% với bằng chứng rõ về chênh lệch, nhưng cả khoảng vẫn thấp hơn mục tiêu 55%. Đợt kiểm tra chỉ ước lượng tỷ lệ của các đơn tháng Tư, không chỉ ra nguyên nhân của chênh lệch.",
      ),
    ),
  },
});
