import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
const single =
  open +
  "7.1-hypothesis-tests-and-confidence-intervals-for-a-single-coefficient.html";
const joint = open + "7.3-joint-hypothesis-testing-using-the-f-statistic.html";
const sets = open + "7.4-confidence-sets-for-multiple-coefficients.html";
export const regressionInference: TextbookSection = {
  moduleId: "econometrics-inference",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Chs. 4–5; open companion: Hanck et al. §§7.1, 7.3–7.4.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 4–5; giáo trình bổ trợ mở: Hanck và cộng sự, mục 7.1, 7.3–7.4.",
  ),
  map: p(
    "Separate the estimate from its uncertainty. Learn the t test and confidence interval for a single coefficient, then compare nested models under a joint null. Finally distinguish exact small-sample reference results from large-sample approximations.",
    "Phân biệt giá trị ước lượng với độ bất định. Học kiểm định t và khoảng tin cậy cho một hệ số, rồi so sánh hai mô hình lồng nhau theo giả thuyết chung. Cuối cùng, phân biệt phân phối tham chiếu chính xác trong mẫu nhỏ với xấp xỉ mẫu lớn.",
  ),
  concepts: [
    theory(
      "single-regression-restriction",
      "introduction",
      p("A t test for one coefficient", "Kiểm định t cho một hệ số"),
      ["Hanck et al. §7.1", single],
      p(
        "Distinguish the hypothesized coefficient, sample estimate, and standard error.",
        "Phân biệt giá trị giả định của hệ số, giá trị ước lượng từ mẫu và sai số chuẩn.",
      ),
      [
        "Translate a claim into a restriction",
        "Chuyển nhận định thành một điều kiện cần kiểm định",
        "A null can set a population coefficient to zero or to a specified benchmark. The t statistic standardizes the difference between the estimated coefficient and that benchmark by the coefficient's standard error. For a two-sided test, evidence against the null can come from either sign.",
        "Giả thuyết không có thể đặt một hệ số tổng thể bằng 0 hoặc bằng một mốc cụ thể. Thống kê t lấy hệ số ước lượng trừ giá trị theo giả thuyết rồi chia cho sai số chuẩn của hệ số. Với kiểm định hai phía, thống kê rất âm hoặc rất dương đều có thể là bằng chứng chống lại giả thuyết không.",
      ],
      [
        "Distinguish evidence against the null from its probability",
        "Phân biệt bằng chứng với xác suất của giả thuyết",
        "The p-value is the probability, under the null and test assumptions, of observing a statistic at least as extreme as the calculated one in the relevant tails. It is not the probability that the null is true. Choose the test direction and level before using the outcome data.",
        "Giá trị p là xác suất, nếu giả thuyết không và các giả định của kiểm định đúng, thu được thống kê ít nhất cũng cực đoan như giá trị đã tính, xét theo đuôi thích hợp. Nó không phải xác suất giả thuyết không đúng. Chọn hướng kiểm định và mức ý nghĩa trước khi dùng dữ liệu kết quả.",
      ],
      [
        "Report the application meaning as well",
        "Báo cả ý nghĩa thực tiễn",
        "Statistical rejection and practical importance answer different questions. Report the estimate and its units, interval, and specification as well as the p-value. A result conditional on certain controls is not automatically a causal effect.",
        "Bác bỏ về mặt thống kê và mức độ quan trọng trong thực tế là hai câu hỏi khác nhau. Cùng với giá trị p, hãy báo hệ số, đơn vị, khoảng tin cậy và đặc tả mô hình. Kết quả khi giữ cố định một số biến chưa mặc nhiên là tác động nhân quả.",
      ],
    ),
    theory(
      "confidence-intervals-and-covariance",
      "introduction",
      p(
        "Intervals for a coefficient or a difference",
        "Khoảng tin cậy cho một hệ số hoặc chênh lệch hai hệ số",
      ),
      ["Hanck et al. §§7.1, 7.3", joint],
      p(
        "Identify when the covariance of two estimates enters an uncertainty calculation.",
        "Xác định khi nào cần hiệp phương sai giữa hai hệ số ước lượng.",
      ),
      [
        "Coverage belongs to the procedure",
        "Mức tin cậy thuộc về cách lập khoảng",
        "Under its assumptions, a 95% procedure covers the fixed target in 95% of repeated samples, exactly or approximately depending on the method. It is not a prediction interval for the outcome. Use the same standard error and critical value for the interval and the corresponding two-sided decision.",
        "Khi thỏa giả định, cách lập khoảng tin cậy 95% cho các khoảng chứa tham số cố định trong 95% số lần lấy mẫu lặp lại, chính xác hoặc xấp xỉ tùy phương pháp. Đây không phải khoảng dự đoán cho kết quả. Dùng cùng sai số chuẩn và giá trị tới hạn khi lập khoảng và làm kiểm định hai phía tương ứng.",
      ],
      [
        "A difference is another estimand",
        "Chênh lệch là một đại lượng cần ước lượng riêng",
        "To test whether two same-unit coefficients are equal, test their difference. Its estimated variance is the variance of the first estimate plus that of the second minus twice their estimated covariance. You cannot recover it by subtracting the two standard errors or by using only separate interval endpoints.",
        "Muốn kiểm định hai hệ số có cùng đơn vị có bằng nhau không, hãy kiểm định chênh lệch giữa chúng. Phương sai ước tính của chênh lệch bằng tổng phương sai của hai ước lượng trừ hai lần hiệp phương sai ước tính giữa chúng. Không thể suy ra bằng cách trừ hai sai số chuẩn hoặc chỉ dùng các đầu mút của hai khoảng riêng.",
      ],
      [
        "Counting unknowns is different from counting restrictions",
        "Số hệ số trong biểu thức khác số điều kiện kiểm định",
        "The claim that the two coefficients are equal imposes one restriction, even though it mentions two coefficients. Claims about equality need a meaningful common scale; changing one predictor's units can change the question itself.",
        "Giả thuyết hai hệ số bằng nhau đặt ra một điều kiện, dù nhắc đến hai hệ số. Phép so sánh này cần cùng thang đo có ý nghĩa; đổi đơn vị của một biến giải thích có thể làm thay đổi chính câu hỏi.",
      ],
    ),
    theory(
      "joint-restrictions-and-nested-models",
      "introduction",
      p(
        "Test restrictions jointly with an F statistic",
        "Kiểm định đồng thời bằng thống kê F",
      ),
      ["Hanck et al. §7.3", joint],
      p(
        "Trace which residual sum of squares and which degrees of freedom come from each model.",
        "Theo dõi tổng bình phương phần dư và bậc tự do đến từ mô hình nào.",
      ),
      [
        "Fit the unrestricted and restricted models",
        "Ước lượng mô hình đầy đủ và mô hình có ràng buộc",
        "A joint null asserts that all named restrictions hold simultaneously. In the classical nested comparison, fit a model allowing all coefficients and another constrained by the null. Use the same outcome and identical rows. For q independent restrictions, the numerator is the rise in residual sum of squares under the null divided by q.",
        "Giả thuyết không đồng thời khẳng định mọi ràng buộc được nêu đều đúng. Theo cách so sánh cổ điển, ước lượng một mô hình cho phép mọi hệ số và một mô hình áp ràng buộc của giả thuyết. Dùng cùng biến kết quả và đúng cùng tập quan sát. Với q ràng buộc độc lập, tử số bằng mức tăng tổng bình phương phần dư khi áp ràng buộc chia cho q.",
      ],
      [
        "Read the denominator and the conclusion",
        "Đọc mẫu số và diễn giải kết luận",
        "The denominator is the unrestricted residual sum of squares divided by its residual degrees of freedom. Under the full classical assumptions, use an F reference with q numerator and unrestricted residual degrees of freedom in the denominator. Rejecting tells us the restrictions do not all hold. It does not tell us which particular coefficient must be nonzero.",
        "Mẫu số là tổng bình phương phần dư của mô hình không ràng buộc chia cho bậc tự do phần dư của mô hình đó. Khi thỏa đầy đủ giả định cổ điển, dùng phân phối F có bậc tự do phía tử là q và phía mẫu là bậc tự do phần dư của mô hình không ràng buộc. Bác bỏ nghĩa là không phải mọi ràng buộc đều đúng, chứ không xác định hệ số cụ thể nào khác 0.",
      ],
      [
        "Separate a joint test from several t tests",
        "Tách kiểm định đồng thời khỏi nhiều kiểm định t",
        "Ordinary individual t tests do not have the same rejection rule as a joint F test. They do not, by themselves, handle the covariance of estimates or maintain the joint test level. With just one restriction and the same classical variance estimate, the two-sided t statistic squared equals its F statistic.",
        "Các kiểm định t riêng lẻ không có cùng quy tắc bác bỏ với kiểm định F đồng thời. Tự chúng không xử lý hiệp phương sai giữa các hệ số hoặc bảo đảm mức ý nghĩa chung. Khi chỉ có một ràng buộc và dùng cùng ước lượng phương sai cổ điển, bình phương thống kê t bằng thống kê F tương ứng.",
      ],
    ),
    theory(
      "wald-and-large-sample-limits",
      "introduction",
      p(
        "Wald tests, large samples, and their limits",
        "Kiểm định Wald, xấp xỉ mẫu lớn và giới hạn",
      ),
      ["Hanck et al. §7.4", sets],
      p(
        "Compare a confidence set for several coefficients with separate intervals for each.",
        "So sánh tập tin cậy của nhiều hệ số với các khoảng tin cậy riêng.",
      ),
      [
        "Measure how far estimates are from the joint restriction",
        "Đo mức chênh giữa ước lượng và ràng buộc chung",
        "A Wald test uses estimated deviations from the null restrictions and their covariance. With suitable regularity conditions, q independent linear restrictions and a consistent covariance estimator, a large-sample Wald statistic can be compared with a chi-squared reference with q degrees of freedom. This is not the same justification as the exact classical nested F test.",
        "Kiểm định Wald dùng độ lệch ước tính so với các ràng buộc của giả thuyết và hiệp phương sai của các độ lệch đó. Với điều kiện phù hợp, q ràng buộc tuyến tính độc lập và ước lượng hiệp phương sai nhất quán, có thể so thống kê Wald trong mẫu lớn với phân phối chi bình phương có q bậc tự do. Căn cứ này khác với kiểm định F lồng nhau chính xác theo giả định cổ điển.",
      ],
      [
        "Match the covariance method to the data",
        "Chọn cách ước lượng hiệp phương sai phù hợp dữ liệu",
        "Large-sample approximations do not make wrong standard errors right. With unequal conditional variances, use a covariance estimator designed for that setting. If observations share group or time shocks, use an approach that accounts for their dependence, not just the default independent-observation formula.",
        "Xấp xỉ mẫu lớn không sửa được sai số chuẩn tính sai. Nếu phương sai có điều kiện khác nhau, hãy dùng cách ước lượng hiệp phương sai phù hợp với tình huống đó. Nếu các quan sát chịu chung cú sốc theo nhóm hoặc thời gian, cần tính đến sự phụ thuộc, không chỉ dùng công thức mặc định cho quan sát độc lập.",
      ],
      [
        "Do not expect a test to repair identification",
        "Kiểm định không sửa được thiết kế xác định tác động",
        "A larger dataset can improve precision under suitable conditions. It cannot fix endogenous regressors, omitted confounding, or a sample that does not answer the target question. Interpret the test for its stated model and data-generating assumptions.",
        "Tập dữ liệu lớn hơn có thể nâng độ chính xác khi các điều kiện phù hợp. Nó không khắc phục biến giải thích nội sinh, yếu tố gây nhiễu bị bỏ sót hoặc mẫu không trả lời câu hỏi đã đặt ra. Hãy diễn giải kiểm định theo đúng mô hình và giả định về cách dữ liệu được tạo ra.",
      ],
    ),
  ],
  review: [
    check(
      "What hypothesis is addressed by a test of (estimated coefficient − 1) divided by its standard error?",
      "Phép kiểm định dùng (hệ số ước lượng − 1) chia sai số chuẩn đang xét giả thuyết nào?",
      "It tests a population coefficient of 1; the direction and tail choice depend on the stated alternative.",
      "Kiểm định xét hệ số tổng thể bằng 1; hướng và đuôi được chọn theo giả thuyết đối.",
    ),
    check(
      "Why can you not test equality of two coefficients by comparing their separate standard errors?",
      "Vì sao không thể kiểm định hai hệ số bằng nhau bằng cách so hai sai số chuẩn riêng?",
      "The target is the difference; its variance depends on both individual variances and the covariance between the estimates.",
      "Đại lượng cần kiểm là chênh lệch; phương sai của nó phụ thuộc vào cả hai phương sai riêng và hiệp phương sai giữa hai hệ số ước lượng.",
    ),
    check(
      "The null is that three named slopes are all zero. The test rejects. Must all three be nonzero?",
      "Giả thuyết không cho rằng ba hệ số góc đều bằng 0. Nếu bác bỏ, có phải cả ba đều khác 0 không?",
      "No. The evidence rejects the three restrictions taken together; it does not identify all individual coefficients as nonzero.",
      "Không. Bằng chứng bác bỏ ba điều kiện xét chung, không khẳng định từng hệ số đều khác 0.",
    ),
    check(
      "Before using the classical nested F formula on two model summaries, what row and model conditions must you verify?",
      "Trước khi dùng công thức F cổ điển từ hai bảng kết quả, cần kiểm tra gì về tập quan sát và hai mô hình?",
      "The models must use identical rows and the same outcome; the restricted model must impose the stated restrictions on the unrestricted model. The classical F reference also needs its error assumptions.",
      "Hai mô hình phải dùng đúng cùng tập quan sát và cùng biến kết quả. Mô hình có ràng buộc phải áp đúng các điều kiện cần kiểm định lên mô hình đầy đủ. Phân phối F cổ điển còn cần các giả định về sai số.",
    ),
    check(
      "Will a larger sample by itself solve a systematically omitted confounder?",
      "Chỉ tăng cỡ mẫu có khắc phục được yếu tố gây nhiễu bị bỏ sót có hệ thống không?",
      "No. The estimate can become more precise about the wrong target. Change the design, assumptions or measurement rather than merely adding rows.",
      "Không. Có thể ước lượng chính xác hơn cho đại lượng không trả lời đúng câu hỏi. Cần thay đổi thiết kế, giả định hoặc cách đo, thay vì chỉ thêm dòng.",
    ),
  ],
  reviewLinks: [
    ["Hanck et al. §7.7: inference exercises", open + "7.7-exercises-7.html"],
  ],
  practiceSource: p(
    "Choose an exercise on a single-coefficient interval and one on a named joint restriction. When checking your result, state whether you used classical or robust uncertainty estimates.",
    "Chọn một bài về khoảng tin cậy của một hệ số và một bài về ràng buộc đồng thời cụ thể. Khi kiểm lại, nêu rõ em đã dùng cách tính độ bất định cổ điển hay vững.",
  ),
};

