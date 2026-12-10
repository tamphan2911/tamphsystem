import { p } from "../textbook-path/model";
import { workshopContent } from "./chapter-tools";
import { bookPassage, statisticsChapter } from "./model";
import { numericalConcepts } from "./numerical-concepts";

const pairedRows = [
  "| W01 | 42 | 43 |",
  "| W02 | 40 | 39 |",
  "| W03 | 39 | 37 |",
  "| W04 | 44 | 41 |",
  "| W05 | 38 | 35 |",
  "| W06 | 45 | 41 |",
  "| W07 | 46 | 41 |",
  "| W08 | 47 | 40 |",
].join("\n");

export const numerical = statisticsChapter({
  key: "inference-for-numerical-data",
  title: p(
    "Inference for numerical data",
    "Suy luận thống kê với dữ liệu định lượng",
  ),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 7, §§7.1–7.5.",
    "OpenIntro Statistics, ấn bản 4, chương 7, mục 7.1–7.5.",
  ),
  map: p(
    "Build on sampling variability and the meaning of confidence and evidence against a null. Start with Student's t and one mean, then compare paired and independent designs. Plan for power before studying ANOVA, diagnostics, and selected group comparisons.",
    "Vận dụng kiến thức về dao động do lấy mẫu, mức tin cậy và bằng chứng chống lại H₀. Bắt đầu từ phân phối t Student và suy luận cho một trung bình, rồi so thiết kế ghép cặp với hai nhóm độc lập. Tiếp đó học lập kế hoạch theo lực kiểm định trước khi học ANOVA, kiểm tra giả định và so sánh các nhóm đã chọn.",
  ),
  outcomes: [
    p(
      "Choose one-sample, paired or independent t inference and explain the correct unit, standard error and assumptions.",
      "Chọn suy luận t một mẫu, ghép cặp hay hai nhóm độc lập và giải thích đơn vị, sai số chuẩn và giả định phù hợp.",
    ),
    p(
      "Explain how effect size, spread, sample size and significance level affect power at a specified alternative.",
      "Giải thích độ lớn chênh lệch, độ phân tán, cỡ mẫu và mức ý nghĩa ảnh hưởng thế nào đến lực kiểm định tại một mức thay đổi xác định.",
    ),
    p(
      "Read a one-way ANOVA table, check the design and residuals, and distinguish a global conclusion from adjusted follow-up decisions.",
      "Đọc bảng ANOVA một yếu tố, kiểm tra thiết kế và phần dư, rồi phân biệt kết luận chung với quyết định đã điều chỉnh cho các so sánh tiếp theo.",
    ),
  ],
  concepts: numericalConcepts,
  practice: [
    [
      p(
        "Why does a small-sample interval for a mean usually use a larger critical value than 1.96 at 95% confidence?",
        "Vì sao khoảng tin cậy 95% cho trung bình với mẫu nhỏ thường dùng hệ số tới hạn lớn hơn 1,96?",
      ),
      p(
        "For suitable normal data, estimating the unknown standard deviation adds uncertainty, leading to a heavier-tailed t reference. With few degrees of freedom, its central 95% area uses wider cutoffs than the standard normal. This does not excuse a design problem or a strong outlier.",
        "Với dữ liệu phù hợp giả định chuẩn, việc ước tính độ lệch chuẩn chưa biết làm tăng độ bất định, nên dùng phân phối t có đuôi dày hơn. Khi ít bậc tự do, cần hai ngưỡng xa tâm hơn phân phối chuẩn tắc để chứa 95% diện tích ở giữa. Điều này không khắc phục lỗi thiết kế hoặc ngoại lai ảnh hưởng lớn.",
      ),
    ],
    [
      p(
        "A 95% t interval for a population mean repair time is [22, 28] minutes. Does it rule out a benchmark of 30 minutes, and does it mean most repairs take 22 to 28 minutes?",
        "Khoảng tin cậy t 95% cho thời gian sửa trung bình của tổng thể là [22; 28] phút. Khoảng này có loại mốc 30 phút không, và có nghĩa hầu hết ca sửa mất từ 22 đến 28 phút không?",
      ),
      p(
        "It excludes 30, so the matching two-sided t test rejects that population mean at 5%. It says nothing about the fraction of individual repair times between 22 and 28; their variability is a separate quantity.",
        "Khoảng không chứa 30, nên kiểm định t hai phía tương ứng bác bỏ trung bình tổng thể bằng 30 ở mức 5%. Không thể suy ra tỷ lệ ca sửa riêng lẻ mất từ 22 đến 28 phút; mức phân tán của từng ca là đại lượng khác.",
      ),
    ],
    [
      p(
        "Thirty employees are measured twice, but five lack an after measurement. What is the analysis unit, and what extra question should you ask?",
        "Có 30 nhân viên được đo hai lần nhưng năm người thiếu số đo sau. Đơn vị phân tích là gì và cần hỏi thêm điều gì?",
      ),
      p(
        "The unit is one employee with a complete pair, so 25 observed differences are available. Ask why the five after values are missing and whether their absence could be related to the amount of change. Do not substitute a mean from others for each missing difference.",
        "Đơn vị là một nhân viên có đủ cặp số đo, nên hiện có 25 chênh lệch. Hỏi vì sao thiếu năm số đo sau và liệu việc thiếu dữ liệu có liên quan đến mức thay đổi không. Không lấy trung bình của người khác điền vào các chênh lệch bị thiếu.",
      ),
    ],
    [
      p(
        "Two independent groups have the same sample size but noticeably different standard deviations. Which standard error should a first analysis use?",
        "Hai nhóm độc lập cùng cỡ mẫu nhưng có độ lệch chuẩn khác rõ. Nên bắt đầu bằng sai số chuẩn nào?",
      ),
      p(
        "Use separate variance estimates in the Welch method unless a common population variance is justified. Even when equal sample sizes give the same numerical standard error under the pooled and separate formulas, that does not establish equal variances or make their degrees of freedom identical.",
        "Dùng ước tính phương sai riêng theo Welch, trừ khi có căn cứ giả định phương sai tổng thể chung. Ngay cả khi hai nhóm cùng cỡ làm hai công thức cho cùng giá trị sai số chuẩn, điều đó không chứng minh phương sai bằng nhau hay làm bậc tự do của hai phương pháp giống nhau.",
      ),
    ],
    [
      p(
        "The minimum useful change is halved but spread, power and significance level stay unchanged. About how many observations per group are now needed in a balanced design?",
        "Mức thay đổi nhỏ nhất có ích giảm còn một nửa, trong khi độ phân tán, lực và mức ý nghĩa giữ nguyên. Thiết kế hai nhóm bằng nhau cần khoảng bao nhiêu quan sát mỗi nhóm so với trước?",
      ),
      p(
        "Roughly four times as many under the normal planning approximation: sample size scales with 1/Δ². Check the result with the intended test. Buying more data after looking at significance is not a substitute for a specified plan.",
        "Theo công thức xấp xỉ chuẩn để lập kế hoạch, cần khoảng gấp bốn vì cỡ mẫu tỷ lệ với 1/Δ². Kiểm tra lại bằng phép kiểm định dự định dùng. Thu thêm dữ liệu sau khi xem kết quả có ý nghĩa hay không không thay thế được kế hoạch xác định trước.",
      ),
    ],
    [
      p(
        "Two studies have similar group means, but study B has much greater within-group spread. All group sizes match across studies. Why might its F statistic be smaller?",
        "Hai nghiên cứu có các trung bình nhóm gần giống nhau, nhưng nghiên cứu B có mức phân tán trong nhóm lớn hơn nhiều. Cỡ các nhóm giống nhau giữa hai nghiên cứu. Vì sao F của B có thể nhỏ hơn?",
      ),
      p(
        "The numerator measures between-group signal and can be similar across studies. The larger average within-group variation in B increases the denominator, making those mean differences less striking relative to the background noise.",
        "Tử số đo biến thiên giữa nhóm nên có thể gần giống nhau ở hai nghiên cứu. Biến thiên trung bình trong nhóm của B lớn hơn làm mẫu số tăng, khiến chênh lệch giữa các trung bình ít nổi bật hơn so với mức dao động trong nhóm.",
      ),
    ],
    [
      p(
        "An analyst has four groups and 36 observations in total. Where do the residual degrees of freedom come from, and can a residual plot show whether response rows are independent?",
        "Nhà phân tích có bốn nhóm và tổng cộng 36 quan sát. Bậc tự do phần dư tính thế nào, và đồ thị phần dư có chứng minh các dòng độc lập không?",
      ),
      p(
        "The residual df is 36 − 4 = 32: each fitted group mean uses one degree of freedom. Plots can flag uneven spread and outliers, but repeated people or clustered recruitment must be checked from the design and identifiers.",
        "Bậc tự do phần dư là 36 − 4 = 32: mỗi trung bình nhóm được ước lượng dùng một bậc tự do. Đồ thị có thể giúp nhận ra độ phân tán không đều và ngoại lai, nhưng để biết có đo trùng người hoặc lấy mẫu theo cụm không phải xem thiết kế và mã đơn vị.",
      ),
    ],
    [
      p(
        "An ANOVA rejects equality across four groups. For six follow-up comparisons, one unadjusted p-value is 0.012. Does it pass a Bonferroni family level of 0.05?",
        "ANOVA bác bỏ giả thuyết bốn trung bình bằng nhau. Trong sáu so sánh tiếp theo có một giá trị p chưa điều chỉnh bằng 0,012. So sánh này có đạt ngưỡng Bonferroni với mức chung 0,05 không?",
      ),
      p(
        "No. The per-comparison cutoff is 0.05/6 ≈ 0.00833. The global result does not validate that specific comparison; report the actual estimated difference and its uncertainty along with the adjusted decision.",
        "Không. Ngưỡng cho mỗi so sánh là 0,05/6 ≈ 0,00833. Kết quả chung không xác nhận cặp cụ thể này. Báo chênh lệch ước lượng và độ bất định, kèm quyết định đã điều chỉnh.",
      ),
    ],
  ],
  practiceSource: p(
    "Try 7.1–7.2 for the t reference, 7.5–7.6 to read an interval backward, and 7.16–7.18 to recognize pairing. Read the setup of 7.24 and try 7.26 for an interval for two independent means. Use 7.33 for power planning, and 7.35–7.36 and 7.43 for ANOVA logic and multiple comparisons. Try 7.49 to revisit the study design. The publisher exercises are in English.",
    "Thử câu 7.1–7.2 để đọc phân phối t, câu 7.5–7.6 để suy ngược từ khoảng tin cậy và câu 7.16–7.18 để nhận ra dữ liệu ghép cặp. Đọc bối cảnh ở câu 7.24 rồi làm câu 7.26 để lập khoảng cho chênh lệch giữa hai trung bình độc lập. Làm câu 7.33 để lập kế hoạch theo lực kiểm định, và câu 7.35–7.36 cùng 7.43 về cách lập luận ANOVA và so sánh nhiều cặp. Thử câu 7.49 để ôn vai trò của thiết kế. Các bài trong sách bằng tiếng Anh.",
  ),
  links: [
    bookPassage(292, "§7.1 exercises: Student's t and one mean"),
    bookPassage(299, "§7.2 exercises: paired designs"),
    bookPassage(310, "§7.3 exercises: independent groups"),
    bookPassage(311, "§7.3 exercises continued: independent-group tests"),
    bookPassage(321, "§7.4 exercises: power and sample size"),
    bookPassage(332, "§7.5 exercises: ANOVA and method choice"),
    bookPassage(334, "§7.5 exercises continued: assumptions and comparisons"),
    bookPassage(336, "Chapter 7 review: design and analysis"),
  ],
  workshop: {
    key: "workshop-paired-and-independent-means",
    title: p(
      "Analyze a paired study and an independent-groups study",
      "Phân tích một nghiên cứu ghép cặp và một nghiên cứu nhóm độc lập",
    ),
    minutes: 35,
    content: workshopContent(
      p(
        "A fictional repair shop runs two separate pilots. **Pilot A:** Eight workers from a larger roster were sampled at random. Each completes the same timed checklist once before coaching and once after coaching. Every worker has both measurements; the shop has no separate untreated group. Times are in minutes.\n\n| Worker | Before | After |\n| --- | ---: | ---: |\n" +
          pairedRows +
          "\n\n**Pilot B:** Eighteen separate repair tickets are randomly assigned to one of three layouts, six per layout. The recorded resolution times in minutes are: A = (15, 16, 17, 19, 20, 21); B = (13, 14, 15, 17, 18, 19); C = (10, 11, 12, 14, 15, 16). Assume measurements on different tickets are independent, with no transfer between layouts.\n\nUse t* = 2.3646 for a 95% interval with 7 degrees of freedom. For F with numerator df = 2 and denominator df = 15, the 5% critical value is 3.6823. You can work on paper or with a spreadsheet; no programming is required.",
        "Một xưởng sửa chữa giả lập làm hai đợt thử riêng. **Đợt A:** Chọn ngẫu nhiên tám nhân viên từ danh sách lớn hơn. Mỗi người làm cùng một quy trình có bấm giờ hai lần, trước và sau khi được hướng dẫn. Mọi người có đủ hai số đo; xưởng không có nhóm đối chứng riêng. Đơn vị là phút.\n\n| Nhân viên | Trước | Sau |\n| --- | ---: | ---: |\n" +
          pairedRows +
          "\n\n**Đợt B:** Phân ngẫu nhiên 18 phiếu sửa chữa riêng lẻ vào ba cách bố trí nơi làm việc, mỗi cách sáu phiếu. Thời gian xử lý tính bằng phút: A = (15, 16, 17, 19, 20, 21); B = (13, 14, 15, 17, 18, 19); C = (10, 11, 12, 14, 15, 16). Giả sử phép đo ở các phiếu khác nhau độc lập và không chuyển phiếu giữa các cách bố trí.\n\nDùng t* = 2,3646 cho khoảng tin cậy 95% với 7 bậc tự do. Với F có bậc tự do tử số 2 và mẫu số 15, giá trị tới hạn ở mức 5% là 3,6823. Có thể làm trên giấy hoặc bảng tính; không cần lập trình.",
      ),
      p(
        "1. For Pilot A, compute before minus after for each worker. Identify the analysis unit, compute the mean difference and sample standard deviation of the differences, and describe the shape.\n2. Give a 95% paired interval. Interpret its units and sign and state one reason it does not isolate the effect of coaching.\n3. For Pilot B, write the ANOVA hypotheses. Find the three group means and the overall mean; then find the between-group and within-group sums of squares. Use them to compute F and make the 5% decision.\n4. Compare the group spreads. State what additional analysis is needed before identifying a specific pair and what cannot be learned about repairs outside either pilot's setting.",
        "1. Với đợt A, lấy số phút trước trừ sau của từng nhân viên. Xác định đơn vị phân tích, tính chênh lệch trung bình và độ lệch chuẩn mẫu của các chênh lệch, rồi mô tả hình dạng dãy số.\n2. Lập khoảng tin cậy ghép cặp 95%. Giải thích dấu và đơn vị, rồi nêu một lý do chưa thể tách riêng tác động của hướng dẫn.\n3. Với đợt B, viết giả thuyết ANOVA. Tính ba trung bình nhóm và trung bình chung, rồi tính tổng bình phương giữa nhóm và trong nhóm. Từ đó tính F và ra quyết định ở mức 5%.\n4. So độ phân tán của ba nhóm. Nêu cần phân tích gì trước khi xác định một cặp cụ thể và chưa thể suy ra điều gì về công việc sửa chữa ngoài điều kiện của hai đợt.",
      ),
      p(
        "1. The worker is the unit. The eight differences in minutes are −1, 1, 2, 3, 3, 4, 5, 7. Their mean is 3.00 and their sample SD is √(42/7) ≈ 2.449 minutes. The values are symmetric about 3 and show no isolated extreme, though a sample of eight cannot verify normality. Independence across workers still comes from the design.\n\n2. The SE is approximately 0.866 minutes. The paired interval is 3 ± 2.3646 × 0.866, or about [0.95, 5.05] minutes shorter on average. Because there is no separate comparison group, practice on the repeated checklist could explain some of the change; the improvement cannot be attributed to coaching alone.\n\n3. The ANOVA null says all three mean times are equal; the alternative says not all are equal. The group means are 18, 16 and 13 minutes; the overall mean is 47/3 ≈ 15.67. SSB = 76 and SSW = 84 minutes squared. The corresponding df are 2 and 15, giving mean squares 38 and 5.6. F ≈ 6.786 is above 3.6823, so reject equality at 5%.\n\n4. Each within-group sum of squares is 28; the centered values have the same spread and shape in this small sample. This is consistent with the equal-spread assumption, not proof. If comparing all three pairs, declare a family level of 0.05, use a threshold of 0.05/3 per Bonferroni comparison, and report estimates and adjusted uncertainty. The global test alone names no pair. Random assignment in B supports comparing assigned layouts for tickets under this study's conditions, but neither pilot ensures results generalize to other shops or ticket mixes.",
        "1. Đơn vị phân tích là nhân viên. Tám chênh lệch tính bằng phút là −1, 1, 2, 3, 3, 4, 5, 7. Trung bình bằng 3,00; độ lệch chuẩn mẫu bằng √(42/7) ≈ 2,449 phút. Các giá trị đối xứng quanh 3 và không có điểm cực đoan tách biệt, nhưng tám quan sát chưa đủ để xác nhận phân phối chuẩn. Vẫn phải dựa vào thiết kế để xét tính độc lập giữa nhân viên.\n\n2. Sai số chuẩn khoảng 0,866 phút. Khoảng ghép cặp bằng 3 ± 2,3646 × 0,866, tức thời gian giảm trung bình khoảng [0,95; 5,05] phút. Không có nhóm đối chứng riêng, nên việc quen dần với quy trình lặp lại có thể giải thích một phần thay đổi; chưa thể quy toàn bộ mức giảm cho buổi hướng dẫn.\n\n3. H₀ nói ba thời gian trung bình bằng nhau; Hₐ nói không phải tất cả đều bằng nhau. Trung bình nhóm là 18, 16 và 13 phút; trung bình chung bằng 47/3 ≈ 15,67. SSB bằng 76 và SSW bằng 84, đơn vị phút bình phương. Bậc tự do lần lượt là 2 và 15, nên hai trung bình bình phương bằng 38 và 5,6. F ≈ 6,786 cao hơn 3,6823, nên bác bỏ giả thuyết bằng nhau ở mức 5%.\n\n4. Mỗi nhóm có tổng bình phương trong nhóm bằng 28; các giá trị sau khi trừ trung bình nhóm có cùng độ phân tán và hình dạng trong mẫu nhỏ này. Điều đó phù hợp với giả định phương sai chung nhưng không chứng minh giả định đúng. Nếu so cả ba cặp, đặt mức chung 0,05, dùng ngưỡng Bonferroni 0,05/3 cho mỗi phép so và báo ước lượng cùng độ bất định đã điều chỉnh. Chỉ kiểm định chung chưa chỉ ra cặp nào. Phân công ngẫu nhiên ở đợt B hỗ trợ so tác động của các cách bố trí trong điều kiện thử nghiệm, nhưng không đợt nào bảo đảm kết quả áp dụng cho xưởng khác hoặc cơ cấu phiếu khác.",
      ),
    ),
  },
});
