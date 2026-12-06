import { decisionTopic as d, moduleBuilder, p } from "./module-kit";
import { machineLearningLabs } from "./machine-learning-labs";
import { treeModules } from "./machine-learning-trees";
const chapter = moduleBuilder("machine-learning");

const learning = chapter(
  "learning",
  [
    d(
      "paradigms",
      p(
        "Learning paradigms and target construction",
        "Loại hình học và xác định mục tiêu",
      ),
      p(
        "Supervised learning predicts known targets; unsupervised learning looks for structure without known targets. Reinforcement learning studies sequential decisions under rewards and feedback.",
        "Học có giám sát dự báo nhãn đã biết; học không giám sát tìm cấu trúc không có nhãn. Học tăng cường xét quyết định nối tiếp theo thưởng và phản hồi.",
      ),
      p(
        "Start with the intervention or forecast and decide whether the historical information supports it. Define a prediction horizon, observation unit and exact rule for obtaining a label.",
        "Bắt đầu từ can thiệp hoặc dự báo và xem lịch sử có hỗ trợ không. Nêu kỳ hạn, đơn vị quan sát và quy tắc lập nhãn.",
      ),
      p(
        "Predicting the next seven days' cash outflow is regression. Grouping merchants by usage patterns without labels is clustering. An action sequence with rewards requires information about actions and outcomes.",
        "Dự báo tiền ra bảy ngày tới là hồi quy. Gom điểm bán theo cách dùng không có nhãn là phân cụm. Chuỗi quyết định có thưởng cần thông tin hành động và kết quả.",
      ),
      p(
        "A complete dataset for one paradigm may be insufficient for another. For example predictive labels alone do not identify the consequences of actions not taken.",
        "Dữ liệu đầy đủ cho kiểu này có thể thiếu cho kiểu khác. Nhãn dự báo không xác định được kết quả của hành động chưa thực hiện.",
      ),
      p(
        "A service team wants to discover categories of complaints and has no human classifications yet.",
        "Đội dịch vụ muốn khám phá nhóm khiếu nại nhưng chưa có nhãn do người phân.",
      ),
      p(
        "Treat it as exploratory unsupervised work and review example clusters before defining labels.",
        "Coi là khám phá không giám sát và rà ví dụ mỗi cụm trước khi định nhãn.",
      ),
      p(
        "Call cluster IDs historical outcome labels and report classification accuracy on them.",
        "Coi mã cụm là nhãn lịch sử rồi báo độ chính xác phân loại.",
      ),
      p(
        "Identify what labels actually exist, who supplies them, and how groups will be evaluated against the intended action.",
        "Xác định nhãn nào thật sự có, ai cung cấp và cách đánh giá nhóm theo hành động dự kiến.",
      ),
    ),
    d(
      "sources",
      p(
        "Data sources, weak labels and drift",
        "Nguồn dữ liệu, nhãn yếu và trôi",
      ),
      p(
        "Training data can be observed, simulated or labeled by heuristics. Selection and label bias arise when records or targets no longer reflect how the model will be used.",
        "Dữ liệu học có thể quan sát, mô phỏng hoặc gán nhãn theo quy tắc. Chệch chọn và chệch nhãn xảy ra khi dòng hoặc nhãn không phản ánh cách dùng mô hình.",
      ),
      p(
        "Trace how each key field was collected and when it was available. Compare successive periods and groups, and check who or what is excluded from labels.",
        "Lần nguồn thu từng trường và mốc sẵn có. So các kỳ, nhóm và kiểm đối tượng bị loại khỏi nhãn.",
      ),
      p(
        "A synthetic model can teach the mechanism of fitted coefficients but cannot establish performance on a bank's actual prospective customers.",
        "Mô hình mô phỏng dạy cơ chế hệ số khớp nhưng không xác nhận hiệu quả lên khách thật tương lai của ngân hàng.",
      ),
      p(
        "An unlabeled case is not a known negative. A policy change can shift observed outcomes even if underlying behavior does not shift.",
        "Ca chưa gán nhãn không phải âm đã biết. Đổi chính sách có thể chuyển kết quả quan sát dù hành vi cơ bản không đổi.",
      ),
      p(
        "A model uses closed, formally reviewed records to predict outcomes for all incoming records including unreviewed cases.",
        "Mô hình dùng hồ sơ đã đóng và từng rà chính thức để dự báo cho mọi hồ sơ mới, kể cả chưa rà.",
      ),
      p(
        "Separate label availability from true outcomes, and collect a representative evaluation sample under documented privacy rules.",
        "Tách khả năng có nhãn khỏi kết quả thật, lấy mẫu đánh giá đại diện theo quy định bảo mật đã ghi.",
      ),
      p(
        "Label all unreviewed cases as verified non-events.",
        "Gán mọi hồ sơ chưa rà thành đã xác minh không có sự kiện.",
      ),
      p(
        "Audit outcome rates and missing labels by group and period, documenting the eligible population and coverage.",
        "Kiểm tỷ lệ kết quả và nhãn thiếu theo nhóm và kỳ, ghi tổng thể đủ điều kiện và độ phủ.",
      ),
    ),
    d(
      "generalization",
      p(
        "Generalization, model fitting and example-based learning",
        "Khái quát hóa, khớp mô hình và học dựa ví dụ",
      ),
      p(
        "Generalization is performance on suitable unseen cases. Model-based methods fit parameters, while instance-based methods use stored examples directly when predicting.",
        "Khái quát hóa là hiệu quả trên ca phù hợp chưa gặp. Phương pháp dựa mô hình khớp tham số; dựa thể hiện dùng ví dụ lưu trực tiếp khi dự báo.",
      ),
      p(
        "Choose how to split independent units, compare to a simple baseline, and check whether validation error increases as model capacity grows.",
        "Chọn cách chia đơn vị độc lập, so chuẩn đơn giản, kiểm lỗi kiểm định có tăng khi năng lực mô hình tăng.",
      ),
      p(
        "A local nearest-neighbor rule can fit customer behavior by example. A sparse linear rule uses fewer parameters and may generalize better when new values differ slightly.",
        "Quy tắc gần nhất khớp hành vi theo ví dụ. Quy tắc tuyến tính thưa dùng ít tham số và có thể khái quát tốt hơn khi giá trị mới lệch nhẹ.",
      ),
      p(
        "A gap between training and holdout can reflect either overfitting or changing populations. Diagnose the split before changing regularization.",
        "Chênh lỗi học và giữ lại có thể do quá khớp hoặc tổng thể đổi. Chẩn đoán phần chia trước khi đổi mức phạt.",
      ),
      p(
        "A flexible learner memorizes training rows, while the validation batch comes from a different month and a new branch.",
        "Mô hình linh hoạt nhớ dòng học, còn mẫu kiểm định từ tháng và chi nhánh khác.",
      ),
      p(
        "Compare same-population and shifted holdouts and test simpler candidates under both conditions.",
        "So tập giữ lại cùng và khác tổng thể rồi thử ứng viên đơn giản ở cả hai điều kiện.",
      ),
      p(
        "Blame all the error on optimization failure and increase model capacity.",
        "Quy mọi lỗi cho tối ưu hỏng và tăng năng lực mô hình.",
      ),
      p(
        "Provide baseline, training and holdout errors separated by time and branch, with a log of the selected capacity.",
        "Nêu lỗi chuẩn, học và giữ lại theo kỳ và chi nhánh, kèm nhật ký năng lực đã chọn.",
      ),
    ),
    d(
      "protocol",
      p(
        "Train, validate, calibrate and test",
        "Huấn luyện, kiểm định, hiệu chỉnh và kiểm tra",
      ),
      p(
        "Training fits parameters, validation compares settings, calibration adjusts probabilities, and held-out testing assesses the frozen process.",
        "Huấn luyện khớp tham số, kiểm định so thiết lập, hiệu chỉnh điều chỉnh xác suất, kiểm tra giữ lại đánh giá quy trình đã chốt.",
      ),
      p(
        "Plan separations that match deployment. Fit preprocessing on training, tune and calibrate on separate appropriate data, and report the metric and its limitations.",
        "Lập phần chia khớp nơi dùng. Ước tiền xử lý ở tập học, chọn và hiệu chỉnh bằng dữ liệu riêng phù hợp rồi báo chỉ số và giới hạn.",
      ),
      p(
        "A probability model with excellent ranking may systematically predict 0.30 for a group that has about 0.15 realized events. Calibration is a different property from ranking.",
        "Mô hình xếp hạng rất tốt có thể thường dự báo 0,30 cho nhóm xảy ra khoảng 0,15. Hiệu chỉnh xác suất khác tính xếp hạng.",
      ),
      p(
        "Training a scaler or selecting a threshold after looking at final outcomes makes the final score optimistic.",
        "Ước chuẩn hóa hoặc chọn ngưỡng sau khi xem kết quả cuối làm điểm cuối lạc quan.",
      ),
      p(
        "A threshold was tuned repeatedly on the same holdout used in the final report.",
        "Ngưỡng được chỉnh lặp trên đúng mẫu giữ lại dùng để báo cuối.",
      ),
      p(
        "Treat that split as validation and reserve another appropriate untouched test split.",
        "Xem tập đó là kiểm định và dành mẫu kiểm tra phù hợp khác chưa xem.",
      ),
      p(
        "Publish the tuned score with the original independent-test label.",
        "Công bố điểm đã tinh chỉnh dưới nhãn kiểm tra độc lập ban đầu.",
      ),
      p(
        "Record where each model choice was made, the data available then, and independent ranking and calibration metrics.",
        "Ghi nơi chọn từng quyết định mô hình, dữ liệu sẵn có và các chỉ số xếp hạng, hiệu chỉnh độc lập.",
      ),
    ),
  ],
  [
    p(
      "A model team must compare predictions for synthetic delinquency records. Some labels arrive late and one branch has a different base rate.",
      "Đội mô hình so dự báo cho hồ sơ trả chậm mô phỏng. Một số nhãn đến muộn, một chi nhánh có tỷ lệ nền khác.",
    ),
    p(
      "Define prediction time, target, eligible data and a validation protocol. Include a probability score, a descriptive baseline and subgroup reporting.",
      "Định mốc dự báo, nhãn, dữ liệu hợp lệ và quy trình kiểm định. Kèm điểm xác suất, chuẩn mô tả và báo theo nhóm.",
    ),
    p(
      "Protect test labels and the feature cutoff, document probability and ranking separately and make the branch split explicit.",
      "Bảo vệ nhãn kiểm tra và mốc đầu vào, ghi xác suất riêng xếp hạng và nêu chia chi nhánh.",
    ),
  ],
  {
    name: p(
      "Brier score for three binary forecasts",
      "Điểm Brier cho ba dự báo nhị phân",
    ),
    definition: p(
      "Brier score is average squared error between a predicted probability and the actual binary outcome. Here the fixed outcomes in order are 1, 0, 1.",
      "Brier là lỗi bình phương trung bình giữa xác suất dự báo và kết quả nhị phân thật. Nhãn cố định lần lượt 1, 0, 1.",
    ),
    labels: [
      p("Forecast for first positive (%)", "Dự báo ca dương thứ nhất (%)"),
      p("Forecast for the negative (%)", "Dự báo ca âm (%)"),
      p("Forecast for last positive (%)", "Dự báo ca dương cuối (%)"),
      p("Brier score", "Điểm Brier"),
    ],
    rule: p(
      "Convert each percent to a fraction, square the three deviations from 1, 0 and 1, then average.",
      "Đổi từng phần trăm sang phần số, bình phương ba chênh lệch với 1, 0 và 1 rồi lấy trung bình.",
    ),
    interpretation: p(
      "Lower is better for this metric on fixed cases. A score on three records illustrates the calculation, not reliable calibration.",
      "Điểm thấp hơn là tốt hơn trên hồ sơ cố định. Ba dòng chỉ minh họa phép tính, không xác nhận hiệu chỉnh.",
    ),
    examples: [
      [70, 15, 60],
      [70, 45, 60],
      [85, 5, 55],
    ],
    calculate: (a, b, c) =>
      ((a / 100 - 1) ** 2 + (b / 100) ** 2 + (c / 100 - 1) ** 2) / 3,
    samples: (i) => [51 + (i % 47), 9 + ((2 * i) % 81), 24 + ((3 * i) % 74)],
    python: "answer = ((a / 100 - 1)**2 + (b / 100)**2 + (c / 100 - 1)**2) / 3",
  },
  {
    localLabs: machineLearningLabs.learning,
    reading: [
      "scikit-learn: probability calibration",
      "https://scikit-learn.org/stable/modules/calibration.html",
      p(
        "Read the explanation of reliability diagrams and compare them with the Brier score's use.",
        "Đọc giải thích biểu đồ độ tin cậy và so với cách dùng điểm Brier.",
      ),
    ],
  },
);

