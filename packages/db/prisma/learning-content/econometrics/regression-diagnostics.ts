import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
const variance = ["Hanck et al. §5.4", open + "5.4-hah.html"] as const;
const threats = ["Hanck et al. §9.2", open + "9.2-ttivomra.html"] as const;
const reset = [
  "R documentation for Ramsey RESET",
  "https://cran.r-project.org/web/packages/lmtest/refman/lmtest.html#resettest",
] as const;
const distribution = [
  "Hanck et al. §6.5",
  open +
    "6.5-the-distribution-of-the-ols-estimators-in-multiple-regression.html",
] as const;

export const regressionDiagnostics: TextbookSection = {
  moduleId: "econometrics-diagnostics",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Chs. 8–9. Use Hanck et al. §§5.4, 6.5 and 9.2, and the R RESET documentation as open reading.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 8–9. Tài liệu đọc mở gồm Hanck và cộng sự, mục 5.4, 6.5 và 9.2, cùng hướng dẫn RESET của R.",
  ),
  map: p(
    "Separate what the model says about the mean from what it says about the variance and distribution. Read what heteroskedasticity and robust standard errors do, what exogeneity requires, and what residuals or RESET can and cannot show. Apply the distinctions to two controlled fixtures.",
    "Tách giả định về trung bình khỏi giả định về phương sai và phân phối. Tìm hiểu phương sai thay đổi và sai số chuẩn vững, điều kiện ngoại sinh, cùng những điều phần dư và RESET cho biết hoặc không thể cho biết. Sau đó kiểm các khác biệt trên hai bộ dữ liệu giả lập.",
  ),
  concepts: [
    theory(
      "conditional-variance-and-residual-plots",
      "introduction",
      p(
        "Heteroskedasticity changes spread, not necessarily the mean",
        "Phương sai thay đổi nói về độ phân tán, không nhất thiết về trung bình",
      ),
      variance,
      p(
        "Compare a fan-shaped residual plot with a plot whose center curves.",
        "So sánh đồ thị phần dư có dạng xòe quạt với đồ thị có phần trung tâm uốn cong.",
      ),
      [
        "The variance is conditional on the inputs",
        "Phương sai được xét theo các biến đầu vào",
        "Homoskedasticity means Var(u | X) is constant across relevant X values. Its violation is heteroskedasticity. Disturbances can become more dispersed at higher values of X even if their conditional mean remains zero. Changing the spread alone does not imply a shift in the conditional mean.",
        "Phương sai không đổi nghĩa là Var(u | X) bằng nhau ở các mức X liên quan. Khi điều kiện đó không thỏa, ta có phương sai thay đổi. Ở X cao, sai số có thể phân tán rộng hơn dù trung bình có điều kiện vẫn bằng 0. Chỉ riêng việc độ phân tán đổi không có nghĩa là trung bình có điều kiện dịch chuyển.",
      ],
      [
        "A plot shows patterns worth investigating",
        "Đồ thị gợi ý mẫu hình cần kiểm tra",
        "Plot fitted residuals against the fitted values or an input. An expanding band suggests unequal spread; a center that rises and falls suggests an incomplete mean specification. Both can occur together. A few extreme points can also distort the impression, especially in a small sample.",
        "Vẽ phần dư theo giá trị dự đoán hoặc theo một đầu vào. Dải phần dư mở rộng gợi ý phương sai thay đổi; phần trung tâm lúc lên lúc xuống gợi ý đặc tả trung bình chưa đầy đủ. Hai hiện tượng có thể cùng xuất hiện. Vài điểm cực đoan cũng có thể làm lệch cảm nhận, nhất là khi mẫu nhỏ.",
      ],
      [
        "Fit and uncertainty are different",
        "Ước lượng hệ số và tính độ bất định là hai việc khác nhau",
        "If the conditional mean and sampling assumptions remain appropriate, OLS does not become biased merely because the variance differs. The usual constant-variance standard errors, however, can be wrong. Do not read a variance pattern as direct evidence for or against causality.",
        "Nếu các giả định về trung bình có điều kiện và lấy mẫu vẫn phù hợp, OLS không bị chệch chỉ vì phương sai khác nhau. Tuy nhiên, sai số chuẩn tính theo giả định phương sai không đổi có thể sai. Không dùng mẫu hình phương sai làm bằng chứng trực tiếp để khẳng định hay phủ nhận quan hệ nhân quả.",
      ],
    ),
    theory(
      "robust-standard-errors-and-boundaries",
      "introduction",
      p(
        "What heteroskedasticity-robust standard errors change",
        "Sai số chuẩn vững trước phương sai thay đổi làm thay đổi điều gì?",
      ),
      variance,
      p(
        "Check which entries in a coefficient table are affected by changing the covariance estimate.",
        "Xem những mục nào trong bảng hệ số sẽ đổi khi thay cách ước lượng hiệp phương sai.",
      ),
      [
        "Keep the fitted model fixed",
        "Giữ nguyên mô hình đã ước lượng",
        "When using the same OLS fit, replacing the covariance estimate does not change the coefficients, predicted values, residuals, or ordinary R-squared. It can change standard errors, intervals, and test decisions. HC1 permits observation-specific disturbance variance and applies a sample degrees-of-freedom adjustment.",
        "Khi giữ nguyên kết quả ước lượng OLS, thay cách ước lượng hiệp phương sai không làm đổi hệ số, dự đoán, phần dư hay R bình phương. Điều có thể đổi là sai số chuẩn, khoảng tin cậy và quyết định kiểm định. HC1 cho phép phương sai sai số khác nhau giữa các quan sát và có điều chỉnh theo bậc tự do của mẫu.",
      ],
      [
        "Robust does not mean larger",
        "Vững không có nghĩa là luôn lớn hơn",
        "The robust calculation lets observations contribute different amounts of squared residual variation to the uncertainty for each coefficient. A particular robust standard error can be above or below its conventional counterpart. Large samples and an appropriate design still matter for the reference approximation.",
        "Cách tính vững cho phép các quan sát đóng góp khác nhau vào độ bất định của mỗi hệ số, dựa trên bình phương phần dư. Một sai số chuẩn vững có thể lớn hoặc nhỏ hơn sai số chuẩn cổ điển tương ứng. Cỡ mẫu đủ lớn và thiết kế phù hợp vẫn quan trọng đối với phân phối tham chiếu xấp xỉ.",
      ],
      [
        "Check the dependence as well",
        "Kiểm tra cả sự phụ thuộc giữa các quan sát",
        "HC1 is not a general correction for dependent observations. If outcomes within the same store or nearby months share disturbances, use a dependence-aware method suited to the sampling structure. Neither an independent-observation robust formula nor a larger row count corrects omitted-variable bias.",
        "HC1 không phải cách sửa chung cho dữ liệu có các quan sát phụ thuộc. Nếu kết quả trong cùng cửa hàng hoặc ở các tháng gần nhau chịu chung sai số, cần cách tính phù hợp với cấu trúc phụ thuộc của mẫu. Công thức vững cho quan sát độc lập và việc tăng số dòng đều không khắc phục chệch do bỏ sót biến.",
      ],
    ),
    theory(
      "exogeneity-and-identification",
      "introduction",
      p(
        "Exogeneity is not a residual check",
        "Tính ngoại sinh không thể được xác nhận chỉ bằng phần dư",
      ),
      threats,
      p(
        "Identify the substantive pathways that can make a regressor move with the disturbance.",
        "Xác định những lý do thực tế khiến biến giải thích có thể biến thiên cùng sai số.",
      ),
      [
        "The issue concerns the unobserved disturbance",
        "Vấn đề nằm ở sai số chưa quan sát được",
        "The zero conditional mean assumption requires that unobserved influences do not systematically raise or lower average outcomes at selected input values. Common threats are omitted confounders, feedback from the outcome to a regressor, and some forms of measurement error or selection. A change in estimated association can flag sensitivity but does not identify the cause.",
        "Giả định trung bình có điều kiện bằng 0 đòi hỏi các yếu tố chưa quan sát không làm kết quả trung bình tăng hoặc giảm có hệ thống tại các mức đầu vào. Các nguy cơ thường gặp là bỏ sót yếu tố gây nhiễu, kết quả tác động ngược lên biến giải thích, và một số dạng sai số đo lường hoặc chọn mẫu. Hệ số thay đổi có thể cho thấy mô hình nhạy, nhưng chưa chỉ ra nguyên nhân.",
      ],
      [
        "Sample residual identities are not population evidence",
        "Đẳng thức của phần dư mẫu không phải bằng chứng về tổng thể",
        "OLS residuals with an intercept sum to zero and are orthogonal to included regressors as a property of fitting. Those identities can hold even when the true disturbance is related to the input. Looking for structure in residuals is useful for diagnosis, but it cannot prove exogeneity.",
        "Phần dư OLS khi có hệ số chặn cộng lại bằng 0 và trực giao với các biến giải thích đã đưa vào do chính cách ước lượng. Các đẳng thức này vẫn có thể đúng dù sai số tổng thể liên hệ với đầu vào. Tìm quy luật trong phần dư hữu ích để chẩn đoán, nhưng không thể chứng minh tính ngoại sinh.",
      ],
      [
        "Revisit the data and design",
        "Xem lại dữ liệu và thiết kế",
        "Check when each variable is recorded, what determines entry into the sample, and what information is missing. Use a different control set only when the research question and timing justify it. If the available data identify an association but not a causal effect, state that limit explicitly.",
        "Kiểm tra thời điểm ghi nhận từng biến, điều gì quyết định một đơn vị có mặt trong mẫu và còn thiếu thông tin gì. Chỉ đổi nhóm biến kiểm soát nếu câu hỏi nghiên cứu và thời điểm ghi nhận có căn cứ. Nếu dữ liệu cho biết mối liên hệ nhưng không xác định được tác động nhân quả, hãy nêu rõ giới hạn đó.",
      ],
    ),
    theory(
      "ramsey-reset-and-mean-specification",
      "introduction",
      p(
        "Ramsey RESET: a check of the mean specification",
        "Ramsey RESET: kiểm tra đặc tả trung bình",
      ),
      reset,
      p(
        "Read what is added to the original regression, then identify the null being tested.",
        "Xem mô hình gốc được thêm biến gì, rồi xác định giả thuyết đang kiểm định.",
      ),
      [
        "Augment a specific baseline",
        "Mở rộng từ một mô hình gốc xác định",
        "A common RESET specification adds powers of the fitted values, often the square and cube, to the original regressors. The lab uses only the squared fitted values. Test whether the new term contributes explanatory power on the same rows, with the appropriate reference and covariance method.",
        "Một dạng RESET thường dùng thêm các lũy thừa của giá trị dự đoán, thường là bình phương và lập phương, vào các biến giải thích gốc. Bài thực hành chỉ thêm bình phương giá trị dự đoán. Kiểm định xem phần bổ sung có giúp giải thích Y trên cùng tập quan sát không, dùng phân phối tham chiếu và ước lượng hiệp phương sai thích hợp.",
      ],
      [
        "Rejection is evidence, not a diagnosis by name",
        "Bác bỏ là bằng chứng có vấn đề, không chỉ đích danh nguyên nhân",
        "A rejection can indicate that the chosen augmentation captures patterns left out of the mean model. It does not identify a unique missing variable, guarantee the augmented form is correct, or test causal identification directly. A failure to reject does not prove the baseline model is correct.",
        "Bác bỏ có thể cho thấy các biến thêm vào nắm được quy luật mà mô hình trung bình gốc bỏ sót. Nó không xác định duy nhất biến bị thiếu, không bảo đảm dạng mở rộng là đúng và không trực tiếp kiểm định thiết kế nhân quả. Không bác bỏ cũng không chứng minh mô hình gốc đúng.",
      ],
      [
        "Check the test's own assumptions",
        "Kiểm tra giả định của chính phép thử",
        "A textbook nested F reference relies on classical variance and sampling assumptions. If the errors may be heteroskedastic or dependent, justify an alternative covariance and testing procedure before interpreting a p-value. Compare theoretically plausible alternatives on suitable data rather than adding powers until the p-value is convenient.",
        "Phân phối F tham chiếu cổ điển cho mô hình lồng nhau dựa trên các giả định về phương sai và lấy mẫu. Nếu sai số có thể có phương sai thay đổi hoặc phụ thuộc, cần nêu căn cứ cho cách ước lượng hiệp phương sai và kiểm định khác trước khi đọc giá trị p. So các mô hình có cơ sở lý thuyết trên dữ liệu phù hợp, không thêm lũy thừa chỉ đến khi có giá trị p như ý.",
      ],
    ),
    theory(
      "normality-and-collinearity-checks",
      "introduction",
      p(
        "Normality and collinearity answer different questions",
        "Tính chuẩn và đa cộng tuyến trả lời hai câu hỏi khác nhau",
      ),
      distribution,
      p(
        "Separate exact small-sample inference from the ability to estimate a coefficient.",
        "Tách suy diễn chính xác trong mẫu nhỏ khỏi khả năng ước lượng từng hệ số.",
      ),
      [
        "Normality concerns the error distribution",
        "Tính chuẩn nói về phân phối sai số",
        "Classical exact t and F references use a normal-error assumption along with the other classical conditions. Normality is not itself required for estimating OLS coefficients or for the Gauss–Markov efficiency statement. A Q–Q plot can flag heavy tails or outliers; it does not isolate whether the issue is the distribution, a changing variance, or a misspecified mean.",
        "Phân phối t và F chính xác theo cách cổ điển dựa vào giả định sai số chuẩn cùng các điều kiện cổ điển khác. Tính chuẩn không phải điều kiện để tính hệ số OLS hay để áp dụng kết quả hiệu quả Gauss–Markov. Đồ thị Q–Q có thể báo đuôi dày hoặc ngoại lệ, nhưng không tách được vấn đề do phân phối, phương sai thay đổi hay đặc tả trung bình sai.",
      ],
      [
        "Collinearity concerns predictors",
        "Đa cộng tuyến nói về các biến giải thích",
        "Perfect collinearity makes at least one coefficient non-unique. Near collinearity can leave estimates sensitive because the data contain little independent variation. For an included predictor, the variance inflation factor 1/(1 − R²) uses the R² from regressing that predictor on the other predictors with an intercept. It does not test whether the predictor is causally valid.",
        "Đa cộng tuyến hoàn hảo làm ít nhất một hệ số không xác định duy nhất. Đa cộng tuyến gần đúng khiến kết quả có thể nhạy vì thiếu biến thiên độc lập. Với một biến giải thích đã đưa vào, hệ số phóng đại phương sai 1/(1 − R²) dùng R² từ hồi quy biến đó theo các biến giải thích còn lại và hệ số chặn. Nó không kiểm định biến đó có cơ sở để diễn giải nhân quả không.",
      ],
      [
        "Match the response to the symptom",
        "Chọn cách xử lý theo từng dấu hiệu",
        "Investigate suspicious data and the research objective first. Remove exact duplicate encodings when retaining both has no substantive purpose. For imprecise but important controls, report uncertainty rather than removing the variables mechanically. If exact small-sample inference is doubtful, explain the limitation before relying on an approximation.",
        "Trước hết kiểm tra dữ liệu đáng ngờ và mục tiêu nghiên cứu. Nếu hai cột mã hóa trùng hẳn và không cần giữ cả hai, hãy bỏ một cột. Với biến kiểm soát quan trọng nhưng hệ số kém chính xác, nên báo độ bất định, không loại biến máy móc. Nếu suy diễn chính xác trong mẫu nhỏ không đáng tin, hãy nêu giới hạn trước khi dùng xấp xỉ.",
      ],
    ),
  ],
  review: [
    check(
      "Residual spread rises with X but the residual center stays near zero. What does the plot suggest?",
      "Phần dư phân tán rộng hơn khi X tăng nhưng trung tâm vẫn gần 0. Đồ thị gợi ý điều gì?",
      "It suggests unequal variance. That by itself does not demonstrate conditional-mean bias or prove exogeneity.",
      "Đồ thị gợi ý phương sai thay đổi. Chỉ dấu hiệu đó không chứng minh trung bình có điều kiện bị lệch hay điều kiện ngoại sinh đúng.",
    ),
    check(
      "Which results can change if a report switches from conventional to HC1 covariance for the same fitted OLS model?",
      "Kết quả nào có thể thay đổi khi chuyển từ hiệp phương sai cổ điển sang HC1 mà giữ nguyên mô hình OLS đã ước lượng?",
      "Standard errors, confidence intervals and test statistics can change. The estimates, predictions and residuals do not change.",
      "Sai số chuẩn, khoảng tin cậy và thống kê kiểm định có thể đổi. Hệ số ước lượng, dự đoán và phần dư không đổi.",
    ),
    check(
      "Why do residuals summing to zero not establish that an omitted factor is unrelated to an input?",
      "Vì sao tổng phần dư bằng 0 không cho biết yếu tố bị bỏ sót có liên hệ với đầu vào hay không?",
      "The zero sum is imposed by fitting with an intercept. The omitted-factor question concerns the population disturbance and the process generating the data.",
      "Tổng bằng 0 do cách ước lượng có hệ số chặn. Câu hỏi về biến bị bỏ sót liên quan đến sai số tổng thể và quá trình tạo ra dữ liệu.",
    ),
    check(
      "RESET rejects after adding the squared fitted value. Does the result identify a specific omitted variable?",
      "RESET bác bỏ sau khi thêm bình phương giá trị dự đoán. Kết quả xác định được một biến cụ thể bị bỏ sót không?",
      "No. It shows evidence against the original specification for the tested augmentation under the reference assumptions. Other mechanisms can produce the improvement.",
      "Không. Theo giả định tham chiếu, kết quả là bằng chứng chống lại đặc tả gốc dựa trên phần bổ sung đã thử. Có thể có nhiều cơ chế tạo ra mức cải thiện đó.",
    ),
    check(
      "Is the failure of normality the same as an exact linear dependency between regressors?",
      "Vi phạm phân phối chuẩn có giống phụ thuộc tuyến tính hoàn toàn giữa các biến giải thích không?",
      "No. The former concerns inference about errors under some references. The latter prevents separately estimating some coefficients.",
      "Không. Vấn đề thứ nhất liên quan đến suy diễn dựa vào phân phối sai số. Vấn đề thứ hai khiến không thể ước lượng riêng một số hệ số.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §5.7: exercise on conventional and robust standard errors",
      open + "5.7-exercises-5.html",
    ],
    ["Hanck et al. §9.5: validity exercises", open + "9.5-exercises-9.html"],
  ],
  practiceSource: p(
    "Use the open exercises to distinguish a change in standard errors from a threat to validity. For the worked F procedure, the R RESET reference describes the same fitted-value augmentation with configurable powers.",
    "Dùng bài tập mở để phân biệt việc sai số chuẩn thay đổi với vấn đề về tính hợp lệ của mô hình. Hướng dẫn RESET của R mô tả cách thêm lũy thừa của giá trị dự đoán và cho phép chọn bậc lũy thừa.",
  ),
};

