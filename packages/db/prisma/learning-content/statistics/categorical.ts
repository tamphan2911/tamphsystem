import { p } from "../textbook-path/model";
import { categoricalConcepts } from "./categorical-concepts";
import { workshopContent } from "./chapter-tools";
import { bookPassage, statisticsChapter } from "./model";

const table = p(
  "| Channel chosen by the user | Resolved on first contact | Resolved after follow-up | Not resolved by day 7 |\n| --- | ---: | ---: | ---: |\n| Desk | 52 | 16 | 12 |\n| Portal | 54 | 42 | 24 |",
  "| Kênh người dùng tự chọn | Xử lý xong ngay lần liên hệ đầu | Xử lý xong sau khi liên hệ lại | Chưa xử lý xong vào cuối ngày thứ bảy |\n| --- | ---: | ---: | ---: |\n| Tại quầy | 52 | 16 | 12 |\n| Trực tuyến | 54 | 42 | 24 |",
);

export const categorical = statisticsChapter({
  key: "inference-for-categorical-data",
  title: p(
    "Inference for categorical data",
    "Suy luận thống kê với dữ liệu phân loại",
  ),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 6, §§6.1–6.4.",
    "OpenIntro Statistics, ấn bản 4, chương 6, mục 6.1–6.4.",
  ),
  map: p(
    "Use Chapter 5's distinction between a confidence interval and a hypothesis test. Begin with one binary proportion and sample-size planning. Then compare two independent groups before studying one-way and two-way chi-square tests.",
    "Vận dụng cách phân biệt khoảng tin cậy và kiểm định giả thuyết ở chương 5. Bắt đầu từ một tỷ lệ nhị phân và cách lập kế hoạch cỡ mẫu. Sau đó so sánh hai nhóm độc lập rồi học kiểm định chi bình phương cho bảng một chiều và hai chiều.",
  ),
  outcomes: [
    p(
      "Choose a method for one proportion, explain which counts to check, and plan a sample size for a target margin.",
      "Chọn phương pháp cho một tỷ lệ, giải thích cần kiểm tra số đếm nào và dự tính cỡ mẫu theo biên sai số mục tiêu.",
    ),
    p(
      "Estimate and test a difference between independent proportions, and explain when pooling is justified.",
      "Ước lượng và kiểm định chênh lệch giữa hai tỷ lệ độc lập, đồng thời giải thích khi nào được gộp tỷ lệ.",
    ),
    p(
      "Distinguish a one-way fit question from a two-way association question; read contributions and describe what conclusions are supported.",
      "Phân biệt câu hỏi về độ phù hợp trong bảng một chiều với câu hỏi về mối liên hệ trong bảng hai chiều; đọc đóng góp của các ô và nêu kết luận có căn cứ.",
    ),
  ],
  concepts: categoricalConcepts,
  practice: [
    [
      p(
        "An independent audit finds 12 errors in 200 orders. The test benchmark is 2%. Why might the normal interval conditions be met even if the normal test conditions are not?",
        "Một đợt kiểm tra độc lập phát hiện 12 lỗi trong 200 đơn. Mốc kiểm định là 2%. Vì sao có thể đủ điều kiện lập khoảng chuẩn nhưng chưa đủ điều kiện kiểm định chuẩn?",
      ),
      p(
        "Use the observed counts 12 and 188 for the interval. Under the test benchmark, the expected counts are 4 and 196, so the first fails the usual guideline of 10. If the trials are independent at the benchmark rate, use the binomial null distribution rather than the normal approximation for the test.",
        "Lập khoảng dùng số quan sát 12 và 188. Theo mốc kiểm định, số kỳ vọng là 4 và 196, nên nhóm đầu không đạt ngưỡng kinh nghiệm 10. Nếu các phép thử độc lập và cùng xác suất theo mốc, dùng phân phối nhị thức dưới H₀ thay cho xấp xỉ chuẩn khi kiểm định.",
      ),
    ],
    [
      p(
        "If the desired margin is halved at the same confidence and planning rate, approximately what happens to the sample size?",
        "Nếu muốn giảm biên sai số còn một nửa mà giữ nguyên mức tin cậy và tỷ lệ dự kiến, cỡ mẫu thay đổi khoảng bao nhiêu?",
      ),
      p(
        "It grows by a factor of four before rounding. The margin shrinks with one over the square root of n, so twice the precision by this measure requires roughly four times as many independent completed observations.",
        "Cỡ mẫu tính ra gấp bốn lần trước khi làm tròn. Biên sai số giảm theo nghịch đảo căn bậc hai của n, nên muốn giảm biên còn một nửa thì cần khoảng bốn lần số quan sát độc lập có dữ liệu đầy đủ.",
      ),
    ],
    [
      p(
        "The same workers report whether they met a target both before and after training. Can their two rates be compared using the independent-sample interval?",
        "Cùng một nhóm nhân viên báo có đạt mục tiêu hay không trước và sau tập huấn. Có thể so hai tỷ lệ bằng khoảng cho mẫu độc lập không?",
      ),
      p(
        "No. The same workers provide both outcomes, so analyze the paired changes. Treating two columns as independent drops the covariance and can misstate uncertainty. Workers who switched from no to yes or yes to no are informative for a paired comparison.",
        "Không. Cùng nhân viên cho cả hai kết quả, nên phân tích thay đổi theo từng cặp. Coi hai cột là độc lập sẽ bỏ hiệp phương sai và có thể làm sai độ bất định. Với so sánh ghép cặp, cần chú ý những người đổi từ không đạt sang đạt hoặc ngược lại.",
      ),
    ],
    [
      p(
        "Group A has 60 successes out of 100; group B has 20 out of 50. What pooling is justified when testing equality, and would you pool for the interval?",
        "Nhóm A có 60 kết quả cần đếm trong 100; nhóm B có 20 trong 50. Khi kiểm định bằng nhau thì gộp thế nào, và có gộp khi lập khoảng không?",
      ),
      p(
        "Equality supplies a shared rate under the null. Pool to 80/150 ≈ 53.33%, not the simple average of 60% and 40%. Use separate rates to estimate interval uncertainty because the interval is not constructed under equality.",
        "H₀ bằng nhau giả định tỷ lệ chung. Gộp thành 80/150 ≈ 53,33%, không lấy trung bình đơn của 60% và 40%. Khi lập khoảng, dùng tỷ lệ riêng để ước tính độ bất định vì không giả định hai tỷ lệ bằng nhau.",
      ),
    ],
    [
      p(
        "A school has current counts for three transport types and last year's proportions from a different survey with a small sample. Should it automatically treat last year's proportions as fixed probabilities?",
        "Trường có số lượng hiện tại theo ba loại phương tiện và tỷ lệ năm trước từ một khảo sát khác có mẫu nhỏ. Có nên mặc định tỷ lệ năm trước là xác suất cố định không?",
      ),
      p(
        "No. If the goal is to compare the two years, last year's estimates have sampling uncertainty too. Where suitable counts and independent samples are available, compare the two distributions with a two-way table. A one-way goodness-of-fit test can instead compare with a defined fixed target, if that is the question.",
        "Không. Nếu mục tiêu là so sánh hai năm, tỷ lệ ước lượng của năm trước cũng có sai số lấy mẫu. Khi có số đếm phù hợp từ hai mẫu độc lập, so hai cơ cấu bằng bảng hai chiều. Kiểm định độ phù hợp một chiều có thể dùng để so với mục tiêu cố định nếu đó mới là câu hỏi.",
      ),
    ],
    [
      p(
        "Two cells each differ from expectation by six. One has expected count 12 and the other 60. Which matters more to the statistic, and does that show the sign?",
        "Hai ô đều lệch sáu so với số kỳ vọng. Một ô kỳ vọng 12, ô kia kỳ vọng 60. Ô nào đóng góp nhiều hơn, và có suy ra dấu được không?",
      ),
      p(
        "The first contributes 36/12 = 3 and the second 36/60 = 0.6. The first contributes more but squaring loses the sign. Compare the observed and expected count to see the direction.",
        "Ô đầu đóng góp 36/12 = 3, ô sau 36/60 = 0,6. Ô đầu đóng góp nhiều hơn nhưng bình phương đã làm mất dấu. Muốn biết lệch theo hướng nào, so số quan sát với số kỳ vọng.",
      ),
    ],
    [
      p(
        "A table has 240 records, including 72 in one row and 50 in a column. What count does independence predict for their intersection?",
        "Bảng có 240 bản ghi, trong đó một hàng có 72 và một cột có 50. Giả định độc lập cho số kỳ vọng ở ô giao bằng bao nhiêu?",
      ),
      p(
        "The expected count is 72 × 50 / 240 = 15. Under independence, the row should have the same column share 50/240 as the whole table; the observed count in the cell can differ.",
        "Số kỳ vọng là 72 × 50 / 240 = 15. Nếu độc lập, tỷ trọng cột trong hàng này bằng tỷ trọng chung 50/240; số đếm quan sát của ô có thể khác.",
      ),
    ],
    [
      p(
        "A chi-square independence test on a voluntary survey rejects. Is every category different, and does the grouping variable cause the response?",
        "Kiểm định độc lập chi bình phương trên một khảo sát tự nguyện bác bỏ H₀. Có phải mọi nhóm đều khác và biến phân nhóm đã gây ra câu trả lời không?",
      ),
      p(
        "Neither follows. Inspect row percentages and signed deviations to describe patterns, and check whether the sampling assumptions support any inference beyond the respondents. Association alone is not a causal result.",
        "Không thể suy ra cả hai điều. Hãy xem tỷ lệ theo hàng và dấu của chênh lệch để mô tả điểm khác biệt, đồng thời kiểm tra giả định lấy mẫu trước khi suy rộng ra ngoài người trả lời. Mối liên hệ chưa phải kết luận nhân quả.",
      ),
    ],
  ],
  practiceSource: p(
    "Use 6.1–6.4 for normality, 6.14(b) for sample-size planning, 6.22 and 6.24 for two proportions, 6.31–6.33 for chi-square logic and fit, and 6.37 for two-way tables (see 6.23, p. 254). For synthesis, try 6.40 for a comparison across three groups and 6.45 to interpret confidence and compare interval widths. Read 6.47 as a supporting example of goodness of fit, and ask whether repeated plays by the same two people meet the independence condition. The book exercises are in English.",
    "Làm câu 6.1–6.4 để xét điều kiện gần chuẩn, câu 6.14(b) để dự tính cỡ mẫu, câu 6.22 và 6.24 để so hai tỷ lệ, câu 6.31–6.33 để luyện cách lập luận và kiểm định độ phù hợp, và câu 6.37 cho bảng hai chiều (xem câu 6.23, tr. 254). Để ôn tổng hợp, thử câu 6.40 về so sánh ba nhóm và câu 6.45 để giải thích mức tin cậy, so độ rộng các khoảng. Có thể đọc thêm câu 6.47 về độ phù hợp; hãy xét các lượt chơi lặp lại của cùng hai người có đáp ứng điều kiện độc lập không. Các bài trong sách bằng tiếng Anh.",
  ),
  links: [
    bookPassage(240, "§6.1 exercises: one proportion"),
    bookPassage(242, "§6.1 exercises continued: sample-size planning"),
    bookPassage(254, "§6.2 exercises: two proportions (continued)"),
    bookPassage(269, "§6.3 exercises: chi-square fit"),
    bookPassage(276, "§6.4 exercises: two-way tables"),
    bookPassage(277, "Chapter 6 review: group comparisons"),
    bookPassage(
      278,
      "Chapter 6 review: interval interpretation and goodness of fit",
    ),
  ],
  workshop: {
    key: "workshop-outcome-distributions",
    title: p(
      "Separate the whole-table result from a specific difference",
      "Phân biệt kết luận cho cả bảng với một chênh lệch cụ thể",
    ),
    minutes: 30,
    content: workshopContent(
      p(
        "A fictional help center takes a simple random sample of 200 from 8,000 eligible requests for one month. There is one request per customer, no missing outcomes, and seven full days of follow-up per request. Customers select their own channel. Before seeing the data, the center set a fixed overall target mix of 50% resolved on first contact, 30% resolved after follow-up by day 7, and 20% still open. It also chose to compare first-contact resolution rates between channels. Treat the observations as approximately independent.\n\n" +
          table[0] +
          "\n\nFor both chi-square calculations here, the right-tail probability at two degrees of freedom is EXP(−χ²/2). Use 1.96 for the 95% normal interval.",
        "Một trung tâm hỗ trợ giả lập lấy mẫu ngẫu nhiên đơn gồm 200 trong 8.000 yêu cầu đủ điều kiện của một tháng. Mỗi khách có một yêu cầu, không thiếu kết quả và mọi yêu cầu đều được theo dõi đủ bảy ngày. Khách tự chọn kênh. Trước khi xem dữ liệu, trung tâm đặt cơ cấu mục tiêu cố định: 50% xử lý xong ngay lần đầu, 30% xử lý xong sau khi liên hệ lại trong bảy ngày, và 20% vẫn chưa xong. Trung tâm cũng định trước sẽ so tỷ lệ xử lý xong ngay lần đầu giữa hai kênh. Coi các quan sát là gần độc lập.\n\n" +
          table[1] +
          "\n\nCả hai phép tính chi bình phương ở đây có hai bậc tự do. Dùng EXP(−χ²/2) để tính xác suất đuôi phải. Dùng hệ số 1,96 cho khoảng tin cậy chuẩn 95%.",
      ),
      p(
        "1. Ignore channel first. Compare the overall outcome mix with the fixed target. Name the test, calculate the expected counts, and interpret the result at 5%.\n2. Now compare the complete outcome distribution by channel. Calculate the expected two-way table and check the smallest expectation. Identify the largest chi-square contribution, including the direction of the discrepancy before it was squared. Interpret the whole-table test at 5%.\n3. Estimate the desk minus portal difference in first-contact resolution. Collapse only the other two outcome categories for this planned contrast. Report the two denominators, the difference in percentage points, and an unpooled 95% interval.\n4. Explain why comparing with the fixed target can give a different conclusion from comparing channels, and why no result establishes that switching customers to the desk would help.",
        "1. Trước hết, không phân theo kênh. So cơ cấu chung với mục tiêu cố định. Gọi tên kiểm định, tính số kỳ vọng và diễn giải ở mức 5%.\n2. Tiếp theo, so toàn bộ cơ cấu kết quả theo kênh. Tính bảng kỳ vọng hai chiều và kiểm tra ô kỳ vọng nhỏ nhất. Tìm ô đóng góp nhiều nhất vào chi bình phương, đồng thời nêu dấu chênh lệch trước khi bình phương. Diễn giải kiểm định cả bảng ở mức 5%.\n3. Ước lượng chênh lệch tỷ lệ xử lý xong ngay lần đầu: lấy tại quầy trừ trực tuyến. Chỉ gộp hai nhóm kết quả còn lại để làm so sánh đã định trước này. Báo hai mẫu số, chênh lệch theo điểm phần trăm và khoảng tin cậy 95% không dùng tỷ lệ gộp.\n4. Giải thích vì sao so với mục tiêu cố định có thể cho kết luận khác với so giữa hai kênh, và vì sao kết quả không chứng minh chuyển khách ra quầy sẽ giúp xử lý tốt hơn.",
      ),
      p(
        "1. Goodness of fit: observed totals are (106, 58, 36). Expected totals are (100, 60, 40). All expectations exceed 5. χ² = 36/100 + 4/60 + 16/40 ≈ 0.827, df = 2, p ≈ 0.6614. There is insufficient evidence that the overall mix differs from the fixed target. That is not proof the target holds exactly.\n\n2. Independence: the desk row expects (42.4, 23.2, 14.4) and the portal row expects (63.6, 34.8, 21.6). The smallest is 14.4. Desk follow-up is the largest contribution: (16 − 23.2)²/23.2 ≈ 2.234, with fewer such resolutions than expected. The sum is χ² ≈ 8.013, df = 2, p ≈ 0.0182. There is evidence that channel and outcome are associated; this p-value does not test each category separately.\n\n3. The desk rate is 52/80 = 65%; the portal rate is 54/120 = 45%. The difference is +20 percentage points. The success and failure counts are (52, 28) and (54, 66). The unpooled SE is √(0.65 × 0.35/80 + 0.45 × 0.55/120) ≈ 0.0700. The interval is approximately +6.27 to +33.73 percentage points.\n\n4. Aggregating across channels can hide different within-channel mixes. Goodness of fit checks a fixed benchmark; independence checks an association in the data; the planned contrast estimates one difference. Customers chose their channel. Differences in request complexity, for example, could account for part of the contrast.",
        "1. Kiểm định độ phù hợp: tổng quan sát là (106, 58, 36), tổng kỳ vọng là (100, 60, 40). Mọi số kỳ vọng đều lớn hơn 5. χ² = 36/100 + 4/60 + 16/40 ≈ 0,827, với 2 bậc tự do và p ≈ 0,6614. Chưa đủ bằng chứng cho rằng cơ cấu chung khác mục tiêu cố định. Điều đó không chứng minh các tỷ lệ đúng hệt mục tiêu.\n\n2. Kiểm định độc lập: hàng tại quầy kỳ vọng (42,4; 23,2; 14,4); hàng trực tuyến kỳ vọng (63,6; 34,8; 21,6). Ô nhỏ nhất là 14,4. Ô xử lý xong sau khi liên hệ lại tại quầy đóng góp nhiều nhất: (16 − 23,2)²/23,2 ≈ 2,234. Số quan sát của ô này thấp hơn kỳ vọng. Tổng χ² ≈ 8,013, với 2 bậc tự do và p ≈ 0,0182. Có bằng chứng kênh và kết quả liên hệ với nhau; giá trị p này không kiểm định riêng từng loại kết quả.\n\n3. Tỷ lệ tại quầy là 52/80 = 65%; trực tuyến là 54/120 = 45%. Chênh lệch là +20 điểm phần trăm. Số có và số không có kết quả cần đếm lần lượt là (52, 28) và (54, 66). Sai số chuẩn không gộp là √(0,65 × 0,35/80 + 0,45 × 0,55/120) ≈ 0,0700. Khoảng xấp xỉ từ +6,27 đến +33,73 điểm phần trăm.\n\n4. Gộp chung hai kênh có thể che khuất cơ cấu riêng từng kênh. Độ phù hợp là so với mốc cố định; kiểm định độc lập xét mối liên hệ trong dữ liệu; so sánh đã định trước chỉ ước lượng một chênh lệch. Khách tự chọn kênh; chẳng hạn khác biệt về độ phức tạp của yêu cầu có thể giải thích một phần chênh lệch.",
      ),
    ),
  },
});
