import { note, source, term as t } from "./notes";

const ref = (chapter: number) =>
  source(
    `OpenIntro Statistics, 4e, Chapter ${chapter}`,
    "https://www.openintro.org/book/os/",
  );
export const statisticsInferenceOpenings = {
  "foundations-for-inference": note(
    t(
      "Statistical inference: parameters, estimates, and uncertainty",
      "Suy diễn thống kê: tham số, ước lượng và độ bất định",
    ),
    t(
      "Distinguish sampling variability from spread in the raw data and read an interval correctly.",
      "Phân biệt biến động do lấy mẫu với độ phân tán của dữ liệu gốc và đọc đúng khoảng tin cậy.",
    ),
    [
      t(
        "A statistic varies across samples",
        "Thống kê mẫu thay đổi giữa các mẫu",
      ),
      t(
        "A parameter is a population quantity, such as the true proportion. A sample statistic estimates it and would change with a different sample. The sampling distribution describes that repeated-sample variation. Its standard deviation is the standard error. The standard deviation of individual observations measures a different kind of spread; increasing the sample size can reduce standard error without making individual outcomes less variable.",
        "Tham số là đại lượng của quần thể, chẳng hạn tỷ lệ thật. Thống kê mẫu dùng để ước lượng tham số và sẽ đổi nếu lấy mẫu khác. Phân phối lấy mẫu mô tả biến động qua nhiều mẫu lặp lại. Độ lệch chuẩn của phân phối đó gọi là sai số chuẩn. Độ lệch chuẩn của từng quan sát là độ phân tán khác; tăng cỡ mẫu có thể làm sai số chuẩn nhỏ đi mà kết quả từng người không bớt biến động.",
      ),
    ],
    [
      t(
        "Intervals and tests use uncertainty differently",
        "Khoảng tin cậy và kiểm định dùng độ bất định khác nhau",
      ),
      t(
        "A confidence interval uses a procedure designed to cover the fixed parameter in a stated fraction of repeated samples under its assumptions. A p-value measures how unusual the sample result, or a more extreme one, would be if the null and model assumptions were true. It is not the probability the null is true. Both tools can be misleading when the design is biased or standard errors omit dependence.",
        "Khoảng tin cậy dùng quy trình được thiết kế để bao được tham số cố định trong một tỷ lệ mẫu lặp lại nhất định nếu giả định đúng. Giá trị p đo kết quả quan sát hoặc cực đoan hơn hiếm đến đâu nếu giả thuyết không và giả định mô hình đúng. Nó không phải xác suất giả thuyết không đúng. Cả hai công cụ đều có thể gây hiểu sai khi thiết kế bị chệch hoặc sai số chuẩn bỏ qua sự phụ thuộc.",
      ),
    ],
    [
      [
        t("Standard deviation", "Độ lệch chuẩn"),
        t(
          "Spread of individual observations.",
          "Độ phân tán của từng quan sát.",
        ),
      ],
      [
        t("Standard error", "Sai số chuẩn"),
        t(
          "Spread of the estimate over repeated samples.",
          "Độ phân tán của ước lượng qua các mẫu lặp lại.",
        ),
      ],
    ],
    t(
      "Under independent simple random sampling, moving from 100 to 400 observations approximately halves the standard error of the mean if the population spread is unchanged. A typical individual need not be any closer to the mean.",
      "Khi lấy mẫu ngẫu nhiên đơn độc lập, tăng từ 100 lên 400 quan sát làm sai số chuẩn của trung bình xấp xỉ giảm một nửa nếu độ phân tán quần thể không đổi. Từng cá nhân không nhất thiết gần trung bình hơn.",
    ),
    [
      t(
        "Could an extremely narrow confidence interval still miss the target systematically?",
        "Một khoảng tin cậy rất hẹp có thể vẫn lệch mục tiêu một cách có hệ thống không?",
      ),
      t(
        "Yes. Precision does not correct selection bias or a mismeasured outcome.",
        "Có. Độ chính xác không sửa được sai lệch chọn mẫu hay đo sai kết quả.",
      ),
    ],
    t(
      "Start with targets and sampling distributions, then learn interval interpretation and tests before method selection.",
      "Bắt đầu từ đại lượng đích và phân phối lấy mẫu, rồi học cách đọc khoảng và kiểm định trước khi chọn phương pháp.",
    ),
    ref(5),
  ),
  "inference-for-categorical-data": note(
    t(
      "Inference for proportions and categorical comparisons",
      "Suy diễn cho tỷ lệ và so sánh dữ liệu phân loại",
    ),
    t(
      "Choose between a one-proportion question, two proportions, and a table of counts.",
      "Phân biệt câu hỏi về một tỷ lệ, hai tỷ lệ và bảng tần số nhiều nhóm.",
    ),
    [
      t(
        "Write the outcome and denominator first",
        "Ghi kết quả và mẫu số trước",
      ),
      t(
        "A proportion is the count of units with a defined outcome divided by the count eligible for that outcome. One-sample inference compares a population proportion with a benchmark or estimates it. Comparing two proportions requires two eligible denominators and attention to whether the groups are independent. A test of equal proportions and a confidence interval for a difference can use different standard-error calculations.",
        "Tỷ lệ lấy số đơn vị có kết quả được định nghĩa chia cho số đơn vị đủ điều kiện. Suy diễn một mẫu dùng để ước lượng tỷ lệ quần thể hoặc so với một mốc. So hai tỷ lệ cần hai mẫu số hợp lệ và phải xét hai nhóm có độc lập không. Kiểm định hai tỷ lệ bằng nhau và khoảng tin cậy cho hiệu hai tỷ lệ có thể dùng cách tính sai số chuẩn khác nhau.",
      ),
    ],
    [
      t(
        "Use counts to choose a valid approximation",
        "Dùng tần số để kiểm tra phép xấp xỉ",
      ),
      t(
        "Normal approximations need enough successes and failures, not merely a large total. A chi-square test compares observed with expected counts across categories under a null model. Check expected counts and independent observations before using its reference distribution. A significant result says the table is inconsistent with the null, not which category explains all of the difference.",
        "Xấp xỉ chuẩn cần đủ số trường hợp có và không có kết quả, chứ không chỉ cần tổng mẫu lớn. Kiểm định chi bình phương so tần số quan sát với tần số kỳ vọng ở các nhóm dưới giả thuyết không. Hãy kiểm tra tần số kỳ vọng và tính độc lập trước khi dùng phân phối tham chiếu. Kết quả có ý nghĩa cho thấy bảng không phù hợp giả thuyết không, chưa cho biết chỉ nhóm nào tạo ra toàn bộ chênh lệch.",
      ),
    ],
    [
      [
        t("One proportion", "Một tỷ lệ"),
        t(
          "Compare a defined event with a benchmark.",
          "So một kết quả đã định nghĩa với mức chuẩn.",
        ),
      ],
      [
        t("Two proportions", "Hai tỷ lệ"),
        t(
          "Compare the same event with separate denominators.",
          "So cùng một kết quả trên hai mẫu số riêng.",
        ),
      ],
      [
        t("Contingency table", "Bảng chéo"),
        t(
          "Compare the whole pattern of observed and expected counts.",
          "So toàn bộ cấu trúc tần số quan sát và kỳ vọng.",
        ),
      ],
    ],
    t(
      "In two independent groups, 18 of 60 and 30 of 150 renew a subscription. The sample rates are 30% and 20%, not 18 versus 30 renewals. Whether the estimated 10-point difference is precise still depends on variability and the design.",
      "Hai nhóm độc lập có 18 trong 60 và 30 trong 150 người gia hạn. Tỷ lệ mẫu là 30% và 20%, không so trực tiếp 18 với 30 lượt. Chênh 10 điểm phần trăm chính xác đến đâu còn tùy mức biến động và thiết kế.",
    ),
    [
      t(
        "A group has 1 success in 120 trials. Does its total guarantee a good normal approximation?",
        "Một nhóm có 1 thành công trong 120 lần. Tổng mẫu có bảo đảm xấp xỉ chuẩn tốt không?",
      ),
      t(
        "No. The success count is very small. A method suitable for sparse outcomes is needed.",
        "Không. Số thành công quá ít. Cần một phương pháp thích hợp cho kết quả hiếm.",
      ),
    ],
    t(
      "Work from one proportion to two and then to chi-square tables, checking the conditions at each step.",
      "Đi từ một tỷ lệ đến hai tỷ lệ rồi bảng chi bình phương, kiểm tra điều kiện ở mỗi bước.",
    ),
    ref(6),
  ),
  "inference-for-numerical-data": note(
    t(
      "Inference for means: one sample, pairs, and independent groups",
      "Suy diễn cho trung bình: một mẫu, ghép cặp và nhóm độc lập",
    ),
    t(
      "Choose the analysis unit and recognize when to analyze within-pair differences.",
      "Chọn đơn vị phân tích và nhận biết khi nào cần phân tích chênh lệch trong từng cặp.",
    ),
    [
      t("Why a t distribution appears", "Vì sao dùng phân phối t?"),
      t(
        "When a population standard deviation is unknown, estimate it from the sample. Under the usual assumptions, the standardized error of the mean follows a t distribution for normal independent data. Its tails are heavier when degrees of freedom are small. Large samples can make the approximation useful under weaker shape conditions, but clustering or severe outliers can still matter.",
        "Khi chưa biết độ lệch chuẩn quần thể, ta ước lượng từ mẫu. Với dữ liệu chuẩn và độc lập cùng các giả định thông thường, sai số trung bình sau chuẩn hóa có phân phối t. Bậc tự do nhỏ làm đuôi phân phối dày hơn. Mẫu lớn có thể giúp xấp xỉ tốt hơn khi hình dạng không hoàn toàn chuẩn, nhưng phân cụm hoặc điểm quá bất thường vẫn có thể ảnh hưởng.",
      ),
    ],
    [
      t("The design determines the comparison", "Thiết kế quyết định phép so"),
      t(
        "A one-sample method uses one mean against a benchmark. Paired observations, such as before and after on the same person, are reduced to one difference per pair and analyzed as a single sample of differences. Independent samples require a variance contribution from each group. For more than two groups, a multiple-comparison strategy is needed rather than pretending many separate tests have the error rate of one test.",
        "Phương pháp một mẫu so một trung bình với mức chuẩn. Dữ liệu ghép cặp, chẳng hạn trước và sau trên cùng người, được rút thành một chênh lệch mỗi cặp rồi phân tích như một mẫu chênh lệch. Hai mẫu độc lập cần tính phần phương sai từ từng nhóm. Khi có hơn hai nhóm, cần chiến lược so sánh nhiều nhóm thay vì giả định nhiều kiểm định riêng có cùng mức sai lầm như một kiểm định.",
      ),
    ],
    [
      [
        t("Paired", "Ghép cặp"),
        t(
          "One observation per within-pair difference.",
          "Mỗi cặp đóng góp một chênh lệch.",
        ),
      ],
      [
        t("Independent", "Độc lập"),
        t(
          "Samples contain distinct units; incorporate uncertainty from both.",
          "Các mẫu gồm đơn vị khác nhau; tính độ bất định từ cả hai.",
        ),
      ],
    ],
    t(
      "The same ten students take a test before and after a workshop. Use ten score changes, not twenty independent scores. Pairing can remove stable student-to-student differences; it does not by itself rule out time effects.",
      "Cùng mười sinh viên làm bài trước và sau buổi học. Dùng mười mức thay đổi điểm, không xem là hai mươi điểm độc lập. Ghép cặp có thể loại chênh lệch ổn định giữa các sinh viên; tự nó không loại ảnh hưởng theo thời gian.",
    ),
    [
      t(
        "If pre- and post-test results came from different students, could the rows be paired arbitrarily?",
        "Nếu điểm trước và sau thuộc sinh viên khác nhau, có thể tùy ý ghép các dòng không?",
      ),
      t(
        "No. Pairing needs a real link established by the design; otherwise use an independent-group comparison if its conditions apply.",
        "Không. Cần mối liên hệ thật do thiết kế tạo ra; nếu không, dùng so sánh nhóm độc lập khi thỏa điều kiện.",
      ),
    ],
    t(
      "Read one-mean inference, then compare paired and independent groups before studying multiple means.",
      "Học suy diễn một trung bình trước, rồi so ghép cặp với nhóm độc lập trước khi xét nhiều trung bình.",
    ),
    ref(7),
  ),
  "simple-linear-regression": note(
    t(
      "Simple regression: fitting, checking, and predicting",
      "Hồi quy đơn: khớp đường, kiểm tra và dự báo",
    ),
    t(
      "Interpret slope and residual in their units and distinguish a mean response from a new observation.",
      "Đọc hệ số góc và phần dư theo đúng đơn vị, đồng thời phân biệt đáp ứng trung bình và quan sát mới.",
    ),
    [
      t("What the fitted line says", "Đường hồi quy cho biết gì?"),
      t(
        "The fitted value estimates the mean response at a given predictor. The slope is the change in fitted response for one unit more of the predictor. A residual is observed minus fitted response for a sample row. Least squares chooses the line that minimizes the sum of squared vertical residuals. Correlation measures linear association without units and is not the same as the slope.",
        "Giá trị khớp ước lượng đáp ứng trung bình tại một mức biến giải thích. Hệ số góc cho biết giá trị khớp đổi bao nhiêu khi biến giải thích tăng một đơn vị. Phần dư bằng giá trị quan sát trừ giá trị khớp ở một dòng. Bình phương tối thiểu chọn đường làm tổng bình phương phần dư theo chiều đứng nhỏ nhất. Tương quan đo liên hệ tuyến tính không có đơn vị và không đồng nghĩa hệ số góc.",
      ),
    ],
    [
      t(
        "Check the mean shape and uncertainty target",
        "Kiểm tra dạng trung bình và đích suy diễn",
      ),
      t(
        "A residual plot can reveal curvature, changing spread, and unusual observations. A good fit in sample does not establish a causal relationship or support extrapolation far beyond the data. A confidence interval for the mean at a predictor value quantifies uncertainty about the regression mean. A prediction interval for a new observation also includes individual variation and is normally wider.",
        "Đồ thị phần dư giúp thấy độ cong, độ phân tán đổi và điểm khác thường. Đường khớp tốt trong mẫu không chứng minh nhân quả hoặc bảo đảm dự báo ở ngoài phạm vi dữ liệu. Khoảng tin cậy cho trung bình tại một mức biến giải thích đo độ bất định của trung bình hồi quy. Khoảng dự báo quan sát mới tính thêm biến động cá thể nên thường rộng hơn.",
      ),
    ],
    [
      [
        t("Slope", "Hệ số góc"),
        t(
          "Units of the response per unit of the predictor.",
          "Đơn vị của kết quả trên mỗi đơn vị biến giải thích.",
        ),
      ],
      [
        t("Residual", "Phần dư"),
        t(
          "Observed response minus fitted response, in response units.",
          "Kết quả quan sát trừ kết quả khớp, theo đơn vị của kết quả.",
        ),
      ],
    ],
    t(
      "If fitted travel time is 8 + 2x minutes for x kilometers, 5 km gives 18 minutes. A trip measured at 21 minutes has residual +3. This does not show that increasing distance alone would necessarily add two minutes per kilometer under changed traffic conditions.",
      "Nếu thời gian khớp là 8 + 2x phút với x tính bằng km, 5 km cho 18 phút. Một chuyến đo được 21 phút có phần dư +3. Chưa thể kết luận chỉ tăng quãng đường sẽ luôn làm chuyến đi dài thêm hai phút mỗi km khi giao thông đổi.",
    ),
    [
      t(
        "For forecasting a single new trip at 5 km, use a mean-response interval or a prediction interval?",
        "Để dự báo một chuyến mới ở 5 km, dùng khoảng cho đáp ứng trung bình hay khoảng dự báo?",
      ),
      t(
        "Use a prediction interval, which adds variation among individual trips to uncertainty about the mean.",
        "Dùng khoảng dự báo, vì nó cộng biến động giữa các chuyến vào độ bất định của trung bình.",
      ),
    ],
    t(
      "Read fitted values and residuals first, check line fit, and only then interpret slopes and predictions.",
      "Đọc giá trị khớp và phần dư trước, kiểm tra đường hồi quy, rồi mới diễn giải hệ số và dự báo.",
    ),
    ref(8),
  ),
};
