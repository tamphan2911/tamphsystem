import { conceptOpening as lesson, source, term as t } from "./notes";

const ref = (chapter: string) =>
  source(
    `Hanck et al., Introduction to Econometrics with R, ${chapter}`,
    "https://www.econometrics-with-r.org/",
  );
export const econometricsOneOpenings = {
  review: lesson(
    t(
      "Economic questions, observations, and estimands",
      "Câu hỏi kinh tế, quan sát và đại lượng đích",
    ),
    t(
      "Define the target and unit before reading a regression result.",
      "Xác định đại lượng đích và đơn vị trước khi đọc kết quả hồi quy.",
    ),
    [
      [
        t("Estimand and estimate", "Đại lượng đích và giá trị ước lượng"),
        t(
          "The estimand is the population quantity a question asks for, such as a mean difference or the effect of a policy under a particular comparison. An estimate is a result from the sample and chosen method. Similar-sounding questions can have different targets: predicting tomorrow's sales is not estimating what sales would have been without a promotion.",
          "Đại lượng đích là đại lượng quần thể mà câu hỏi muốn biết, chẳng hạn chênh lệch trung bình hay tác động chính sách dưới một phép so cụ thể. Giá trị ước lượng là kết quả từ mẫu và phương pháp. Hai câu hỏi nghe gần giống có thể có đích khác nhau: dự báo doanh thu ngày mai khác với hỏi doanh thu sẽ là bao nhiêu nếu không khuyến mãi.",
        ),
        t(
          "Target first, estimator second.",
          "Xác định đích trước, chọn phương pháp sau.",
        ),
      ],
      [
        t("Observation structure", "Cấu trúc quan sát"),
        t(
          "Cross sections compare units at one point or period. Time series follow one aggregate or unit in chronological order. A panel follows the same units through multiple dates; different people sampled each year are repeated cross sections instead. Identify the row key and dependence before interpreting sample size or uncertainty.",
          "Dữ liệu chéo so nhiều đơn vị trong một kỳ. Chuỗi thời gian theo một đơn vị hay đại lượng tổng hợp qua các mốc. Dữ liệu bảng theo cùng các đơn vị qua nhiều kỳ; lấy người khác nhau mỗi năm là mẫu chéo lặp lại. Hãy xác định khóa của từng dòng và quan hệ phụ thuộc trước khi diễn giải cỡ mẫu hoặc độ bất định.",
        ),
        t(
          "State the unit, period, and repeated identifiers.",
          "Nêu đơn vị, kỳ và mã nào lặp lại.",
        ),
      ],
    ],
    t(
      "Four years of records from the same 50 stores are a panel, not 200 independent stores. A new survey of 50 different stores each year is a repeated cross section.",
      "Số liệu bốn năm của cùng 50 cửa hàng là dữ liệu bảng, không phải 200 cửa hàng độc lập. Mỗi năm khảo sát 50 cửa hàng khác lại là dữ liệu chéo lặp lại.",
    ),
    [
      t(
        "Does a predictive relationship tell what would happen if we intervened?",
        "Quan hệ dùng để dự báo có cho biết kết quả sẽ đổi ra sao nếu can thiệp không?",
      ),
      t(
        "Not by itself. A causal estimand requires a credible counterfactual comparison.",
        "Không tự nó. Đại lượng nhân quả cần phép so phản thực đáng tin cậy.",
      ),
    ],
    t(
      "Set the target, identify the data structure, and review spread and association before regression.",
      "Đặt đích, xác định cấu trúc dữ liệu, rồi ôn phân tán và liên hệ trước khi hồi quy.",
    ),
    ref("Chapters 2–3"),
  ),
  ols: lesson(
    t(
      "Simple OLS: population slope, fitted line, and residuals",
      "OLS đơn: hệ số quần thể, đường khớp và phần dư",
    ),
    t(
      "Explain what least squares fits and why fitting does not establish causality.",
      "Giải thích OLS khớp cái gì và vì sao khớp tốt chưa chứng minh nhân quả.",
    ),
    [
      [
        t("Population model", "Mô hình quần thể"),
        t(
          "In a straight-line model, the intercept sets the predicted outcome at zero and the slope describes how the linear part changes when the regressor rises one unit. The disturbance collects influences not represented by the line. A causal reading requires that relevant omitted influences are not systematically associated with the regressor, along with a credible design or argument for that condition.",
          "Trong mô hình tuyến tính, hệ số chặn cho dự báo tại biến giải thích bằng 0, còn hệ số góc cho phần tuyến tính đổi khi biến giải thích tăng một đơn vị. Sai số tổng hợp ảnh hưởng chưa được biểu diễn trên đường. Muốn diễn giải nhân quả cần lập luận đáng tin rằng các ảnh hưởng bỏ sót liên quan không biến động có hệ thống cùng biến giải thích.",
        ),
        t(
          "An assumption about the population, not a feature of the plot.",
          "Là giả định về quần thể, không phải đặc điểm của đồ thị.",
        ),
      ],
      [
        t("Fitted line and residual", "Đường khớp và phần dư"),
        t(
          "OLS chooses coefficients to minimize squared vertical residuals. A residual is observed outcome minus fitted outcome, distinct from the unobserved population disturbance. R-squared summarizes the fraction of in-sample variation accounted for by the fitted line when a constant is included. It does not prove that the design identifies a causal effect or yields useful out-of-sample predictions.",
          "OLS chọn hệ số để tổng bình phương phần dư theo chiều dọc nhỏ nhất. Phần dư là quan sát trừ giá trị khớp, khác với sai số quần thể không quan sát được. Khi có hệ số chặn, R bình phương tóm tắt tỷ lệ biến động trong mẫu được đường khớp giải thích. Nó không chứng minh thiết kế xác định tác động nhân quả hay dự báo tốt ngoài mẫu.",
        ),
        t(
          "Use residuals to diagnose fit, not prove exogeneity.",
          "Dùng phần dư để xem mức khớp, không để chứng minh ngoại sinh.",
        ),
      ],
    ],
    t(
      "With fitted wages 10 + 2x for experience x in years, at x = 3 the fitted wage is 16. If the observed wage is 13, the residual is −3. It does not say the worker lost 3 because of experience.",
      "Với lương khớp 10 + 2x, x là số năm kinh nghiệm, tại x = 3 lương khớp là 16. Nếu lương quan sát là 13, phần dư bằng −3. Điều đó không nói kinh nghiệm làm người lao động mất 3.",
    ),
    [
      t(
        "Can adding a strong proxy for prior ability change the slope even if the simple fit was very good?",
        "Thêm biến đại diện tốt cho năng lực ban đầu có thể làm hệ số đổi dù mô hình đơn khớp rất tốt không?",
      ),
      t(
        "Yes. Ability can be associated with both experience and wages; fit alone does not rule out omitted-variable bias.",
        "Có. Năng lực có thể liên quan đến cả kinh nghiệm và lương; độ khớp không loại được chệch do bỏ biến.",
      ),
    ],
    t(
      "Define the population model, fit the line, then inspect residuals and fit measures.",
      "Định nghĩa mô hình quần thể, khớp đường rồi xem phần dư và mức khớp.",
    ),
    ref("Chapters 4–5"),
  ),
  multiple: lesson(
    t(
      "Multiple regression and partial comparisons",
      "Hồi quy bội và phép so riêng phần",
    ),
    t(
      "Interpret a coefficient conditional on controls and explain when omission biases it.",
      "Đọc hệ số có điều kiện theo biến kiểm soát và giải thích khi nào bỏ biến gây chệch.",
    ),
    [
      [
        t("Partial slope", "Hệ số riêng phần"),
        t(
          "A partial slope compares the fitted outcome across different values of one regressor while holding the included others fixed. The comparison uses variation in the regressor remaining after its linear relationships with those controls are removed. If combinations needed for a comparison barely occur, the model may be extrapolating despite a precise-looking coefficient.",
          "Hệ số riêng phần so kết quả khớp ở các mức khác nhau của một biến khi giữ nguyên các biến còn lại có trong mô hình. Phép so dùng phần biến thiên còn lại sau khi loại các quan hệ tuyến tính với biến kiểm soát. Nếu tổ hợp cần so hầu như không xuất hiện, mô hình có thể đang ngoại suy dù hệ số trông rất chính xác.",
        ),
        t(
          "Hold included controls fixed and check support.",
          "Giữ nguyên biến kiểm soát đã đưa vào và kiểm tra vùng có dữ liệu.",
        ),
      ],
      [
        t("Omitted-variable bias", "Chệch do bỏ sót biến"),
        t(
          "In the simple linear comparison, an omitted variable can bias a slope when it affects the outcome and is related to the included regressor. Adding any available predictor is not always a solution: controls measured after the treatment or influenced by both treatment and outcomes can distort the comparison. Choose controls with the research design in mind.",
          "Trong phép so tuyến tính đơn, biến bỏ sót có thể làm hệ số chệch khi nó tác động đến kết quả và liên quan đến biến giải thích đã đưa vào. Không phải cứ thêm biến có sẵn là tốt: biến đo sau can thiệp hoặc bị cả can thiệp lẫn kết quả chi phối có thể làm sai phép so. Hãy chọn biến dựa trên thiết kế nghiên cứu.",
        ),
        t(
          "Both an outcome link and a regressor link matter.",
          "Cần xét liên hệ với cả kết quả lẫn biến giải thích.",
        ),
      ],
    ],
    t(
      "If sales depend on training and prior experience, the training coefficient compares people at the same included experience. A change from the simple coefficient does not prove the new estimate is causal.",
      "Nếu doanh số phụ thuộc đào tạo và kinh nghiệm trước đó, hệ số đào tạo so người có cùng kinh nghiệm đã đưa vào mô hình. Hệ số đổi so với mô hình đơn chưa chứng minh ước lượng mới là nhân quả.",
    ),
    [
      t(
        "An omitted variable affects outcomes but is unrelated to the regressor in the simple population model. Does that fact by itself imply slope bias?",
        "Biến bỏ sót ảnh hưởng kết quả nhưng không liên quan đến biến giải thích trong mô hình đơn. Chỉ vậy có làm chệch hệ số không?",
      ),
      t(
        "No. The omitted influence can increase residual noise without shifting the population slope through this channel.",
        "Không. Ảnh hưởng bỏ sót có thể tăng độ nhiễu nhưng không làm lệch hệ số quần thể qua kênh này.",
      ),
    ],
    t(
      "Read the partial slope, learn where its variation comes from, then test the omission conditions.",
      "Đọc hệ số riêng phần, xác định nguồn biến thiên, rồi kiểm tra điều kiện gây chệch do bỏ biến.",
    ),
    ref("Chapter 6"),
  ),
  inference: lesson(
    t(
      "Regression inference: uncertainty and restrictions",
      "Suy diễn hồi quy: độ bất định và các ràng buộc",
    ),
    t(
      "Choose a one-coefficient or joint test and interpret the result without overstating it.",
      "Chọn kiểm định một hệ số hay kiểm định đồng thời và diễn giải đúng mức.",
    ),
    [
      [
        t("One coefficient", "Một hệ số"),
        t(
          "A standard error measures variation of the estimator across repeated samples under a stated design and covariance model. A t statistic compares the distance from a null coefficient with the estimated standard error. An interval reports a range produced by a procedure with stated coverage assumptions; it is not a proof of practical importance.",
          "Sai số chuẩn đo biến động của ước lượng qua các mẫu lặp lại dưới giả định thiết kế và cấu trúc hiệp phương sai. Thống kê t so khoảng cách từ hệ số ước lượng đến giá trị giả thuyết không với sai số chuẩn. Khoảng tin cậy được tạo bởi quy trình có giả định về độ bao phủ; nó không chứng minh tác động quan trọng trong thực tế.",
        ),
        t(
          "Test one prespecified coefficient or contrast.",
          "Kiểm định một hệ số hoặc một phép so xác định trước.",
        ),
      ],
      [
        t("Joint restrictions", "Ràng buộc đồng thời"),
        t(
          "A joint test asks whether multiple restrictions hold together. Separate t tests do not generally reproduce it because estimates co-vary and multiple testing changes error rates. Choose a covariance method that fits the data structure, especially when errors are clustered or heteroskedastic. A failure to reject is not proof the restrictions are true.",
          "Kiểm định đồng thời hỏi nhiều ràng buộc có cùng đúng không. Các kiểm định t riêng thường không cho cùng kết quả vì hệ số ước lượng có hiệp biến và nhiều phép thử làm thay đổi tỷ lệ sai lầm. Chọn cách ước lượng hiệp phương sai phù hợp với dữ liệu, nhất là khi sai số phân cụm hoặc có phương sai thay đổi. Không bác bỏ không chứng minh các ràng buộc đúng.",
        ),
        t(
          "Test a set of restrictions with its covariance structure.",
          "Kiểm định cả tập ràng buộc và xét cấu trúc hiệp phương sai.",
        ),
      ],
    ],
    t(
      "An estimate of 4 with standard error 2 gives t = 2 against zero. Whether that crosses a threshold depends on the reference distribution. Whether an effect of 4 matters depends on units, costs and context.",
      "Ước lượng 4 với sai số chuẩn 2 cho t = 2 khi so với 0. Có vượt ngưỡng không tùy phân phối tham chiếu. Hiệu ứng 4 có đáng kể không còn tùy đơn vị, chi phí và bối cảnh.",
    ),
    [
      t(
        "If two coefficients are individually imprecise, must the joint null survive?",
        "Hai hệ số riêng lẻ đều kém chính xác thì giả thuyết đồng thời có chắc không bị bác bỏ không?",
      ),
      t(
        "No. The joint test also uses covariance and can reach a different conclusion.",
        "Không. Kiểm định đồng thời còn dùng hiệp phương sai và có thể cho kết luận khác.",
      ),
    ],
    t(
      "Test one coefficient, build intervals and contrasts, then test restrictions jointly.",
      "Kiểm định một hệ số, lập khoảng và phép so, rồi kiểm định nhiều ràng buộc cùng lúc.",
    ),
    ref("Chapter 7"),
  ),
  forms: lesson(
    t(
      "Functional forms, logs, indicators, and interactions",
      "Dạng hàm, logarit, biến chỉ báo và tương tác",
    ),
    t(
      "Read the units from both axes before interpreting a slope.",
      "Đọc đơn vị trên cả hai trục trước khi diễn giải hệ số.",
    ),
    [
      [
        t("Levels and logarithms", "Mức và logarit"),
        t(
          "In a level–level regression the slope changes outcome units per one predictor unit. With log outcome, a one-unit predictor increase multiplies the fitted outcome scale by exp(β), subject to the distinction between a log conditional mean and the arithmetic mean in levels. With both axes logged, the coefficient is a local elasticity. Logarithms require positive values unless a different transformation is explicitly justified.",
          "Trong hồi quy mức–mức, hệ số cho số đơn vị kết quả đổi khi biến giải thích tăng một đơn vị. Nếu lấy log kết quả, biến giải thích tăng một đơn vị làm thang kết quả khớp nhân exp(β), nhưng phải phân biệt trung bình có điều kiện trên thang log với trung bình số học trên thang gốc. Nếu cả hai trục đều lấy log, hệ số là độ co giãn tại chỗ. Muốn lấy log, giá trị phải dương trừ khi có giải thích rõ cho biến đổi khác.",
        ),
        t(
          "Inspect which variables are logged, then check units.",
          "Xem biến nào lấy log rồi kiểm tra đơn vị.",
        ),
      ],
      [
        t("Reference groups and interactions", "Nhóm tham chiếu và tương tác"),
        t(
          "An indicator compares a group with the omitted reference group at the specified controls. An interaction allows a slope or group difference to depend on another variable. A main coefficient in an interacted model is evaluated where its partner variable is zero; that point can be unusual or outside the sample.",
          "Biến chỉ báo so một nhóm với nhóm tham chiếu bị bỏ khỏi mô hình, khi các biến kiểm soát đã xác định. Tương tác cho phép hệ số góc hay chênh lệch nhóm phụ thuộc vào biến khác. Hệ số chính trong mô hình tương tác được đọc tại giá trị 0 của biến đi kèm; đó có thể là điểm hiếm hoặc nằm ngoài mẫu.",
        ),
        t(
          "Name the baseline and the value of the interacting variable.",
          "Nêu nhóm gốc và giá trị của biến tương tác.",
        ),
      ],
    ],
    t(
      "If the coefficient on x is 2 and the coefficient on x × group is 3, then the slope is 2 for group 0 and 5 for group 1.",
      "Nếu hệ số của x là 2 và hệ số của x × nhóm là 3, hệ số góc của nhóm 0 là 2 còn của nhóm 1 là 5.",
    ),
    [
      t(
        "With log outcome and β = 0.2, is the exact fitted-scale increase 20%?",
        "Với log kết quả và β = 0,2, mức tăng chính xác trên thang khớp có phải 20% không?",
      ),
      t(
        "No. It is 100 × (exp(0.2) − 1), about 22.1%. Twenty percent is the small-change approximation.",
        "Không. Mức tăng là 100 × (exp(0,2) − 1), khoảng 22,1%. Hai mươi phần trăm chỉ là xấp xỉ cho biến động nhỏ.",
      ),
    ],
    t(
      "Read logged specifications, then apply reference groups and interactions to fitted comparisons.",
      "Học đọc các dạng lấy log, rồi dùng nhóm tham chiếu và tương tác để so giá trị khớp.",
    ),
    ref("Chapter 8"),
  ),
  diagnostics: lesson(
    t(
      "Regression diagnostics: variance, fit, and identification",
      "Chẩn đoán hồi quy: phương sai, mức khớp và nhận dạng",
    ),
    t(
      "Choose a diagnostic for the problem it can actually reveal.",
      "Chọn phép chẩn đoán theo đúng vấn đề mà nó có thể phát hiện.",
    ),
    [
      [
        t("Spread versus mean", "Độ phân tán và giá trị trung bình"),
        t(
          "Heteroskedasticity means conditional error variance changes with the predictors. It is different from a wrong conditional mean, such as a curved relationship fitted by a straight line. Under exogeneity, heteroskedasticity does not itself bias OLS coefficients, but conventional standard errors can be wrong. Robust standard errors change estimated uncertainty, not the fitted line.",
          "Phương sai thay đổi nghĩa là phương sai sai số có điều kiện biến động theo biến giải thích. Điều này khác với sai dạng trung bình, chẳng hạn quan hệ cong bị khớp bằng đường thẳng. Nếu có ngoại sinh, phương sai thay đổi không tự làm hệ số OLS chệch, nhưng sai số chuẩn thông thường có thể sai. Sai số chuẩn vững đổi ước lượng độ bất định, không đổi đường khớp.",
        ),
        t(
          "Variance problems and mean misspecification need different responses.",
          "Phương sai sai và dạng trung bình sai cần cách xử lý khác nhau.",
        ),
      ],
      [
        t("Identification versus fit", "Nhận dạng và độ khớp"),
        t(
          "A flat residual plot or a high R-squared cannot verify that unmeasured influences are independent of the regressor. OLS residuals are mechanically orthogonal to included regressors when the fit has a constant. Exogeneity depends on the design, plausible omitted causes, measurement and timing, not on passing one residual test.",
          "Đồ thị phần dư không có mẫu hình hoặc R bình phương cao không xác nhận ảnh hưởng chưa đo độc lập với biến giải thích. Với hệ số chặn, phần dư OLS trực giao với các biến đã đưa vào do cách tính. Ngoại sinh phụ thuộc thiết kế, nguyên nhân bỏ sót, đo lường và thời điểm, không phụ thuộc việc qua một kiểm tra phần dư.",
        ),
        t(
          "No residual plot by itself proves exogeneity.",
          "Không đồ thị phần dư nào tự chứng minh ngoại sinh.",
        ),
      ],
    ],
    t(
      "A funnel-shaped residual plot suggests spread changes with the fitted value. A clear U-shape suggests the linear conditional mean may be inadequate; the two patterns call for different follow-up checks.",
      "Đồ thị phần dư hình phễu gợi ý độ phân tán đổi theo giá trị khớp. Hình chữ U rõ gợi ý dạng trung bình tuyến tính có thể chưa phù hợp. Hai mẫu hình cần hai bước kiểm tra khác nhau.",
    ),
    [
      t(
        "Does switching to robust standard errors fix omitted-variable bias?",
        "Đổi sang sai số chuẩn vững có sửa được chệch do bỏ biến không?",
      ),
      t(
        "No. It changes estimated uncertainty, not the coefficient or identification.",
        "Không. Nó đổi ước lượng độ bất định, không đổi hệ số hay nhận dạng.",
      ),
    ],
    t(
      "Inspect variance, then functional form and influence; evaluate identification separately.",
      "Xem phương sai, rồi dạng hàm và điểm ảnh hưởng; đánh giá nhận dạng riêng.",
    ),
    ref("Chapters 5–6 and 9"),
  ),
  time: lesson(
    t(
      "Time-series regression: timing and persistence",
      "Hồi quy chuỗi thời gian: trình tự và tính dai dẳng",
    ),
    t(
      "Use information available at the date of prediction and distinguish levels from changes.",
      "Dùng thông tin có sẵn vào ngày dự báo và phân biệt mức với thay đổi.",
    ),
    [
      [
        t("Lags require a calendar", "Độ trễ cần lịch thời gian rõ"),
        t(
          "A lag is the value at an earlier period, not just the previous spreadsheet row if dates are missing or unsorted. A first difference subtracts the last period's level. Forecasts use only information actually released by the forecast origin; later revisions can leak future information into a historical validation.",
          "Độ trễ là giá trị ở kỳ trước, không chỉ là dòng trước trong bảng nếu ngày bị thiếu hoặc chưa sắp xếp. Sai phân bậc nhất lấy mức hiện tại trừ mức kỳ trước. Dự báo chỉ được dùng thông tin đã công bố vào lúc lập dự báo; bản chỉnh số liệu về sau có thể làm lọt thông tin tương lai vào kiểm định quá khứ.",
        ),
        t(
          "Check timestamps, missing dates, and release dates.",
          "Kiểm tra dấu thời gian, ngày bị thiếu và ngày công bố.",
        ),
      ],
      [
        t(
          "Persistence and false relationships",
          "Tính dai dẳng và quan hệ giả",
        ),
        t(
          "A stationary series has stable time properties under the model. Two unrelated trending series can appear closely related in levels. Differencing, detrending or an appropriate long-run model can answer different questions, not interchangeable ones. Serial correlation affects uncertainty, and structural breaks can make past performance a poor predictor of later performance.",
          "Chuỗi dừng có đặc tính theo thời gian ổn định dưới mô hình. Hai chuỗi có xu hướng nhưng không liên quan có thể trông rất tương quan khi hồi quy theo mức. Sai phân, loại xu hướng hay dùng mô hình dài hạn phù hợp trả lời các câu hỏi khác nhau, không thay thế tùy ý. Tự tương quan ảnh hưởng độ bất định, còn điểm gãy làm kết quả quá khứ kém đại diện cho về sau.",
        ),
        t(
          "Match levels or changes to the question; validate in time order.",
          "Chọn mức hay thay đổi theo câu hỏi, kiểm định theo trật tự thời gian.",
        ),
      ],
    ],
    t(
      "For January sales of 100 and March sales of 130 with February missing, 30 is a two-month change, not a one-month first difference.",
      "Nếu doanh số tháng Một là 100 và tháng Ba là 130 nhưng thiếu tháng Hai, 30 là thay đổi qua hai tháng, không phải sai phân một tháng.",
    ),
    [
      t(
        "Would a random train/test split mimic a genuine next-quarter forecast?",
        "Chia ngẫu nhiên tập huấn luyện và kiểm tra có giống dự báo thật cho quý sau không?",
      ),
      t(
        "Generally no. Future rows can enter training. Use a time-ordered holdout or rolling origin.",
        "Thường không. Dòng tương lai có thể lọt vào tập huấn luyện. Nên giữ phần kiểm tra theo thời gian hoặc dùng mốc dự báo cuốn chiếu.",
      ),
    ],
    t(
      "Set the calendar, define transformations, and only then compare fit and residual dependence.",
      "Xác định lịch, chọn biến đổi, rồi mới so độ khớp và sự phụ thuộc của phần dư.",
    ),
    ref("Chapters 14–15"),
  ),
  panel: lesson(
    t(
      "Panel regression: between and within comparisons",
      "Hồi quy dữ liệu bảng: so giữa và trong cùng đơn vị",
    ),
    t(
      "Explain which variation identifies a fixed-effects coefficient and what remains unaddressed.",
      "Giải thích biến thiên nào xác định hệ số tác động cố định và vấn đề nào còn lại.",
    ),
    [
      [
        t(
          "Variation between versus within units",
          "Biến thiên giữa và trong cùng đơn vị",
        ),
        t(
          "A between comparison uses differences in unit averages. A within comparison uses changes relative to the unit's own mean. Entity fixed effects remove time-invariant additive differences between units through the within transformation. A predictor that never changes within a unit contributes no identifying variation to that fixed-effects slope.",
          "So giữa các đơn vị dùng chênh lệch trung bình của từng đơn vị. So trong cùng đơn vị dùng mức thay đổi so với trung bình của chính nó. Tác động cố định đơn vị loại phần khác biệt cộng thêm không đổi theo thời gian. Biến giải thích không bao giờ đổi trong một đơn vị không cung cấp biến thiên để xác định hệ số theo cách này.",
        ),
        t(
          "Ask whether the comparison is across units or over time within them.",
          "Xem phép so là giữa đơn vị hay qua các kỳ của cùng đơn vị.",
        ),
      ],
      [
        t(
          "Time effects and remaining confounding",
          "Hiệu ứng thời gian và nhiễu còn lại",
        ),
        t(
          "Period effects absorb shocks common to all units in that period under an additive specification. They do not absorb all unit-specific shocks that change over time. Random effects use additional between information under stronger assumptions about the unit effect. Repeated observations usually make a naive independent-row standard error inappropriate.",
          "Hiệu ứng kỳ hấp thụ cú sốc chung cho mọi đơn vị trong kỳ dưới dạng cộng. Chúng không hấp thụ hết cú sốc riêng của từng đơn vị thay đổi theo thời gian. Tác động ngẫu nhiên dùng thêm thông tin giữa đơn vị với giả định mạnh hơn về ảnh hưởng riêng. Quan sát lặp lại thường khiến sai số chuẩn coi từng dòng độc lập không phù hợp.",
        ),
        t(
          "Fixed effects remove specified differences, not all confounding.",
          "Tác động cố định loại khác biệt đã quy định, không loại hết nhiễu.",
        ),
      ],
    ],
    t(
      "Store fixed effects can remove permanent location differences in sales. If a local event changes both staffing and sales this month, that changing factor can still confound a staffing slope.",
      "Tác động cố định cửa hàng có thể loại khác biệt vị trí lâu dài. Nếu sự kiện địa phương làm cả nhân sự và doanh số tháng này thay đổi, yếu tố đó vẫn có thể gây nhiễu hệ số nhân sự.",
    ),
    [
      t(
        "Can pure entity fixed effects identify the coefficient of a headquarters city that never changes?",
        "Chỉ dùng tác động cố định đơn vị có xác định được hệ số của thành phố đặt trụ sở không đổi không?",
      ),
      t(
        "No. Its within-unit deviation is zero in every period.",
        "Không. Độ lệch so với trung bình của chính đơn vị bằng 0 ở mọi kỳ.",
      ),
    ],
    t(
      "Identify panel keys, compare pooled and within results, then consider common shocks and standard errors.",
      "Xác định khóa bảng, so hồi quy gộp với so trong đơn vị, rồi xét cú sốc chung và sai số chuẩn.",
    ),
    ref("Chapter 10"),
  ),
  binary: lesson(
    t(
      "Binary outcomes: probability, link, and marginal effect",
      "Kết quả nhị phân: xác suất, hàm liên kết và tác động biên",
    ),
    t(
      "Define the risk set and translate model output into a probability comparison.",
      "Xác định tập có thể gặp sự kiện và chuyển đầu ra mô hình thành phép so xác suất.",
    ),
    [
      [
        t("Event and denominator", "Sự kiện và mẫu số"),
        t(
          "A binary outcome records whether a defined event happened to a unit in a stated interval. Set the risk group before fitting: a default model might include only active accounts eligible to default in the period. The conditional mean of a zero–one variable is its event probability. Different eligibility rules and horizons define different targets.",
          "Kết quả nhị phân ghi nhận một sự kiện có xảy ra với đơn vị trong kỳ đã nêu hay không. Xác định nhóm có thể gặp sự kiện trước khi hồi quy: mô hình vỡ nợ có thể chỉ bao gồm tài khoản đang hoạt động có khả năng phát sinh vỡ nợ trong kỳ. Trung bình có điều kiện của biến 0–1 chính là xác suất xảy ra. Đổi điều kiện đủ hoặc thời hạn sẽ đổi đại lượng đích.",
        ),
        t(
          "State the event, the eligible unit, and the horizon.",
          "Nêu sự kiện, đơn vị đủ điều kiện và thời hạn.",
        ),
      ],
      [
        t(
          "Linear probability versus logit or probit",
          "Xác suất tuyến tính so với logit hoặc probit",
        ),
        t(
          "A linear probability slope directly describes a probability-point change, but predictions can fall outside zero to one. Logit and probit map an index into a probability inside that range. Their raw slopes are not constant percentage-point effects. To interpret, compare fitted probabilities at relevant values or summarize marginal effects over a specified population.",
          "Hệ số mô hình xác suất tuyến tính đọc trực tiếp thành mức thay đổi xác suất, nhưng dự báo có thể ngoài khoảng 0 đến 1. Logit và probit chuyển chỉ số thành xác suất trong khoảng đó. Hệ số gốc không phải mức đổi theo điểm phần trăm cố định. Muốn diễn giải, so xác suất khớp tại các mức phù hợp hoặc tóm tắt tác động biên trong một quần thể xác định.",
        ),
        t(
          "Report probability changes rather than comparing raw slopes across links.",
          "Báo mức thay đổi xác suất thay vì so trực tiếp hệ số giữa các hàm liên kết.",
        ),
      ],
    ],
    t(
      "A fitted probability changing from 0.12 to 0.18 is a 6-percentage-point increase and a 50% relative increase. The two statements have different denominators.",
      "Xác suất khớp tăng từ 0,12 lên 0,18 là tăng 6 điểm phần trăm và tăng tương đối 50%. Hai phát biểu dùng mẫu số khác nhau.",
    ),
    [
      t(
        "Does a logit coefficient of 0.2 mean the outcome probability rises by 20 percentage points?",
        "Hệ số logit 0,2 có nghĩa xác suất tăng 20 điểm phần trăm không?",
      ),
      t(
        "No. The coefficient operates on log odds. Compute a probability contrast using the relevant baseline and covariates.",
        "Không. Hệ số nằm trên thang log tỷ số chênh. Cần tính chênh lệch xác suất theo mốc ban đầu và các biến giải thích phù hợp.",
      ),
    ],
    t(
      "Define eligible cases before comparing links, then interpret probabilities and assess predictions.",
      "Xác định trường hợp đủ điều kiện trước khi so hàm liên kết, rồi diễn giải xác suất và đánh giá dự báo.",
    ),
    ref("Chapter 11"),
  ),
};