export function regressionDiagnosticsRows() {
  const { texts, review } = lessonRows(regressionDiagnostics);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Vary mean and spread separately",
          "Thay đổi riêng trung bình và độ phân tán",
        ),
        lang
          ? "Mở [mã R có chú thích tiếng Việt](/course-materials/practice/econometrics/regression-diagnostics-vi.r) trong RStudio và chạy cả tệp, không cần gói bổ sung. Hai bảng giả lập ghi phút giao hàng theo km. Trường hợp thứ nhất có trung bình tuyến tính nhưng độ phân tán tăng theo quãng đường. Trường hợp thứ hai có thành phần bình phương quanh quãng đường trung bình, còn độ phân tán của sai số tạo dữ liệu không đổi. Hàm trả hệ số, hai cách tính sai số chuẩn, độ lớn phần dư ở hai nhóm quãng đường và so sánh RESET."
          : "Open [the annotated R script](/course-materials/practice/econometrics/regression-diagnostics.r) in RStudio. No packages are needed. Both synthetic tables record delivery minutes by kilometers. The first keeps a linear mean while spreading the errors as distance rises. The second adds curvature around the mean distance while keeping the error spread in the generator constant. The function returns coefficients, two standard-error estimates, residual magnitude by distance band, and a RESET-style comparison.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Use code to compare both original tables. Then reduce the curvature from 0.25 to 0.10, keeping spread fixed at zero, and rerun the diagnostic. Which result changes, and why should the classical RESET p-value not be used as a heteroskedasticity test for the first table?",
            "Dùng mã so hai bảng ban đầu. Sau đó giảm độ cong từ 0,25 xuống 0,10, giữ tham số tăng độ phân tán bằng 0 rồi chạy lại. Kết quả nào thay đổi, và vì sao không dùng giá trị p cổ điển của RESET để kiểm định phương sai thay đổi ở bảng thứ nhất?",
          ),
          p(
            "For the spread-only table, the slope is 3. The conventional and HC1 slope standard errors are about 0.184 and 0.193, respectively. For the original curved table, the fit comparison gives F = 250.25. Run `check_fit(make_deliveries(curvature = 0.10))`; the weaker curvature gives F = 40.04. RESET checks an added mean term, not unequal variance. These deterministic tables illustrate the output, not real-world statistical evidence; the classical p-value additionally needs the appropriate error assumptions.",
            "Ở bảng chỉ đổi độ phân tán, hệ số góc bằng 3. Sai số chuẩn cổ điển và HC1 của hệ số lần lượt khoảng 0,184 và 0,193. Với bảng cong ban đầu, so độ khớp cho F = 250,25. Chạy `check_fit(make_deliveries(curvature = 0.10))`; khi độ cong yếu hơn, F = 40,04. RESET kiểm phần bổ sung vào mô hình trung bình chứ không kiểm phương sai thay đổi. Hai bảng dựng sẵn dùng để minh họa cách đọc, không phải bằng chứng thống kê ngoài thực tế; giá trị p cổ điển còn đòi hỏi các giả định thích hợp về sai số.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: regressionDiagnostics.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Regression diagnostics: concepts and sequence",
      titleVi: "Chẩn đoán hồi quy: nội dung và trình tự học",
      content: textbookMap(regressionDiagnostics, 0),
      contentVi: textbookMap(regressionDiagnostics, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "regression-diagnostics-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Separate curvature and unequal variance",
      titleVi: "Thực hành R: phân biệt đường cong và phương sai thay đổi",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
