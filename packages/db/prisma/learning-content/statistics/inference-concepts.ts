import { p } from "../textbook-path/model";
import { concept } from "./chapter-tools";

export const inferenceConcepts = [
  concept(
    "parameters-and-point-estimates",
    p(
      "Population parameters and sample estimates",
      "Tham số tổng thể và ước lượng từ mẫu",
    ),
    190,
    "§5.1.1: Point estimates and error",
    p(
      "Identify which quantity stays fixed when a new sample is drawn.",
      "Xác định đại lượng nào không đổi khi rút một mẫu mới.",
    ),
    [
      p(
        "Start with the population and outcome",
        "Xác định tổng thể và kết quả cần đo",
      ),
      p(
        "A parameter describes a specified population. For a binary outcome, the population proportion p is the fraction with that outcome. For a numerical outcome, the population mean μ is the average value of that measurement. The percentage of orders taking more than a day and the average wait per order are not two estimates of the same parameter: they answer different questions.",
        "Tham số mô tả một tổng thể xác định. Với kết quả có hai khả năng, tỷ lệ tổng thể p cho biết phần đơn vị có kết quả đang xét. Với biến định lượng, trung bình tổng thể μ là trung bình của số đo. Tỷ lệ đơn hàng chờ quá một ngày và thời gian chờ trung bình của mỗi đơn không phải hai ước lượng của cùng tham số: chúng trả lời hai câu hỏi khác nhau.",
      ),
    ],
    [
      p(
        "Separate the rule from its result",
        "Phân biệt quy tắc ước lượng và giá trị tính được",
      ),
      p(
        "An estimator is a rule that uses sample data to estimate the parameter. For a proportion, divide the number of successes by the number observed; the result in one sample is the point estimate p̂. Another sample can give another p̂ even when p has not changed. The difference p̂ − p is the realized estimation error, usually unknown because p is unknown.",
        "Phương pháp ước lượng là quy tắc dùng dữ liệu mẫu để ước lượng tham số. Với tỷ lệ, lấy số đơn vị có kết quả cần đếm chia cho số đơn vị được quan sát. Kết quả tính được từ một mẫu là ước lượng điểm p̂. Một mẫu khác có thể cho p̂ khác dù p không đổi. Hiệu p̂ − p là sai số của ước lượng trong mẫu đó; thường không tính được vì chưa biết p.",
      ),
    ],
  ),
  concept(
    "sampling-distribution-and-standard-error",
    p(
      "Sampling distributions and standard error",
      "Phân phối lấy mẫu và sai số chuẩn",
    ),
    190,
    "§5.1.2: Variability of a point estimate",
    p(
      "In the repeated-sampling figures, identify what one plotted value represents.",
      "Ở các hình lấy mẫu lặp lại, xác định mỗi giá trị trên đồ thị đại diện cho điều gì.",
    ),
    [
      p("One statistic per sample", "Mỗi mẫu cho một giá trị thống kê"),
      p(
        "A sampling distribution describes a statistic over hypothetical repetitions of the same sampling design at the same sample size. A histogram of individual waits in one sample is a data distribution. A histogram of sample mean waits over many samples approximates a sampling distribution. Each entry in the second histogram summarizes a whole sample, not one order.",
        "Phân phối lấy mẫu mô tả sự thay đổi của một thống kê nếu lặp lại cùng cách lấy mẫu với cùng cỡ mẫu. Biểu đồ thời gian chờ của từng đơn trong một mẫu là phân phối dữ liệu. Biểu đồ các trung bình tính từ nhiều mẫu gần đúng với phân phối lấy mẫu. Trong biểu đồ thứ hai, mỗi giá trị tóm tắt cả một mẫu, không phải một đơn hàng.",
      ),
    ],
    [
      p(
        "Separate precision from bias",
        "Phân biệt độ chính xác do lấy mẫu với độ chệch",
      ),
      p(
        "The standard error (SE) is the standard deviation of the sampling distribution. It describes typical variation between estimates, not variation between individual observations. For random independent binary observations with population proportion p, SE(p̂) = √[p(1 − p)/n]. Four times the sample size halves this SE if the design and p do not change. A narrow sampling distribution can still sit away from the desired parameter: larger samples do not correct a frame that systematically omits units.",
        "Sai số chuẩn (SE) là độ lệch chuẩn của phân phối lấy mẫu. Nó cho biết các ước lượng thường dao động bao nhiêu giữa các mẫu, không phải các quan sát riêng lẻ khác nhau bao nhiêu. Với n quan sát nhị phân ngẫu nhiên và độc lập, có tỷ lệ tổng thể p, SE(p̂) = √[p(1 − p)/n]. Nếu giữ nguyên cách lấy mẫu và p, tăng cỡ mẫu gấp bốn làm SE giảm còn một nửa. Phân phối lấy mẫu vẫn có thể tập trung xa tham số cần biết: lấy nhiều quan sát hơn không sửa được khung mẫu bỏ sót có hệ thống.",
      ),
    ],
  ),
  concept(
    "central-limit-theorem-for-proportions",
    p(
      "When a sample proportion is approximately normal",
      "Khi nào tỷ lệ mẫu gần phân phối chuẩn?",
    ),
    192,
    "§§5.1.3–5.1.6: Central Limit Theorem",
    p(
      "Separate changes to the sampling distribution from changes to the original binary observations.",
      "Phân biệt thay đổi của phân phối lấy mẫu với thay đổi của dữ liệu nhị phân ban đầu.",
    ),
    [
      p(
        "What becomes approximately normal",
        "Đại lượng nào gần phân phối chuẩn?",
      ),
      p(
        "Under independent random sampling with a fixed p between 0 and 1, a sufficiently large sample makes the distribution of p̂ approximately normal, centered at p with standard error √[p(1 − p)/n]. The original observations still have only two possible values. The approximation applies to the pattern of p̂ across samples, not to the original data or to an unknown p that somehow changes.",
        "Khi lấy mẫu ngẫu nhiên độc lập với p cố định nằm giữa 0 và 1, cỡ mẫu đủ lớn làm phân phối lấy mẫu của p̂ gần chuẩn, có tâm tại p và sai số chuẩn √[p(1 − p)/n]. Dữ liệu ban đầu vẫn chỉ có hai giá trị. Xấp xỉ này nói về các giá trị p̂ qua nhiều mẫu, không nói dữ liệu gốc có dạng chuẩn hay p chưa biết lại thay đổi.",
      ),
    ],
    [
      p(
        "Check the design and both outcome counts",
        "Kiểm tra thiết kế và số lượng ở cả hai nhóm kết quả",
      ),
      p(
        "For a normal approximation, check that expected successes np and failures n(1 − p) are both at least 10 as a classroom guideline. The rarer outcome can make the approximation poor even if n seems large. For a random sample without replacement, sampling at most about 10% of a finite population is a common guideline for treating observations as approximately independent. It does not fix sampling in clusters, repeated people, or convenience recruitment. The same sampling-distribution idea extends to means, but their assumptions and SE formulas are different.",
        "Khi dùng xấp xỉ chuẩn, kiểm tra số thành công kỳ vọng np và số thất bại kỳ vọng n(1 − p). Quy tắc kinh nghiệm là mỗi số ít nhất bằng 10. Nhóm hiếm có thể làm xấp xỉ kém dù nhìn qua cỡ mẫu có vẻ lớn. Nếu lấy mẫu ngẫu nhiên không hoàn lại từ tổng thể hữu hạn, lấy không quá khoảng 10% tổng thể là một cách kiểm tra tính độc lập gần đúng. Quy tắc này không giải quyết việc lấy theo cụm, chọn trùng người hay tuyển theo sự thuận tiện. Ý tưởng phân phối lấy mẫu cũng áp dụng cho trung bình, nhưng điều kiện và công thức sai số chuẩn khác.",
      ),
    ],
  ),
  concept(
    "constructing-proportion-intervals",
    p(
      "Constructing a confidence interval for a proportion",
      "Lập khoảng tin cậy cho một tỷ lệ",
    ),
    202,
    "§§5.2.1–5.2.4: Constructing confidence intervals",
    p(
      "See why a confidence interval uses the observed proportion to estimate spread when p is unknown.",
      "Xem vì sao khi chưa biết p, khoảng tin cậy dùng tỷ lệ quan sát được để ước lượng độ phân tán.",
    ),
    [
      p(
        "Point estimate plus or minus a margin",
        "Ước lượng điểm cộng và trừ biên sai số",
      ),
      p(
        "For the large-sample normal interval in this chapter, replace the unknown p in the standard error by p̂. Compute SE_est = √[p̂(1 − p̂)/n]. The 95% interval is p̂ ± 1.96 × SE_est. The multiplier is chosen so that the central area of the standard normal curve is 95%. Both endpoints estimate plausible levels of the same population proportion; they are not limits on individual binary outcomes.",
        "Với khoảng tin cậy theo xấp xỉ chuẩn trong chương này, thay p chưa biết trong sai số chuẩn bằng p̂. Tính SE_est = √[p̂(1 − p̂)/n]. Khoảng tin cậy 95% là p̂ ± 1,96 × SE_est. Hệ số 1,96 được chọn sao cho diện tích nằm giữa hai ngưỡng đối xứng trên đường cong chuẩn tắc là 95%. Hai đầu mút là giới hạn của khoảng ước lượng cho cùng một tỷ lệ tổng thể, không phải giới hạn của từng kết quả nhị phân.",
      ),
    ],
    [
      p(
        "Check when the interval is usable",
        "Kiểm tra có dùng được khoảng này không",
      ),
      p(
        "Check that the sample design supports the inference, then check observed successes np̂ and failures n(1 − p̂). If one count is too small or an endpoint is implausibly outside 0 to 1, do not clip the result and claim that fixes the coverage. Use a method suited to small or extreme samples, or report the sample without this interval. With the same data, requesting higher confidence increases the critical multiplier, so the interval is wider.",
        "Kiểm tra cách lấy mẫu có cho phép suy luận không, rồi kiểm tra số thành công quan sát np̂ và số thất bại n(1 − p̂). Nếu một số quá nhỏ hoặc một đầu mút nằm ngoài [0; 1], đừng cắt đầu mút rồi cho rằng mức bao phủ đã được sửa. Dùng phương pháp phù hợp với mẫu nhỏ hoặc tỷ lệ sát biên, hoặc chỉ báo số liệu mẫu mà không dùng khoảng này. Với cùng dữ liệu, mức tin cậy cao hơn đòi hỏi hệ số tới hạn lớn hơn, nên khoảng rộng hơn.",
      ),
    ],
  ),
  concept(
    "confidence-coverage-and-scope",
    p(
      "What confidence does and does not mean",
      "Mức tin cậy có ý nghĩa gì và không có ý nghĩa gì?",
    ),
    207,
    "§5.2.5: Interpreting confidence intervals",
    p(
      "Read the repeated-sampling interpretation and distinguish confidence from coverage of individual observations.",
      "Đọc cách giải thích dựa trên lấy mẫu lặp lại và phân biệt mức tin cậy với tỷ lệ quan sát riêng lẻ nằm trong khoảng.",
    ),
    [
      p(
        "The procedure has coverage",
        "Mức bao phủ thuộc về phương pháp lập khoảng",
      ),
      p(
        "If we repeat the same valid design many times and construct an interval each time, about 95% of these 95% intervals will contain the fixed parameter under the method's assumptions. After observing one sample, its interval is fixed too. The fixed parameter is either inside that interval or not. The 95% refers to the method's long-run performance, not a 95% chance attached to the fixed parameter in this one observed interval.",
        "Nếu lặp lại cùng một thiết kế lấy mẫu hợp lệ nhiều lần và lần nào cũng lập khoảng theo cùng phương pháp, khoảng 95% các khoảng tin cậy 95% sẽ chứa tham số cố định, khi các giả định của phương pháp được đáp ứng. Sau khi có một mẫu cụ thể, khoảng tính từ mẫu ấy đã xác định. Tham số hoặc nằm trong khoảng đó, hoặc không. Con số 95% mô tả mức bao phủ về lâu dài của phương pháp, không phải xác suất 95% gán cho tham số cố định trong khoảng vừa tính.",
      ),
    ],
    [
      p(
        "State the population and limits",
        "Nêu rõ tổng thể và giới hạn diễn giải",
      ),
      p(
        "Report the interval as a range of estimates compatible with the sampled data under the method and name the population, outcome and period. It is not a prediction interval for a new observation. Its width reflects modeled sampling variation, not measurement error, nonresponse, or a missing group. A very narrow interval can support a precise statement about the wrong population if the design was flawed.",
        "Khi báo cáo, nêu đây là khoảng giá trị phù hợp với dữ liệu mẫu theo phương pháp đã dùng, đồng thời ghi rõ tổng thể, kết quả cần đo và thời kỳ. Đây không phải khoảng dự đoán cho một quan sát mới. Độ rộng phản ánh dao động do lấy mẫu theo mô hình, không tính sai số đo, không phản hồi hay nhóm bị bỏ sót. Nếu thiết kế có lỗi, khoảng rất hẹp vẫn có thể chỉ cho một kết luận có vẻ chính xác về sai tổng thể.",
      ),
    ],
  ),
  concept(
    "hypotheses-and-benchmark",
    p("Null and alternative hypotheses", "Giả thuyết không và giả thuyết đối"),
    211,
    "§§5.3.1–5.3.2: Hypotheses and interval comparisons",
    p(
      "Check that the hypothesis is about the population parameter, not the observed statistic.",
      "Kiểm tra giả thuyết nói về tham số tổng thể, không nói về thống kê vừa quan sát.",
    ),
    [
      p(
        "State a benchmark before using the evidence",
        "Nêu mốc so sánh trước khi xem kết quả",
      ),
      p(
        "A null hypothesis H₀ specifies a reference claim. For a two-sided one-proportion test, write H₀: p = p₀ and Hₐ: p ≠ p₀. Here p is an unknown population proportion and p₀ is a stated number such as a historical benchmark. Do not set p₀ equal to the observed p̂ just because it is available. The alternative describes the departure the test is designed to detect.",
        "Giả thuyết không H₀ nêu một mốc để đối chiếu. Với kiểm định hai phía cho một tỷ lệ, viết H₀: p = p₀ và Hₐ: p khác p₀. Ở đây p là tỷ lệ tổng thể chưa biết; p₀ là một giá trị cho trước, chẳng hạn tỷ lệ của kỳ trước dùng làm mốc. Không lấy p̂ đang quan sát làm p₀ chỉ vì đã có số đó. Giả thuyết đối mô tả kiểu sai khác mà kiểm định cần phát hiện.",
      ),
    ],
    [
      p(
        "Intervals and tests can answer related questions",
        "Khoảng tin cậy và kiểm định có thể trả lời câu hỏi gần nhau",
      ),
      p(
        "An interval estimates a range; a test evaluates a specified benchmark. A 95% interval built by inverting a matching two-sided test excludes exactly the benchmark values rejected at 5%. Do not assume exact agreement between arbitrary formulas. In this chapter the normal interval plugs in p̂, while the normal null test uses p₀ in its standard error.\n\nFor example, with 28 successes in 100 independent draws, the 95% plug-in interval is about 19.20% to 36.80%, which includes 20%. The two-sided normal test of 20% uses a smaller standard error and returns p-value ≈ 0.0455. It rejects at 5%. This is a difference between methods near a cutoff, not a contradiction in the data.",
        "Khoảng tin cậy ước lượng một khoảng giá trị; kiểm định đánh giá một mốc xác định. Nếu khoảng tin cậy 95% được lập bằng cách giữ các giá trị không bị kiểm định hai phía tương ứng bác bỏ, nó sẽ loại đúng các mốc bị bác bỏ ở mức 5%. Không mặc định mọi cặp công thức đều cho cùng kết luận. Trong chương này, khoảng xấp xỉ chuẩn thay p bằng p̂, còn kiểm định theo giả thuyết không dùng p₀ để tính sai số chuẩn.\n\nVí dụ, nếu có 28 lần thành công trong 100 lần rút độc lập, khoảng tin cậy 95% tính từ p̂ xấp xỉ 19,20% đến 36,80%, có chứa 20%. Kiểm định chuẩn hai phía với mốc 20% dùng sai số chuẩn nhỏ hơn, cho giá trị p xấp xỉ 0,0455 và bác bỏ ở mức 5%. Hai kết luận khác nhau vì dùng hai phương pháp gần ngưỡng, không phải vì dữ liệu tự mâu thuẫn.",
      ),
    ],
  ),
  concept(
    "decision-errors-and-power",
    p(
      "Type I errors, Type II errors, and power",
      "Sai lầm loại I, sai lầm loại II và lực kiểm định",
    ),
    216,
    "§5.3.3: Decision errors",
    p(
      "Read the error table by first fixing what is true, then asking which decision was made.",
      "Đọc bảng sai lầm bằng cách xác định tình trạng thật trước, rồi xét quyết định đã đưa ra.",
    ),
    [
      p("Two different wrong decisions", "Hai kiểu quyết định sai"),
      p(
        "A Type I error is rejecting H₀ when it is true. The significance level α controls that error rate under the null model and a valid, predeclared testing rule. A Type II error is not rejecting H₀ when a specified alternative is true. Its probability β depends on which alternative value is true, not just on α. Failing to reject does not certify that H₀ is true.",
        "Sai lầm loại I là bác bỏ H₀ khi H₀ đúng. Mức ý nghĩa α kiểm soát tỷ lệ sai đó theo mô hình giả thuyết không khi quy tắc kiểm định hợp lệ và được xác định trước. Sai lầm loại II là không bác bỏ H₀ khi một giá trị cụ thể thuộc giả thuyết đối là thật. Xác suất β của sai lầm này phụ thuộc vào giá trị thật đang xét, không chỉ vào α. Không bác bỏ không có nghĩa là xác nhận H₀ đúng.",
      ),
    ],
    [
      p(
        "Plan for a meaningful change",
        "Lập kế hoạch để phát hiện mức thay đổi có ý nghĩa",
      ),
      p(
        "Power is 1 − β for a specified alternative: the chance the test detects that departure from the benchmark. At the same sample size and effect, a stricter α usually reduces power. Increasing the sample size under the same sound design generally increases power for a given effect. Choose an effect large enough to matter and plan for it before collecting data, rather than treating a nonsignificant result as proof of no effect.",
        "Lực kiểm định bằng 1 − β tại một giá trị cụ thể của giả thuyết đối: đó là khả năng phát hiện độ lệch ấy so với mốc. Với cùng cỡ mẫu và cùng mức thay đổi, α chặt hơn thường làm giảm lực kiểm định. Nếu giữ cách lấy mẫu phù hợp và tăng cỡ mẫu, lực kiểm định thường tăng đối với một mức thay đổi cho trước. Hãy chọn mức thay đổi đủ quan trọng và lập kế hoạch trước khi thu dữ liệu, thay vì coi kết quả không có ý nghĩa thống kê là bằng chứng không có thay đổi.",
      ),
    ],
  ),
  concept(
    "null-distribution-and-p-values",
    p(
      "Null distributions and p-values",
      "Phân phối dưới giả thuyết không và giá trị p",
    ),
    218,
    "§5.3.4: Formal testing using p-values",
    p(
      "Follow which number supplies the standard error and how the alternative determines the tail area.",
      "Theo dõi số nào dùng để tính sai số chuẩn và giả thuyết đối quyết định vùng đuôi ra sao.",
    ),
    [
      p(
        "Compute under the null, not under the observed rate",
        "Tính theo giả thuyết không, không theo tỷ lệ quan sát",
      ),
      p(
        "Assuming H₀: p = p₀, the sample proportion would center at p₀. Check the design and use np₀ and n(1 − p₀) for the approximation check. The null standard error is √[p₀(1 − p₀)/n]. Standardize the observed difference as z = (p̂ − p₀) / SE_null. This asks how far the observation is from the benchmark in units of variation expected under the benchmark.",
        "Nếu H₀: p = p₀ đúng, phân phối của tỷ lệ mẫu có tâm tại p₀. Kiểm tra thiết kế và dùng np₀, n(1 − p₀) để xem có thể xấp xỉ chuẩn không. Sai số chuẩn theo H₀ là √[p₀(1 − p₀)/n]. Tính z = (p̂ − p₀) / SE_null. Điểm z đo khoảng cách từ tỷ lệ quan sát đến mốc theo đơn vị dao động kỳ vọng khi mốc đúng.",
      ),
    ],
    [
      p(
        "Read the tail area conditionally",
        "Đọc diện tích đuôi theo điều kiện đã giả định",
      ),
      p(
        "The p-value is the probability, under the null model and its assumptions, of a result at least as extreme as the observation in the direction or directions specified by Hₐ. For a two-sided standard normal test, add the areas beyond −|z| and +|z|. Reject H₀ if the prespecified rule is p-value ≤ α and that inequality holds. A p-value is not the probability that H₀ is true and does not measure how large or useful the difference is.",
        "Giá trị p là xác suất, theo mô hình giả thuyết không và các giả định đi kèm, thu được kết quả ít nhất cũng cực đoan như kết quả quan sát theo một hoặc hai phía do Hₐ quy định. Với kiểm định chuẩn tắc hai phía, cộng diện tích bên trái −|z| và bên phải +|z|. Nếu đã đặt quy tắc giá trị p ≤ α, bác bỏ H₀ khi bất đẳng thức đó thỏa. Giá trị p không phải xác suất H₀ đúng và không đo mức độ lớn hay hữu ích của chênh lệch.",
      ),
    ],
  ),
  concept(
    "significance-threshold-and-effect-size",
    p(
      "Significance thresholds and practical importance",
      "Ngưỡng ý nghĩa thống kê và ý nghĩa thực tế",
    ),
    223,
    "§§5.3.5–5.3.6: Significance level and practical importance",
    p(
      "Read the significance decision and the size of the effect as two different pieces of evidence.",
      "Xem quyết định kiểm định và độ lớn của thay đổi là hai phần thông tin khác nhau.",
    ),
    [
      p(
        "Set the rule before collecting or viewing the results",
        "Ấn định quy tắc trước khi thu thập hoặc xem kết quả",
      ),
      p(
        "Choose a significance level based on the relative costs of false alarms and missed changes. If you lower the threshold only when the result looks inconvenient, the stated error-rate guarantee no longer describes that decision rule. Report the estimate, design limitations, and p-value as well as the threshold; a p-value barely below 0.05 is not meaningfully different evidence from one barely above it.",
        "Chọn mức ý nghĩa dựa trên hậu quả tương đối của báo động nhầm và bỏ sót thay đổi. Nếu chỉ hạ ngưỡng khi kết quả không thuận ý thì mức sai lầm công bố không còn mô tả đúng quy tắc ra quyết định. Ngoài ngưỡng, hãy báo cáo ước lượng, giới hạn thiết kế và giá trị p. Giá trị p sát dưới 0,05 không phải bằng chứng khác hẳn giá trị sát trên 0,05.",
      ),
    ],
    [
      p(
        "Measure the size against a useful threshold",
        "So độ lớn của thay đổi với ngưỡng có ích",
      ),
      p(
        "A large dataset can reveal a tiny departure from a benchmark. That departure can be statistically significant without being operationally valuable. Specify a meaningful target in the original unit, such as a change of five percentage points. Compare the estimate and its interval with that target. If the interval spans changes both below and above the target, the data leave the practical decision uncertain.",
        "Bộ dữ liệu lớn có thể phát hiện một chênh lệch rất nhỏ so với mốc. Chênh lệch đó có thể có ý nghĩa thống kê nhưng không mang lại lợi ích đáng kể. Đặt trước một ngưỡng có ý nghĩa bằng đơn vị gốc, chẳng hạn mức tăng năm điểm phần trăm. So ước lượng và khoảng tin cậy với ngưỡng ấy. Nếu khoảng chứa cả mức thay đổi thấp hơn lẫn cao hơn ngưỡng, dữ liệu chưa đủ để kết luận về mặt thực tế.",
      ),
    ],
  ),
  concept(
    "one-sided-tests",
    p(
      "Choosing one-sided or two-sided tests",
      "Chọn kiểm định một phía hay hai phía",
    ),
    225,
    "§5.3.7: One-sided tests",
    p(
      "Find where the text chooses the direction before seeing the observed estimate.",
      "Chú ý vì sao phải chọn phía trước khi biết ước lượng quan sát.",
    ),
    [
      p(
        "Match the tail to the decision",
        "Chọn phía theo câu hỏi ra quyết định",
      ),
      p(
        "If departures in either direction matter, use Hₐ: p ≠ p₀ and a two-sided procedure. For a justified claim about exceeding a threshold only, choose Hₐ: p > p₀ before seeing data and use the upper tail at the boundary p₀. The corresponding null includes p ≤ p₀, with p = p₀ supplying the reference calculation. A lower-tail question uses Hₐ: p < p₀ instead.",
        "Nếu thay đổi theo hướng nào cũng đáng quan tâm, dùng Hₐ: p khác p₀ và kiểm định hai phía. Nếu chỉ cần kết luận tỷ lệ vượt ngưỡng và có lý do rõ ràng, chọn Hₐ: p > p₀ trước khi xem dữ liệu, rồi dùng đuôi phải tại giá trị biên p₀. Giả thuyết không tương ứng gồm p ≤ p₀; lấy p = p₀ làm mốc tính. Nếu câu hỏi chỉ xét tỷ lệ thấp hơn mốc thì dùng Hₐ: p < p₀ và đuôi trái.",
      ),
    ],
    [
      p(
        "Do not choose direction after seeing the sign",
        "Không chọn phía sau khi thấy dấu của kết quả",
      ),
      p(
        "A one-sided test cannot establish a change in the opposite direction, even if that change is large. Show the estimate and uncertainty so the direction is visible. Switching from two-sided to one-sided because the observed effect looks promising changes the error rate. Choose the direction based on the original objective, not on which choice yields a smaller p-value.",
        "Kiểm định một phía không cho phép kết luận có thay đổi theo phía ngược lại, kể cả khi chênh lệch quan sát lớn. Hãy trình bày ước lượng và độ bất định để người đọc thấy hướng thay đổi. Đổi từ kiểm định hai phía sang một phía vì kết quả có vẻ thuận lợi làm thay đổi tỷ lệ sai lầm. Chọn phía theo mục tiêu ban đầu, không theo cách nào cho giá trị p nhỏ hơn.",
      ),
    ],
  ),
];
