import { p, type Concept } from "../textbook-path/model";
import { concept } from "./chapter-tools";

export const regressionConcepts: readonly Concept[] = [
  concept(
    "fitted-values-and-residuals",
    p("Fitted values and residuals", "Giá trị ước tính và phần dư"),
    342,
    "§§8.1.1–8.1.3: Fitting a line and residuals",
    p(
      "Trace a prediction vertically from an observed predictor, and compare the fitted and actual responses.",
      "Từ một giá trị của biến giải thích, tìm dự đoán trên đường thẳng rồi so với kết quả thực tế.",
    ),
    [
      p(
        "Decide what to predict from what",
        "Xác định dự đoán đại lượng nào từ đại lượng nào",
      ),
      p(
        "Simple linear regression uses one predictor x to describe the expected response y as a straight line. In a scatterplot put x on the horizontal axis and y on the vertical axis. The fitted equation ŷ = b₀ + b₁x gives the predicted average response at x, not an exact outcome for a new individual. Reversing the axes fits a different prediction problem.",
        "Hồi quy tuyến tính đơn dùng một biến giải thích x để mô tả giá trị trung bình của biến kết quả y theo một đường thẳng. Trên biểu đồ phân tán, đặt x ở trục ngang và y ở trục dọc. Phương trình ŷ = b₀ + b₁x cho giá trị trung bình dự đoán tại x, không cho kết quả chính xác của một cá thể mới. Đổi hai trục là đổi bài toán dự đoán.",
      ),
    ],
    [
      p(
        "Read the sign and size of a residual",
        "Đọc dấu và độ lớn của phần dư",
      ),
      p(
        "A residual is the observed response minus its fitted value: e = y − ŷ. It is a vertical difference measured in the response units. A positive residual means the model predicted too low for this observation; a negative residual means it predicted too high. Plot residuals against x or fitted values to check for a curve, changing spread, or unusual points that the original plot can conceal.",
        "Phần dư bằng kết quả quan sát trừ giá trị ước tính: e = y − ŷ. Đây là chênh lệch theo phương dọc, có cùng đơn vị với biến kết quả. Phần dư dương nghĩa là mô hình dự đoán thấp hơn thực tế ở quan sát này; phần dư âm nghĩa là dự đoán cao hơn. Vẽ phần dư theo x hoặc giá trị ước tính để tìm xu hướng cong, độ phân tán thay đổi hay điểm bất thường khó thấy trên biểu đồ ban đầu.",
      ),
    ],
  ),
  concept(
    "correlation-and-its-limits",
    p(
      "Correlation: direction, strength, and limits",
      "Tương quan: chiều, độ mạnh và giới hạn",
    ),
    348,
    "§8.1.4: Linear relationships and correlation",
    p(
      "Compare a scatterplot's overall shape to the single number used to summarize its linear pattern.",
      "So sánh hình dạng tổng thể của biểu đồ phân tán với một con số tóm tắt xu hướng tuyến tính.",
    ),
    [
      p(
        "Correlation measures linear alignment",
        "Hệ số tương quan đo mức độ liên hệ tuyến tính",
      ),
      p(
        "Pearson's correlation r ranges from −1 to 1 when both variables vary. Its sign gives the direction of linear association; larger absolute values mean closer alignment to a nonhorizontal straight line. It has no units and is unchanged by swapping x and y or converting either variable by a positive linear change of units. That symmetry makes correlation different from a slope or a prediction rule.",
        "Hệ số tương quan Pearson r nằm từ −1 đến 1 khi cả hai biến đều có biến thiên. Dấu của r cho biết chiều liên hệ tuyến tính; trị tuyệt đối càng lớn thì các điểm càng bám sát một đường thẳng không nằm ngang. Hệ số không có đơn vị và không đổi khi hoán đổi x, y hoặc đổi đơn vị theo một phép biến đổi tuyến tính có hệ số dương. Tính đối xứng đó khác với độ dốc hay quy tắc dự đoán.",
      ),
    ],
    [
      p(
        "A correlation is not a complete diagnosis",
        "Chỉ nhìn tương quan là chưa đủ",
      ),
      p(
        "A U-shaped pattern can show a strong relationship but have near-zero r. A single distant case or the mixing of groups can substantially change r. Look at the scatterplot and the data collection design before interpreting it. Neither a large correlation nor a small slope p-value proves causation.",
        "Quan hệ hình chữ U có thể rất rõ dù r gần 0. Một quan sát nằm xa hoặc việc gộp các nhóm có thể làm r thay đổi mạnh. Hãy xem biểu đồ phân tán và thiết kế thu thập dữ liệu trước khi diễn giải. Cả tương quan lớn lẫn giá trị p nhỏ của độ dốc đều không chứng minh nhân quả.",
      ),
    ],
  ),
  concept(
    "least-squares-fit-and-diagnostics",
    p(
      "Least squares and checks for a straight-line model",
      "Bình phương tối thiểu và kiểm tra mô hình đường thẳng",
    ),
    355,
    "§§8.2.1–8.2.4: Least squares and alignment",
    p(
      "Follow what least squares minimizes, then see why a fitted line still needs a residual plot.",
      "Xem phương pháp bình phương tối thiểu tối ưu đại lượng nào, rồi giải thích vì sao vẫn cần đồ thị phần dư.",
    ),
    [
      p(
        "Use a well-defined fitting criterion",
        "Dùng tiêu chí ước lượng rõ ràng",
      ),
      p(
        "The least-squares line minimizes the sum of squared vertical residuals, SSE = Σ(y − ŷ)². Squaring prevents positive and negative errors from canceling and puts more weight on large errors. For a nonconstant predictor, b₁ = Σ[(x − x̄)(y − ȳ)] / Σ(x − x̄)² and b₀ = ȳ − b₁x̄. The fitted line with an intercept passes through (x̄, ȳ). An intercept need not be meaningful at x = 0 for the algebra to work.",
        "Đường bình phương tối thiểu làm nhỏ nhất tổng bình phương phần dư theo phương dọc, SSE = Σ(y − ŷ)². Bình phương tránh triệt tiêu giữa sai số dương và âm, đồng thời đặt trọng số lớn hơn lên sai số lớn. Khi x không cố định, b₁ = Σ[(x − x̄)(y − ȳ)] / Σ(x − x̄)² và b₀ = ȳ − b₁x̄. Đường có hệ số chặn đi qua điểm (x̄, ȳ). Công thức vẫn dùng được dù x = 0 không có ý nghĩa trong thực tế.",
      ),
    ],
    [
      p(
        "Check what the fit leaves behind",
        "Kiểm tra những gì đường thẳng chưa giải thích",
      ),
      p(
        "A residual plot without obvious structure is consistent with a straight mean line but does not prove the model is true. A curve suggests the mean relationship needs another form; a funnel suggests that residual variability changes with x. Check observations for time order or repeated units to assess independence. Least squares can compute a line even if standard inference and prediction assumptions fail.",
        "Đồ thị phần dư không có dạng rõ rệt phù hợp với mô hình trung bình tuyến tính, nhưng không chứng minh mô hình đúng. Dạng cong gợi ý cần cách mô tả khác cho quan hệ trung bình; dạng phễu gợi ý độ phân tán thay đổi theo x. Kiểm tra thứ tự thời gian hay việc đo trùng đơn vị để đánh giá tính độc lập. Vẫn tính được đường bình phương tối thiểu dù giả định dùng cho suy luận hoặc dự đoán không thỏa.",
      ),
    ],
  ),
  concept(
    "slope-intercept-extrapolation-and-fit",
    p(
      "Interpret coefficients, extrapolation, and R²",
      "Diễn giải hệ số, ngoại suy và R²",
    ),
    360,
    "§§8.2.5–8.2.7: Coefficients, extrapolation and fit",
    p(
      "Use the original variables and units when explaining the slope. Identify whether a proposed prediction stays within the observed range.",
      "Khi giải thích độ dốc, nêu đúng biến và đơn vị. Xác định dự đoán đang xét có nằm trong miền đã quan sát không.",
    ),
    [
      p(
        "Use the correct units and avoid extrapolation",
        "Dùng đúng đơn vị và tránh ngoại suy tùy tiện",
      ),
      p(
        "For one additional unit of x, the fitted mean of y changes by b₁ units of y. A negative slope predicts a reduction, not necessarily a causal effect. The intercept b₀ is the fitted mean at x = 0; do not give it a physical interpretation if zero is impossible or outside the data range. Predictions outside the observed range are extrapolations: relationships can change even if the fitted line was useful inside the range.",
        "Khi x tăng một đơn vị, trung bình dự đoán của y thay đổi b₁ đơn vị của y. Độ dốc âm dự đoán mức giảm, không nhất thiết là tác động nhân quả. Hệ số chặn b₀ là trung bình dự đoán tại x = 0; không diễn giải theo nghĩa thực tế nếu 0 không thể xuất hiện hoặc nằm ngoài miền dữ liệu. Dự đoán ngoài miền quan sát là ngoại suy: quan hệ có thể đổi ngay cả khi đường thẳng hữu ích trong miền đã quan sát.",
      ),
    ],
    [
      p(
        "R² describes in-sample fit, not a guarantee",
        "R² mô tả mức độ phù hợp trong mẫu, không phải bảo đảm",
      ),
      p(
        "For ordinary least squares with an intercept, R² = 1 − SSE/SST, where SST is the sum of squared deviations of y from its mean. This compares the fitted line with predicting the mean for everyone. With one numerical predictor and an intercept, R² = r², so it does not retain the direction. R² = 0.80 means the line accounts for 80% of the observed sum of squares relative to the mean-only reference. It is not 80% prediction accuracy, does not validate assumptions, and does not measure cause.",
        "Với bình phương tối thiểu có hệ số chặn, R² = 1 − SSE/SST, trong đó SST là tổng bình phương độ lệch của y so với trung bình. Chỉ số so đường ước lượng với cách dự đoán bằng một trung bình chung. Với một biến giải thích định lượng và có hệ số chặn, R² = r² nên không giữ dấu của xu hướng. R² = 0,80 nghĩa là đường thẳng giải thích 80% tổng bình phương biến thiên quan sát được so với mô hình chỉ dùng trung bình. Đó không phải độ chính xác dự đoán 80%, không xác nhận các giả định và không đo nhân quả.",
      ),
    ],
  ),
  concept(
    "binary-predictors-and-reference-group",
    p(
      "A two-level predictor and its reference group",
      "Biến giải thích có hai nhóm và nhóm tham chiếu",
    ),
    362,
    "§8.2.8: Categorical predictors with two levels",
    p(
      "Read the intercept and slope by substituting 0 and 1, then reverse the coding to check what changes.",
      "Thay lần lượt 0 và 1 để đọc hệ số chặn và hệ số góc, rồi đổi mã để xem đại lượng nào thay đổi.",
    ),
    [
      p(
        "Translate the codes back to groups",
        "Diễn giải mã theo nhóm tương ứng",
      ),
      p(
        "For a numerical response and one binary predictor, use D = 0 for the reference group and D = 1 for the comparison group. In ŷ = b₀ + b₁D, the two fitted group means are b₀ and b₀ + b₁. With just this predictor, b₀ is the sample mean in group 0 and b₁ equals the mean in group 1 minus the mean in group 0. The binary variable is the predictor, not the outcome.",
        "Với biến kết quả định lượng và một biến giải thích nhị phân, gán D = 0 cho nhóm tham chiếu và D = 1 cho nhóm so sánh. Trong ŷ = b₀ + b₁D, hai trung bình ước tính là b₀ và b₀ + b₁. Nếu chỉ có biến giải thích này, b₀ là trung bình mẫu của nhóm 0, còn b₁ bằng trung bình nhóm 1 trừ trung bình nhóm 0. Biến nhị phân là biến giải thích, không phải biến kết quả.",
      ),
    ],
    [
      p(
        "Changing the coding does not change predictions",
        "Đổi cách mã hóa không làm đổi dự đoán",
      ),
      p(
        "If the two groups are switched, the intercept becomes the old comparison-group mean and the coefficient changes sign. Each group's fitted mean remains the same. In observational data the gap is descriptive: it can reflect group differences besides the category label. Check spreads before using the usual common-variance regression standard error for this contrast.",
        "Nếu đổi mã hai nhóm, hệ số chặn trở thành trung bình của nhóm so sánh cũ và hệ số của D đổi dấu. Giá trị ước tính cho từng nhóm vẫn giữ nguyên. Với dữ liệu quan sát, chênh lệch chỉ có ý nghĩa mô tả và có thể phản ánh các khác biệt khác ngoài nhãn nhóm. Hãy xem độ phân tán trước khi dùng sai số chuẩn hồi quy thông thường có giả định phương sai chung.",
      ),
    ],
  ),
  concept(
    "residual-outliers-leverage-and-influence",
    p(
      "Residual outliers, leverage, and influence",
      "Phần dư ngoại lai, đòn bẩy và mức ảnh hưởng",
    ),
    367,
    "§8.3: Types of outliers in regression",
    p(
      "Compare a vertical outlier and a point with an unusual predictor value. Observe how the line changes on refitting.",
      "So sánh điểm lệch nhiều theo phương dọc với điểm có giá trị biến giải thích khác thường. Xem đường thẳng đổi ra sao khi ước lượng lại.",
    ),
    [
      p("Three different types of evidence", "Ba loại dấu hiệu khác nhau"),
      p(
        "A large residual describes vertical disagreement with the fitted line. High leverage means the predictor value is unusually far from the predictor center; it gives that point more potential to pull the line. An influential point is one whose inclusion materially changes the coefficients or fitted values. High leverage is a warning, not proof of influence. A distant point near the old trend can barely move the line.",
        "Phần dư lớn cho thấy điểm lệch nhiều theo phương dọc so với đường ước lượng. Đòn bẩy cao nghĩa là giá trị biến giải thích nằm xa tâm của các giá trị x; điểm đó có khả năng kéo đường hồi quy nhiều hơn. Một điểm có ảnh hưởng lớn là điểm mà việc giữ hay bỏ nó làm thay đổi đáng kể hệ số hoặc giá trị ước tính. Đòn bẩy cao là dấu hiệu cần kiểm tra, chưa chứng minh ảnh hưởng lớn. Điểm nằm xa nhưng gần xu hướng cũ có thể hầu như không làm đường thẳng đổi.",
      ),
    ],
    [
      p("Investigate before deleting", "Tìm hiểu trước khi loại điểm"),
      p(
        "Identify the observation, check the original measurement and determine whether it belongs to the target population. Compare fits with and without the point as a sensitivity check, not as permission to choose the result you prefer. Keep valid in-scope cases in the main analysis unless there is a defensible reason not to; report material changes and what more data would resolve.",
        "Xác định quan sát, đối chiếu phép đo gốc và xem nó có thuộc tổng thể đích không. So kết quả có và không có điểm đó để xem mô hình nhạy đến đâu, không phải để chọn kết quả mình thích. Giữ quan sát hợp lệ và đúng phạm vi trong phân tích chính nếu không có căn cứ loại. Báo thay đổi đáng kể và cho biết cần thêm dữ liệu gì để làm rõ.",
      ),
    ],
  ),
  {
    ...concept(
      "slope-inference-and-prediction-uncertainty",
      p(
        "Inference for a slope and uncertainty of a prediction",
        "Suy luận cho độ dốc và độ bất định của dự đoán",
      ),
      370,
      "§8.4: Regression inference",
      p(
        "Use the textbook for slope inference and its online supplement for the difference between a mean interval and a prediction interval.",
        "Đọc giáo trình về suy luận cho độ dốc và phần bổ sung trực tuyến về sự khác nhau giữa khoảng cho trung bình và khoảng dự đoán.",
      ),
      [
        p(
          "The coefficient table answers a slope question",
          "Bảng hệ số trả lời câu hỏi về độ dốc",
        ),
        p(
          "For a model with one predictor and an intercept, the usual two-sided test of H₀: β₁ = 0 uses t = b₁/SE(b₁) with n − 2 degrees of freedom. A confidence interval is b₁ ± t* × SE(b₁). When the model is suitable, these summarize evidence of a linear association in the population; neither a significant test nor a narrow interval establishes causation. To trust the usual standard error, check the linear mean, independence of the model errors, and roughly constant error spread. Normal errors give the exact t reference under the model; with small samples, check for serious departures.",
          "Với mô hình có một biến giải thích và hệ số chặn, kiểm định hai phía thông thường cho H₀: β₁ = 0 dùng t = b₁/SE(b₁) với n − 2 bậc tự do. Khoảng tin cậy là b₁ ± t* × SE(b₁). Nếu mô hình phù hợp, các kết quả này tóm tắt bằng chứng về liên hệ tuyến tính trong tổng thể, không chứng minh nhân quả. Để dùng sai số chuẩn thông thường, cần kiểm tra quan hệ trung bình tuyến tính, tính độc lập của sai số mô hình và độ phân tán sai số gần như không đổi. Nếu sai số mô hình có phân phối chuẩn thì dùng được phân phối t chính xác; với mẫu nhỏ, cần kiểm tra xem giả định này có bị vi phạm nghiêm trọng không.",
        ),
      ],
      [
        p(
          "There are two different interval questions at the same x",
          "Tại cùng một x có hai câu hỏi về khoảng",
        ),
        p(
          "At a specified x, an interval for the mean response reflects uncertainty in the location of the fitted line. A prediction interval for one future independent observation also allows for its deviation around that mean, so it is wider at the same x and confidence level. For the usual simple linear model let h = 1/n + (x − x̄)²/Σ(xᵢ − x̄)² and let s be residual SD. The two standard errors are s√h and s√(1 + h), respectively. Both grow as x moves away from the center; a formula cannot rescue unsupported extrapolation.",
          "Tại một x cho trước, khoảng tin cậy cho đáp ứng trung bình phản ánh độ bất định về vị trí của đường ước lượng. Khoảng dự đoán cho một quan sát mới độc lập còn tính cả dao động riêng quanh trung bình đó, nên rộng hơn nếu dùng cùng x và cùng mức tin cậy. Với mô hình tuyến tính đơn thông thường, đặt h = 1/n + (x − x̄)²/Σ(xᵢ − x̄)² và s là độ lệch chuẩn phần dư. Hai sai số chuẩn lần lượt là s√h và s√(1 + h). Cả hai tăng khi x xa tâm; có công thức không có nghĩa ngoại suy đã có căn cứ.",
        ),
      ],
    ),
    companion: {
      passage: [
        "OpenIntro supplement: prediction and mean response intervals",
        "https://www.openintro.org/go/?id=stat_more_inference_for_linear_regression#page=4",
      ],
      focus: p(
        "On pp. 4–7, trace the variance added for a new response and compare the two types of bands.",
        "Ở tr. 4–7, xem phần phương sai cộng thêm cho một kết quả mới rồi so hai loại dải.",
      ),
    },
  },
];
