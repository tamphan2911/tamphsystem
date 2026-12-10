import { p } from "../textbook-path/model";
import { concept } from "./chapter-tools";

export const categoricalConcepts = [
  concept(
    "one-proportion-method-and-conditions",
    p(
      "One proportion: choose a method and check its conditions",
      "Một tỷ lệ: chọn phương pháp và kiểm tra điều kiện",
    ),
    233,
    "§§6.1.1–6.1.4: One-proportion inference",
    p(
      "Compare observed counts for intervals with counts expected under the null for tests, then read what to do when conditions fail (p. 237).",
      "So sánh số đếm quan sát khi lập khoảng với số đếm kỳ vọng theo H₀ khi kiểm định, rồi đọc cách xử lý khi điều kiện không thỏa (tr. 237).",
    ),
    [
      p(
        "Ask for a range or assess a benchmark",
        "Cần ước lượng một khoảng hay kiểm định một mốc?",
      ),
      p(
        "A one-proportion analysis has one binary outcome per independently sampled unit and one population proportion of interest. With n units and x successes, p̂ = x/n. For the normal confidence interval, compare x and n − x against 10 and use p̂ in the estimated standard error. For the normal test of H₀: p = p₀, check np₀ and n(1 − p₀) against 10 and use p₀ in the null standard error. The checks differ because an interval estimates an unknown rate, while the test asks what the data would look like at a specified rate.",
        "Phân tích một tỷ lệ xét một kết quả nhị phân trên mỗi đơn vị được lấy mẫu độc lập và một tỷ lệ tổng thể cần biết. Với n đơn vị và x trường hợp có kết quả đang đếm, p̂ = x/n. Khi lập khoảng tin cậy chuẩn, đối chiếu x và n − x với ngưỡng 10 và dùng p̂ để tính sai số chuẩn ước tính. Khi kiểm định chuẩn H₀: p = p₀, đối chiếu np₀ và n(1 − p₀) với 10 và dùng p₀ để tính sai số chuẩn theo H₀. Hai cách kiểm tra khác nhau vì khoảng dùng để ước lượng tỷ lệ chưa biết, còn kiểm định hỏi dữ liệu có thể ra sao nếu một tỷ lệ xác định là đúng.",
      ),
    ],
    [
      p(
        "A small count and a flawed design are different problems",
        "Số đếm nhỏ khác với thiết kế lấy mẫu có vấn đề",
      ),
      p(
        "When expected counts are too small but the binary trials are independent with the same probability, a binomial test can use the discrete null distribution instead of a normal curve. For example, for Hₐ: p > p₀, add the binomial probabilities for counts at least as large as the observed x. A simulation of many Binomial(n, p₀) counts estimates the same upper-tail probability. For an interval, use a method intended for small counts, such as a Wilson score interval, rather than patching a normal endpoint. If observations are paired, clustered, or systematically missing, a small-count method does not fix the design; use a method that respects the relevant dependence or limit the claim.",
        "Nếu số đếm kỳ vọng quá ít nhưng các phép thử nhị phân độc lập và có cùng xác suất, có thể kiểm định theo phân phối nhị thức rời rạc dưới H₀ thay cho đường cong chuẩn. Chẳng hạn với Hₐ: p > p₀, cộng các xác suất nhị thức từ số đếm x quan sát được trở lên. Mô phỏng nhiều số đếm từ phân phối nhị thức với n và p₀ cũng cho giá trị xấp xỉ của xác suất đuôi phải đó. Khi lập khoảng, chọn phương pháp dùng được với số đếm nhỏ, chẳng hạn khoảng Wilson, thay vì tự sửa đầu mút của khoảng chuẩn. Nếu quan sát ghép cặp, theo cụm hoặc vắng mặt có hệ thống, phương pháp cho số đếm nhỏ không sửa được thiết kế. Cần dùng cách phân tích xét đến sự phụ thuộc hoặc giới hạn kết luận.",
      ),
    ],
  ),
  concept(
    "sample-size-for-a-proportion",
    p(
      "Planning sample size for a proportion",
      "Lập kế hoạch cỡ mẫu để ước lượng tỷ lệ",
    ),
    238,
    "§6.1.5: Choosing a sample size",
    p(
      "Follow how a target margin becomes a minimum sample size, and why rounding down misses the target.",
      "Theo dõi cách chuyển biên sai số mục tiêu thành cỡ mẫu tối thiểu và vì sao làm tròn xuống không đạt mục tiêu.",
    ),
    [
      p(
        "Set the precision target in the right unit",
        "Đặt mục tiêu độ chính xác đúng đơn vị",
      ),
      p(
        "The margin of error is half the interval width. For a target margin m and a planned normal confidence interval, let p* be a planning estimate of the rate and z* be the critical multiplier. Solve z*√[p*(1 − p*)/n] ≤ m for n. This gives n ≥ (z*/m)² × p*(1 − p*). Convert percentage points to proportions first: ±4 percentage points means m = 0.04, not 4. Round up to the next integer.",
        "Biên sai số bằng một nửa độ rộng khoảng tin cậy. Với biên mục tiêu m và khoảng tin cậy chuẩn dự định dùng, gọi p* là tỷ lệ dùng để dự tính và z* là hệ số tới hạn. Giải bất đẳng thức z*√[p*(1 − p*)/n] ≤ m theo n, được n ≥ (z*/m)² × p*(1 − p*). Đổi điểm phần trăm sang tỷ lệ trước: ±4 điểm phần trăm nghĩa là m = 0,04, không phải 4. Làm tròn lên đến số nguyên.",
      ),
    ],
    [
      p(
        "Plan for completed observations, not just invitations",
        "Tính theo số quan sát hoàn tất, không chỉ số lời mời",
      ),
      p(
        "When no reliable prior rate is available, p* = 0.50 is conservative for the normal formula because p*(1 − p*) is largest there. With 95% confidence and a ±4-point margin, (1.96/0.04)² × 0.25 = 600.25, so plan for at least 601 complete independent observations. The calculation does not cover missing responses, clustered recruitment, or measurement problems. More invitations can help meet the desired count but cannot by itself remove nonresponse bias.",
        "Khi chưa có tỷ lệ dự kiến đáng tin cậy, dùng p* = 0,50 để tính cỡ mẫu thận trọng theo công thức chuẩn, vì tích p*(1 − p*) lớn nhất tại đó. Với mức tin cậy 95% và biên ±4 điểm, (1,96/0,04)² × 0,25 = 600,25, nên cần ít nhất 601 quan sát độc lập có dữ liệu đầy đủ. Phép tính không xử lý việc thiếu phản hồi, tuyển theo cụm hay sai số đo. Gửi thêm lời mời có thể tăng số trả lời, nhưng tự nó không loại được độ chệch do không phản hồi.",
      ),
    ],
  ),
  concept(
    "estimating-two-proportion-differences",
    p(
      "Estimating the difference between two proportions",
      "Ước lượng chênh lệch giữa hai tỷ lệ",
    ),
    243,
    "§§6.2.1–6.2.2: Sampling distribution and interval",
    p(
      "Notice the order of subtraction, and which rate and denominator contribute to each group's uncertainty.",
      "Chú ý thứ tự phép trừ, tỷ lệ và mẫu số dùng để tính độ bất định của từng nhóm.",
    ),
    [
      p(
        "Name both groups and define the contrast",
        "Nêu rõ hai nhóm và thứ tự so sánh",
      ),
      p(
        "For two independent groups measuring the same binary outcome, define p₁ − p₂ and estimate it with p̂₁ − p̂₂. Each proportion uses its own group denominator. The difference measures absolute change, not a relative percentage. If the rates are 60% and 40%, the difference is +20 percentage points for group 1 minus group 2. Reversing the order changes the sign and interpretation, not the amount of uncertainty.",
        "Với hai nhóm độc lập đo cùng một kết quả nhị phân, chọn chênh lệch cần ước lượng là p₁ − p₂ và tính p̂₁ − p̂₂. Mỗi tỷ lệ dùng mẫu số của chính nhóm đó. Hiệu này đo chênh lệch tuyệt đối, không phải tỷ lệ thay đổi tương đối. Nếu hai tỷ lệ là 60% và 40%, lấy nhóm 1 trừ nhóm 2 được +20 điểm phần trăm. Đảo thứ tự làm đổi dấu và cách diễn giải chứ không đổi độ rộng của khoảng.",
      ),
    ],
    [
      p(
        "Combine uncertainty without pooling the rates",
        "Gộp phần bất định, không gộp tỷ lệ",
      ),
      p(
        "Independent estimates have zero covariance, so the variance of their difference is the sum of their variances. The estimated SE is √[p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂]. A normal 95% interval is the estimated difference plus or minus 1.96 times this SE. Check both observed counts in each group. Records from the same person before and after an intervention are not two independent samples; use a paired method. With nonrandom group assignment, a difference is not proof that group membership caused the outcome.",
        "Hai ước lượng độc lập có hiệp phương sai bằng 0 nên phương sai của hiệu bằng tổng phương sai. Sai số chuẩn ước tính là √[p̂₁(1 − p̂₁)/n₁ + p̂₂(1 − p̂₂)/n₂]. Muốn lập khoảng tin cậy chuẩn 95%, lấy chênh lệch ước lượng cộng và trừ 1,96 lần sai số chuẩn này. Kiểm tra cả số có và số không có kết quả trong từng nhóm. Số liệu của cùng người trước và sau can thiệp không phải hai mẫu độc lập; cần dùng phương pháp cho dữ liệu ghép cặp. Nếu không phân nhóm ngẫu nhiên, chênh lệch không chứng minh việc thuộc nhóm đã gây ra kết quả.",
      ),
    ],
  ),
  concept(
    "testing-two-proportion-equality",
    p(
      "Testing equality: when to use a pooled rate",
      "Kiểm định hai tỷ lệ bằng nhau: khi nào dùng tỷ lệ gộp?",
    ),
    245,
    "§§6.2.3–6.2.5: Two-proportion tests and standard error",
    p(
      "Compare the null standard error with the interval standard error. The book treats nonzero null differences as a special topic (p. 250).",
      "So sánh sai số chuẩn theo H₀ với sai số chuẩn khi lập khoảng. Sách giải thích riêng giả thuyết không có chênh lệch khác 0 (tr. 250).",
    ),
    [
      p(
        "Pool because the null posits a common rate",
        "Gộp vì H₀ giả định hai nhóm có cùng tỷ lệ",
      ),
      p(
        "Under H₀: p₁ = p₂, both groups share one unknown rate. Estimate it with the total number of successes divided by the total sample size, p̂_pool = (x₁ + x₂)/(n₁ + n₂). This is a size-weighted average, not the simple mean of the two rates unless group sizes match. Check the expected successes and failures in each group under the pooled rate. The null SE is √[p̂_pool(1 − p̂_pool)(1/n₁ + 1/n₂)]. The z-statistic is the observed difference divided by that null SE.",
        "Theo H₀: p₁ = p₂, hai nhóm có cùng một tỷ lệ chưa biết. Ước lượng tỷ lệ chung bằng tổng số trường hợp có kết quả chia tổng cỡ mẫu: p̂_gộp = (x₁ + x₂)/(n₁ + n₂). Đây là trung bình có trọng số theo cỡ nhóm; chỉ bằng trung bình đơn của hai tỷ lệ khi hai nhóm cùng cỡ. Kiểm tra số có và số không có kết quả kỳ vọng của từng nhóm theo tỷ lệ gộp. Sai số chuẩn theo H₀ là √[p̂_gộp(1 − p̂_gộp)(1/n₁ + 1/n₂)]. Điểm z bằng chênh lệch quan sát chia sai số chuẩn này.",
      ),
    ],
    [
      p(
        "Separate the equality claim from other questions",
        "Phân biệt câu hỏi hai tỷ lệ bằng nhau với câu hỏi khác",
      ),
      p(
        "An interval for the difference does not assume equality, so it uses separate rates. A null of p₁ − p₂ = 0.10 also does not imply a shared rate: do not use the simple equality-test pooling formula. The book presents an unpooled large-sample approach for nonzero benchmarks; formal equivalence or noninferiority needs a procedure designed for that question. Not rejecting equality is not evidence that the groups are practically equivalent.",
        "Khoảng tin cậy cho chênh lệch không giả định hai tỷ lệ bằng nhau, nên dùng tỷ lệ riêng. Giả thuyết p₁ − p₂ = 0,10 cũng không giả định tỷ lệ chung: không dùng công thức gộp của kiểm định hai tỷ lệ bằng nhau. Giáo trình trình bày cách dùng sai số chuẩn không gộp với mẫu lớn khi mốc khác 0. Nếu muốn chứng minh tương đương hoặc không kém hơn quá mức cho phép, cần phương pháp phù hợp với câu hỏi đó. Không bác bỏ hai tỷ lệ bằng nhau không phải bằng chứng cho thấy hai nhóm tương đương về thực tế.",
      ),
    ],
  ),
  concept(
    "goodness-of-fit-expected-counts",
    p(
      "Goodness of fit: one categorical variable and a reference mix",
      "Kiểm định độ phù hợp: một biến phân loại và cơ cấu đối chiếu",
    ),
    257,
    "§6.3.1: Test statistic for one-way tables",
    p(
      "Find where expected counts come from and verify that the reference probabilities sum to 1.",
      "Xác định nguồn của số đếm kỳ vọng và kiểm tra các xác suất đối chiếu có tổng bằng 1.",
    ),
    [
      p(
        "Compare category proportions to what was specified",
        "So cơ cấu theo nhóm với cơ cấu đã xác định",
      ),
      p(
        "A chi-square goodness-of-fit test compares one categorical variable in one sample with specified category probabilities. Categories must be disjoint and cover all possibilities. If the null assigns 25% to category j in a sample of 120, its expected count is 120 × 0.25 = 30. Repeat for each category; expectations add to the total sample size. The expected counts need not be integers.",
        "Kiểm định chi bình phương về độ phù hợp so sánh cơ cấu của một biến phân loại trong một mẫu với các xác suất cho trước. Các nhóm phải loại trừ nhau và bao quát mọi khả năng. Nếu H₀ quy định nhóm j có xác suất 25% trong mẫu 120 đơn vị, số đếm kỳ vọng của nhóm là 120 × 0,25 = 30. Tính tương tự cho từng nhóm; tổng số đếm kỳ vọng bằng cỡ mẫu. Số đếm kỳ vọng không nhất thiết là số nguyên.",
      ),
    ],
    [
      p(
        "A fitted reference needs different treatment",
        "Cần xử lý khác nếu ước lượng cơ cấu tham chiếu từ mẫu",
      ),
      p(
        "For a fully specified reference with k categories, the usual reference degrees of freedom are k − 1: once the total and k − 1 sample counts are known, the last count is fixed. If the reference probabilities are estimated using the same data, the simple reference calculation may change. Do not derive the expected mix from the same raw counts and test it as though it were an externally fixed benchmark.",
        "Với cơ cấu tham chiếu đã cho đầy đủ và k nhóm, phân phối đối chiếu thường có k − 1 bậc tự do: khi biết tổng mẫu và số đếm của k − 1 nhóm, nhóm cuối đã xác định. Nếu xác suất tham chiếu được ước lượng từ chính dữ liệu đang kiểm định, cách tính phân phối đối chiếu có thể thay đổi. Không lấy cơ cấu từ chính các số đếm quan sát rồi đem kiểm định như thể đó là mốc cố định từ bên ngoài.",
      ),
    ],
  ),
  concept(
    "chi-square-contributions-and-tail",
    p(
      "The chi-square statistic and its upper tail",
      "Thống kê chi bình phương và diện tích đuôi phải",
    ),
    258,
    "§§6.3.2–6.3.5: Chi-square statistic and reference",
    p(
      "Compare how the same difference in counts contributes when the expected count is large or small.",
      "So sánh mức đóng góp của cùng một chênh lệch số đếm khi số kỳ vọng lớn hoặc nhỏ.",
    ),
    [
      p(
        "Add evidence without canceling opposite differences",
        "Cộng độ lệch mà không để hai dấu triệt tiêu nhau",
      ),
      p(
        "For each cell, calculate (O − E)²/E from the observed and expected counts. Squaring prevents positive and negative differences from canceling. Dividing by E gives a larger contribution for the same difference in a cell with fewer expected records. The statistic χ² is the sum over all cells. A large value means the overall table is less consistent with the reference. The p-value uses the upper tail of the chi-square distribution at the appropriate degrees of freedom, even though departures in either direction increase the statistic.",
        "Với mỗi ô, lấy số đếm quan sát O trừ số kỳ vọng E, bình phương rồi chia cho E: (O − E)²/E. Nhờ bình phương, chênh lệch dương và âm không triệt tiêu nhau. Với cùng một độ lệch, ô có số kỳ vọng nhỏ hơn đóng góp nhiều hơn. Thống kê χ² là tổng trên mọi ô. Tổng lớn cho thấy bảng quan sát ít phù hợp hơn với cơ cấu tham chiếu. Giá trị p là diện tích đuôi phải của phân phối chi bình phương với bậc tự do phù hợp, dù lệch theo hướng nào cũng làm thống kê tăng.",
      ),
    ],
    [
      p(
        "Degrees of freedom select the reference curve",
        "Bậc tự do xác định đường cong đối chiếu",
      ),
      p(
        "The statistic cannot be negative, and it is exactly zero if every observed count equals its expectation. The chi-square family is indexed by degrees of freedom. With small degrees of freedom it is strongly right-skewed; with larger degrees of freedom the skew becomes less pronounced. An identical statistic can give different p-values under different degrees of freedom, so report both numbers.",
        "Thống kê không thể âm và bằng đúng 0 nếu mọi số đếm quan sát đều bằng số kỳ vọng. Họ phân phối chi bình phương được xác định theo bậc tự do. Với bậc tự do nhỏ, đường cong lệch phải rõ; khi bậc tự do tăng, độ lệch giảm dần. Cùng một giá trị thống kê có thể cho giá trị p khác nhau nếu bậc tự do khác, nên cần ghi cả hai số.",
      ),
    ],
    [
      p(
        "Check expected counts and keep the signs for interpretation",
        "Kiểm tra số kỳ vọng và giữ dấu để diễn giải",
      ),
      p(
        "The textbook's introductory guideline is independent observations and expected counts of at least five in every cell. Check expected counts, not the observed ones. Sparse cells may call for an exact or simulation-based method suited to the design. Do not merge unrelated categories after viewing results just to pass the check. A large contribution identifies an important discrepancy, but the squared term does not say whether the count is high or low. Compare O with E to see the direction; the omnibus test does not prove a separate difference in each cell.",
        "Theo quy tắc nhập môn của giáo trình, các quan sát cần độc lập và số đếm kỳ vọng ở mỗi ô ít nhất bằng năm. Kiểm tra số kỳ vọng, không dùng số quan sát để thay thế. Nếu bảng có nhiều ô nhỏ, có thể cần phương pháp kiểm định chính xác hoặc mô phỏng phù hợp với thiết kế. Đừng gộp các nhóm không liên quan sau khi xem kết quả chỉ để đạt điều kiện. Mức đóng góp lớn chỉ ra một ô lệch đáng chú ý, nhưng số đã bình phương không cho biết ô đó cao hay thấp. So O với E để đọc hướng lệch; kết quả kiểm định chung không chứng minh mọi ô đều khác.",
      ),
    ],
  ),
  concept(
    "independence-and-expected-table",
    p(
      "Expected counts in a two-way table",
      "Số đếm kỳ vọng trong bảng hai chiều",
    ),
    271,
    "§6.4.1: Expected counts in two-way tables",
    p(
      "Use the same column distribution across rows under independence, even when row sizes differ.",
      "Dưới giả định độc lập, dùng cùng tỷ trọng cột cho mọi hàng, kể cả khi tổng các hàng khác nhau.",
    ),
    [
      p(
        "Understand the null in terms of proportions",
        "Hiểu giả thuyết không qua tỷ lệ",
      ),
      p(
        "A two-way table cross-classifies records by two categorical variables. Independence means the distribution of one variable is the same at every level of the other. Build the expected table under this assumption using the observed margins. In row i and column j, expected count Eᵢⱼ = row total × column total / grand total. This is the row size times the overall proportion in column j.",
        "Bảng hai chiều phân loại mỗi bản ghi theo hai biến định tính. Độc lập nghĩa là phân phối của một biến giống nhau ở mọi nhóm của biến kia. Dùng tổng hàng và tổng cột quan sát để lập bảng kỳ vọng theo giả định đó. Ở hàng i, cột j, số đếm kỳ vọng Eᵢⱼ bằng tổng hàng nhân tổng cột rồi chia tổng chung. Nói cách khác, lấy cỡ hàng nhân tỷ trọng chung của cột j.",
      ),
    ],
    [
      p(
        "Check margins and proportions, not equal raw counts",
        "Kiểm tra tổng hàng, tổng cột và tỷ lệ, không đòi số đếm bằng nhau",
      ),
      p(
        "Under the null, a large row can have more counts in every column than a small row while sharing the same set of row percentages. For a row of size 80 and a column with 30% of all records, the expected cell count is 24. Expected row and column totals must match the observed margins. Do not replace the actual count with its expectation in the data; use both to evaluate departure from independence.",
        "Theo H₀, hàng lớn có thể có nhiều trường hợp hơn hàng nhỏ ở mọi cột, dù tỷ lệ theo từng cột giống nhau. Nếu một hàng có 80 bản ghi và một cột chiếm 30% tổng số bản ghi, ô tương ứng có số kỳ vọng 24. Tổng kỳ vọng theo hàng và cột phải khớp các tổng quan sát. Không thay số đếm thực tế bằng số kỳ vọng trong dữ liệu; cần cả hai để đánh giá mức lệch khỏi giả định độc lập.",
      ),
    ],
  ),
  concept(
    "interpreting-two-way-chi-square",
    p(
      "Interpreting independence and homogeneity tests",
      "Diễn giải kiểm định độc lập và kiểm định đồng nhất",
    ),
    273,
    "§6.4.2: The chi-square test for two-way tables",
    p(
      "Separate the test of the whole table from the conditional proportions that show where the patterns differ.",
      "Phân biệt kết luận kiểm định cho cả bảng với tỷ lệ có điều kiện cho thấy các nhóm khác nhau ở đâu.",
    ),
    [
      p(
        "The design determines the wording",
        "Thiết kế quyết định cách đặt câu hỏi",
      ),
      p(
        "In one random sample, a test of independence asks whether two categorical characteristics are associated. With separate independent samples from defined populations, a test of homogeneity asks whether the category distribution is the same across populations. Both use the same Pearson statistic and (r − 1)(c − 1) degrees of freedom for an r-by-c table with ordinary nonempty margins and all cells possible. Fixing the margins leaves that many counts free. A cell that is impossible by design needs a different analysis, not division by zero.",
        "Trong một mẫu ngẫu nhiên, kiểm định độc lập hỏi hai đặc điểm phân loại có liên hệ không. Với các mẫu độc lập lấy từ những tổng thể đã xác định, kiểm định đồng nhất hỏi cơ cấu theo nhóm có giống nhau giữa các tổng thể không. Cả hai dùng thống kê Pearson và (r − 1)(c − 1) bậc tự do cho bảng r hàng, c cột khi mọi tổng hàng, tổng cột đều dương và mọi ô đều có thể xuất hiện. Khi cố định các tổng biên, chỉ còn từng ấy số đếm được tự do thay đổi. Nếu thiết kế khiến một ô không thể xuất hiện, cần cách phân tích khác, không chia cho 0.",
      ),
    ],
    [
      p(
        "Describe patterns without claiming more than the test says",
        "Mô tả dạng chênh lệch mà không kết luận quá mức",
      ),
      p(
        "A small upper-tail p-value is evidence against the null for the table as a whole. Report row percentages to describe the pattern and inspect signed observed-minus-expected differences before deciding which categories merit follow-up. A significant test does not say all rows or categories differ. It neither establishes cause in an observational study nor quantifies how large a particular difference is. Planned contrasts with effect estimates are more informative for specific decisions.",
        "Giá trị p ở đuôi phải nhỏ là bằng chứng chống lại H₀ cho cả bảng. Báo các tỷ lệ theo hàng để mô tả dạng chênh lệch và xem dấu của hiệu số quan sát trừ số kỳ vọng để biết nhóm nào cần tìm hiểu thêm. Kiểm định có ý nghĩa thống kê không nói mọi hàng hoặc mọi nhóm đều khác. Kết quả không xác định nguyên nhân trong nghiên cứu quan sát và không cho biết một chênh lệch cụ thể lớn đến đâu. Nếu cần ra quyết định cụ thể, hãy dùng các so sánh đã định trước và báo độ lớn chênh lệch.",
      ),
    ],
  ),
];
