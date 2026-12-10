import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
const exercises = open + "4.6-exercises-4.html";
export const simpleRegression: TextbookSection = {
  moduleId: "econometrics-ols",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Ch. 2. For the short introduction to coefficient uncertainty, read Hanck et al. §5.2; the course develops inference in a later chapter.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 2. Phần làm quen với độ bất định của hệ số dùng mục 5.2 của Hanck và cộng sự; khóa học sẽ trình bày suy diễn kỹ hơn ở chương sau.",
  ),
  map: p(
    "Read the population relationship and its parameters, then learn how least squares uses sample data to estimate them. Interpret residuals and goodness of fit, review the sampling and variance assumptions, then check what an interval tells you. Run the R lab only after those readings.",
    "Bắt đầu từ mối quan hệ trong tổng thể và các tham số, rồi học cách dùng mẫu để ước lượng bằng bình phương tối thiểu. Tiếp theo, đọc phần dư và độ khớp, xem lại các giả định về mẫu và phương sai, rồi tìm hiểu ý nghĩa của khoảng tin cậy. Sau các bài lý thuyết mới làm thực hành R.",
  ),
  concepts: [
    theory(
      "population-slope-and-disturbance",
      "introduction",
      p(
        "The population model, slope, and disturbance",
        "Mô hình tổng thể, hệ số góc và sai số ngẫu nhiên",
      ),
      ["Hanck et al. §4.1", open + "4.1-simple-linear-regression.html"],
      p(
        "Identify the population slope and distinguish a source of variation from the observed outcome.",
        "Xác định hệ số góc của tổng thể và phân biệt nguồn biến động với kết quả đã quan sát.",
      ),
      [
        "The equation states the proposed relationship",
        "Phương trình nêu mối quan hệ cần nghiên cứu",
        "Write the simple model as Y = β₀ + β₁X + u. Y is the outcome and X is the single explanatory variable. The disturbance u is the gap between the outcome and the population line at that X, so it can reflect unmeasured influences and random variation. The population coefficients β₀ and β₁ are generally unknown.",
        "Viết mô hình đơn dưới dạng Y = β₀ + β₁X + u. Y là kết quả cần giải thích, còn X là biến giải thích duy nhất trong mô hình. Sai số ngẫu nhiên u là chênh lệch giữa kết quả và đường hồi quy tổng thể tại X đó. Nó có thể phản ánh các yếu tố chưa đo được hoặc biến động ngẫu nhiên. Ta thường chưa biết hệ số tổng thể β₀ và β₁.",
      ],
      [
        "What the slope and intercept mean",
        "Hệ số góc và hệ số chặn cho biết gì?",
        "If the disturbance has mean zero at each value of X, the line gives the conditional mean of Y. Increasing X by one unit is then associated with a β₁-unit difference in mean Y. Read the units as units of Y per unit of X. The intercept is the line's value at X = 0; it may have little practical meaning if zero is outside the observed range.",
        "Nếu sai số có trung bình bằng 0 tại mỗi mức X, đường hồi quy cho biết trung bình có điều kiện của Y. Khi X tăng một đơn vị, trung bình của Y chênh β₁ đơn vị theo mô hình. Đơn vị của hệ số góc là đơn vị Y trên một đơn vị X. Hệ số chặn là giá trị của đường tại X = 0; nếu 0 nằm ngoài khoảng quan sát thì giá trị này có thể ít ý nghĩa thực tế.",
      ],
      [
        "A line is not a causal design",
        "Đường hồi quy chưa chứng minh quan hệ nhân quả",
        "A comparison at different values of X may also compare units with different unmeasured conditions. For example, longer production runs may use newer equipment. A positive slope can then reflect both duration and equipment quality. For a causal interpretation, justify why changes in X are not accompanied by systematic changes in other influences on Y.",
        "Khi so sánh các mức X, ta có thể đang so sánh các đơn vị có điều kiện khác nhau mà dữ liệu chưa ghi nhận. Chẳng hạn, những lượt chạy máy lâu hơn cũng có thể dùng thiết bị mới hơn. Hệ số góc dương khi đó có thể phản ánh cả thời gian chạy lẫn chất lượng thiết bị. Muốn diễn giải nhân quả, cần giải thích vì sao thay đổi X không đi kèm thay đổi có hệ thống ở các yếu tố khác ảnh hưởng đến Y.",
      ],
    ),
    theory(
      "least-squares-criterion",
      "introduction",
      p(
        "How ordinary least squares fits the line",
        "Bình phương tối thiểu tìm đường hồi quy như thế nào?",
      ),
      [
        "Hanck et al. §4.2",
        open +
          "4.2-estimating-the-coefficients-of-the-linear-regression-model.html",
      ],
      p(
        "Trace what enters the numerator and denominator of the estimated slope.",
        "Theo dõi tử số và mẫu số trong công thức ước lượng hệ số góc.",
      ),
      [
        "Fit the line to the outcome axis",
        "Khớp đường hồi quy theo trục kết quả",
        "For each candidate line, subtract the fitted outcome from the observed outcome. This vertical difference is a residual for that line. Ordinary least squares (OLS) chooses the intercept and slope that minimize the sum of squared residuals. The criterion is not the sum of absolute distances, and it does not minimize horizontal errors in X.",
        "Với mỗi đường đang xét, lấy kết quả quan sát trừ kết quả do đường đó dự đoán. Chênh lệch theo phương dọc là phần dư của đường. Phương pháp bình phương tối thiểu thông thường (OLS) chọn hệ số chặn và hệ số góc sao cho tổng bình phương phần dư nhỏ nhất. Phương pháp không dùng tổng trị tuyệt đối và cũng không làm nhỏ sai lệch theo phương ngang của X.",
      ],
      [
        "How the formula uses variation",
        "Công thức dùng sự biến thiên giữa các quan sát",
        "For a regression with an intercept, the slope is Σ(xᵢ − x̄)(yᵢ − ȳ) divided by Σ(xᵢ − x̄)². The numerator is positive when above-average X values tend to occur with above-average Y values, taking the size of deviations into account. The intercept is ȳ minus the fitted slope times x̄; the fitted line therefore passes through (x̄, ȳ).",
        "Với hồi quy có hệ số chặn, hệ số góc bằng Σ(xᵢ − x̄)(yᵢ − ȳ) chia cho Σ(xᵢ − x̄)². Tử số thường dương khi X cao hơn trung bình đi cùng Y cao hơn trung bình, có tính đến độ lớn của từng chênh lệch. Hệ số chặn bằng ȳ trừ tích của hệ số góc ước lượng với x̄, nên đường hồi quy đi qua điểm (x̄, ȳ).",
      ],
      [
        "When the slope cannot be learned from the sample",
        "Khi mẫu không cho biết hệ số góc",
        "If all observations have the same X, the denominator is zero. The data can inform average Y at that one X but cannot show how Y changes across X. A unique slope requires variation in X. A small number of observations at extreme X values can also have a large influence, so inspect the scatterplot rather than interpreting the coefficient alone.",
        "Nếu mọi quan sát có cùng X, mẫu số bằng 0. Dữ liệu cho biết Y trung bình tại đúng mức X đó, nhưng không cho biết Y thay đổi thế nào giữa các mức X. Muốn xác định một hệ số góc duy nhất, X phải biến thiên. Một vài quan sát ở những mức X rất xa phần còn lại cũng có thể ảnh hưởng mạnh đến đường ước lượng, nên hãy xem đồ thị phân tán thay vì chỉ đọc hệ số.",
      ],
    ),
    theory(
      "residuals-and-goodness-of-fit",
      "introduction",
      p(
        "Residuals, R-squared, and the size of errors",
        "Phần dư, R bình phương và độ lớn sai số",
      ),
      ["Hanck et al. §4.3", open + "4.3-measures-of-fit.html"],
      p(
        "Compare a unit-free proportion with a residual scale in outcome units.",
        "So sánh tỷ lệ không có đơn vị với thước đo phần dư mang đơn vị của Y.",
      ),
      [
        "Disturbance and residual play different roles",
        "Sai số tổng thể khác với phần dư trong mẫu",
        "The disturbance uses the unknown population line. The fitted residual uses the sample line: observed Y minus fitted Y. A negative residual means that the sample line predicted too high for that observation. With an intercept, the OLS residuals add to zero by construction; this does not verify that the population disturbance has conditional mean zero.",
        "Sai số ngẫu nhiên được xác định so với đường hồi quy tổng thể chưa biết. Phần dư được tính từ đường hồi quy mẫu: lấy Y quan sát trừ Y dự đoán. Phần dư âm nghĩa là đường hồi quy mẫu dự đoán quá cao ở quan sát đó. Khi có hệ số chặn, các phần dư OLS cộng lại bằng 0 theo cách ước lượng; điều này không kiểm chứng rằng sai số tổng thể có trung bình có điều kiện bằng 0.",
      ],
      [
        "Two different measures of fit",
        "Hai cách đo độ khớp khác nhau",
        "For OLS with an intercept and nonconstant Y, R-squared equals one minus the residual sum of squares divided by the total sum of squares about mean Y. It measures the in-sample reduction in squared error relative to predicting mean Y for every row. The residual standard error, the square root of the residual sum of squares divided by n − 2 in simple regression, instead measures residual scale in Y units.",
        "Với OLS có hệ số chặn và Y không cố định, R bình phương bằng 1 trừ tổng bình phương phần dư chia cho tổng bình phương độ lệch của Y quanh trung bình. Nó đo phần sai lệch bình phương giảm được trong mẫu so với cách luôn dự đoán bằng Y trung bình. Sai số chuẩn của hồi quy lại đo độ lớn phần dư theo đơn vị Y: trong hồi quy đơn, lấy căn bậc hai của tổng bình phương phần dư chia n − 2.",
      ],
      [
        "Good fit is not the same as validity",
        "Độ khớp cao không chứng minh mô hình đúng",
        "Large R-squared does not tell you whether the slope is causal or whether predictions work on new data. Check the residual plot for systematic curvature, unequal spread or isolated large residuals. A plot can reveal problems, but a cloud of points with no obvious pattern does not prove that all model assumptions hold.",
        "R bình phương cao không cho biết hệ số góc có ý nghĩa nhân quả hay mô hình dự đoán tốt trên dữ liệu mới. Xem đồ thị phần dư để tìm dạng cong có hệ thống, độ phân tán thay đổi hoặc điểm có phần dư lớn bất thường. Đồ thị có thể chỉ ra vấn đề, nhưng không thấy quy luật rõ ràng cũng không chứng minh mọi giả định đều đúng.",
      ],
    ),
    theory(
      "conditions-for-estimation-and-precision",
      "introduction",
      p("What the OLS assumptions are for", "Mỗi giả định OLS dùng để làm gì?"),
      ["Hanck et al. §4.4", open + "4.4-tlsa.html"],
      p(
        "Read the conditional mean and sampling assumptions separately from assumptions about spread.",
        "Đọc riêng giả định về trung bình có điều kiện, cách lấy mẫu và độ phân tán.",
      ),
      [
        "Conditional mean zero",
        "Trung bình có điều kiện bằng 0",
        "E(u | X) = 0 says the disturbance averages zero within each value of X, not just across the entire population. With appropriate sampling and variation in X, this assumption supports unbiased estimation of the specified coefficients. If an omitted influence on Y tends to rise with X, the disturbance may vary systematically with X and this argument fails.",
        "E(u | X) = 0 nghĩa là sai số có trung bình bằng 0 tại từng mức X, chứ không chỉ tính chung cả tổng thể. Khi việc lấy mẫu phù hợp và X có biến thiên, giả định này là căn cứ để OLS ước lượng không chệch các hệ số của mô hình. Nếu một yếu tố bị bỏ sót có ảnh hưởng đến Y và thường tăng theo X, sai số có thể thay đổi có hệ thống theo X nên lập luận trên không còn đúng.",
      ],
      [
        "Sampling and variation",
        "Lấy mẫu và sự biến thiên",
        "The usual introductory cross-sectional analysis treats the sampled pairs (X, Y) as independent draws under the same sampling process. Several outcomes from one firm or linked times can violate independence. That does not prevent a computer from fitting a line, but independence matters for uncertainty calculations. Nonconstant X is also necessary to estimate the slope.",
        "Trong phân tích dữ liệu chéo nhập môn, các cặp (X, Y) được xem là quan sát lấy độc lập theo cùng một cách. Nhiều kết quả từ một doanh nghiệp hoặc ở những thời điểm liên quan với nhau có thể vi phạm tính độc lập. Máy vẫn có thể khớp đường hồi quy, nhưng việc tính độ bất định sẽ bị ảnh hưởng. X cũng phải có biến thiên thì mới ước lượng được hệ số góc.",
      ],
      [
        "Constant variance and the Gauss–Markov result",
        "Phương sai không đổi và kết quả Gauss–Markov",
        "Homoskedasticity says the conditional variance of u is the same at every X. Under the usual Gauss–Markov conditions, OLS has the smallest variance among linear unbiased estimators of the coefficients. If only the variance condition fails, OLS can still be unbiased under the other conditions, but the usual constant-variance standard errors can be wrong. Normality is not required for the Gauss–Markov conclusion.",
        "Phương sai không đổi nghĩa là phương sai có điều kiện của u bằng nhau ở mọi mức X. Khi thỏa các điều kiện Gauss–Markov, OLS có phương sai nhỏ nhất trong số các phương pháp ước lượng hệ số tuyến tính và không chệch. Nếu chỉ vi phạm điều kiện về phương sai, OLS vẫn có thể không chệch khi các điều kiện còn lại đúng, nhưng sai số chuẩn tính theo giả định phương sai không đổi có thể sai. Kết quả Gauss–Markov không đòi hỏi sai số có phân phối chuẩn.",
      ],
    ),
    theory(
      "confidence-interval-for-a-slope",
      "introduction",
      p(
        "Read a confidence interval for the slope",
        "Cách đọc khoảng tin cậy của hệ số góc",
      ),
      ["Hanck et al. §5.2", open + "5.2-cifrc.html"],
      p(
        "Identify the estimate, the uncertainty term, and what the interval addresses.",
        "Xác định giá trị ước lượng, phần biểu thị độ bất định và câu hỏi khoảng tin cậy trả lời.",
      ),
      [
        "An estimate varies across repeated samples",
        "Giá trị ước lượng thay đổi giữa các mẫu",
        "The fitted slope is one estimate. Its standard error estimates the sampling spread of the slope estimator; it is not the residual standard error. A two-sided interval in the usual simple model takes the fitted slope plus or minus a critical value times its standard error. The conventional exact small-sample t interval uses the classical normal-error assumptions, including constant variance.",
        "Hệ số góc ước lượng là một giá trị tính từ một mẫu. Sai số chuẩn của hệ số ước lượng độ phân tán của hệ số đó khi lấy mẫu lặp lại; nó khác với sai số chuẩn của hồi quy. Trong mô hình đơn thông thường, khoảng hai phía lấy hệ số góc ước lượng cộng hoặc trừ tích của giá trị tới hạn và sai số chuẩn của hệ số. Khoảng t cổ điển chính xác trong mẫu nhỏ dựa vào các giả định cổ điển, trong đó sai số có phân phối chuẩn và phương sai không đổi.",
      ],
      [
        "What crossing zero means",
        "Khoảng chứa 0 có nghĩa gì?",
        "If a two-sided 95% interval contains zero, a matching two-sided test does not reject a zero slope at the 5% level. This is not proof that the true slope is zero. Read the whole interval in the original units: it may include effects large enough to matter as well as values near zero.",
        "Nếu khoảng tin cậy hai phía 95% chứa 0, kiểm định hai phía tương ứng không bác bỏ giả thuyết hệ số góc bằng 0 ở mức ý nghĩa 5%. Điều đó không chứng minh hệ số thật bằng 0. Hãy đọc cả khoảng theo đơn vị gốc vì khoảng có thể chứa cả giá trị gần 0 lẫn giá trị đủ lớn để ảnh hưởng đến quyết định.",
      ],
      [
        "What a narrow interval does not fix",
        "Khoảng hẹp không khắc phục được điều gì?",
        "An interval quantifies sampling uncertainty under a model and sampling assumptions. It does not by itself account for omitted confounding or unreliable measurement. Ask whether the estimate addresses the intended comparison before treating a precise estimate as convincing.",
        "Khoảng tin cậy mô tả độ bất định do lấy mẫu dưới các giả định về mô hình và cách lấy mẫu. Bản thân nó không xử lý yếu tố gây nhiễu bị bỏ sót hay sai sót đo lường. Hãy xem giá trị ước lượng có trả lời đúng câu hỏi so sánh ban đầu không, rồi mới đánh giá một khoảng hẹp là bằng chứng thuyết phục hay không.",
      ],
    ),
  ],
  review: [
    check(
      "A sample line is fitted with an intercept and its residuals sum to zero. Has the population conditional mean assumption been verified?",
      "Hồi quy mẫu có hệ số chặn và tổng phần dư bằng 0. Có thể kết luận đã kiểm chứng giả định về trung bình có điều kiện trong tổng thể không?",
      "No. The sum is zero because of the OLS fitting rule. The assumption concerns the unobserved disturbance at each value of X, not the sample residuals as a whole.",
      "Không. Tổng bằng 0 là kết quả của quy tắc ước lượng OLS. Giả định nói về sai số tổng thể chưa quan sát được tại từng mức X, không phải tổng phần dư của mẫu.",
    ),
    check(
      "All observed production runs use exactly three machine-hours. Can OLS estimate a unique slope for output on machine-hours?",
      "Mọi lượt sản xuất trong mẫu đều chạy máy đúng ba giờ. OLS có xác định được một hệ số góc duy nhất của sản lượng theo số giờ chạy máy không?",
      "No. The centered predictor is zero on every row and the slope denominator is zero. This sample cannot compare mean output across different machine-hour values.",
      "Không. Số giờ của từng lượt trừ số giờ trung bình đều bằng 0, nên mẫu số của hệ số góc bằng 0. Mẫu này không cho phép so sánh sản lượng trung bình ở các mức giờ chạy khác nhau.",
    ),
    check(
      "For a model with an intercept, what is the baseline in the definition of R-squared?",
      "Trong mô hình có hệ số chặn, R bình phương dùng phương án nào làm mốc so sánh?",
      "Predict the sample mean of Y for each row. R-squared compares the fitted line's squared errors with the squared errors from that constant prediction.",
      "Dự đoán Y bằng trung bình mẫu cho mọi dòng. R bình phương so tổng bình phương sai lệch của đường ước lượng với tổng bình phương sai lệch khi dùng dự đoán không đổi đó.",
    ),
    check(
      "Residuals have wider spread at higher input levels. Is that alone proof that the OLS slope is biased?",
      "Phần dư phân tán rộng hơn khi đầu vào cao hơn. Chỉ dấu hiệu đó có chứng minh hệ số góc OLS bị chệch không?",
      "No. It suggests checking the variance assumption. The unbiasedness argument concerns the conditional mean and sampling; conventional standard errors may still need revision.",
      "Không. Đây là lý do để kiểm tra giả định về phương sai. Tính không chệch liên quan đến trung bình có điều kiện và cách lấy mẫu; sai số chuẩn theo cách tính cổ điển vẫn có thể cần điều chỉnh.",
    ),
    check(
      "A 95% interval for a slope is [−1.0, 3.5] kg/hour. Write a conclusion without treating the slope as exactly zero.",
      "Khoảng tin cậy 95% của hệ số góc là [−1,0; 3,5] kg/giờ. Hãy kết luận mà không coi hệ số góc đúng bằng 0.",
      "The matching two-sided test does not reject zero at 5%. Given the assumptions, the interval is also compatible with negative and positive values, including increases large enough to be practically meaningful in some settings.",
      "Kiểm định hai phía tương ứng không bác bỏ hệ số bằng 0 ở mức 5%. Theo các giả định đã dùng, khoảng vẫn phù hợp với cả giá trị âm và dương; một số mức tăng có thể đáng kể về thực tiễn.",
    ),
  ],
  reviewLinks: [["Hanck et al. §4.6: simple-regression exercises", exercises]],
  practiceSource: p(
    "In the open companion, focus on fitting a line, identifying a residual and distinguishing R-squared from the residual standard error. The companion uses a different dataset. Wooldridge Ch. 2 also includes problems and computer exercises; none is required to access the LMS practice.",
    "Trong giáo trình bổ trợ mở, hãy tập trung vào bài ước lượng đường hồi quy, xác định phần dư và phân biệt R bình phương với sai số chuẩn của hồi quy. Sách bổ trợ dùng bộ dữ liệu khác. Chương 2 của Wooldridge cũng có bài tập và bài thực hành máy tính; không cần mua sách để làm bài luyện trong LMS.",
  ),
};