const linear = chapter(
  "linear",
  [
    d(
      "line",
      p("Predicting a continuous outcome", "Dự báo kết quả liên tục"),
      p(
        "A simple linear regression uses one predictor and a slope; multiple regression adds more. The model's intercept is the prediction when all predictors equal zero.",
        "Hồi quy tuyến tính đơn dùng một biến giải thích và một độ dốc; hồi quy bội thêm biến. Hệ số chặn là dự báo khi mọi biến bằng 0.",
      ),
      p(
        "State predictor and response units. A partial slope describes fitted change holding the other included predictors fixed, not an unconditional effect.",
        "Nêu đơn vị biến và kết quả. Độ dốc riêng phần là thay đổi khớp khi giữ các biến khác, không phải tác động vô điều kiện.",
      ),
      p(
        "A model predicts transaction expense = 10 + 2 × volume in thousands, before a fixed seasonal adjustment. One extra unit of volume changes the fitted expense by two units.",
        "Mô hình dự báo phí giao dịch = 10 + 2 × lượng ở đơn vị nghìn, trước điều chỉnh mùa vụ cố định. Tăng một đơn vị lượng đổi chi phí dự báo hai đơn vị.",
      ),
      p(
        "Zero predictors may be outside the sample and the fitted slope can fail outside support. Report the plausible range.",
        "Mọi biến bằng 0 có thể ngoài mẫu, và độ dốc khớp có thể không hợp ngoài miền dữ liệu. Báo phạm vi hợp lý.",
      ),
      p(
        "A student reads a multiple-regression coefficient as the causal effect of changing its predictor.",
        "Học viên đọc hệ số hồi quy bội là tác động nhân quả khi đổi biến.",
      ),
      p(
        "Interpret it as a conditional fitted association and look for a design that justifies causality if needed.",
        "Diễn giải là liên hệ khớp có điều kiện, tìm thiết kế chứng minh nhân quả nếu cần.",
      ),
      p(
        "Declare the effect causal because two additional variables were included.",
        "Gọi nhân quả vì đã đưa thêm hai biến.",
      ),
      p(
        "Hold the other predictors fixed in a hand calculation and check residuals and support by a business-relevant segment.",
        "Giữ biến khác khi tính tay, kiểm phần dư và miền dữ liệu theo nhóm nghiệp vụ.",
      ),
    ),
    d(
      "gradient",
      p(
        "Squared loss and gradient descent",
        "Hàm mất mát bình phương và hạ gradient",
      ),
      p(
        "Gradient descent updates parameters opposite the local gradient of the loss. Squared loss penalizes large errors more strongly than small ones.",
        "Hạ gradient cập nhật tham số ngược hướng gradient cục bộ của hàm mất mát. Bình phương phạt lỗi lớn mạnh hơn lỗi nhỏ.",
      ),
      p(
        "Differentiate the loss with respect to parameters, multiply that gradient by the learning rate, and subtract. Inspect loss after each step.",
        "Lấy đạo hàm hàm lỗi theo tham số, nhân gradient với tốc độ học rồi trừ. Xem lỗi sau từng bước.",
      ),
      p(
        "For prediction b at x=1, target 5 and loss (b−5)², b=2 has gradient −6. A rate of 0.1 moves b to 2.6 and reduces loss.",
        "Nếu dự báo b tại x=1, nhãn 5 và lỗi (b−5)², b=2 có gradient −6. Tốc độ 0,1 đưa b lên 2,6 và lỗi giảm.",
      ),
      p(
        "An overly large learning rate can overshoot or diverge. Poor scaling can make equal parameter-step sizes ineffective.",
        "Tốc độ học quá lớn có thể vượt quá hoặc phân kỳ. Thang đo kém làm bước tham số kích thước giống nhau không hiệu quả.",
      ),
      p(
        "A loss increases after each gradient step even though the derivative has the correct sign.",
        "Lỗi tăng qua mỗi bước dù đạo hàm có dấu đúng.",
      ),
      p(
        "Check feature scale and reduce the step size while verifying the update against one hand calculation.",
        "Kiểm thang đặc trưng và giảm bước, đối chiếu cập nhật với một phép tính tay.",
      ),
      p(
        "Increase the learning rate until parameter values move much faster.",
        "Tăng tốc độ học đến khi tham số chuyển nhanh hơn.",
      ),
      p(
        "Trace the gradient sign and compare loss before and after increasing or decreasing just the learning rate.",
        "Lần dấu gradient và so lỗi trước/sau chỉ tăng hoặc giảm tốc độ học.",
      ),
    ),
    d(
      "arima-context",
      p(
        "Time-series prediction and ARIMA baselines",
        "Dự báo chuỗi thời gian và đối chứng ARIMA",
      ),
      p(
        "Autoregressive integrated moving average (ARIMA) models combine lagged observations, differencing, and lagged errors. They require time-ordered evaluation.",
        "ARIMA kết hợp quan sát trễ, sai phân và sai số trễ. Cần đánh giá theo thứ tự thời gian.",
      ),
      p(
        "Build lagged features within each training cutoff. Compare a simple last-observation or seasonal baseline on the same validation horizon.",
        "Tạo đặc trưng trễ theo từng mốc học. So chuẩn quan sát cuối hoặc mùa vụ trên cùng kỳ đánh giá.",
      ),
      p(
        "A difference model can capture next-month changes when levels trend. ARIMA(0,1,0) without drift nonetheless gives the previous value forecast, which is a useful baseline.",
        "Mô hình sai phân có thể nắm mức đổi tháng sau khi chuỗi có xu hướng. ARIMA(0,1,0) không trôi vẫn dự báo mức trước, là chuẩn hữu ích.",
      ),
      p(
        "Randomly shuffling heavily overlapping lag examples allows training rows to reveal portions of the future. Protect time and horizon.",
        "Xáo các ví dụ trễ chồng nhau nhiều cho phép dòng học lộ phần tương lai. Bảo vệ thứ tự và kỳ hạn.",
      ),
      p(
        "A team reports randomly shuffled regression scores for one-step forecasts of dated asset prices.",
        "Đội báo điểm hồi quy xáo ngẫu nhiên cho dự báo một bước giá tài sản có ngày.",
      ),
      p(
        "Use earlier periods for fitting and future periods for honest comparisons of the model and naive forecast.",
        "Dùng kỳ trước để khớp và kỳ sau để so trung thực mô hình và dự báo ngây thơ.",
      ),
      p(
        "Select the most frequent lag by inspecting the test targets first.",
        "Chọn độ trễ theo nhãn kiểm tra đã xem trước.",
      ),
      p(
        "Show the forecast origins, distances between time points, and a fixed baseline evaluated on the same later dates.",
        "Nêu mốc dự báo, khoảng cách thời gian và chuẩn cố định đánh giá trên đúng ngày sau.",
      ),
    ),
    d(
      "capm-example",
      p(
        "Market exposure as a predictive example",
        "Phơi nhiễm thị trường như ví dụ dự báo",
      ),
      p(
        "The Capital Asset Pricing Model (CAPM) relates expected excess return to market risk. A classroom regression estimates the slope between realized asset and market excess returns.",
        "CAPM liên hệ kỳ vọng tỷ suất vượt trội với rủi ro thị trường. Hồi quy bài tập ước độ dốc giữa tỷ suất vượt trội thực hiện của tài sản và thị trường.",
      ),
      p(
        "Match asset, market and risk-free rates by date and use consistent return units. Distinguish explaining realized variation from making an ex-ante forecast.",
        "Khớp tỷ suất tài sản, thị trường và phi rủi ro theo ngày, dùng đơn vị thống nhất. Tách giải thích biến động đã xảy ra khỏi dự báo trước.",
      ),
      p(
        "An estimated beta 1.3 means the fitted asset excess return changes by 1.3 points for a one-point market move, conditional on its intercept. A real forecast does not know the future market move.",
        "Beta ước lượng 1,3 nghĩa là tỷ suất vượt trội tài sản khớp đổi 1,3 điểm cho một điểm thị trường, theo chặn. Dự báo thật không biết biến động thị trường tương lai.",
      ),
      p(
        "A matrix row can contain the correct date yet use a historical revised index not available at that date. Store when inputs were known.",
        "Dòng ma trận có ngày đúng vẫn có thể dùng chỉ số đã sửa chưa có tại ngày đó. Lưu khi nào có từng đầu vào.",
      ),
      p(
        "A regression is evaluated using next month's realized market returns as one of the features.",
        "Hồi quy được đánh giá với tỷ suất thị trường thực hiện tháng sau làm đặc trưng.",
      ),
      p(
        "Describe it as conditional explanation or replace that feature with a scenario or forecast available at the cutoff.",
        "Mô tả là giải thích có điều kiện hoặc thay biến bằng kịch bản hoặc dự báo có tại mốc.",
      ),
      p(
        "Report it as a real-time forecast without disclosing future inputs.",
        "Báo là dự báo thời gian thực mà không nêu đầu vào tương lai.",
      ),
      p(
        "Trace a single excess-return row, benchmark prediction and available-time provenance.",
        "Lần theo một dòng vượt trội, dự báo chuẩn và nguồn gốc mốc sẵn có.",
      ),
    ),
  ],
  [
    p(
      "A team wants to forecast cash and interpret asset effects. It compares gradient-trained regression, a known market return and a last-value cash baseline without separating tasks.",
      "Đội muốn dự báo tiền và diễn giải hiệu ứng tài sản. Họ so hồi quy hạ gradient, tỷ suất thị trường đã biết và chuẩn mức tiền trước mà không tách nhiệm vụ.",
    ),
    p(
      "Separate prediction and association, trace one gradient step and evaluate at least two comparable models on the same holdout.",
      "Tách dự báo và liên hệ, lần một bước gradient và đánh giá ít nhất hai mô hình so được trên cùng tập giữ lại.",
    ),
    p(
      "Show a numeric update, observed versus predicted units, dates available at forecast time, and a simple baseline error.",
      "Thể hiện cập nhật bằng số, đơn vị thực tế và dự báo, ngày có ở mốc dự báo và lỗi chuẩn đơn giản.",
    ),
  ],
  {
    name: p(
      "One gradient step for squared error",
      "Một bước gradient cho lỗi bình phương",
    ),
    definition: p(
      "The toy regression uses one observation with x=1 and no intercept. Its current prediction equals the coefficient b.",
      "Hồi quy mô phỏng dùng một quan sát với x=1, không hệ số chặn. Dự báo hiện bằng hệ số b.",
    ),
    labels: [
      p("Current coefficient", "Hệ số hiện tại"),
      p("Observed target", "Nhãn quan sát"),
      p("Learning rate × 100", "Tốc độ học × 100"),
      p("Updated coefficient", "Hệ số mới"),
    ],
    rule: p(
      "Compute gradient 2 × (current coefficient − observed target). Subtract the gradient times the learning-rate input divided by 100.",
      "Tính gradient 2 × (hệ số hiện − nhãn). Trừ gradient nhân đầu vào tốc độ học chia 100.",
    ),
    interpretation: p(
      "A small appropriate step moves toward the target. A larger step can overshoot; inspect loss, not only distance traveled.",
      "Bước nhỏ phù hợp tiến về nhãn. Bước lớn có thể vượt, cần kiểm lỗi chứ không chỉ khoảng đã di chuyển.",
    ),
    examples: [
      [2, 5, 10],
      [2, 5, 60],
      [16, 12, 15],
    ],
    calculate: (a, b, c) => a - (c / 100) * 2 * (a - b),
    samples: (i) => [10 + 3 * i, 17 + i, 3 + (i % 13)],
    python: "gradient = 2 * (a - b)\nanswer = a - (c / 100) * gradient",
  },
  {
    localLabs: machineLearningLabs.linear,
    reading: [
      "scikit-learn: ordinary least squares",
      "https://scikit-learn.org/stable/modules/linear_model.html#ordinary-least-squares",
      p(
        "Review the objective and compare it with the one-row derivative in the lab.",
        "Ôn mục tiêu và so với đạo hàm một dòng trong bài thực hành.",
      ),
    ],
  },
);

