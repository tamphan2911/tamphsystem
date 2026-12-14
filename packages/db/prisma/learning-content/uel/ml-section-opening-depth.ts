import { independentPractice } from "../reading-structure";
import { p } from "./module-kit";
import { statisticalLearningPdf } from "./machine-learning-remaster-types";
import { mlTheoryFirst } from "./ml-theory-first";
import type { Text } from "./types";

type SectionExample = {
  foundation: keyof typeof mlTheoryFirst;
  flow: Text;
  columns: readonly Text[];
  rows: readonly (readonly string[])[];
  explanation: Text;
  task: Text;
  answer: Text;
};

export const mlOpeningDepth = {
  learning: {
    foundation: "learning-paradigms",
    flow: p(
      "First identify the observation, target, decision time and available information. Next distinguish regression, classification and exploration without a target. End by choosing a baseline and deciding how you will assess it on future rows. A useful score must be measured on a population that matches the planned decision.",
      "Trước hết xác định một quan sát là gì, mục tiêu dự báo, lúc ra quyết định và thông tin đã có. Sau đó phân biệt hồi quy, phân lớp và tìm cấu trúc khi không có nhãn. Cuối cùng chọn phương án chuẩn và lập cách kiểm tra trên dữ liệu đến sau. Điểm đánh giá chỉ hữu ích khi tập kiểm tra phù hợp với quyết định dự kiến.",
    ),
    columns: [
      p("Observation", "Quan sát"),
      p("Input known on day", "Ngày biết đầu vào"),
      p("Outcome known on day", "Ngày biết kết quả"),
    ],
    rows: [
      ["A", "12", "19"],
      ["B", "14", "22"],
      ["C", "21", "26"],
    ],
    explanation: p(
      "Freeze at the end of day 20. A is eligible for training; B has inputs before the cutoff but an outcome still pending; C belongs to the future cohort. A likelihood or probability of lateness is a classification target. A numerical recovery amount would be a regression target. Delaying the measurement of a label does not make it a different class.",
      "Chốt cuối ngày 20. A đủ điều kiện huấn luyện; B có đầu vào trước mốc nhưng chưa biết kết quả; C thuộc đợt tương lai. Ước lượng xác suất trễ hạn vẫn là bài phân lớp. Dự báo số tiền thu hồi là hồi quy. Nhãn chưa đến không tạo ra lớp mới.",
    ),
    task: p(
      "Run the lab's date rule on these inputs after changing the freeze to day 22. Which assumptions would still prohibit using a collection call after each observation's scoring time?",
      "Dùng quy tắc ngày của bài thực hành với dữ liệu trên, đổi mốc chốt sang cuối ngày 22. Dù đổi mốc, tại sao vẫn không được dùng cuộc gọi thu hồi phát sinh sau lúc chấm của từng quan sát?",
    ),
    answer: p(
      "A and B are eligible if their original features are available. C was scored by day 22 but its label remains pending. Later collection calls are still forbidden as features because the prediction-time information set did not contain them.",
      "A và B đủ điều kiện nếu có đặc trưng đúng thời điểm. C đã được chấm trước hoặc trong ngày 22 nhưng vẫn chờ nhãn. Cuộc gọi sau đó vẫn không được dùng làm đặc trưng: lúc dự báo chưa có thông tin đó.",
    ),
  },
  linear: {
    foundation: "linear-line",
    flow: p(
      "Separate the model equation, the loss used to fit it and the metric used to check it later. Learn to read an intercept and slope in their original units, then calculate a residual. In the notebook change one input at a time and compare predictions with a constant baseline on the same held-out population.",
      "Tách phương trình dự báo, hàm mất mát khi khớp và chỉ tiêu dùng để đánh giá. Học cách đọc hệ số chặn và hệ số dốc theo đúng đơn vị, rồi tính phần dư. Trong notebook, mỗi lần đổi một đầu vào và so với dự báo hằng trên cùng tập kiểm tra.",
    ),
    columns: [
      p("Hours", "Số giờ"),
      p("Observed cost (thousand VND)", "Chi phí quan sát (nghìn đồng)"),
      p("Predicted cost", "Chi phí dự báo"),
      p("Residual", "Phần dư"),
    ],
    rows: [
      ["2", "180", "170", "+10"],
      ["4", "200", "210", "−10"],
    ],
    explanation: p(
      "The fitted teaching equation is 130 + 20 × hours, in thousand VND. The slope adds 20 per hour, not 20 percent. Errors with opposite signs cancel if you sum them directly, but squared loss counts both as 100. This calculation reads a previously fitted model; it does not infer that two rows are enough to validate it.",
      "Phương trình minh họa đã khớp là 130 + 20 × số giờ, tính bằng nghìn đồng. Thêm một giờ làm dự báo tăng 20 nghìn, không phải 20%. Hai phần dư trái dấu triệt tiêu nếu cộng trực tiếp nhưng bình phương đều là 100. Ta đang đọc mô hình đã khớp, không phải kết luận hai dòng đủ để đánh giá mô hình.",
    ),
    task: p(
      "Run predictions for the rows shown, then replace the observed cost at four hours with 235. Report the signed residuals and mean squared error using the same fitted coefficients.",
      "Chạy dự báo cho các dòng, rồi đổi chi phí quan sát ở 4 giờ thành 235. Báo phần dư có dấu và sai số bình phương trung bình, không đổi hệ số.",
    ),
    answer: p(
      "The residuals are +10 and +25. The mean squared error is (100 + 625)/2 = 362.5 squared thousand-VND units. Coefficients and predictions have not changed; only one observed result changed.",
      "Phần dư là +10 và +25. Sai số bình phương trung bình là (100 + 625)/2 = 362,5, đơn vị (nghìn đồng)². Hệ số và dự báo giữ nguyên; chỉ đổi một giá trị quan sát.",
    ),
  },
  logistic: {
    foundation: "logistic-log-odds",
    flow: p(
      "Follow the output from score to probability to action. Logistic regression estimates a probability from features; the operational threshold translates it into a decision. Use validation data and an explicit cost or capacity criterion to choose the threshold. Evaluate once on the held-out test. Changing the cutoff does not retrain the model.",
      "Theo đầu ra từ điểm số đến xác suất rồi đến quyết định. Hồi quy logistic ước lượng xác suất từ đặc trưng; ngưỡng nghiệp vụ dùng xác suất để ra quyết định. Chọn ngưỡng trên tập kiểm định theo chi phí hay sức xử lý rõ ràng, rồi đánh giá một lần trên tập kiểm tra. Đổi ngưỡng không phải huấn luyện lại.",
    ),
    columns: [
      p("Case", "Hồ sơ"),
      p("Predicted probability", "Xác suất dự báo"),
      p("Actual event", "Có sự kiện"),
    ],
    rows: [
      ["A", "0.90", "1"],
      ["B", "0.65", "0"],
      ["C", "0.40", "1"],
      ["D", "0.10", "0"],
    ],
    explanation: p(
      "At a cutoff of 0.5 with the rule probability ≥ cutoff, A and B are flagged: one true positive and one false positive. C is missed. Reducing the cutoff to 0.4 admits C as well. The scores did not change, only which cases enter the review queue.",
      "Ở ngưỡng 0,5 với điều kiện xác suất ≥ ngưỡng, A và B được đánh dấu: một dương tính đúng, một dương tính giả. C bị bỏ sót. Hạ ngưỡng xuống 0,4 thì nhận thêm C. Điểm dự báo không đổi; chỉ danh sách chuyển đi xem lại đổi.",
    ),
    task: p(
      "Apply the same decision rule at cutoff 0.8. In the notebook check the flagged rows, misses and false alarms compared with cutoff 0.5.",
      "Áp cùng quy tắc với ngưỡng 0,8. Dùng notebook kiểm danh sách đánh dấu, số ca bỏ sót và báo động nhầm, so với ngưỡng 0,5.",
    ),
    answer: p(
      "Only A is flagged. B ceases to be a false alarm, C remains a miss, and accuracy increases on these four rows. This is not proof that the stricter cutoff is best on future data.",
      "Chỉ A được đánh dấu. B hết là báo động nhầm, C vẫn bị bỏ sót, độ chính xác tăng trên bốn dòng này. Chưa thể suy ngưỡng cao hơn tốt nhất cho dữ liệu tương lai.",
    ),
  },
  neighbors: {
    foundation: "neighbors-example-based",
    flow: p(
      "In K-nearest neighbors the chosen distance decides which observations can vote. Compare distances before choosing k; explain when the feature units can dominate the result. Fit any scaler on training data only, then use that same transform on validation and test data. Select k and tie handling before examining the final test.",
      "Trong KNN, khoảng cách quyết định quan sát nào được bỏ phiếu. So các khoảng cách trước khi chọn k; giải thích khi nào đơn vị của một biến có thể chi phối kết quả. Chỉ khớp bộ đổi thang đo trên tập huấn luyện rồi dùng lại cho tập kiểm định và kiểm tra. Chọn k và cách xử lý hòa trước khi xem tập cuối.",
    ),
    columns: [
      p("Neighbor", "Láng giềng"),
      p("Difference in months", "Chênh lệch tháng"),
      p("Difference in amount (thousand VND)", "Chênh lệch tiền (nghìn đồng)"),
      p("Class", "Lớp"),
    ],
    rows: [
      ["A", "2", "40", "0"],
      ["B", "10", "10", "1"],
      ["C", "1", "60", "0"],
    ],
    explanation: p(
      "With raw squared Euclidean distance, B is closest: 100 + 100 = 200, versus 1,604 and 3,601. In this illustrative rescaling, divide amount differences by 10; distances squared become 20, 101 and 37. With k = 1 the label changes even though the data did not. Validate the scale rather than selecting one because it gives a favored answer.",
      "Theo bình phương khoảng cách Euclid trên số gốc, B gần nhất: 100 + 100 = 200, so với 1.604 và 3.601. Nếu chia chênh lệch tiền cho 10 để minh họa đổi thang, bình phương khoảng cách lần lượt là 20, 101 và 37. Với k = 1, nhãn đổi dù dữ liệu không đổi. Hãy kiểm định cách đổi thang, không chọn chỉ vì ra nhãn mong muốn.",
    ),
    task: p(
      "In the KNN notebook use these three differences as a small test. Show the nearest label in both scalings at k = 1 and the majority label at k = 3.",
      "Dùng ba cặp chênh lệch trên làm phép thử nhỏ trong notebook KNN. Cho biết nhãn gần nhất ở k = 1 với hai thang và nhãn đa số ở k = 3.",
    ),
    answer: p(
      "Raw k = 1 gives class 1 from B; rescaled k = 1 gives class 0 from A. With uniform weights and k = 3 both give class 0 because two of the three labels are 0.",
      "k = 1 trên số gốc cho lớp 1 từ B; đổi thang thì cho lớp 0 từ A. Nếu phiếu có trọng số bằng nhau và k = 3, cả hai cho lớp 0 vì có hai nhãn 0.",
    ),
  },
  bayes: {
    foundation: "bayes-bayes-rule",
    flow: p(
      "Learn the distinction between class prior and feature likelihood before multiplying terms. Normalize only after calculating the scores for all classes. The naïve assumption is conditional independence within a class, not independence across the pooled data. Run the notebook with and without overlapping features and use held-out calibration evidence before interpreting scores as reliable probabilities.",
      "Phân biệt xác suất lớp ban đầu với xác suất thấy đặc trưng trong lớp trước khi nhân. Chỉ chuẩn hóa sau khi có điểm của mọi lớp. Giả định đơn giản là độc lập trong từng lớp, không phải trên toàn dữ liệu. Chạy notebook có và không có đặc trưng trùng thông tin; dùng dữ liệu để riêng trước khi tin xác suất dự báo sát thực tế.",
    ),
    columns: [
      p("Class", "Lớp"),
      p("Prior", "Xác suất lớp ban đầu"),
      p("Likelihood of signal", "Xác suất thấy dấu hiệu trong lớp"),
    ],
    rows: [
      ["1", "0.20", "0.60"],
      ["0", "0.80", "0.15"],
    ],
    explanation: p(
      "One positive signal gives scores 0.20×0.60 = 0.12 and 0.80×0.15 = 0.12. The normalized class-1 probability is 0.50. If you add an exact duplicate of the signal and treat it as independent, the scores change despite no new evidence.",
      "Một dấu hiệu dương cho điểm 0,20×0,60 = 0,12 và 0,80×0,15 = 0,12. Chuẩn hóa cho xác suất lớp 1 là 0,50. Nếu nhân thêm bản sao y hệt của dấu hiệu và coi là độc lập, điểm sẽ đổi dù không có bằng chứng mới.",
    ),
    task: p(
      "Run the scoring calculation with both copies treated as separate. Compare it to the single-signal result and explain the consequence of using the duplicated score.",
      "Chạy phép tính với cả hai bản sao như hai biến riêng. So với kết quả một dấu hiệu và giải thích hệ quả khi dùng điểm đã tính trùng.",
    ),
    answer: p(
      "The scores become 0.072 and 0.018. Normalizing yields 0.80 for class 1 instead of 0.50. The model counts the same information twice; the higher value does not establish stronger independent evidence.",
      "Hai điểm thành 0,072 và 0,018. Chuẩn hóa cho lớp 1 là 0,80 thay vì 0,50. Mô hình tính cùng thông tin hai lần; xác suất cao hơn không chứng minh có thêm bằng chứng độc lập.",
    ),
  },
  svm: {
    foundation: "svm-margin",
    flow: p(
      "Read the sign of a boundary score first, then interpret distance only with the fitted weight scale. The SVM objective balances margin and violations; a soft margin does not require every training point to be classified correctly. Use validation to choose scaling and the penalty, and do not report raw boundary scores as calibrated probabilities.",
      "Trước hết đọc dấu của điểm ranh giới, rồi mới suy khoảng cách theo thang trọng số đã khớp. Mục tiêu của SVM cân bằng độ rộng biên với vi phạm; biên mềm không bắt mọi dòng huấn luyện phải đúng. Chọn đổi thang và hệ số phạt trên tập kiểm định, không dùng điểm thô như xác suất đã hiệu chỉnh.",
    ),
    columns: [
      p("Point (x, y)", "Điểm (x, y)"),
      p("Score 2x − y − 1", "Điểm 2x − y − 1"),
      p("Side", "Phía"),
    ],
    rows: [
      ["(2, 1)", "2", "+"],
      ["(1, 1)", "0", "boundary"],
      ["(0, 1)", "−2", "−"],
    ],
    explanation: p(
      "The signed distance to the boundary is the score divided by √5, the magnitude of the weights (2, −1). Multiplying all coefficients by a positive constant changes the raw score but not the boundary, predicted side or distance. None of these quantities is an event probability.",
      "Khoảng cách có dấu là điểm chia √5, độ dài vectơ (2, −1). Nhân toàn bộ hệ số với một hằng số dương làm đổi điểm thô nhưng không đổi ranh giới, phía hay khoảng cách. Các số này không phải xác suất sự kiện.",
    ),
    task: p(
      "Use the SVM worksheet approach to compare score and distance at (3,2), first for the original rule and then after doubling every coefficient including the intercept.",
      "Dùng cách tính trong phiếu SVM để so điểm và khoảng cách tại (3,2), trước hết theo quy tắc gốc, sau đó nhân đôi mọi hệ số kể cả hệ số chặn.",
    ),
    answer: p(
      "Scores are 3 and 6, both positive. Distances are 3/√5 and 6/(2√5), the same value. Multiplying by a positive constant does not change the separating set.",
      "Điểm là 3 và 6, cả hai dương. Hai khoảng cách 3/√5 và 6/(2√5) bằng nhau. Nhân với hằng số dương không làm đổi tập điểm phân cách.",
    ),
  },
  trees: {
    foundation: "trees-split",
    flow: p(
      "A tree sends observations down explicit splits and makes a separate prediction in each leaf. Learn what the leaf predicts and how the split is judged. Distinguish smaller training loss from better test performance: a tiny leaf can reproduce noise instead of a stable pattern. Compare the result to a simpler tree chosen on validation data.",
      "Cây đưa quan sát qua các phép chia rồi dự báo riêng tại từng lá. Học lá dự báo gì và lấy tiêu chí nào để chọn phép chia. Sai số huấn luyện nhỏ hơn chưa chắc tốt hơn trên tập kiểm tra: lá quá ít dòng có thể học nhiễu. So với cây đơn giản hơn được chọn trên tập kiểm định.",
    ),
    columns: [
      p("Region", "Vùng"),
      p("Training outcomes", "Kết quả huấn luyện"),
      p("Leaf prediction", "Dự báo ở lá"),
      p("Squared error sum", "Tổng sai số bình phương"),
    ],
    rows: [
      ["Low", "10, 14", "12", "8"],
      ["High", "22, 26", "24", "8"],
    ],
    explanation: p(
      "A regression tree uses the leaf means. The unsplit mean is 18 with squared error sum 160; the split reduces that to 16. The improvement describes those four training observations. It does not justify arbitrary additional splits or say that high-region observations should be assigned a linear slope.",
      "Cây hồi quy dùng trung bình trong lá. Nếu không chia, trung bình là 18 và tổng sai số bình phương 160; sau chia còn 16. Cải thiện đó chỉ nói về bốn dòng huấn luyện, không biện minh chia thêm tùy ý hay gán một hệ số dốc cho vùng cao.",
    ),
    task: p(
      "Use the split-evaluation calculation on a changed high leaf with outcomes 22 and 34. Keep the low leaf unchanged and report the new leaf mean and post-split error.",
      "Chạy phép đánh giá phép chia khi hai kết quả ở lá cao đổi thành 22 và 34. Giữ lá thấp, báo trung bình mới của lá cao và tổng sai số sau chia.",
    ),
    answer: p(
      "High leaf predicts 28, with squared errors 36 + 36 = 72. Adding the unchanged low-leaf loss gives 80. This is a training calculation, not a held-out score.",
      "Lá cao dự báo 28, sai số bình phương 36 + 36 = 72. Cộng 8 của lá thấp được 80. Đây là lỗi trên dữ liệu huấn luyện, không phải điểm của tập để riêng.",
    ),
  },
  ensembles: {
    foundation: "ensembles-bagging",
    flow: p(
      "Start from one tree, then distinguish bootstrap row sampling from random feature choices at splits. Compare hard votes and probability averaging, and understand why out-of-bag rows can monitor fitting but do not replace a genuinely later test. More trees can stabilize some estimates, but cannot remove shared leakage or a flawed target definition.",
      "Bắt đầu từ một cây, rồi tách lấy mẫu bootstrap theo dòng khỏi chọn ngẫu nhiên đặc trưng tại nút. So bỏ phiếu nhãn với lấy trung bình xác suất. Quan sát ngoài mẫu bootstrap giúp theo dõi khi khớp nhưng không thay tập kiểm tra thật sự đến sau. Thêm cây có thể làm dự báo ổn định hơn, không sửa được rò rỉ chung hay mục tiêu định nghĩa sai.",
    ),
    columns: [
      p("Tree", "Cây"),
      p("Estimated positive probability", "Xác suất dương ước tính"),
      p("Vote at 0.50", "Phiếu ở ngưỡng 0,50"),
    ],
    rows: [
      ["1", "0.51", "1"],
      ["2", "0.51", "1"],
      ["3", "0.05", "0"],
    ],
    explanation: p(
      "The hard vote is class 1, two votes against one. The probability mean is about 0.357, below 0.50. The rules disagree because votes discard how far a probability lies from the threshold. Report which rule the system implements.",
      "Bỏ phiếu nhãn chọn lớp 1, hai phiếu so với một. Trung bình xác suất khoảng 0,357, dưới 0,50. Hai cách khác vì bỏ phiếu không giữ khoảng cách của xác suất đến ngưỡng. Cần ghi hệ thống dùng cách nào.",
    ),
    task: p(
      "In the ensemble notebook change only tree 3's probability to 0.49. Run the two aggregation rules and identify whether they now agree at 0.50.",
      "Trong notebook tổ hợp, chỉ đổi xác suất cây 3 thành 0,49. Chạy hai cách gộp và xem ở ngưỡng 0,50 chúng có cho cùng nhãn không.",
    ),
    answer: p(
      "Votes still give class 1. The mean is (0.51 + 0.51 + 0.49)/3 ≈ 0.5033, so averaging now also gives class 1. The change did not flip any individual vote.",
      "Bỏ phiếu vẫn chọn lớp 1. Trung bình (0,51 + 0,51 + 0,49)/3 ≈ 0,5033 nên lấy trung bình cũng chọn lớp 1. Không phiếu riêng lẻ nào đổi.",
    ),
  },
} satisfies Record<string, SectionExample>;

