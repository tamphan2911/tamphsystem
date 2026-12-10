import { independentPractice, readingSection } from "../reading-structure";
import { check, theory } from "../textbook-path/basic-data-statistics";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

const open = "https://www.econometrics-with-r.org/";
export const multipleRegression: TextbookSection = {
  moduleId: "econometrics-multiple",
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Wooldridge, *Introductory Econometrics*, 8e, Ch. 3. Open companion: Hanck et al. Ch. 6.",
    "Wooldridge, *Introductory Econometrics*, ấn bản 8, chương 3. Giáo trình bổ trợ mở: Hanck và cộng sự, chương 6.",
  ),
  map: p(
    "Read the population model and the meaning of holding variables fixed. Then study how the coefficient uses variation not explained by the controls. Diagnose omitted-variable bias and collinearity before comparing fit on a common estimation sample.",
    "Đọc mô hình tổng thể và tìm hiểu giữ các biến khác không đổi nghĩa là gì. Tiếp theo, xem hệ số dùng phần biến thiên chưa được các biến kiểm soát giải thích như thế nào. Học về chệch do bỏ sót biến và đa cộng tuyến trước khi so độ khớp trên cùng mẫu ước lượng.",
  ),
  concepts: [
    theory(
      "partial-slopes-and-controls",
      "introduction",
      p(
        "What a partial slope compares",
        "Hệ số hồi quy riêng phần so sánh điều gì?",
      ),
      ["Hanck et al. §6.2", open + "6.2-tmrm.html"],
      p(
        "In each coefficient interpretation, identify the changing input, fixed inputs, and outcome units.",
        "Ở mỗi cách diễn giải hệ số, xác định biến nào thay đổi, biến nào giữ nguyên và đơn vị của kết quả.",
      ),
      [
        "Several inputs in one population model",
        "Nhiều biến giải thích trong cùng mô hình tổng thể",
        "In Y = β₀ + β₁X₁ + β₂X₂ + u, each slope describes a separate contrast in the model. When E(u | X₁, X₂) = 0, the line in both predictors describes the conditional mean of Y. Comparing X₁ values one unit apart with the same X₂ changes that mean by β₁ units of Y.",
        "Trong mô hình Y = β₀ + β₁X₁ + β₂X₂ + u, mỗi hệ số góc mô tả một phép so sánh riêng. Khi E(u | X₁, X₂) = 0, biểu thức theo hai biến giải thích cho biết trung bình có điều kiện của Y. Khi X₁ chênh một đơn vị và X₂ giữ nguyên, trung bình đó chênh β₁ đơn vị Y.",
      ],
      [
        "What holding fixed does and does not mean",
        "Giữ các biến khác không đổi có nghĩa gì?",
        "Holding X₂ fixed defines the comparison. The dataset need not contain an exact matching observation at every value; the linear model summarizes the available variation across all fitted rows. If the data provide little independent variation in X₁, the estimate may be sensitive. Including X₂ does not fix an omitted factor that still varies with X₁.",
        "Giữ X₂ không đổi là cách xác định phép so sánh. Không nhất thiết mẫu phải có một quan sát khớp hoàn toàn ở từng mức; mô hình tuyến tính tổng hợp biến thiên trên các dòng dùng để ước lượng. Nếu X₁ ít biến thiên độc lập với X₂, kết quả có thể nhạy. Thêm X₂ không xử lý một yếu tố khác vẫn bị bỏ sót và thay đổi theo X₁.",
      ],
      [
        "Check the support for the comparison",
        "Kiểm tra dữ liệu có hỗ trợ phép so sánh không",
        "If shops with more staff also always open longer, the data may contain few credible comparisons of different hours at similar staffing. Interpret the partial slope within plausible combinations of hours and staffing instead of extrapolating to schedules never observed.",
        "Nếu cửa hàng đông nhân viên cũng luôn mở lâu hơn, dữ liệu có thể ít phép so sánh đáng tin giữa các thời lượng mở cửa với số nhân viên tương đương. Hãy diễn giải hệ số riêng phần trong những tổ hợp số giờ và số nhân viên hợp lý, thay vì suy rộng sang lịch làm việc chưa từng quan sát.",
      ],
    ),
    theory(
      "residualizing-a-regressor",
      "introduction",
      p(
        "Which variation identifies the partial slope?",
        "Phần biến thiên nào dùng để xác định hệ số riêng phần?",
      ),
      ["Hanck et al. §6.2", open + "6.2-tmrm.html"],
      p(
        "Compare the one-variable coefficient with the multiple-regression coefficient without changing the sample.",
        "So hệ số trong hồi quy một biến với hệ số hồi quy bội mà không thay đổi tập quan sát.",
      ),
      [
        "Partial out the controls",
        "Tách phần biến thiên gắn với biến kiểm soát",
        "First regress the input of interest on the controls and an intercept. Its residual is the part of the input not predicted by that linear adjustment. Then regress the outcome on the same controls and an intercept. The two residual series are adjustments relative to fitted models, not variables corrected for every possible difference.",
        "Trước hết, hồi quy biến ta quan tâm theo các biến kiểm soát và hệ số chặn. Phần dư là phần của biến đó chưa được quan hệ tuyến tính theo các biến kiểm soát dự đoán. Sau đó hồi quy kết quả theo đúng các biến kiểm soát và hệ số chặn. Hai dãy phần dư đã được điều chỉnh theo các mô hình vừa ước lượng, nhưng không được điều chỉnh theo mọi khác biệt có thể có.",
      ],
      [
        "Read the residual-on-residual slope",
        "Đọc hệ số khi hồi quy hai dãy phần dư",
        "Regressing the outcome residual on the input residual gives the same slope on the input as the full multiple OLS regression. This equality requires the same rows, intercept convention and controls. It explains where the slope comes from; it does not let you borrow the auxiliary regression's conventional standard errors without accounting for the full model's degrees of freedom.",
        "Hồi quy phần dư của kết quả theo phần dư của đầu vào cho hệ số góc bằng hệ số của đầu vào trong hồi quy bội đầy đủ. Kết quả này đòi hỏi dùng cùng các dòng, cùng cách đặt hệ số chặn và cùng biến kiểm soát. Nó giải thích hệ số đến từ đâu, nhưng không cho phép lấy nguyên sai số chuẩn của hồi quy phụ mà bỏ qua bậc tự do của mô hình đầy đủ.",
      ],
      [
        "Choose a common estimation sample",
        "Chọn cùng một mẫu ước lượng",
        "If a control is missing for some rows, the model with that control may use fewer observations. Fit the smaller model again on the larger model's rows before comparing slopes. Otherwise, the difference can reflect both the added control and the changed sample.",
        "Nếu một số dòng thiếu giá trị của biến kiểm soát, mô hình có biến đó có thể dùng ít dòng hơn. Trước khi so hệ số, ước lượng lại mô hình ít biến trên đúng các dòng của mô hình nhiều biến. Nếu không, chênh lệch có thể do cả biến mới lẫn thay đổi tập quan sát.",
      ],
    ),
    theory(
      "omitted-variable-bias",
      "introduction",
      p(
        "When omitting a variable biases a slope",
        "Khi nào bỏ sót biến làm hệ số bị chệch?",
      ),
      ["Hanck et al. §6.1", open + "6.1-omitted-variable-bias.html"],
      p(
        "Identify the two conditions for omitted-variable bias and how their signs combine.",
        "Xác định hai điều kiện gây chệch do bỏ sót biến và cách kết hợp dấu của chúng.",
      ),
      [
        "Two relationships are needed",
        "Cần xét hai mối liên hệ",
        "For a simple comparison with one omitted variable, think of the underlying model as Y = β₀ + β₁X + γZ + u. Leaving out Z changes the slope in the population regression of Y on X by γ times the slope of Z on X, under the maintained linear model and zero conditional mean. A variable that affects Y need not bias the X slope if it is uncorrelated with X.",
        "Với một biến bị bỏ sót, xét mô hình Y = β₀ + β₁X + γZ + u. Nếu mô hình tuyến tính và giả định trung bình sai số có điều kiện bằng 0 đúng, bỏ Z làm hệ số góc trong hồi quy tổng thể của Y theo X thay đổi bằng γ nhân với hệ số góc khi hồi quy Z theo X. Biến có ảnh hưởng đến Y chưa chắc làm hệ số của X bị chệch nếu nó không tương quan với X.",
      ],
      [
        "Track signs in context",
        "Xác định dấu theo từng mối liên hệ",
        "Suppose additional staffing raises orders at fixed opening hours, and longer-opening shops have more staff. Omitting staffing can shift the hours slope upward. If the omitted factor is negatively related to hours, the direction can reverse. With several omitted influences, inspect the evidence rather than assuming their contributions all point the same way.",
        "Giả sử thêm nhân viên làm số đơn tăng khi giữ số giờ mở cửa cố định, và cửa hàng mở lâu hơn thường có nhiều nhân viên hơn. Bỏ qua số nhân viên có thể làm hệ số số giờ cao hơn. Nếu yếu tố bị bỏ sót lại liên hệ âm với số giờ, chiều chệch có thể đảo ngược. Khi bỏ sót nhiều yếu tố, cần xem bằng chứng thay vì cho rằng chúng đều tạo chệch cùng chiều.",
      ],
      [
        "The model comparison does not identify the true effect",
        "So sánh hai mô hình chưa xác định được tác động thật",
        "A change in an estimate after adding a variable is a sensitivity result. It neither proves all remaining confounding is gone nor that including the variable was the right choice. Use the research question and the timing of the variables to decide what is appropriate to control.",
        "Hệ số thay đổi sau khi thêm biến cho thấy kết quả nhạy với cách chọn mô hình. Điều đó không chứng minh đã loại hết yếu tố gây nhiễu, cũng không chứng minh thêm biến là lựa chọn đúng. Hãy dựa vào câu hỏi nghiên cứu và thời điểm của từng biến để chọn biến kiểm soát phù hợp.",
      ],
    ),
    theory(
      "rank-and-multicollinearity",
      "introduction",
      p(
        "Perfect collinearity versus weak independent variation",
        "Đa cộng tuyến hoàn hảo và thiếu biến thiên độc lập",
      ),
      [
        "Hanck et al. §6.4",
        open + "6.4-ols-assumptions-in-multiple-regression.html",
      ],
      p(
        "Separate a parameter that cannot be estimated from one estimated with low precision.",
        "Phân biệt hệ số không thể ước lượng riêng với hệ số ước lượng được nhưng kém chính xác.",
      ),
      [
        "Exact dependence prevents separate slopes",
        "Phụ thuộc tuyến tính hoàn toàn làm mất khả năng tách hệ số",
        "If one predictor is an exact linear combination of other predictors, including the intercept, multiple coefficients can produce the same fitted outcomes. For example, including the same duration in hours and minutes does not supply two independent inputs. A fitting program may omit a redundant coefficient; that is not a zero-effect finding.",
        "Nếu một biến giải thích là tổ hợp tuyến tính chính xác của các biến khác, kể cả hệ số chặn, nhiều bộ hệ số có thể cho cùng dự đoán. Ví dụ, đưa cùng một thời lượng theo giờ và theo phút không cung cấp hai đầu vào độc lập. Phần mềm có thể bỏ một hệ số thừa; điều này không có nghĩa là hệ số đó bằng 0.",
      ],
      [
        "Near dependence reduces precision",
        "Phụ thuộc gần đúng làm giảm độ chính xác",
        "If two predictors almost move together but not exactly, the model can estimate separate slopes. However, there may be little variation left in one predictor after the other is accounted for. Coefficients can have large standard errors or change noticeably across plausible samples or specifications.",
        "Nếu hai biến gần như luôn đi cùng nhau nhưng không trùng hoàn toàn, mô hình vẫn có thể ước lượng hai hệ số riêng. Tuy vậy, sau khi tính đến biến kia, phần biến thiên còn lại có thể rất ít. Hệ số có thể có sai số chuẩn lớn hoặc thay đổi rõ khi dùng mẫu hay đặc tả hợp lý khác.",
      ],
      [
        "Fix redundancy, not unwanted results",
        "Xử lý biến thừa, không chọn biến theo kết quả mong muốn",
        "For an exact duplicate, retain one encoding and state the unit. For near dependence, report the uncertainty, look for informative new observations, or change the question to one the data can support. Do not remove substantively important controls just to make a coefficient appear more precise.",
        "Nếu hai biến trùng thông tin hoàn toàn, giữ một cách đo và ghi đơn vị. Nếu phụ thuộc gần đúng, báo độ bất định, tìm thêm quan sát có biến thiên hữu ích hoặc chuyển sang câu hỏi mà dữ liệu trả lời được. Không bỏ biến kiểm soát quan trọng chỉ để một hệ số có vẻ chính xác hơn.",
      ],
    ),
    theory(
      "common-sample-adjusted-fit",
      "introduction",
      p(
        "What ordinary and adjusted R-squared compare",
        "R bình phương và R bình phương hiệu chỉnh so sánh điều gì?",
      ),
      ["Hanck et al. §6.3", open + "6.3-mofimr.html"],
      p(
        "Check why ordinary fit cannot fall on an unchanged sample when a predictor is added, while adjusted fit can.",
        "Xem vì sao thêm biến trên cùng mẫu không làm R bình phương giảm, nhưng có thể làm R bình phương hiệu chỉnh giảm.",
      ),
      [
        "Adding a predictor enlarges the candidate model",
        "Thêm biến mở rộng tập mô hình có thể ước lượng",
        "For nested OLS models on identical rows and with the same outcome and intercept convention, the larger model can always reproduce the smaller one by setting the new coefficient to zero. Its residual sum of squares cannot increase. Ordinary R-squared therefore cannot decrease, even if the extra variable adds little value.",
        "Với hai mô hình OLS lồng nhau, nếu dùng cùng các dòng, cùng biến kết quả và cùng cách đặt hệ số chặn, mô hình nhiều biến luôn có thể tạo lại mô hình ít biến bằng cách đặt hệ số mới bằng 0. Tổng bình phương phần dư không thể tăng. Vì vậy R bình phương không thể giảm, kể cả khi biến mới không giúp ích nhiều.",
      ],
      [
        "Adjusted fit charges for added regressors",
        "R bình phương hiệu chỉnh tính đến số biến",
        "Adjusted R-squared uses residual sum of squares per residual degree of freedom. With n rows and k predictors plus an intercept, the residual divisor is n − k − 1. If a small improvement does not compensate for losing a degree of freedom, adjusted R-squared falls. It is not itself an out-of-sample score.",
        "R bình phương hiệu chỉnh xét tổng bình phương phần dư trên mỗi bậc tự do còn lại. Với n dòng, k biến giải thích và hệ số chặn, mẫu số này là n − k − 1. Nếu phần cải thiện nhỏ không bù được một bậc tự do bị mất, R bình phương hiệu chỉnh giảm. Đây không phải thước đo dự đoán trên dữ liệu ngoài mẫu.",
      ],
      [
        "Do not compare different denominators",
        "Không so khi các mẫu số không tương đương",
        "Changing the rows or outcome transformation can change the baseline total variation. Fit both models on the same outcome and estimation sample to isolate the model change. For prediction, then evaluate both on an appropriately held-out sample; for explanation, justify the variables with the research question.",
        "Đổi các dòng hoặc đổi dạng biến kết quả có thể làm thay đổi tổng biến thiên dùng làm mốc. Ước lượng cả hai mô hình với cùng biến kết quả và cùng mẫu để tách ảnh hưởng của việc đổi mô hình. Nếu cần dự đoán, đánh giá tiếp trên tập dữ liệu để riêng phù hợp. Nếu cần giải thích, dùng câu hỏi nghiên cứu để biện minh cho cách chọn biến.",
      ],
    ),
  ],
  review: [
    check(
      "A fitted slope on years of experience is 2.5 while education is included. What changes in the model's comparison?",
      "Hệ số ước lượng của số năm kinh nghiệm là 2,5 và mô hình có biến học vấn. Trong phép so sánh của mô hình, đại lượng nào thay đổi?",
      "Experience differs by one year while education stays fixed; the fitted outcome differs by 2.5 outcome units. This is not automatically a causal wage effect.",
      "Kinh nghiệm chênh một năm, còn học vấn giữ nguyên; kết quả dự đoán chênh 2,5 đơn vị. Không mặc nhiên coi đó là tác động nhân quả đến lương.",
    ),
    check(
      "An input's residual is almost zero after adjusting for other regressors. Why does that matter?",
      "Phần dư của một biến đầu vào gần bằng 0 sau khi điều chỉnh theo các biến giải thích khác. Điều này quan trọng ở đâu?",
      "Little independent variation remains to determine the partial slope. It may be estimable but imprecise; an exactly zero residual vector would prevent separate estimation.",
      "Còn rất ít biến thiên độc lập để xác định hệ số riêng phần. Hệ số vẫn có thể ước lượng được nhưng kém chính xác; nếu mọi phần dư đúng bằng 0 thì không thể tách hệ số.",
    ),
    check(
      "A variable that raises the outcome is more common at low values of X. What sign is its contribution to omitted-variable bias in a two-predictor linear model?",
      "Một biến làm Y tăng nhưng phổ biến hơn khi X thấp. Trong mô hình tuyến tính hai biến giải thích, việc bỏ biến đó góp phần gây chệch theo chiều nào?",
      "Negative: its own slope with respect to Y is positive, but its association with X is negative.",
      "Theo chiều âm: hệ số của biến đó đối với Y dương, nhưng mối liên hệ giữa biến đó với X âm.",
    ),
    check(
      "The model includes full distance in meters and the same distance in kilometers for every row. Should both coefficients be interpreted?",
      "Mô hình có cả quãng đường theo mét lẫn chính quãng đường đó theo ki-lô-mét ở mọi dòng. Có nên diễn giải cả hai hệ số không?",
      "No. The two columns are exact multiples. Fitted values can exist but the model cannot estimate two separate slopes; use one scale.",
      "Không. Hai cột là bội số chính xác của nhau. Mô hình vẫn có thể cho giá trị dự đoán nhưng không tách được hai hệ số; hãy giữ một đơn vị.",
    ),
    check(
      "Why might ordinary R-squared rise and adjusted R-squared fall after adding a variable on identical data?",
      "Vì sao thêm một biến trên cùng dữ liệu có thể làm R bình phương tăng, còn R bình phương hiệu chỉnh lại giảm?",
      "The larger model reduces residual squares, but the reduction may be too small to offset the lost residual degree of freedom.",
      "Mô hình nhiều biến làm giảm tổng bình phương phần dư, nhưng mức giảm có thể không đủ bù cho bậc tự do còn lại bị mất.",
    ),
  ],
  reviewLinks: [
    [
      "Hanck et al. §6.6: multiple-regression exercises",
      open + "6.6-exercises-6.html",
    ],
  ],
  practiceSource: p(
    "Start with the companion's exercises on reading coefficients and comparing adjusted R-squared on common data. Use the original LMS questions above to check assumptions before running additional models.",
    "Bắt đầu từ các bài trong giáo trình bổ trợ về cách đọc hệ số và so R bình phương hiệu chỉnh trên cùng dữ liệu. Dùng các câu hỏi LMS ở trên để kiểm lại giả định trước khi chạy thêm mô hình.",
  ),
};