const logistic = chapter(
  "logistic",
  [
    d(
      "log-odds",
      p(
        "Probability, odds and a logistic score",
        "Xác suất, tỷ số odds và điểm logistic",
      ),
      p(
        "Logistic regression is a classifier with linear log-odds. The sigmoid maps a linear score into the probability interval between zero and one.",
        "Hồi quy logistic là mô hình phân loại tuyến tính theo log odds. Sigmoid ánh xạ điểm tuyến tính vào khoảng xác suất giữa 0 và 1.",
      ),
      p(
        "Calculate score z first, then transform via 1/(1+exp(−z)). Raising the predictor by one multiplies odds by exp(coefficient), holding other predictors fixed.",
        "Tính điểm z trước rồi đổi bằng 1/(1+exp(−z)). Tăng một đơn vị biến nhân odds với exp(hệ số), giữ biến khác.",
      ),
      p(
        "At z=0 the probability is 0.5. At z≈0.69 odds are about two to one and the probability is about two-thirds.",
        "z=0 cho xác suất 0,5. z≈0,69 cho odds khoảng hai trên một, xác suất khoảng hai phần ba.",
      ),
      p(
        "A coefficient of 0.2 is not a 20-point probability change. The slope of the sigmoid varies with the starting score.",
        "Hệ số 0,2 không phải đổi 20 điểm xác suất. Độ dốc sigmoid thay theo điểm đầu.",
      ),
      p(
        "A model summary labels the coefficient on utilization as 'percent more defaults'.",
        "Bản tóm tắt gọi hệ số sử dụng hạn mức là 'phần trăm vỡ nợ nhiều hơn'.",
      ),
      p(
        "State the odds interpretation and show comparable probability changes from specific starting points.",
        "Nêu cách hiểu odds và thể hiện thay đổi xác suất từ các điểm đầu cụ thể.",
      ),
      p(
        "Multiply the coefficient by 100 and report it as a constant percentage-point effect.",
        "Nhân hệ số 100 và báo là tác động hằng theo điểm phần trăm.",
      ),
      p(
        "Check the sign and units once in log-odds and calculate two probability examples at different starting points.",
        "Kiểm dấu và đơn vị trên log odds rồi tính hai ví dụ xác suất ở điểm đầu khác nhau.",
      ),
    ),
    d(
      "fit-logistic",
      p(
        "Likelihood, separation and penalties",
        "Hàm hợp lý, phân tách và mức phạt",
      ),
      p(
        "Binary log loss penalizes predicted probabilities that disagree with observed outcomes. A penalty restricts large coefficients; different libraries use different defaults.",
        "Log loss nhị phân phạt xác suất trái với kết quả. Mức phạt giới hạn hệ số lớn; thư viện có mặc định khác nhau.",
      ),
      p(
        "Scale features appropriately, fit on training and compare regularization strength using validation. Inspect convergence and the consequences of rare or perfectly separating fields.",
        "Đổi thang phù hợp, khớp trên học và so mức chính quy ở kiểm định. Kiểm hội tụ, hệ quả biến hiếm hoặc biến phân tách hoàn hảo.",
      ),
      p(
        "When a post-outcome field equals the target, fitting can seem near-perfect. A solver returning finite regularized coefficients does not make that feature usable.",
        "Khi trường sau sự kiện bằng nhãn, khớp có thể gần hoàn hảo. Solver trả hệ số hữu hạn nhờ phạt không làm biến dùng được.",
      ),
      p(
        "Complete separation can make unpenalized coefficient estimates unbounded. Verify whether it reflects leakage, rare groups or design.",
        "Phân tách hoàn toàn có thể làm hệ số không phạt không hữu hạn. Kiểm có rò rỉ, nhóm hiếm hay thiết kế.",
      ),
      p(
        "A single field predicts all training labels and is populated only after an investigation.",
        "Một trường dự báo mọi nhãn học và chỉ có sau điều tra.",
      ),
      p(
        "Exclude the post-investigation field and re-estimate and validate the intercept and slopes.",
        "Loại trường sau điều tra rồi ước, kiểm định lại chặn và hệ số.",
      ),
      p(
        "Use stronger regularization to retain the leaked field without detecting it.",
        "Tăng phạt để giữ trường rò mà không kiểm.",
      ),
      p(
        "Record field availability and model settings, and compare log loss on untouched later cases.",
        "Ghi trường sẵn có và thiết lập, so log loss trên ca sau chưa xem.",
      ),
    ),
    d(
      "risk-review",
      p(
        "Default and synthetic tax-review examples",
        "Ví dụ vỡ nợ và rà soát thuế mô phỏng",
      ),
      p(
        "A probability of default must define the default event and horizon. In the classroom tax example, the label marks a synthetic record for human review, not a legal determination.",
        "Xác suất vỡ nợ phải định sự kiện và kỳ hạn. Ví dụ thuế lớp học, nhãn đánh dấu hồ sơ mô phỏng để người rà, không phải quyết định pháp lý.",
      ),
      p(
        "Separate predictive scoring from operational action. Review selection processes, error rates and calibration across groups; keep sensitive identifiers out of practice inputs.",
        "Tách điểm dự báo khỏi quyết định vận hành. Xem quá trình chọn, lỗi và hiệu chỉnh theo nhóm; không đưa mã nhạy cảm vào bài.",
      ),
      p(
        "A mock model flags 60 accounts for investigation. The number sent for review is not the same as confirmed exceptions; compare the two for each review batch.",
        "Mô hình mô phỏng gửi 60 tài khoản đi rà. Số chuyển không bằng số ngoại lệ xác nhận; so hai số theo lô rà.",
      ),
      p(
        "Training on completed investigations alone can label only selected records. Do not extrapolate unsupported risk conclusions to a broader population.",
        "Chỉ học trên ca điều tra xong gán nhãn cho dòng đã chọn. Không suy kết luận rủi ro thiếu căn cứ ra tổng thể rộng.",
      ),
      p(
        "A mock risk score is labeled 'confirmed noncompliance' for every record over a threshold.",
        "Điểm rủi ro mô phỏng gắn 'đã xác nhận không tuân thủ' cho mọi hồ sơ trên ngưỡng.",
      ),
      p(
        "Present it as a review priority and check false alerts, missing labels and human verification.",
        "Trình bày là ưu tiên rà và kiểm cảnh báo sai, nhãn thiếu, xác minh của người.",
      ),
      p(
        "Treat predicted probability as the adjudicated outcome.",
        "Coi xác suất dự báo là kết quả đã phân xử.",
      ),
      p(
        "Document horizon, positive label, review capacity and reported false alerts using synthetic examples.",
        "Ghi kỳ hạn, nhãn dương, khả năng rà và cảnh báo sai bằng ví dụ mô phỏng.",
      ),
    ),
    d(
      "threshold-calibration",
      p(
        "Threshold choice and probability calibration",
        "Chọn ngưỡng và hiệu chỉnh xác suất",
      ),
      p(
        "A threshold turns scores into a classification decision; calibration checks whether reported probabilities match realized frequencies over comparable cases.",
        "Ngưỡng chuyển điểm thành phân loại; hiệu chỉnh xem xác suất báo có khớp tần suất thực trên ca so được.",
      ),
      p(
        "Choose thresholds on validation using review capacity or error costs. Evaluate calibration separately, using bins with adequate counts and a fixed test cohort.",
        "Chọn ngưỡng ở kiểm định theo khả năng rà hoặc chi phí lỗi. Đánh giá hiệu chỉnh riêng, dùng khoảng đủ dòng và lứa kiểm tra cố định.",
      ),
      p(
        "Lowering a threshold from 0.5 to 0.3 adds all cases scoring from 0.3 through less than 0.5 to review; it does not change the probability estimates themselves.",
        "Hạ ngưỡng 0,5 xuống 0,3 thêm hồ sơ từ 0,3 đến dưới 0,5 để rà; không đổi bản thân xác suất.",
      ),
      p(
        "A threshold suitable for one default prevalence can fail when prevalence or review resources shift. Test both workload and forecast meaning.",
        "Ngưỡng hợp với tỷ lệ nền này có thể không hợp khi tỷ lệ hoặc người rà thay đổi. Kiểm cả tải và ý nghĩa dự báo.",
      ),
      p(
        "The validation precision falls after lowering the threshold, but the team claims probability calibration deteriorated.",
        "Precision ở kiểm định giảm sau hạ ngưỡng, nhưng đội nói hiệu chỉnh xác suất xấu đi.",
      ),
      p(
        "Compare decision metrics by threshold and check reliability using unchanged probabilities separately.",
        "So chỉ số quyết định theo ngưỡng và kiểm độ tin cậy của xác suất không đổi riêng.",
      ),
      p(
        "Conclude lower precision proves all probabilities became too high.",
        "Kết luận precision thấp chứng minh mọi xác suất tăng quá mức.",
      ),
      p(
        "Show confusion counts across thresholds and event rates in probability bins, with the count per bin.",
        "Thể hiện đếm ma trận nhầm lẫn qua ngưỡng và tỷ lệ sự kiện theo khoảng xác suất, kèm cỡ mỗi khoảng.",
      ),
    ),
  ],
  [
    p(
      "A mock lender is asked to prioritize a capped number of reviews. The chosen logistic classifier separates high-risk cases but overstates their frequency.",
      "Đơn vị cho vay mô phỏng cần ưu tiên số lượt rà có trần. Logistic tách ca rủi ro cao nhưng báo tần suất quá cao.",
    ),
    p(
      "Build a comparison of odds, predicted probabilities, held-out reliability and workload at a chosen threshold.",
      "So odds, xác suất dự báo, độ tin cậy ngoài mẫu và tải ở ngưỡng đã chọn.",
    ),
    p(
      "Keep temporal splits and cutoff clear, show misclassification counts and separate predicted risk from verified outcome.",
      "Nêu rõ chia thời gian, mốc, hiện số phân sai và tách nguy cơ dự báo khỏi kết quả xác minh.",
    ),
  ],
  {
    name: p(
      "Transform a logistic score to probability",
      "Đổi điểm logistic sang xác suất",
    ),
    definition: p(
      "The classifier has one numeric feature. Intercept and slope are given as whole hundredths on the log-odds scale.",
      "Mô hình có một đặc trưng số. Chặn và dốc cho ở dạng số nguyên phần trăm log odds.",
    ),
    labels: [
      p("Intercept × 100", "Hệ số chặn × 100"),
      p("Slope × 100", "Hệ số dốc × 100"),
      p("Feature value", "Giá trị đặc trưng"),
      p("Predicted probability (%)", "Xác suất dự báo (%)"),
    ],
    rule: p(
      "Divide the scaled intercept and slope by 100 and form z. Compute 100 / (1 + exp(−z)).",
      "Chia chặn và dốc đã thang hóa cho 100 để lập z. Tính 100 / (1 + exp(−z)).",
    ),
    interpretation: p(
      "Equal changes in z do not imply equal changes in probability. A positive slope increases probability increasingly slowly near saturation.",
      "Đổi z đều không làm xác suất đổi đều. Dốc dương tăng xác suất chậm dần khi gần bão hòa.",
    ),
    examples: [
      [-150, 65, 2],
      [-150, 65, 3],
      [80, -40, 4],
    ],
    calculate: (a, b, c) => 100 / (1 + Math.exp(-(a + b * c) / 100)),
    samples: (i) => [-145 + (i % 67), 24 + (i % 31), 1 + (i % 6)],
    python:
      "from math import exp\nz = (a + b * c) / 100\nanswer = 100 / (1 + exp(-z))",
  },
  {
    localLabs: machineLearningLabs.logistic,
    video: {
      id: "yIYKR4sgzI8",
      minutes: 9,
      credit: "StatQuest with Josh Starmer",
      title: p(
        "Why logistic regression uses a probability curve",
        "Vì sao hồi quy logistic dùng đường xác suất",
      ),
      focus: p(
        "Compare fitting a line to fitting an S-shaped probability curve. Identify which values are model scores and which are decisions.",
        "So khớp đường thẳng với đường xác suất chữ S. Xác định đâu là điểm mô hình, đâu là quyết định.",
      ),
      summary: p(
        "The logistic curve translates the score to a probability. The threshold used for a decision is a separate choice.",
        "Đường logistic đổi điểm thành xác suất. Ngưỡng ra quyết định là lựa chọn riêng.",
      ),
    },
  },
);