export type MlSectionKey = keyof typeof mlOpeningDepth;

export const mlOpeningPracticeCode = {
  learning: [
    "loans = [('A', 12, 19), ('B', 14, 22), ('C', 21, 26)]\nfreeze = 20",
    "for name, scored, known in loans:\n    group = 'future' if scored > freeze else 'pending' if known > freeze else 'training'\n    print(name, group)",
    "freeze = 22",
    ["A training", "B training", "C pending"],
  ],
  linear: [
    "hours = [2, 4]\nobserved = [180, 200]",
    "predicted = [130 + 20 * h for h in hours]\nerrors = [actual - fitted for actual, fitted in zip(observed, predicted)]\nprint(errors)\nprint(sum(error ** 2 for error in errors) / len(errors))",
    "observed = [180, 235]",
    ["[10, 25]", "362.5"],
  ],
  logistic: [
    "labels = [('A', .90, 1), ('B', .65, 0), ('C', .40, 1), ('D', .10, 0)]\nthreshold = .5",
    "flags = [name for name, score, actual in labels if score >= threshold]\nmisses = sum(score < threshold and actual == 1 for _, score, actual in labels)\nfalse_alarms = sum(score >= threshold and actual == 0 for _, score, actual in labels)\nprint(flags, misses, false_alarms)",
    "threshold = .8",
    ["['A'] 1 0"],
  ],
  neighbors: [
    "from collections import Counter\nrows = [('A', 2, 40, 0), ('B', 10, 10, 1), ('C', 1, 60, 0)]\namount_scale = 1\nk = 1",
    "ordered = sorted(rows, key=lambda r: r[1] ** 2 + (r[2] / amount_scale) ** 2)\nvotes = Counter(r[3] for r in ordered[:k])\nprint(amount_scale, k, votes.most_common(1)[0][0])",
    "for amount_scale, k in [(1, 1), (10, 1), (1, 3), (10, 3)]:",
    ["1 1 1", "10 1 0", "1 3 0", "10 3 0"],
  ],
  bayes: [
    "copies = 1",
    "positive = .20 * .60 ** copies\nnegative = .80 * .15 ** copies\nprint(round(positive / (positive + negative), 2))",
    "copies = 2",
    ["0.8"],
  ],
  svm: [
    "from math import hypot\nx, y = 2, 1\na, b, c = 2, -1, -1\nscale = 1",
    "weights = a * scale, b * scale, c * scale\nu, v, s = weights\nscore = u * x + v * y + s\nprint(score, round(score / hypot(u, v), 5))",
    "x, y = 3, 2\nfor scale in [1, 2]:",
    ["3 1.34164", "6 1.34164"],
  ],
  trees: [
    "leaves = [[10, 14], [22, 26]]",
    "means = [sum(leaf) / len(leaf) for leaf in leaves]\nloss = sum((y - mean) ** 2 for leaf, mean in zip(leaves, means) for y in leaf)\nprint(means, loss)",
    "leaves = [[10, 14], [22, 34]]",
    ["[12.0, 28.0] 80.0"],
  ],
  ensembles: [
    "probs = [.51, .51, .05]\ncutoff = .50",
    "vote = sum(p >= cutoff for p in probs) > len(probs) / 2\nmean = sum(probs) / len(probs)\nprint(int(vote), round(mean, 4), int(mean >= cutoff))",
    "probs = [.51, .51, .49]",
    ["1 0.5033 1"],
  ],
} as const satisfies Record<
  MlSectionKey,
  readonly [
    setup: string,
    calculation: string,
    mutation: string,
    expected: readonly string[],
  ]