export function regressionInferenceRows() {
  const { texts, review } = lessonRows(regressionInference);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Run a classical nested F test",
          "Chạy kiểm định F cổ điển cho hai mô hình lồng nhau",
        ),
        lang
          ? "Mở [mã R tiếng Việt](/course-materials/practice/econometrics/joint-f-vi.r) trong RStudio rồi chạy cả tệp. Bảng giả lập ghi số đơn bình quân của từng cửa hàng trong cùng thời gian quan sát, chiều rộng mặt tiền theo mét và hai biến 0–1: có biển giới thiệu và có lời nhắc. Kiểm định F xét liệu hệ số biển và lời nhắc có đồng thời bằng 0 khi đã tính đến chiều rộng. Hàm dùng cùng các dòng cho cả hai mô hình và đối chiếu công thức với anova()."
          : "Open [the annotated R script](/course-materials/practice/econometrics/joint-f.r) in RStudio and run the whole file. Each fictional row gives average orders in the same window, frontage width in meters, and two 0–1 flags for signage and reminders. The F test asks whether the signage and reminder slopes are jointly zero conditional on width. The function fits both models on identical rows and verifies the calculation with anova().",
        lang,
      ),
      independentPractice(
        [
          p(
            "Record the original F statistic, its degrees of freedom, and the separate 95% interval for reminders. Then set shop L's reminder flag to missing in a copy, rerun the code, and explain why only the denominator degrees of freedom change. State which conclusion the joint test does not support.",
            "Ghi thống kê F ban đầu, các bậc tự do và khoảng tin cậy 95% riêng của hệ số lời nhắc. Sau đó, trong bản sao, đặt cờ lời nhắc của cửa hàng L thành thiếu, chạy lại và giải thích vì sao chỉ bậc tự do phía mẫu đổi. Nêu điều không thể kết luận từ kiểm định chung.",
          ),
          p(
            "Originally F(2, 8) ≈ 35.97 with p ≈ 0.00010. The separate classical reminder interval is about [1.23, 4.44] average orders. Run `updated <- shops; updated$reminders[12] <- NA; compare_nested(updated)`. The two fits use 11 rows, so the denominator degrees of freedom fall from 8 to 7; there are still two tested restrictions. Revised F(2, 7) ≈ 25.37, p ≈ 0.00062. The joint result alone does not show both coefficients are individually nonzero, and no output establishes causal effects from these fictional observations.",
            "Ban đầu F(2; 8) ≈ 35,97 với p ≈ 0,00010. Khoảng tin cậy cổ điển riêng cho hệ số lời nhắc khoảng [1,23; 4,44] đơn bình quân. Chạy `updated <- shops; updated$reminders[12] <- NA; compare_nested(updated)`. Hai mô hình cùng dùng 11 dòng, nên bậc tự do phía mẫu giảm từ 8 xuống 7; vẫn kiểm định hai ràng buộc. Sau khi sửa, F(2; 7) ≈ 25,37 và p ≈ 0,00062. Chỉ từ kiểm định chung không thể kết luận từng hệ số đều khác 0. Không kết quả nào chứng minh tác động nhân quả từ bảng giả lập này.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: regressionInference.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Regression inference: concepts and sequence",
      titleVi: "Suy diễn hồi quy: nội dung và trình tự học",
      content: textbookMap(regressionInference, 0),
      contentVi: textbookMap(regressionInference, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "joint-f-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Verify a joint F test",
      titleVi: "Thực hành R: đối chiếu kiểm định F đồng thời",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