const neighbors = chapter(
  "neighbors",
  [
    d(
      "example-based",
      p("Example-based classification", "Phân loại dựa trên ví dụ"),
      p(
        "K-nearest neighbors (KNN) predicts from labels near a query. It stores training examples rather than fitting one global probability equation.",
        "K láng giềng gần nhất (KNN) dự báo từ nhãn gần điểm truy vấn. Mô hình lưu ví dụ học thay vì khớp một phương trình xác suất toàn cục.",
      ),
      p(
        "Represent each observation in a feature space, measure distance, select k training neighbors and combine their labels or outcomes.",
        "Biểu diễn quan sát trong không gian đặc trưng, đo khoảng cách, chọn k điểm học gần nhất và gộp nhãn hoặc kết quả.",
      ),
      p(
        "A new transaction has nearest labels reviewed, clean and reviewed. A simple k=3 majority vote recommends review.",
        "Giao dịch mới có nhãn gần nhất là rà, sạch và rà. Bỏ phiếu đa số k=3 đề xuất rà.",
      ),
      p(
        "The closest point in a sparse region can still be far away. Treat distance and neighborhood coverage as separate evidence.",
        "Điểm gần nhất ở vùng thưa vẫn có thể rất xa. Coi khoảng cách và độ phủ lân cận là bằng chứng riêng.",
      ),
      p(
        "A novel customer segment receives a confident label based on one distant training neighbor.",
        "Phân khúc mới nhận nhãn có vẻ chắc từ một điểm học xa.",
      ),
      p(
        "Audit the distances and consider an uncertain or human-reviewed routing for out-of-support cases.",
        "Kiểm khoảng cách và cân nhắc gắn không chắc hoặc chuyển người rà cho ca ngoài miền.",
      ),
      p(
        "Regard a unanimous distant vote as equivalent to a dense neighborhood.",
        "Coi bỏ phiếu đồng thuận từ xa tương đương vùng láng giềng dày.",
      ),
      p(
        "Report neighbor distance distribution and compare held-out predictions in familiar versus sparse regions.",
        "Báo phân phối khoảng cách và so dự báo giữ lại giữa vùng quen và vùng thưa.",
      ),
    ),
    d(
      "metric",
      p(
        "Distance metrics and feature scales",
        "Độ đo khoảng cách và thang đặc trưng",
      ),
      p(
        "Euclidean uses the square root of summed squared gaps; Manhattan sums absolute gaps. Different scaling changes which points are nearest.",
        "Euclid lấy căn tổng bình phương chênh; Manhattan cộng chênh tuyệt đối. Đổi thang làm đổi điểm gần.",
      ),
      p(
        "Fit scaling from training only and use a justified categorical representation. Test neighbor order when dollars become cents to catch accidental scale effects.",
        "Ước thang chỉ trên dữ liệu học và dùng biểu diễn phân loại có lý. Thử thứ tự láng giềng khi đổi đơn vị tiền để bắt ảnh hưởng thang tình cờ.",
      ),
      p(
        "A distance combining income in VND with monthly event counts is largely dominated by money unless scales are considered. Standardization expresses distances relative to training variability.",
        "Khoảng cách gộp thu nhập đồng với số sự kiện tháng có thể bị tiền chi phối nếu không xét thang. Chuẩn hóa đo chênh theo độ biến thiên huấn luyện.",
      ),
      p(
        "A feature with many noisy coordinates can still dominate after scaling. Check sparsity or validate a reduced representation inside training.",
        "Nhiều chiều nhiễu vẫn có thể chi phối sau đổi thang. Kiểm độ thưa hoặc kiểm định giảm chiều trong phần học.",
      ),
      p(
        "Converting balance from thousand VND to VND changes the chosen neighbor while all economic amounts are unchanged.",
        "Quy đổi số dư từ nghìn đồng sang đồng làm đổi láng giềng dù đại lượng kinh tế không đổi.",
      ),
      p(
        "Use a training-fitted scaler or explicitly chosen comparable feature weights.",
        "Dùng thang ước trong mẫu học hoặc trọng số đặc trưng so được đã chọn rõ.",
      ),
      p(
        "Pick the measurement unit that gives the best result on the final test.",
        "Chọn đơn vị đo cho kết quả tốt nhất trên mẫu cuối.",
      ),
      p(
        "Show distances under both unit conventions after scaling and compare the resulting ranks.",
        "Hiện khoảng cách ở hai quy ước sau chuẩn hóa rồi so thứ hạng.",
      ),
    ),
    d(
      "vote",
      p(
        "Count-weighted versus distance-weighted votes",
        "Bỏ phiếu theo số lượng và theo khoảng cách",
      ),
      p(
        "Uniform voting gives each neighbor one vote. Inverse-distance voting gives closer neighbors larger weights and requires handling exact matches and ties.",
        "Bỏ phiếu đều cho mỗi láng giềng một phiếu. Trọng số nghịch khoảng cách ưu tiên điểm gần và cần quy tắc cho điểm trùng và hòa.",
      ),
      p(
        "Select k and the weighting rule on validation. For identical features with conflicting labels, record the ambiguity instead of dividing by zero.",
        "Chọn k và trọng số ở kiểm định. Nếu đặc trưng trùng nhưng nhãn khác, ghi mơ hồ thay vì chia 0.",
      ),
      p(
        "Two positives at distances 2 and 4 and one negative at distance 1 give positive vote count 2/3, but weighted share (1/2+1/4)/(1/2+1/4+1)≈0.43.",
        "Hai ca dương cách 2 và 4, một ca âm cách 1 cho phiếu đều dương 2/3, nhưng tỷ trọng theo trọng số khoảng (1/2+1/4)/(1/2+1/4+1)≈0,43.",
      ),
      p(
        "A weighted vote share is not automatically calibrated probability. The closest case could have a noisy label.",
        "Tỷ trọng phiếu có trọng số không tự là xác suất được hiệu chỉnh. Điểm gần nhất vẫn có thể bị sai nhãn.",
      ),
      p(
        "A student divides by zero for an exact match and reports a probability of infinity.",
        "Học viên chia cho 0 khi có điểm trùng và báo xác suất vô hạn.",
      ),
      p(
        "Handle exact matches under a declared rule and compare conflicting duplicate labels.",
        "Xử lý điểm trùng theo quy tắc công bố và kiểm nhãn trùng mâu thuẫn.",
      ),
      p(
        "Replace infinity by 100% without checking whether other exact matches disagree.",
        "Đổi vô hạn thành 100% mà không kiểm các điểm trùng khác bất đồng.",
      ),
      p(
        "Trace a case where uniform and weighted votes disagree, then validate both procedures on comparable cases.",
        "Lần qua ca bỏ phiếu đều và có trọng số bất đồng, rồi kiểm cả hai ở hồ sơ so được.",
      ),
    ),
    d(
      "tuning",
      p("Choose k and compare operating cost", "Chọn k và so chi phí vận hành"),
      p(
        "A small k is local and sensitive to noise; a larger k smooths decision boundaries. Prediction cost depends on search method, training size and dimension.",
        "k nhỏ cục bộ và nhạy nhiễu; k lớn làm trơn ranh giới. Chi phí dự báo phụ thuộc cách tìm, cỡ mẫu học và số chiều.",
      ),
      p(
        "Tune the end-to-end pipeline including scaler, k and distance on validation. Compare baseline and latency, and store a fallback for sparse cases.",
        "Chọn toàn pipeline gồm thang, k, khoảng cách ở kiểm định. So chuẩn và độ trễ, lưu phương án khi vùng thưa.",
      ),
      p(
        "In a call-review setting, k=3 may improve recall but produce 120 alerts with a daily review cap of 80. Tune both neighborhood and decision rule.",
        "Khi rà hồ sơ, k=3 có thể tăng độ bao phủ nhưng cho 120 cảnh báo trong khi trần 80. Chọn cả lân cận và quy tắc quyết định.",
      ),
      p(
        "A tree-based nearest-neighbor search can degrade in high-dimensional data. Measure rather than assuming bounded latency.",
        "Tìm láng giềng bằng cây có thể chậm ở số chiều cao. Cần đo thay vì coi độ trễ có trần.",
      ),
      p(
        "The best k on a small validation sample is expensive to run and unstable under a different cohort.",
        "k tốt nhất trên mẫu kiểm định nhỏ tốn chi phí tới mức cao và không ổn định ở lứa khác.",
      ),
      p(
        "Compare a range of k settings, cohort stability and prediction latency against a simpler model.",
        "So dải k, ổn định theo lứa và độ trễ với một mô hình đơn giản.",
      ),
      p(
        "Always use k=1 to preserve the most specific possible prediction.",
        "Luôn dùng k=1 để dự báo cụ thể nhất có thể.",
      ),
      p(
        "Report these comparisons on identical data splits and show the number of neighbors receiving meaningful weights.",
        "Báo các so sánh cùng cách chia và hiện số láng giềng nhận trọng số có ý nghĩa.",
      ),
    ),
  ],
  [
    p(
      "Synthetic transfer-review cases are clustered in two feature scales. A nearest-neighbor model and a linear baseline disagree in one low-density area.",
      "Hồ sơ rà giao dịch mô phỏng nằm ở hai thang đặc trưng. Mô hình lân cận và chuẩn tuyến tính bất đồng ở một vùng mật độ thấp.",
    ),
    p(
      "Propose a scaled neighborhood, compare vote rules, and examine whether the flagged cases stay within review capacity.",
      "Đề xuất lân cận đã đổi thang, so quy tắc phiếu và xem cảnh báo có trong khả năng rà.",
    ),
    p(
      "Report a distance and vote trace, holdout error and coverage, and observable differences in low-density areas.",
      "Báo lần khoảng cách và phiếu, lỗi tập giữ lại, độ phủ và khác biệt ở vùng thưa.",
    ),
  ],
  {
    name: p(
      "Inverse-distance weighted KNN vote",
      "Phiếu KNN theo nghịch đảo khoảng cách",
    ),
    definition: p(
      "Three training neighbors have nonzero distances. The first two are positive; the third is negative.",
      "Ba láng giềng học có khoảng cách khác 0. Hai ca đầu dương, ca thứ ba âm.",
    ),
    labels: [
      p("First positive distance", "Khoảng cách ca dương đầu"),
      p("Second positive distance", "Khoảng cách ca dương hai"),
      p("Negative distance", "Khoảng cách ca âm"),
      p("Weighted positive vote (%)", "Phiếu dương có trọng số (%)"),
    ],
    rule: p(
      "Add inverses of both positive distances. Divide by the sum of all three inverse distances and multiply by 100.",
      "Cộng nghịch đảo hai khoảng dương. Chia tổng ba nghịch đảo rồi nhân 100.",
    ),
    interpretation: p(
      "A single close negative can outweigh two farther positives. This share describes the vote, not a calibrated probability.",
      "Một ca âm gần có thể lấn hai ca dương xa hơn. Tỷ trọng mô tả phiếu, không phải xác suất đã hiệu chỉnh.",
    ),
    examples: [
      [2, 4, 1],
      [2, 4, 6],
      [3, 7, 2],
    ],
    calculate: (a, b, c) => (100 * (1 / a + 1 / b)) / (1 / a + 1 / b + 1 / c),
    samples: (i) => [2 + (i % 31), 3 + ((2 * i) % 37), 1 + ((3 * i) % 29)],
    python:
      "positive = 1 / a + 1 / b\nanswer = 100 * positive / (positive + 1 / c)",
  },
  {
    localLabs: machineLearningLabs.neighbors,
    reading: [
      "scikit-learn: nearest neighbors",
      "https://scikit-learn.org/stable/modules/neighbors.html",
      p(
        "Compare uniform and inverse-distance voting and the role of indexing.",
        "So phiếu đều, nghịch khoảng cách và vai trò chỉ mục.",
      ),
    ],
  },
);