>;

export function mlOpeningNotebookPractice(
  key: MlSectionKey,
  solution: boolean,
) {
  const [setup, calculation, mutation] = mlOpeningPracticeCode[key];
  if (!solution) return [setup, calculation];
  return [
    setup,
    mutation.endsWith(":")
      ? mutation +
        "\n" +
        calculation
          .split("\n")
          .map((line) => "    " + line)
          .join("\n")
      : mutation + "\n" + calculation,
  ];
}

export const mlOpeningNotebookPath = (
  key: MlSectionKey,
  lang: 0 | 1,
  solution = false,
) =>
  `/course-materials/practice/machine-learning/${key}-opening-${solution ? "solution-" : ""}${lang ? "vi" : "en"}.ipynb`;

export function mlOpeningBody(key: MlSectionKey, lang: 0 | 1) {
  const item: SectionExample = mlOpeningDepth[key];
  const reading = mlTheoryFirst[item.foundation];
  const row = (values: readonly string[]) => "| " + values.join(" | ") + " |";
  const table = [
    row(item.columns.map((label) => label[lang])),
    row(item.columns.map(() => "---")),
    ...item.rows.map(row),
  ].join("\n");
  const source = `${reading.reading[lang]} [Source](${statisticalLearningPdf}#page=${reading.page})`;
  const worksheet = `/course-materials/further-reading/machine-learning-${key}-${lang ? "vi" : "en"}.pdf`;
  const starter = mlOpeningNotebookPath(key, lang);
  const solution = mlOpeningNotebookPath(key, lang, true);
  const tryIt = p(
    item.task[0] +
      `\n\n[Download the Jupyter starter](${starter}). Run both cells, edit the stated inputs or setting, then rerun the calculation.`,
    item.task[1] +
      `\n\n[Tải notebook Jupyter để làm bài](${starter}). Chạy hai ô, sửa dữ liệu hoặc thiết lập đã nêu, rồi chạy lại ô tính.`,
  );
  const result = p(
    item.answer[0] +
      `\n\n[Download the worked notebook](${solution}) to check your reasoning after attempting the exercise.`,
    item.answer[1] +
      `\n\n[Tải notebook lời giải](${solution}) để đối chiếu sau khi tự làm.`,
  );
  return [
    lang
      ? "## Học phần này theo trình tự nào?"
      : "## How to study this section",
    item.flow[lang],
    source,
    lang
      ? `[Tải phiếu thực hành của phần (PDF tiếng Việt)](${worksheet})`
      : `[Download the section worksheet (English PDF)](${worksheet})`,
    lang
      ? "## Theo dõi kết quả trên dữ liệu giả lập"
      : "## Trace the result on synthetic data",
    table,
    item.explanation[lang],
    independentPractice([tryIt, result], lang),
  ].join("\n\n");
}
