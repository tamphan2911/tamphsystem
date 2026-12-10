import { p } from "../textbook-path/model";
import { concept } from "./chapter-tools";

export const numericalConcepts = [
  concept(
    "sampling-means-and-t-distribution",
    p(
      "The error of a sample mean and Student's t",
      "Sai số chuẩn của trung bình mẫu và phân phối t Student",
    ),
    282,
    "§§7.1.1–7.1.3: Sampling means and the t distribution",
    p(
      "Distinguish the shape of the observations from the shape of the sampling distribution, then compare the tails of t and normal curves.",
      "Phân biệt hình dạng của dữ liệu với hình dạng của phân phối lấy mẫu, rồi so sánh phần đuôi của phân phối t với phân phối chuẩn.",
    ),
    [
      p(
        "The mean has a sampling distribution",
        "Trung bình mẫu có phân phối lấy mẫu",
      ),
      p(
        "For independent observations from the same population, the sample mean x̄ is centered at the population mean μ over repeated sampling. Its standard error is σ/√n, where σ is the population standard deviation. In practice estimate this with s/√n. The sample standard deviation s describes individuals; the estimated standard error describes fluctuations of the mean across samples.",
        "Với các quan sát độc lập từ cùng một tổng thể, phân phối của trung bình mẫu x̄ qua nhiều lần lấy mẫu có tâm tại trung bình tổng thể μ. Sai số chuẩn bằng σ/√n, với σ là độ lệch chuẩn tổng thể. Trong thực tế, thường ước tính bằng s/√n. Độ lệch chuẩn mẫu s mô tả mức phân tán của từng quan sát; sai số chuẩn ước tính mô tả mức dao động của trung bình giữa các mẫu.",
      ),
    ],
    [
      p("Why use heavier tails?", "Vì sao dùng phân phối có đuôi dày hơn?"),
      p(
        "Estimating σ with s adds uncertainty. For a normal population, the standardized mean using s follows Student's t with n − 1 degrees of freedom. Compared with a standard normal curve, the t curve is symmetric but puts more probability in the tails; this matters most with small degrees of freedom. As the degrees of freedom rise, the two reference curves become similar. This does not make the original observations normal.",
        "Dùng s thay cho σ làm tăng độ bất định. Nếu tổng thể có phân phối chuẩn, thống kê chuẩn hóa trung bình bằng s tuân theo phân phối t Student với n − 1 bậc tự do. Giống đường cong chuẩn tắc, đường cong t đối xứng, nhưng có nhiều xác suất hơn ở hai đuôi. Khác biệt rõ nhất khi bậc tự do nhỏ. Khi bậc tự do tăng, hai đường cong gần nhau hơn. Điều đó không có nghĩa dữ liệu gốc trở thành chuẩn.",
      ),
    ],
    [
      p(
        "Check design and shape separately",
        "Kiểm tra riêng thiết kế và hình dạng dữ liệu",
      ),
      p(
        "For small samples, check the data for strong skew and influential outliers before relying on the t reference. Larger samples can tolerate more skew, but no fixed size guarantees a good approximation under every distribution. A plot can reveal outliers or skew, not prove independence. Check how units were selected and how measurements were taken; time series, clustered units, and repeat measurements may require a different method.",
        "Với mẫu nhỏ, xem dữ liệu có lệch mạnh hoặc có giá trị ngoại lai ảnh hưởng lớn không trước khi dùng phân phối t. Mẫu lớn hơn thường chịu được độ lệch nhiều hơn, nhưng không có cỡ mẫu cố định nào bảo đảm xấp xỉ tốt với mọi phân phối. Đồ thị có thể giúp thấy ngoại lai hoặc độ lệch chứ không chứng minh độc lập. Hãy xem đơn vị được chọn và đo như thế nào; chuỗi thời gian, mẫu theo cụm và phép đo lặp có thể cần phương pháp khác.",
      ),
    ],
  ),
  concept(
    "one-sample-t-interval-and-test",
    p(
      "Intervals and tests for one mean",
      "Khoảng tin cậy và kiểm định cho một trung bình",
    ),
    287,
    "§§7.1.4–7.1.5: One-sample t inference",
    p(
      "Trace how the same standard error is used to estimate a range or compare with a benchmark.",
      "Theo dõi cách cùng một sai số chuẩn được dùng để lập khoảng hoặc so với mốc.",
    ),
    [
      p(
        "Estimate a mean in its original units",
        "Ước lượng trung bình theo đơn vị đo ban đầu",
      ),
      p(
        "A two-sided t interval for a population mean is x̄ ± t* × s/√n. The multiplier t* depends on the confidence level and df = n − 1. For 95% confidence, leave 2.5% in each tail of the t reference curve. Use the original units in the report. An interval for the mean wait is not a range within which 95% of individual waits fall.",
        "Khoảng tin cậy t hai phía cho trung bình tổng thể là x̄ ± t* × s/√n. Hệ số t* phụ thuộc vào mức tin cậy và bậc tự do df = n − 1. Với mức tin cậy 95%, chừa 2,5% xác suất ở mỗi đuôi của phân phối t đối chiếu. Khi báo cáo, dùng đơn vị đo ban đầu. Khoảng cho thời gian chờ trung bình không phải khoảng chứa 95% thời gian chờ của từng người.",
      ),
    ],
    [
      p("Test a stated reference value", "Kiểm định một giá trị mốc đã nêu"),
      p(
        "To test H₀: μ = μ₀, form t = (x̄ − μ₀)/(s/√n). Use the sampling design and data shape checks from the preceding reading. The alternative sets which tail or tails count as extreme. Report the estimated mean, interval, and any caveat along with the decision. If the test is two-sided and uses the matching t interval, a benchmark outside the 95% interval is rejected at the 5% level.",
        "Để kiểm định H₀: μ = μ₀, tính t = (x̄ − μ₀)/(s/√n). Trước đó cần kiểm tra thiết kế lấy mẫu và hình dạng dữ liệu. Giả thuyết đối xác định xét một đuôi hay cả hai. Báo cáo trung bình ước lượng, khoảng tin cậy và giới hạn áp dụng cùng với kết luận kiểm định. Nếu kiểm định hai phía dùng cùng phương pháp với khoảng t, một mốc nằm ngoài khoảng 95% sẽ bị bác bỏ ở mức 5%.",
      ),
    ],
  ),
  concept(
    "paired-means-and-within-unit-change",
    p(
      "Paired data: analyze within-pair differences",
      "Dữ liệu ghép cặp: phân tích chênh lệch trong từng cặp",
    ),
    295,
    "§7.2: Paired data",
    p(
      "Identify the pair and the measurement used as one input to a one-sample analysis.",
      "Xác định đơn vị ghép cặp và đại lượng dùng làm một quan sát trong phân tích một mẫu.",
    ),
    [
      p("A pair becomes one difference", "Mỗi cặp cho một chênh lệch"),
      p(
        "Paired observations come from the same unit measured twice or from units deliberately matched in pairs. Choose the direction before analyzing and compute one difference per complete pair. For a before-minus-after difference, a positive value means the measurement fell. The target is the mean of these differences, not a difference between means taken over separately defined populations.",
        "Có dữ liệu ghép cặp khi đo hai lần trên cùng đơn vị hoặc chủ động ghép các đơn vị theo cặp. Chọn thứ tự trừ trước khi phân tích, rồi tính một chênh lệch cho mỗi cặp đủ dữ liệu. Nếu lấy trước trừ sau thì giá trị dương nghĩa là số đo đã giảm. Tham số cần ước lượng là trung bình các chênh lệch, không phải hiệu hai trung bình trên hai tổng thể được xác định riêng.",
      ),
    ],
    [
      p(
        "Apply one-sample inference to the differences",
        "Dùng suy luận một mẫu cho các chênh lệch",
      ),
      p(
        "Use the standard deviation of the differences and the number of complete pairs n: SE = s_d/√n and df = n − 1. Check independence across pairs and the shape of the differences, not normality in each original column separately. Check why any pair is incomplete; dropping units that failed to return can change the population represented. Before-after change alone does not exclude changes in time, practice, or context.",
        "Dùng độ lệch chuẩn của các chênh lệch và số cặp đủ dữ liệu n: SE = s_d/√n và df = n − 1. Kiểm tra tính độc lập giữa các cặp và hình dạng của dãy chênh lệch, không cần xét riêng từng cột dữ liệu gốc có chuẩn hay không. Xem vì sao có cặp thiếu dữ liệu; bỏ người không quay lại có thể làm thay đổi nhóm mà kết quả đại diện. Chỉ quan sát thấy thay đổi trước và sau chưa loại trừ tác động của thời gian, việc làm quen hay bối cảnh.",
      ),
    ],
  ),
  concept(
    "independent-means-and-welch",
    p(
      "Independent groups: estimate and test a difference of means",
      "Hai nhóm độc lập: ước lượng và kiểm định chênh lệch trung bình",
    ),
    301,
    "§§7.3.1–7.3.4: Two means",
    p(
      "Compare the separate-variance method with the optional pooled method. Follow how the text treats the degrees of freedom.",
      "So sánh cách dùng phương sai riêng với cách gộp phương sai trong phần đọc thêm. Chú ý cách giáo trình xử lý bậc tự do.",
    ),
    [
      p(
        "Estimate both sources of uncertainty",
        "Ước tính độ bất định của từng nhóm",
      ),
      p(
        "For independent groups, use x̄₁ − x̄₂ to estimate μ₁ − μ₂. Estimate its standard error by √(s₁²/n₁ + s₂²/n₂). Each term is the estimated variance of one group mean; independence lets them add. Use this SE for the interval and, after subtracting the hypothesized difference from the observed one, for the t statistic. Reverse the group order and both the estimate and signed endpoints must reverse.",
        "Với hai nhóm độc lập, dùng x̄₁ − x̄₂ để ước lượng μ₁ − μ₂. Ước tính sai số chuẩn bằng √(s₁²/n₁ + s₂²/n₂). Mỗi số hạng là phương sai ước tính của một trung bình nhóm; do hai nhóm độc lập nên cộng được. Dùng sai số chuẩn này khi lập khoảng và khi tính t: lấy chênh lệch quan sát trừ chênh lệch theo H₀ rồi chia cho sai số chuẩn. Nếu đảo thứ tự hai nhóm, đổi dấu ước lượng và đổi dấu, đảo vị trí hai đầu mút.",
      ),
    ],
    [
      p(
        "Use an appropriate degrees-of-freedom rule",
        "Dùng quy tắc bậc tự do phù hợp",
      ),
      p(
        "When group variances are not assumed equal, software ordinarily uses Welch's approximate degrees of freedom with this standard error. For hand work the textbook permits the conservative shortcut min(n₁ − 1, n₂ − 1); label it so the result is not mistaken for exact Welch output. A pooled standard deviation and df = n₁ + n₂ − 2 belong to a different method that assumes equal population variances. Check independence within and between groups and inspect each group's distribution.",
        "Khi không giả định phương sai hai nhóm bằng nhau, phần mềm thường dùng bậc tự do xấp xỉ Welch với sai số chuẩn trên. Khi tính tay, giáo trình cho phép lấy min(n₁ − 1, n₂ − 1) để tính theo hướng thận trọng. Ghi rõ đã dùng cách rút gọn này để tránh nhầm với kết quả Welch của phần mềm. Độ lệch chuẩn gộp và df = n₁ + n₂ − 2 thuộc phương pháp khác, có giả định phương sai tổng thể bằng nhau. Kiểm tra độc lập trong từng nhóm lẫn giữa hai nhóm và xem hình dạng dữ liệu của từng nhóm.",
      ),
    ],
  ),
  concept(
    "power-and-sample-size-for-means",
    p(
      "Power and sample size for a difference of means",
      "Lực kiểm định và cỡ mẫu khi so hai trung bình",
    ),
    314,
    "§7.4: Power calculations",
    p(
      "Find the decision cutoffs under the null first, then move to a specified alternative when computing power.",
      "Xác định ngưỡng quyết định theo H₀ trước, rồi chuyển sang một giá trị cụ thể của Hₐ để tính lực kiểm định.",
    ),
    [
      p(
        "A test has power at a specified effect",
        "Lực kiểm định gắn với một mức thay đổi xác định",
      ),
      p(
        "Start with a null difference, a testing direction, a significance level and the estimated spread in both groups. The test rule specifies which observed differences would trigger rejection. Suppose the true difference is instead a preselected value that matters to the decision. Power is the probability, under that alternative, that the observed difference falls in the rejection region. It is not the chance that a reported result is correct.",
        "Bắt đầu với chênh lệch theo H₀, hướng kiểm định, mức ý nghĩa và độ phân tán dự kiến ở hai nhóm. Quy tắc kiểm định cho biết những chênh lệch quan sát nào sẽ khiến ta bác bỏ H₀. Giả sử chênh lệch thật là một mức khác đã chọn trước vì có ý nghĩa cho quyết định. Lực kiểm định là xác suất, tại mức thay đổi đó, để chênh lệch quan sát rơi vào vùng bác bỏ. Nó không phải xác suất một kết quả đã báo cáo là đúng.",
      ),
    ],
    [
      p(
        "Keep the cutoffs fixed when shifting to the alternative",
        "Giữ nguyên ngưỡng khi chuyển sang giả thuyết đối",
      ),
      p(
        "In a normal planning calculation for a two-sided 5% test with a null difference of zero and SE = 2 minutes, the cutoffs for the observed difference are −3.92 and +3.92 minutes. If the actual difference is +6 minutes, move the reference center from 0 to +6 but keep both cutoffs fixed. The upper cutoff is then (3.92 − 6)/2 = −1.04 standard errors from the alternative center. The probability above it is about 0.851; the probability below the lower cutoff is negligible. The approximate power at this particular alternative is 85.1%.",
        "Khi tính sơ bộ theo xấp xỉ chuẩn cho kiểm định hai phía mức 5%, nếu chênh lệch theo H₀ bằng 0 và sai số chuẩn là 2 phút, hai ngưỡng của chênh lệch quan sát là −3,92 và +3,92 phút. Nếu chênh lệch thật bằng +6 phút, chuyển tâm phân phối từ 0 sang +6 nhưng giữ nguyên hai ngưỡng. Ngưỡng trên khi đó nằm tại (3,92 − 6)/2 = −1,04 sai số chuẩn tính từ tâm mới. Xác suất vượt ngưỡng trên khoảng 0,851; xác suất dưới ngưỡng dưới không đáng kể. Lực kiểm định xấp xỉ 85,1% tại mức chênh lệch này.",
      ),
    ],
    [
      p(
        "Plan with a plausible spread and effect",
        "Lập kế hoạch theo mức phân tán và chênh lệch hợp lý",
      ),
      p(
        "Increasing sample sizes narrows the sampling distribution, generally increasing power at a given effect under the same model. A noisier outcome or a smaller target effect takes more data. As a planning approximation for two equal-sized independent groups with common anticipated SD σ, a two-sided test at α and desired power 1 − β gives n per group ≈ 2σ²(z_(1−α/2) + z_(1−β))² / Δ². Here Δ is the minimum useful difference and z's are standard normal quantiles. Round up and check the plan with the intended method, plausible SD values, and expected missing data. Planning for 80% power does not mean the realized study is guaranteed to reject.",
        "Tăng cỡ mẫu làm phân phối lấy mẫu hẹp hơn, nên thường tăng lực kiểm định với cùng mức chênh lệch và cùng mô hình. Kết quả biến động mạnh hơn hoặc mức thay đổi cần phát hiện nhỏ hơn thì thường cần nhiều dữ liệu hơn. Để tính sơ bộ cho hai nhóm độc lập có cỡ bằng nhau và cùng độ lệch chuẩn dự kiến σ, với kiểm định hai phía mức α và lực mong muốn 1 − β, số quan sát mỗi nhóm xấp xỉ 2σ²(z_(1−α/2) + z_(1−β))² / Δ². Δ là chênh lệch nhỏ nhất có ích; các z là phân vị chuẩn tắc. Làm tròn lên rồi kiểm tra bằng phương pháp dự định dùng, các mức độ lệch chuẩn hợp lý và số liệu dự kiến bị thiếu. Lập kế hoạch cho lực 80% không bảo đảm nghiên cứu sẽ bác bỏ H₀.",
      ),
    ],
  ),
  concept(
    "anova-between-and-within",
    p(
      "ANOVA: between-group and within-group variation",
      "ANOVA: biến thiên giữa nhóm và trong nhóm",
    ),
    322,
    "§§7.5.1–7.5.3: Core ideas and the F-test",
    p(
      "Separate variation of the group means from variability within a group before reading the F ratio.",
      "Tách biến thiên của các trung bình nhóm khỏi biến thiên trong nhóm trước khi đọc tỷ số F.",
    ),
    [
      p(
        "A global question about several means",
        "Một câu hỏi chung về nhiều trung bình",
      ),
      p(
        "One-way analysis of variance compares the mean of a numerical outcome across levels of one categorical variable. The null says all k population means are equal. Its alternative says not all are equal, which can be true even when several means match. Larger differences between the sample means matter only relative to the amount of noise within the groups.",
        "Phân tích phương sai một yếu tố so sánh trung bình của một kết quả định lượng qua các nhóm của một biến phân loại. H₀ nói cả k trung bình tổng thể bằng nhau. Hₐ nói không phải tất cả đều bằng nhau; điều đó vẫn đúng nếu có một số nhóm có cùng trung bình. Chênh lệch giữa các trung bình mẫu cần được đánh giá so với mức dao động trong nhóm.",
      ),
    ],
    [
      p(
        "Compare two estimates of variation",
        "So sánh hai đại lượng đo biến thiên",
      ),
      p(
        "The between-group sum of squares (SSB) is the sum of n_j times the squared gap between each group mean and the overall mean. The within-group sum (SSW) adds squared deviations from each observation's own group mean. Divide by k − 1 and n − k, respectively, to get mean squares. F = MSB/MSW. Under the equal-means null and standard assumptions, both mean squares estimate a common variance, so a large ratio provides evidence against equality. Use the upper tail of F with those two degrees of freedom.",
        "Tổng bình phương giữa nhóm (SSB) cộng n_j nhân bình phương độ lệch giữa trung bình nhóm j và trung bình chung. Tổng bình phương trong nhóm (SSW) cộng bình phương độ lệch của từng giá trị so với trung bình chính nhóm đó. Chia hai tổng lần lượt cho k − 1 và n − k để ra hai trung bình bình phương. F = MSB/MSW. Theo H₀ và các giả định chuẩn, cả hai trung bình bình phương đều ước lượng một phương sai chung. Vì vậy tỷ số lớn là bằng chứng chống lại giả thuyết các trung bình bằng nhau. Dùng đuôi phải của phân phối F với hai bậc tự do đó.",
      ),
    ],
  ),
  concept(
    "anova-table-and-diagnostics",
    p(
      "Reading an ANOVA table and checking assumptions",
      "Đọc bảng ANOVA và kiểm tra giả định",
    ),
    327,
    "§§7.5.4–7.5.5: ANOVA tables and diagnostics",
    p(
      "Locate degrees of freedom, sums of squares and mean squares in the ANOVA table, then check the plots separately.",
      "Tìm bậc tự do, tổng bình phương và trung bình bình phương trong bảng ANOVA, rồi kiểm tra các đồ thị riêng.",
    ),
    [
      p("Know what each row is comparing", "Hiểu ý nghĩa từng hàng"),
      p(
        "The group row describes changes among fitted group means. The residual row describes how observations vary around their own group means. The total sum of squares is SSB + SSW and its degrees of freedom are n − 1, not the denominator degrees of freedom for F. The residual mean square belongs in that denominator. A residual is the observed value minus its group's fitted mean, in the original outcome units.",
        "Hàng nhóm mô tả biến thiên giữa các trung bình nhóm ước lượng. Hàng phần dư mô tả các quan sát dao động quanh trung bình của chính nhóm mình. Tổng bình phương toàn bộ bằng SSB + SSW và có n − 1 bậc tự do; đây không phải bậc tự do mẫu số của F. Mẫu số dùng trung bình bình phương phần dư. Phần dư bằng giá trị quan sát trừ trung bình ước lượng của nhóm, có cùng đơn vị với kết quả gốc.",
      ),
    ],
    [
      p("Read the design and the residuals", "Xem thiết kế và phần dư"),
      p(
        "Classical one-way ANOVA assumes independent normal errors with common variance for an exact finite-sample F reference. In applied work, modest departures from normality can be acceptable, especially with adequate group sizes. Use the design to assess independence. Compare group or residual plots for skew, extremes and different spreads; do not look only at a pooled histogram. Unequal spread is a larger concern when group sizes are unequal. An alternative such as Welch ANOVA can address unequal variances, but it does not repair repeated observations analyzed as independent.",
        "Để dùng phân phối F chính xác với mẫu hữu hạn, ANOVA một yếu tố cổ điển giả định sai số độc lập, có phân phối chuẩn và cùng phương sai. Trong thực tế, sai lệch nhẹ khỏi phân phối chuẩn có thể chấp nhận được, nhất là khi mỗi nhóm có đủ quan sát. Dựa vào thiết kế để đánh giá tính độc lập. So đồ thị theo nhóm hoặc đồ thị phần dư để nhận ra lệch, giá trị cực đoan và độ phân tán khác nhau; đừng chỉ xem biểu đồ gộp. Độ phân tán khác nhau đáng lo hơn khi các nhóm khác cỡ. Phương pháp như ANOVA Welch có thể xử lý phương sai không đều, nhưng không sửa được việc coi phép đo lặp là độc lập.",
      ),
    ],
  ),
  concept(
    "multiplicity-and-follow-up",
    p(
      "After ANOVA: compare groups without inflating false alarms",
      "Sau ANOVA: so các nhóm mà không làm tăng báo động nhầm",
    ),
    329,
    "§7.5.6: Multiple comparisons",
    p(
      "Separate the chance of one error in a family of tests from the error rate of an individual comparison.",
      "Phân biệt xác suất có ít nhất một sai lầm trong cả nhóm kiểm định với mức sai lầm của một phép so sánh.",
    ),
    [
      p(
        "An omnibus test does not locate differences",
        "Kiểm định chung không chỉ ra nhóm nào khác",
      ),
      p(
        "Rejecting the equal-means null says that at least one difference exists, under the assumptions. It does not identify which pair differs and does not support trying every unadjusted pairwise test at 5%. When several tests are made, the chance of at least one false rejection can exceed the level of a single test. Even if tests are dependent, the Bonferroni bound controls this familywise error by testing each of m comparisons at α/m.",
        "Bác bỏ H₀ nói rằng có ít nhất một chênh lệch nếu các giả định thỏa. Kết quả không chỉ ra cặp nào khác và không cho phép kiểm định từng cặp ở mức 5% mà không điều chỉnh. Khi làm nhiều phép kiểm định, xác suất bác bỏ nhầm ít nhất một lần có thể vượt mức của từng phép. Ngay cả khi các phép kiểm định phụ thuộc nhau, cách Bonferroni vẫn kiểm soát xác suất có sai lầm trong cả nhóm bằng cách dùng α/m cho mỗi phép trong m phép so sánh.",
      ),
    ],
    [
      p(
        "Report a comparison in useful units",
        "Báo cáo so sánh theo đơn vị có ý nghĩa",
      ),
      p(
        "Specify the comparisons that serve the original question. If comparing all k means pairwise, m = k(k − 1)/2. For four groups at family level 0.05, the per-test Bonferroni threshold is 0.05/6 ≈ 0.0083. Report differences and corresponding adjusted intervals or decisions, with signs and units. An exploratory difference worth investigating is not a verified practical improvement or a causal effect.",
        "Xác định những phép so sánh phục vụ câu hỏi ban đầu. Nếu so mọi cặp giữa k nhóm thì m = k(k − 1)/2. Với bốn nhóm và mức chung 0,05, ngưỡng Bonferroni cho mỗi phép là 0,05/6 ≈ 0,0083. Báo chênh lệch theo đúng dấu và đơn vị, kèm khoảng hoặc quyết định đã điều chỉnh tương ứng. Một chênh lệch đáng tìm hiểu thêm chưa phải cải thiện thực tế đã được xác nhận hay kết luận nhân quả.",
      ),
    ],
  ),
];