const bayes = chapter(
  "bayes",
  [
    d(
      "bayes-rule",
      p("Prior, likelihood and posterior", "Tiên nghiệm, hợp lý và hậu nghiệm"),
      p(
        "Bayes' rule combines the prior probability of the class and likelihood of evidence conditional on that class. The posterior is the normalized result.",
        "Quy tắc Bayes kết hợp xác suất tiên nghiệm của lớp và hợp lý của bằng chứng khi biết lớp. Hậu nghiệm là kết quả đã chuẩn hóa.",
      ),
      p(
        "Multiply each class prior by its evidence likelihood, then divide by the sum across rival classes. Keep P(evidence|class) distinct from P(class|evidence).",
        "Nhân tiên nghiệm từng lớp với hợp lý bằng chứng, rồi chia tổng qua các lớp cạnh tranh. Phân biệt P(bằng chứng|lớp) với P(lớp|bằng chứng).",
      ),
      p(
        "If the event prior is 0.10, evidence appears in 0.80 of positive cases and 0.20 of negatives, the posterior is 0.08/(0.08+0.18)≈0.31.",
        "Nếu tiên nghiệm sự kiện 0,10, bằng chứng có ở 0,80 ca dương và 0,20 âm, hậu nghiệm 0,08/(0,08+0,18)≈0,31.",
      ),
      p(
        "Evidence strength does not remove a low base rate. This can matter when a rare behavior is identified from a frequent feature.",
        "Bằng chứng mạnh không xóa tỷ lệ nền thấp. Điều này quan trọng khi nhận diện hành vi hiếm qua đặc trưng thường gặp.",
      ),
      p(
        "An analyst confuses the 80% sensitivity of a signal with 80% posterior risk after observing it.",
        "Nhà phân tích nhầm độ nhạy 80% của tín hiệu với rủi ro hậu nghiệm 80% sau khi thấy tín hiệu.",
      ),
      p(
        "Combine the signal likelihoods with the prior and normalize both class contributions.",
        "Kết hợp hợp lý tín hiệu với tiên nghiệm và chuẩn hóa đóng góp hai lớp.",
      ),
      p(
        "Report the true-positive rate as the posterior probability without including false positives.",
        "Báo tỷ lệ dương đúng là hậu nghiệm mà không xét dương sai.",
      ),
      p(
        "Make a two-class frequency table for a common denominator population and check the result against the formula.",
        "Lập bảng tần số hai lớp chung mẫu số và so kết quả với công thức.",
      ),
    ),
    d(
      "independence",
      p(
        "Conditional independence and double counting",
        "Độc lập có điều kiện và đếm đôi",
      ),
      p(
        "Naive Bayes approximates joint likelihood by a product of feature likelihoods conditional on the class.",
        "Naive Bayes xấp xỉ hợp lý chung bằng tích hợp lý từng đặc trưng có điều kiện theo lớp.",
      ),
      p(
        "Screen redundant inputs and compute in log space to avoid numerical underflow. Validate probabilities, not just label accuracy.",
        "Rà đầu vào trùng và tính theo log tránh tràn dưới. Kiểm xác suất, không chỉ độ đúng nhãn.",
      ),
      p(
        "Two flags that are copies of the same merchant event can raise the evidence strength twice if modeled independently, even though only one underlying event occurred.",
        "Hai cờ sao cùng sự kiện đơn vị bán có thể tăng bằng chứng hai lần khi giả sử độc lập, dù chỉ có một sự kiện.",
      ),
      p(
        "Accuracy can remain good while probabilities become too extreme. Calibration and conditional error slices reveal failures ranking alone misses.",
        "Accuracy có thể tốt dù xác suất quá cực đoan. Hiệu chỉnh và lỗi theo lát phát hiện điều xếp hạng bỏ sót.",
      ),
      p(
        "An analyst includes both 'missing payment' and an equivalent binary 'payment missing' marker.",
        "Nhà phân tích đưa cả cờ 'chưa thanh toán' và cờ nhị phân đồng nghĩa.",
      ),
      p(
        "Treat them as one evidence source and compare calibrated probabilities before and after removal.",
        "Coi chúng một nguồn bằng chứng và so xác suất đã hiệu chỉnh trước/sau loại.",
      ),
      p(
        "Multiply both likelihood ratios without checking they encode the same event.",
        "Nhân cả hai tỷ số hợp lý mà không kiểm cùng sự kiện.",
      ),
      p(
        "Document redundant feature groups and test whether excluding duplicates changes reliability on held-out cases.",
        "Ghi nhóm biến trùng và kiểm việc bỏ trùng đổi độ tin cậy thế nào trên mẫu giữ lại.",
      ),
    ),
    d(
      "variants",
      p(
        "Bernoulli, multinomial and Gaussian variants",
        "Biến thể Bernoulli, đa thức và Gaussian",
      ),
      p(
        "Bernoulli models binary presence; multinomial models nonnegative event counts; Gaussian models continuous features with class-conditional normal densities.",
        "Bernoulli mô hình có/vắng; đa thức mô hình đếm sự kiện không âm; Gaussian mô hình biến liên tục với mật độ chuẩn theo lớp.",
      ),
      p(
        "Choose the likelihood matching feature meaning and check constraints. Smooth categorical counts so an unseen training category does not force a valid class likelihood to zero.",
        "Chọn dạng hợp lý theo ngữ nghĩa và kiểm ràng buộc. Làm trơn số đếm để nhóm chưa gặp khi học không ép hợp lý lớp hợp lệ về 0.",
      ),
      p(
        "Add-one smoothing for three token types gives (count+1)/(total+3). It allocates some probability to unseen tokens and changes the denominator.",
        "Làm trơn cộng một cho ba loại từ cho (đếm+1)/(tổng+3). Cách này dành xác suất cho từ chưa gặp và đổi mẫu số.",
      ),
      p(
        "Negative standardized features are incompatible with count-based multinomial probabilities. Large smoothing can drown out genuine sparse evidence.",
        "Đặc trưng chuẩn hóa âm không hợp mô hình đa thức dựa đếm. Làm trơn quá lớn có thể che bằng chứng hiếm thật.",
      ),
      p(
        "A support ticket model has token counts, and a colleague proposes mean-centering them before MultinomialNB.",
        "Mô hình phiếu hỗ trợ dùng số từ, đồng nghiệp đề xuất trừ trung bình trước MultinomialNB.",
      ),
      p(
        "Keep nonnegative token counts and tune smoothing on training and validation data.",
        "Giữ số từ không âm và chọn mức làm trơn trên tập học và kiểm định.",
      ),
      p(
        "Center all counts to create negative values before a multinomial likelihood fit.",
        "Trừ trung bình mọi số đếm để tạo giá trị âm trước khớp đa thức.",
      ),
      p(
        "Verify that each feature satisfies the estimator assumptions and examine examples with uncommon tokens or unseen categories.",
        "Kiểm từng đặc trưng thỏa giả định và xem ví dụ từ hiếm, nhóm chưa gặp.",
      ),
    ),
    d(
      "comparison",
      p(
        "Compare with logistic and simple baselines",
        "So với logistic và chuẩn đơn giản",
      ),
      p(
        "Naive Bayes models class-conditional evidence and a prior; logistic regression models class probability directly through log-odds.",
        "Naive Bayes lập bằng chứng theo lớp và tiên nghiệm; logistic mô hình xác suất lớp trực tiếp qua log odds.",
      ),
      p(
        "Evaluate matched training and holdout rows and report label performance, log loss and performance with limited labels. Report how changing priors affects predicted risk.",
        "Đánh giá cùng dòng học và giữ lại, báo đúng nhãn, log loss và hiệu quả khi ít nhãn. Nêu đổi tiên nghiệm tác động dự báo ra sao.",
      ),
      p(
        "On a small document dataset, Naive Bayes might rank labels well but assign probabilities of 0.99 to groups with only 0.75 actual success. Logistic can behave differently on correlated inputs.",
        "Trong mẫu văn bản nhỏ, Naive Bayes có thể xếp nhãn tốt nhưng báo 0,99 cho nhóm thực chỉ 0,75. Logistic có thể khác khi đầu vào tương quan.",
      ),
      p(
        "Different estimators can handle features differently; compare complete pipelines with compatible data representation to avoid score comparisons by accident.",
        "Ước lượng khác xử lý biến khác; so toàn quy trình dùng biểu diễn phù hợp để tránh so điểm tình cờ.",
      ),
      p(
        "Two classifiers have equal accuracy on synthetic payment categories but one produces many extremely confident errors.",
        "Hai mô hình đúng như nhau trên nhóm thanh toán mô phỏng nhưng một cho nhiều lỗi với độ tự tin cực cao.",
      ),
      p(
        "Compare log loss, reliability and how the chosen decision uses probabilities.",
        "So log loss, độ tin cậy và cách quyết định dùng xác suất.",
      ),
      p(
        "Declare the models interchangeable because their accuracies match.",
        "Coi hai mô hình thay thế nhau vì accuracy giống.",
      ),
      p(
        "Publish mode-specific confusion counts and held-out probability scores on the same cases.",
        "Báo đếm nhầm lẫn từng chế độ và điểm xác suất ngoài mẫu trên cùng dòng.",
      ),
    ),
  ],
  [
    p(
      "A synthetic support queue uses token-count clues about payment issues and has a rare urgent label. Several phrases are duplicates of the same evidence.",
      "Hàng đợi hỗ trợ mô phỏng dùng dấu hiệu đếm từ về thanh toán và có nhãn khẩn hiếm. Vài cụm lặp cùng bằng chứng.",
    ),
    p(
      "Select a likelihood variant, compute a simple posterior, then compare with a logistic baseline and describe limits from redundant evidence.",
      "Chọn dạng hợp lý, tính hậu nghiệm đơn giản rồi so chuẩn logistic và nêu giới hạn do bằng chứng trùng.",
    ),
    p(
      "Show the base rate, smoothing, duplicate handling and both label and probability metrics on held-out documents.",
      "Nêu tỷ lệ nền, làm trơn, xử lý trùng và cả chỉ số nhãn, xác suất trên tài liệu giữ lại.",
    ),
  ],
  {
    name: p(
      "Posterior after one observed signal",
      "Hậu nghiệm sau một tín hiệu quan sát",
    ),
    definition: p(
      "The signal is observed. Use class priors and the conditional frequency of this signal in each class to estimate the posterior.",
      "Đã thấy tín hiệu. Dùng tiên nghiệm lớp và tần suất tín hiệu có điều kiện từng lớp để ước hậu nghiệm.",
    ),
    labels: [
      p("Positive class prior (%)", "Tiên nghiệm lớp dương (%)"),
      p("Signal given positive (%)", "Tín hiệu khi dương (%)"),
      p("Signal given negative (%)", "Tín hiệu khi âm (%)"),
      p("Posterior positive probability (%)", "Xác suất hậu nghiệm dương (%)"),
    ],
    rule: p(
      "Multiply positive prior by positive likelihood, and negative prior by negative likelihood. Divide the positive product by their sum and multiply by 100.",
      "Nhân tiên nghiệm dương với hợp lý dương, âm với hợp lý âm. Chia tích dương cho tổng và nhân 100.",
    ),
    interpretation: p(
      "Even strong signals can have modest posterior confidence when positive events are rare. Updating priors changes the posterior.",
      "Tín hiệu mạnh vẫn có thể cho hậu nghiệm khiêm tốn nếu ca dương hiếm. Đổi tiên nghiệm đổi hậu nghiệm.",
    ),
    examples: [
      [10, 80, 20],
      [25, 80, 20],
      [6, 60, 12],
    ],
    calculate: (a, b, c) => (100 * a * b) / (a * b + (100 - a) * c),
    samples: (i) => [4 + (i % 27), 45 + ((2 * i) % 47), 8 + ((3 * i) % 38)],
    python:
      "positive = a * b\nnegative = (100 - a) * c\nanswer = 100 * positive / (positive + negative)",
  },
  {
    localLabs: machineLearningLabs.bayes,
    reading: [
      "scikit-learn: Naive Bayes",
      "https://scikit-learn.org/stable/modules/naive_bayes.html",
      p(
        "Read conditional independence and suitable feature representations.",
        "Đọc giả định độc lập có điều kiện và biểu diễn đặc trưng phù hợp.",
      ),
    ],
  },
);