export function multipleRegressionRows() {
  const { texts, review } = lessonRows(multipleRegression);
  const lab = (lang: 0 | 1) =>
    [
      readingSection(
        p(
          "Fit both models on the same rows",
          "Ước lượng hai mô hình trên cùng các dòng",
        ),
        lang
          ? "Mở [mã R tiếng Việt](/course-materials/practice/econometrics/multiple-ols-vi.r) trong RStudio và chạy cả tệp. Mỗi dòng là số giờ mở cửa, số nhân viên và số đơn trong một ngày của một cửa hàng giả lập. Báo cáo liệt kê mã dùng được và mã bị loại. I thiếu số nhân viên nên cả hai mô hình chỉ dùng A–H. Hệ số số giờ là 6 đơn/giờ ở mô hình đơn và 2 đơn/giờ khi giữ số nhân viên không đổi."
          : "Open [the R script](/course-materials/practice/econometrics/multiple-ols.r) in RStudio and run the full file. Each row records opening hours, staff count, and daily orders for one fictional shop. The report lists included and excluded IDs. Shop I lacks a staff count, so both models use only shops A–H. The hours slope is 6 orders/hour in the simple model and 2 orders/hour at fixed staffing.",
        lang,
      ),
      independentPractice(
        [
          p(
            "Suppose a source check confirms four staff at shop I. Update only that value in a copy, then rerun. Report which estimate changed, and use code to compare ordinary and adjusted R-squared on the new common sample. Finally replace staff with a duplicate of hours in a second copy and explain the failure.",
            "Giả sử kiểm tra nguồn xác nhận cửa hàng I có bốn nhân viên. Chỉ sửa giá trị đó trong một bản sao rồi chạy lại. Báo hệ số nào thay đổi và dùng mã để so R bình phương với R bình phương hiệu chỉnh trên mẫu chung mới. Sau đó, ở bản sao thứ hai, đặt cột số nhân viên bằng chính cột số giờ và giải thích vì sao hàm báo lỗi.",
          ),
          p(
            "Run `updated <- shops; updated$staff[9] <- 4; compare_models(updated)`. All nine shops enter both fits. The simple hours slope is about 7.14 orders/hour and the adjusted hours slope is about 6.87 orders/hour. On these same nine rows, adding staff slightly raises R-squared (0.9120 to 0.9125) but lowers adjusted R-squared (0.8994 to 0.8833). Compared with the earlier eight-row fit, the slope change is not the effect of an intervention; the sample changed. With `updated$staff <- updated$hours`, the two columns are identical, so the model cannot estimate separate slopes.",
            "Chạy `updated <- shops; updated$staff[9] <- 4; compare_models(updated)`. Cả hai mô hình dùng đủ chín cửa hàng. Hệ số số giờ trong hồi quy đơn khoảng 7,14 đơn/giờ, còn hệ số khi giữ nguyên số nhân viên khoảng 6,87 đơn/giờ. Trên đúng chín dòng này, thêm số nhân viên làm R bình phương tăng nhẹ (0,9120 lên 0,9125) nhưng R bình phương hiệu chỉnh giảm (0,8994 xuống 0,8833). So với kết quả trên tám dòng, hệ số đổi do tập quan sát thay đổi, không phải do can thiệp. Nếu gán `updated$staff <- updated$hours`, hai cột giống nhau nên mô hình không thể tách hai hệ số.",
          ),
        ],
        lang,
      ),
    ].join("\n\n");
  return {
    introduction: {
      key: multipleRegression.introKey,
      type: "LESSON_INTRODUCTION" as const,
      title: "Multiple regression: concepts and sequence",
      titleVi: "Hồi quy bội: nội dung và trình tự học",
      content: textbookMap(multipleRegression, 0),
      contentVi: textbookMap(multipleRegression, 1),
      estimatedMinutes: 5,
    },
    readings: texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    lab: {
      key: "multiple-regression-r-lab",
      type: "LESSON_WORKSHOP" as const,
      title: "R lab: Compare models on the same sample",
      titleVi: "Thực hành R: so sánh mô hình trên cùng mẫu",
      content: lab(0),
      contentVi: lab(1),
      estimatedMinutes: 24,
    },
    practice: { ...review, type: "LESSON_EXPLORATION" as const },
  };
}