export function simpleRegressionRows() {
  const { texts, review } = lessonRows(simpleRegression);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p("Run the complete script", "Chạy tệp mã hoàn chỉnh"),
        lang
          ? "Tải [mã R có chú thích tiếng Việt](/course-materials/practice/econometrics/simple-ols-vi.r) và mở trong RStudio. Chạy toàn bộ tệp; không cần cài gói. Mỗi dòng là một lượt sản xuất giả lập, có mã lượt, số giờ chạy máy và sản lượng tính theo kg. Hàm tính hệ số từ công thức, đối chiếu với lm(), rồi in giá trị dự đoán và phần dư."
          : "Download [the annotated R script](/course-materials/practice/econometrics/simple-ols.r) and open it in RStudio. Run the full file; no packages are required. Each row is one fictional production run with an ID, machine-hours, and output in kilograms. The function computes the coefficients from the formulas, checks them against lm(), then prints fitted values and residuals.",
        lang,
      ),
      readingSection(
        p("Read the result", "Đọc kết quả"),
        lang
          ? "Đường ước lượng là 9 + 3 × số giờ chạy máy, tính bằng kg. Hệ số góc là 3 kg/giờ. Ở lượt B (2 giờ), dự đoán 15 kg nhưng quan sát 13 kg nên phần dư là −2 kg. R bình phương khoảng 0,908 và sai số chuẩn của hồi quy là 2 kg. Không diễn giải hệ số góc này là tác động nhân quả từ bảng giả lập."
          : "The fitted line is 9 + 3 × machine-hours, in kilograms. The slope is 3 kg/hour. For run B (2 hours), fitted output is 15 kg and observed output is 13 kg, so its residual is −2 kg. R-squared is about 0.908 and the residual standard error is 2 kg. Do not treat this slope from a fictional table as a causal effect.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Use code to add a column output_g equal to 1000 times output_kg. Refit with fit_simple(runs, 'output_g'). Compare the slope, B's residual and R-squared. Then make a separate copy of the data with machine_hours set to 3 for every run. Run the function on that copy and explain why it stops.",
            "Dùng mã tạo cột output_g bằng 1.000 lần output_kg. Ước lượng lại bằng fit_simple(runs, 'output_g'). So sánh hệ số góc, phần dư của lượt B và R bình phương. Sau đó tạo một bản sao riêng, đặt machine_hours bằng 3 ở mọi dòng. Chạy hàm trên bản sao và giải thích vì sao hàm dừng.",
          ),
          p(
            "Run `runs$output_g <- 1000 * runs$output_kg`, then `fit_simple(runs, 'output_g')`. The slope is 3,000 g/hour and B's residual is −2,000 g. R-squared stays about 0.908 because both sums of squares scale by the same factor. Run `constant <- runs`, `constant$machine_hours <- 3` and `fit_simple(constant)`. The function stops because the predictor has no variation, so its slope denominator is zero.",
            "Chạy `runs$output_g <- 1000 * runs$output_kg` rồi `fit_simple(runs, 'output_g')`. Hệ số góc là 3.000 g/giờ và phần dư lượt B là −2.000 g. R bình phương vẫn khoảng 0,908 vì hai tổng bình phương đổi theo cùng hệ số. Chạy `constant <- runs`, `constant$machine_hours <- 3` rồi `fit_simple(constant)`. Hàm dừng vì biến giải thích không thay đổi, làm mẫu số của hệ số góc bằng 0.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: simpleRegression.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Simple regression: concepts and sequence",
      titleVi: "Hồi quy đơn: nội dung và trình tự học",
      content: textbookMap(simpleRegression, 0),
      contentVi: textbookMap(simpleRegression, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "simple-regression-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Fit and verify a simple regression",
      titleVi: "Thực hành R: ước lượng và kiểm tra hồi quy đơn",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 22,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