const svm = chapter(
  "svm",
  [
    d(
      "margin",
      p("Margins and support vectors", "Biên và véc-tơ hỗ trợ"),
      p(
        "A support vector machine (SVM) chooses a separating decision surface based on margin and violations. Support vectors are cases whose constraints help determine it.",
        "Máy véc-tơ hỗ trợ SVM chọn mặt phân cách dựa biên và vi phạm. Véc-tơ hỗ trợ là ca có ràng buộc giúp xác định mặt.",
      ),
      p(
        "For a linear boundary w·x+b=0, the sign gives a side and dividing the score by the norm of w gives signed distance. Feature scale affects geometry.",
        "Với biên tuyến tính w·x+b=0, dấu cho biết phía; chia điểm cho độ dài w cho khoảng cách có dấu. Thang biến ảnh hưởng hình học.",
      ),
      p(
        "For x+2y−4=0, (2,1) has score zero and sits exactly on the boundary. (2,2) has score 2, giving positive distance 2/√5.",
        "Với x+2y−4=0, (2,1) điểm 0 nằm đúng biên. (2,2) điểm 2 cho khoảng cách dương 2/√5.",
      ),
      p(
        "Magnitude of raw decision score is not a probability. It is comparable only within the same score scale or a tested calibration.",
        "Độ lớn điểm quyết định thô không phải xác suất. Chỉ so được trong cùng thang hoặc sau hiệu chỉnh được kiểm.",
      ),
      p(
        "One customer case has a score of 2 and another −2 under the same linear model.",
        "Một ca điểm 2 và ca khác −2 theo cùng mô hình tuyến tính.",
      ),
      p(
        "Explain the opposite sides and equal distance magnitudes under the same model and scaling.",
        "Giải thích hai phía đối nhau và cùng độ lớn khoảng cách với cùng mô hình, thang.",
      ),
      p(
        "Interpret score 2 as a 200% probability.",
        "Đọc điểm 2 là xác suất 200%.",
      ),
      p(
        "Reconstruct the signed distance using the model norm and remind learners of the feature transformations.",
        "Tính lại khoảng cách có dấu bằng độ dài véc-tơ mô hình và nêu các biến đổi đầu vào.",
      ),
    ),
    d(
      "soft-margin",
      p(
        "Soft margins, penalties and overlap",
        "Biên mềm, mức phạt và chồng lấn",
      ),
      p(
        "A soft margin permits violations rather than requiring perfect separation. The C parameter governs the penalty for violations relative to margin regularization.",
        "Biên mềm cho phép vi phạm thay vì yêu cầu tách hoàn hảo. C điều chỉnh phạt vi phạm tương đối với chính quy hóa biên.",
      ),
      p(
        "Compare C values on validation after scaling. Check error costs and sensitivity around the boundary, especially where classes overlap.",
        "So C trên kiểm định sau đổi thang. Kiểm chi phí lỗi và độ nhạy quanh biên, nhất là vùng lớp chồng.",
      ),
      p(
        "A point mislabeled near a distant group can drag a high-C separator. A lower C may tolerate it and produce a smoother decision surface.",
        "Điểm sai nhãn gần nhóm xa có thể kéo đường phân cách phạt cao. C thấp hơn có thể bỏ vi phạm để mặt trơn hơn.",
      ),
      p(
        "A high training score at large C can conceal unstable generalization. Low C may underfit if genuine structure is sharp.",
        "Điểm học cao với C lớn có thể che khái quát không ổn. C thấp có thể chưa khớp nếu cấu trúc thật sắc.",
      ),
      p(
        "A minority-class cluster is noisy, and an analyst chooses the largest C only because training accuracy rises.",
        "Cụm lớp thiểu số nhiễu, nhà phân tích chọn C lớn nhất chỉ vì accuracy học tăng.",
      ),
      p(
        "Compare C values by held-out error, missed cases and boundary stability.",
        "So C theo lỗi giữ lại, ca bỏ sót và độ ổn định biên.",
      ),
      p(
        "Keep raising C until the model classifies every training point correctly.",
        "Tăng C đến khi mọi điểm học phân đúng.",
      ),
      p(
        "Check validation confusion counts for both classes and learning stability under small changes in training examples.",
        "Kiểm đếm nhầm lẫn hai lớp và ổn định khi đổi nhẹ ví dụ học.",
      ),
    ),
    d(
      "kernel",
      p(
        "Linear and radial-basis kernels",
        "Hàm nhân tuyến tính và cơ sở xuyên tâm",
      ),
      p(
        "Kernels compute similarities that let SVM represent nonlinear boundaries. The radial basis function (RBF) decays with squared distance.",
        "Hàm nhân tính tương đồng để SVM biểu diễn biên phi tuyến. Hàm cơ sở xuyên tâm RBF giảm theo bình phương khoảng cách.",
      ),
      p(
        "For RBF use exp(−γ‖x−x′‖²); a larger gamma makes influence more local. Tune C and gamma together inside validation with scaled inputs.",
        "RBF dùng exp(−γ‖x−x′‖²); gamma lớn làm ảnh hưởng cục bộ hơn. Chọn chung C và gamma ở kiểm định với biến đã đổi thang.",
      ),
      p(
        "Financial return cases may form two rings in a synthetic feature plot. A linear surface cannot separate inner and outer rings, whereas a suitable RBF boundary can.",
        "Ca tỷ suất mô phỏng có thể thành hai vòng. Mặt tuyến tính không tách vòng trong và ngoài, biên RBF phù hợp có thể tách.",
      ),
      p(
        "A model with too local a kernel can create tiny islands around observations. Nonlinear performance must justify complexity and cost.",
        "Hàm nhân quá cục bộ có thể tạo đảo nhỏ quanh từng điểm. Hiệu quả phi tuyến phải đủ biện minh độ phức tạp và phí.",
      ),
      p(
        "A tuned RBF model separates synthetic clusters but handles new points far away very differently from the linear baseline.",
        "RBF đã chọn tách cụm mô phỏng nhưng xử lý điểm mới rất xa khác nhiều chuẩn tuyến tính.",
      ),
      p(
        "Inspect out-of-support behavior and compare calibrated scores and complexity on a held-out design.",
        "Xem hành vi ngoài miền và so điểm đã hiệu chỉnh, độ phức tạp trên thiết kế giữ lại.",
      ),
      p(
        "Use RBF by default everywhere because it is nonlinear.",
        "Luôn dùng RBF vì nó phi tuyến.",
      ),
      p(
        "Show a validation grid for gamma and C and explain the feature scaling that determines distance.",
        "Hiện lưới kiểm định gamma, C và giải thích thang đặc trưng xác định khoảng cách.",
      ),
    ),
    d(
      "svm-evaluation",
      p(
        "Ranking, calibration and operational decisions",
        "Xếp hạng, hiệu chỉnh và quyết định vận hành",
      ),
      p(
        "An SVM score supports ranking, and a calibrated probability requires an additional mapping estimated on appropriate data.",
        "Điểm SVM hỗ trợ xếp hạng; xác suất hiệu chỉnh cần ánh xạ bổ sung khớp trên dữ liệu phù hợp.",
      ),
      p(
        "Compare a linear and kernel model on a common holdout, using ranking metrics alongside capacity and error tradeoffs. Fit any calibrator without test labels.",
        "So tuyến tính và hàm nhân cùng mẫu, dùng chỉ số xếp hạng cùng năng lực và đánh đổi lỗi. Không dùng nhãn kiểm tra để khớp hiệu chỉnh.",
      ),
      p(
        "If a model can rank risk cases but operation only reviews 50 per day, ranking within the first 50 and actual false alarms matter more than global training accuracy.",
        "Nếu mô hình xếp hạng rủi ro nhưng chỉ rà 50 hồ sơ mỗi ngày, xếp trong 50 đầu và cảnh báo sai thật quan trọng hơn accuracy học toàn cục.",
      ),
      p(
        "Requiring well-calibrated prediction can change the choice of classifier. Evaluation needs to simulate decision-time and privacy constraints.",
        "Yêu cầu xác suất hiệu chỉnh tốt có thể đổi chọn mô hình. Đánh giá cần mô phỏng mốc quyết định và ràng buộc bảo mật.",
      ),
      p(
        "A report turns every positive SVM decision score into its own numeric probability.",
        "Báo cáo đổi mọi điểm SVM dương thành chính xác suất số đó.",
      ),
      p(
        "Keep the raw values as scores and estimate calibration on disjoint data if probability is needed.",
        "Giữ giá trị thô làm điểm và hiệu chỉnh bằng dữ liệu riêng nếu cần xác suất.",
      ),
      p(
        "Clip the scores between zero and one and present them as calibrated.",
        "Cắt điểm về khoảng 0–1 rồi trình như đã hiệu chỉnh.",
      ),
      p(
        "Test ranking and reliability separately and record the threshold choice used for any simulated review queue.",
        "Kiểm xếp hạng và độ tin cậy riêng, ghi ngưỡng cho hàng đợi rà mô phỏng.",
      ),
    ),
  ],
  [
    p(
      "Two features of synthetic transfer cases form a nonlinear boundary. A linear SVM is cheaper but misses one cluster at the review capacity limit.",
      "Hai đặc trưng giao dịch mô phỏng tạo biên phi tuyến. SVM tuyến tính rẻ hơn nhưng bỏ cụm ở trần rà.",
    ),
    p(
      "Compare a margin calculation and validation-tuned linear and RBF models. Document score interpretation and a bounded simulated review decision.",
      "So phép tính biên và mô hình tuyến tính, RBF chọn ở kiểm định. Ghi cách đọc điểm và quyết định rà mô phỏng giới hạn.",
    ),
    p(
      "Fix scaling, split and costs for the comparison and refuse to treat raw margins as calibrated probabilities.",
      "Giữ chuẩn hóa, chia và chi phí khi so; không coi biên thô là xác suất đã hiệu chỉnh.",
    ),
  ],
  {
    name: p(
      "Signed distance to a fixed linear margin",
      "Khoảng cách có dấu tới biên tuyến tính cố định",
    ),
    definition: p(
      "Use the illustrative separating boundary x₁ + 2x₂ + b = 0. Coordinates are already scaled and the normal vector is fixed at (1,2).",
      "Dùng biên phân cách minh họa x₁ + 2x₂ + b = 0. Tọa độ đã chuẩn hóa và véc-tơ pháp tuyến cố định (1,2).",
    ),
    labels: [
      p("First scaled coordinate", "Tọa độ chuẩn thứ nhất"),
      p("Second scaled coordinate", "Tọa độ chuẩn thứ hai"),
      p("Boundary intercept", "Hệ số chặn của biên"),
      p("Signed distance", "Khoảng cách có dấu"),
    ],
    rule: p(
      "Form the score x₁ + 2x₂ + b and divide by √5, the norm of (1,2).",
      "Lập điểm x₁ + 2x₂ + b rồi chia √5, độ dài véc-tơ (1,2).",
    ),
    interpretation: p(
      "Positive and negative values describe opposite sides; zero lies on the boundary. None of these values is a probability.",
      "Dương và âm là hai phía đối nhau; 0 nằm trên biên. Không giá trị nào là xác suất.",
    ),
    examples: [
      [2, 1, -4],
      [2, 3, -4],
      [-3, 1, -2],
    ],
    calculate: (a, b, c) => (a + 2 * b + c) / Math.sqrt(5),
    samples: (i) => [2 + i, 2 + (i % 13), -(4 + (i % 9))],
    python: "from math import sqrt\nanswer = (a + 2 * b + c) / sqrt(5)",
  },
  {
    localLabs: machineLearningLabs.svm,
    reading: [
      "scikit-learn: support vector machines",
      "https://scikit-learn.org/stable/modules/svm.html",
      p(
        "Review the kernel and score-versus-probability sections.",
        "Ôn phần hàm nhân và phân biệt điểm với xác suất.",
      ),
    ],
  },
);

export const machineLearningModules = [
  learning,
  linear,
  logistic,
  neighbors,
  bayes,
  svm,
  ...treeModules,
] as const;
