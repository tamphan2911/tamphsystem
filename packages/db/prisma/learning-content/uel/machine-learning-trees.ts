import { decisionTopic as d, moduleBuilder, p } from "./module-kit";
import { machineLearningLabs } from "./machine-learning-labs";
const chapter = moduleBuilder("machine-learning");

const trees = chapter(
  "trees",
  [
    d(
      "split",
      p("Recursive decisions and leaves", "Quyết định đệ quy và nút lá"),
      p(
        "A decision tree partitions feature space with a series of tests. An internal node splits examples; a leaf stores a class distribution or another prediction summary.",
        "Cây quyết định phân vùng không gian đặc trưng bằng chuỗi kiểm tra. Nút trong chia ví dụ; nút lá giữ phân phối lớp hoặc kết quả tóm tắt.",
      ),
      p(
        "Trace each observation's path through explicit inequalities. Use only features known before the outcome and verify which side includes exact equality.",
        "Lần mỗi quan sát theo bất đẳng thức. Chỉ dùng biến có trước kết quả và kiểm phía chứa điểm bằng.",
      ),
      p(
        "A root uses amount ≤ 500 then a child tests account age. A record at exactly 500 follows the left branch regardless of the downstream class.",
        "Nút gốc dùng số tiền ≤ 500 rồi nút con kiểm tuổi tài khoản. Dòng đúng 500 đi trái bất kể lớp cuối.",
      ),
      p(
        "Tree thresholds are learned from data and do not automatically reflect law, business policy or causal breakpoints.",
        "Ngưỡng cây học từ dữ liệu, không mặc nhiên là luật, chính sách hay điểm gãy nhân quả.",
      ),
      p(
        "A chart labels the fitted split as a binding business rule and ignores which side contains equality.",
        "Biểu đồ ghi phép chia đã khớp thành quy định bắt buộc và bỏ phía chứa dấu bằng.",
      ),
      p(
        "Read the path and boundary literally and distinguish a learned rule from a policy.",
        "Đọc đúng đường đi và điểm biên, tách luật học với chính sách.",
      ),
      p(
        "Replace every learned split with a mandatory rule.",
        "Biến mọi phép chia học được thành quy định bắt buộc.",
      ),
      p(
        "Trace a boundary case and confirm leaf sample count, label order and estimated probability.",
        "Lần một ca biên, xác nhận cỡ mẫu lá, thứ tự nhãn và xác suất ước lượng.",
      ),
    ),
    d(
      "impurity",
      p("Gini impurity and split gain", "Độ hỗn tạp Gini và mức giảm khi chia"),
      p(
        "Gini impurity is one minus the sum of squared class proportions. A split reduces impurity when its weighted child average is below the parent's.",
        "Độ hỗn tạp Gini bằng một trừ tổng bình phương tỷ trọng lớp. Chia giảm hỗn tạp nếu trung bình có trọng số nút con thấp hơn nút cha.",
      ),
      p(
        "Compute each node's class proportions, then weight child impurities by the share of samples passed to each side. Compare candidates on a common parent.",
        "Tính tỷ trọng lớp từng nút rồi cân hỗn tạp nút con bằng tỷ lệ mẫu qua mỗi nhánh. So ứng viên trên cùng nút cha.",
      ),
      p(
        "A parent with half positives has Gini 0.5. Two equal-size children with 80% and 20% positive each have Gini 0.32, giving gain 0.18.",
        "Nút cha nửa dương có Gini 0,5. Hai con cỡ bằng nhau với 80% và 20% dương cùng Gini 0,32, giảm 0,18.",
      ),
      p(
        "The purest tiny node may barely improve the weighted average. Gini gain is a training criterion, not a holdout metric.",
        "Nút nhỏ thuần nhất có thể chỉ cải thiện trung bình rất ít. Giảm Gini là tiêu chí học, không phải chỉ số ngoài mẫu.",
      ),
      p(
        "A threshold isolates two positives into a pure leaf and leaves most records almost unchanged.",
        "Ngưỡng tách hai ca dương thành lá thuần, để phần lớn hồ sơ gần như không đổi.",
      ),
      p(
        "Weight the impurities by child sizes before comparing with another split.",
        "Cân hỗn tạp theo cỡ nút con trước khi so chia khác.",
      ),
      p(
        "Select any split with one pure child regardless of what happens to the other child.",
        "Chọn phép chia có một con thuần mà không xét con kia.",
      ),
      p(
        "Check counts conserve between parent and children and reproduce the weighted gain from raw counts.",
        "Kiểm số đếm bảo toàn từ cha xuống con và tính lại mức giảm từ số gốc.",
      ),
    ),
    d(
      "pruning",
      p("Early stopping and pruning", "Dừng sớm và cắt tỉa"),
      p(
        "Early stopping limits growth by depth, leaf size or gain. Cost-complexity pruning trades fit against the number of leaves after growth.",
        "Dừng sớm giới hạn độ sâu, cỡ lá hoặc mức giảm. Cắt tỉa theo chi phí-độ phức tạp đổi độ khớp lấy số lá sau khi mọc.",
      ),
      p(
        "Compare depth, minimum leaf size and pruning coefficients on validation data; inspect small leaves and use a simple classifier as a benchmark.",
        "So độ sâu, cỡ lá tối thiểu và hệ số cắt trên kiểm định; xem lá nhỏ và dùng mô hình đơn giản làm chuẩn.",
      ),
      p(
        "A fully grown tree assigns one rare account to a pure positive leaf. Increasing minimum leaf size can sacrifice perfect fit but reduce variance in new batches.",
        "Cây đầy đủ đưa một hồ sơ hiếm vào lá dương thuần. Tăng cỡ lá tối thiểu có thể mất khớp hoàn hảo nhưng giảm biến động qua lô mới.",
      ),
      p(
        "Pruning can remove meaningful rare patterns. Assess rare-event costs and compare leaf support before accepting a new depth.",
        "Cắt tỉa có thể bỏ mẫu hiếm thật. Xét chi phí sự kiện hiếm và số dòng ở lá trước khi chọn độ sâu mới.",
      ),
      p(
        "An unpruned tree performs perfectly in training but has high variation between validation folds.",
        "Cây chưa tỉa hoàn hảo ở mẫu học nhưng dao động cao giữa phần kiểm định.",
      ),
      p(
        "Tune pruning or stopping criteria with validation and examine leaf sizes and minority errors.",
        "Chọn cắt hoặc dừng bằng kiểm định và xem cỡ lá và lỗi lớp thiểu số.",
      ),
      p(
        "Keep the fully grown tree because it explains every training case.",
        "Giữ cây tối đa vì giải thích mọi ca học.",
      ),
      p(
        "Compare training and held-out error curves and save the final tree with its hyperparameter choices.",
        "So đường lỗi học và giữ lại, lưu cây cuối cùng với tham số đã chọn.",
      ),
    ),
    d(
      "tree-interpretation",
      p(
        "Visual explanations and limits",
        "Trực quan cây và giới hạn diễn giải",
      ),
      p(
        "A tree diagram shows fitted paths and leaf support. Feature importance from training impurity reduction describes the fitted tree, not a causal relationship.",
        "Sơ đồ cây thể hiện đường khớp và số dòng ở lá. Tầm quan trọng từ giảm hỗn tạp học mô tả cây khớp, không phải quan hệ nhân quả.",
      ),
      p(
        "Use concise feature names and units, report leaf counts, and validate branches when correlated inputs can substitute for each other.",
        "Đặt tên và đơn vị biến rõ ràng, báo số lá, và kiểm nhánh khi biến tương quan có thể thế nhau.",
      ),
      p(
        "Changing only training rows can swap a root split between two highly correlated balances without materially changing prediction error.",
        "Chỉ đổi mẫu học có thể làm gốc đổi giữa hai số dư tương quan mạnh mà lỗi dự báo không đổi đáng kể.",
      ),
      p(
        "Single trees are interpretable locally but can be unstable globally. A simple diagram can still obscure subgroup errors.",
        "Cây đơn dễ đọc từng ca nhưng có thể bất ổn toàn cục. Sơ đồ đơn giản vẫn có thể che lỗi nhóm.",
      ),
      p(
        "The diagram puts a variable at the root, and a manager calls it the dominant cause.",
        "Sơ đồ đặt một biến ở gốc và quản lý gọi nó là nguyên nhân chính.",
      ),
      p(
        "Explain it as predictive association and compare stability under folds and related inputs.",
        "Giải thích là liên hệ dự báo và so ổn định qua phần chia, biến liên quan.",
      ),
      p(
        "Use root position alone as evidence of causality.",
        "Chỉ dùng vị trí gốc làm bằng chứng nhân quả.",
      ),
      p(
        "Show a decision trace and review subgroup and time-slice errors alongside the tree visualization.",
        "Thể hiện đường quyết định, rà lỗi theo nhóm và thời gian cùng hình cây.",
      ),
    ),
  ],
  [
    p(
      "A synthetic review tree produces a short rule, yet a deep version with very small leaves wins the training comparison.",
      "Cây rà mô phỏng cho luật ngắn, nhưng phiên bản sâu với lá rất nhỏ thắng so sánh học.",
    ),
    p(
      "Manually score one split, tune a constrained tree and analyze the path and held-out errors around a boundary case.",
      "Tính tay một phép chia, chọn cây có giới hạn rồi phân tích đường đi và lỗi giữ lại quanh một ca biên.",
    ),
    p(
      "Show counts, weighted impurities, the validation protocol and the simplicity–error tradeoff.",
      "Hiện số đếm, hỗn tạp có trọng số, quy trình kiểm định và đánh đổi đơn giản–lỗi.",
    ),
  ],
  {
    name: p("Weighted Gini improvement", "Mức giảm Gini có trọng số"),
    definition: p(
      "The parent contains exactly 100 records with two classes. These counts partition its positive cases and total records.",
      "Nút cha có đúng 100 dòng thuộc hai lớp. Số đếm chia ca dương và tổng dòng của nút cha.",
    ),
    labels: [
      p("Positive cases in left child", "Ca dương nhánh trái"),
      p("Positive cases in right child", "Ca dương nhánh phải"),
      p("Total records in left child", "Tổng dòng nhánh trái"),
      p("Weighted Gini improvement", "Mức giảm Gini có trọng số"),
    ],
    rule: p(
      "Calculate Gini = 2p(1−p) for the parent and both children. Weight children by their record shares and subtract the weighted average from parent Gini.",
      "Tính Gini = 2p(1−p) ở cha và hai con. Cân các con bằng tỷ trọng dòng rồi lấy Gini cha trừ trung bình đó.",
    ),
    interpretation: p(
      "A pure child may contribute little when very small. Compare gains on the same parent sample.",
      "Con thuần có thể ít đóng góp nếu quá nhỏ. Chỉ so mức giảm trên cùng mẫu cha.",
    ),
    examples: [
      [40, 10, 50],
      [40, 10, 65],
      [18, 12, 36],
    ],
    calculate: (a, b, c) => {
      const g = (positive: number, total: number) =>
        2 * (positive / total) * (1 - positive / total);
      return (
        g(a + b, 100) - (c / 100) * g(a, c) - ((100 - c) / 100) * g(b, 100 - c)
      );
    },
    samples: (i) => [2 + ((2 * i) % 23), 3 + ((3 * i) % 25), 30 + (i % 39)],
    python:
      "def gini(positive, total):\n    proportion = positive / total\n    return 2 * proportion * (1 - proportion)\n\nright = 100 - c\nanswer = gini(a + b, 100) - (c * gini(a, c) + right * gini(b, right)) / 100",
  },
  {
    localLabs: machineLearningLabs.trees,
    reading: [
      "scikit-learn: decision trees",
      "https://scikit-learn.org/stable/modules/tree.html",
      p(
        "Compare splitting criteria and cost-complexity pruning.",
        "So tiêu chí chia và cắt tỉa theo chi phí-độ phức tạp.",
      ),
    ],
  },
);

const ensembles = chapter(
  "ensembles",
  [
    d(
      "bagging",
      p("Bagging and variance reduction", "Bagging và giảm phương sai"),
      p(
        "Bootstrap aggregating, or bagging, fits models to resampled training data and aggregates predictions. It reduces variance when learners make partly independent errors.",
        "Gộp bootstrap, hay bagging, khớp mô hình trên mẫu học rút lại rồi gộp dự báo. Cách này giảm phương sai khi lỗi của các mô hình có phần độc lập.",
      ),
      p(
        "Sample observations with replacement for each training subset, fit separate trees and average the class estimates or outcomes.",
        "Lấy mẫu có hoàn lại cho mỗi tập con học, khớp cây riêng và trung bình ước lượng lớp hoặc kết quả.",
      ),
      p(
        "A row can appear multiple times in one subset and be absent in another. Such training differences make some tree predictions vary.",
        "Dòng có thể lặp trong một tập con, vắng ở tập khác. Khác biệt tập học làm vài dự báo cây đổi.",
      ),
      p(
        "If trees make identical errors, averaging gives no variance reduction. More trees do not remove shared bias.",
        "Cây lỗi giống nhau thì trung bình không giảm phương sai. Thêm cây không xóa độ chệch chung.",
      ),
      p(
        "A developer fits 100 deterministic trees to exactly the same data and settings.",
        "Lập trình viên khớp 100 cây tất định trên đúng cùng dữ liệu và thiết lập.",
      ),
      p(
        "Introduce meaningful resampling and check whether prediction errors diversify.",
        "Đưa lấy mẫu lại có ý nghĩa rồi kiểm lỗi dự báo có phân tán không.",
      ),
      p(
        "Assume 100 identical trees inevitably boost performance.",
        "Giả định 100 cây giống hệt chắc chắn tăng hiệu quả.",
      ),
      p(
        "Compare variation among trees and ensemble predictions against a single tree on matched validation rows.",
        "So thay đổi giữa cây và dự báo tổ hợp với cây đơn trên dòng kiểm định khớp.",
      ),
    ),
    d(
      "feature-sampling",
      p(
        "Random forests and feature subsampling",
        "Rừng ngẫu nhiên và lấy mẫu đặc trưng",
      ),
      p(
        "A random forest combines randomized trees. Considering a subset of features at each split can reduce dependence between trees compared with bagging alone.",
        "Rừng ngẫu nhiên gộp cây ngẫu nhiên. Xét tập con đặc trưng mỗi phép chia có thể giảm phụ thuộc giữa cây so chỉ bagging.",
      ),
      p(
        "Tune feature subsampling, leaf requirements and tree count under a resource budget. Compare predictive error and stability to a tuned single tree.",
        "Chọn số biến xét, cỡ lá và số cây dưới ngân sách. So lỗi và ổn định với cây đơn đã chọn.",
      ),
      p(
        "When every tree sees one dominant predictor at the root, many split the same way. Random feature subsets let alternative signals appear in some trees.",
        "Khi mọi cây thấy một biến mạnh ở gốc, nhiều cây chia giống. Chọn biến ngẫu nhiên cho tín hiệu phụ xuất hiện ở vài cây.",
      ),
      p(
        "Too few informative variables per split can weaken trees. A forest can still overfit leaked fields or unrepresentative data.",
        "Quá ít biến hữu ích mỗi lần chia có thể làm cây yếu. Rừng vẫn có thể khớp dữ liệu rò hoặc mẫu không đại diện.",
      ),
      p(
        "A forest depends on a rare, noisy field that disappeared after a system migration.",
        "Rừng phụ thuộc trường hiếm, nhiễu đã biến mất sau di chuyển hệ thống.",
      ),
      p(
        "Audit availability and validate chronologically, tuning feature and leaf settings on comparable periods.",
        "Kiểm biến sẵn có và kiểm định theo thời gian, chọn thiết lập biến và lá ở kỳ tương đương.",
      ),
      p(
        "Increase tree count and assume the missing-feature problem disappears.",
        "Tăng số cây rồi coi vấn đề biến thiếu biến mất.",
      ),
      p(
        "Check feature definitions and held-out coverage, then compare error and prediction latency.",
        "Kiểm định nghĩa biến và độ phủ giữ lại, rồi so lỗi và độ trễ.",
      ),
    ),
    d(
      "out-of-bag",
      p(
        "Out-of-bag estimates and a held-out future test",
        "Ước lượng ngoài túi và kiểm tra tương lai riêng",
      ),
      p(
        "A row's out-of-bag (OOB) prediction uses trees whose bootstrap samples did not include that row. It is an internal error estimate.",
        "Dự báo ngoài túi OOB của dòng dùng các cây có mẫu bootstrap không chứa dòng đó. Đây là ước lượng lỗi nội bộ.",
      ),
      p(
        "Check that enough trees omit each row. For future forecasts or related records, validate on temporal or group splits as well.",
        "Kiểm đủ cây bỏ mỗi dòng. Với dự báo tương lai hoặc dòng liên quan, kiểm thêm chia theo thời gian hoặc nhóm.",
      ),
      p(
        "A row can be OOB for one tree while another row from the same customer fits that tree. This does not test a new customer.",
        "Dòng có thể ngoài túi cho cây còn dòng khác cùng khách giúp khớp cây đó. Không kiểm được khách mới.",
      ),
      p(
        "A small forest can leave rows with inadequate OOB votes. OOB cannot fix preprocessing fitted on all data before modeling.",
        "Rừng nhỏ có thể thiếu phiếu OOB cho vài dòng. OOB không sửa tiền xử lý đã khớp toàn bộ trước học.",
      ),
      p(
        "A high OOB score is used to claim performance in an unseen future economic period.",
        "Điểm OOB cao được dùng khẳng định hiệu quả trong kỳ kinh tế tương lai chưa gặp.",
      ),
      p(
        "Use OOB as an internal diagnostic and require a matching future-period test for that claim.",
        "Dùng OOB chẩn đoán nội bộ và yêu cầu kiểm tra kỳ tương lai phù hợp trước kết luận.",
      ),
      p(
        "Skip future holdouts because OOB is always as strong a test.",
        "Bỏ kỳ tương lai vì OOB luôn mạnh tương đương.",
      ),
      p(
        "Report OOB vote coverage and differences versus a holdout matching intended deployment.",
        "Báo độ phủ phiếu OOB và chênh so mẫu giữ lại khớp nơi triển khai.",
      ),
    ),
    d(
      "importance",
      p(
        "Permutation importance and model comparison",
        "Tầm quan trọng hoán vị và so mô hình",
      ),
      p(
        "Permutation importance measures the change in held-out score when one feature is shuffled. Impurity-based importance aggregates training split reductions.",
        "Tầm quan trọng hoán vị đo đổi điểm giữ lại khi xáo một biến. Tầm quan trọng theo hỗn tạp tổng hợp mức giảm khi chia trong học.",
      ),
      p(
        "Repeat shuffles to measure uncertainty and interpret correlated features carefully. Report forecast quality and resource costs alongside importance.",
        "Lặp xáo để đo bất định và đọc biến tương quan thận trọng. Kèm chất lượng dự báo và chi phí tài nguyên.",
      ),
      p(
        "If two fee variables are interchangeable, shuffling one alone may barely change error even when shuffling both substantially degrades performance.",
        "Hai biến phí gần thay nhau, xáo riêng một biến ít đổi lỗi dù xáo cả hai làm kém rõ.",
      ),
      p(
        "Shuffling can create unrealistic combinations of related features. A large error increase does not prove causality.",
        "Xáo biến liên hệ có thể tạo tổ hợp phi thực tế. Lỗi tăng nhiều không chứng minh nhân quả.",
      ),
      p(
        "A field with many cut points ranks high by training impurity but a held-out shuffle barely changes scores.",
        "Trường nhiều ngưỡng có hạng cao theo hỗn tạp học nhưng hoán vị giữ lại ít đổi điểm.",
      ),
      p(
        "Compare repeated permutation tests on held-out cases and inspect related inputs jointly.",
        "So nhiều lần hoán vị trên mẫu giữ lại và xét đầu vào liên quan cùng nhau.",
      ),
      p(
        "Interpret impurity importance as economic impact in a causal diagram.",
        "Diễn giải tầm quan trọng hỗn tạp là tác động kinh tế trong sơ đồ nhân quả.",
      ),
      p(
        "Present evaluation metrics on the same test cohort and mark which findings are predictive only.",
        "Báo chỉ số cùng lứa kiểm tra và đánh dấu kết luận chỉ có nghĩa dự báo.",
      ),
    ),
  ],
  [
    p(
      "A forest helps a simulated review queue but a report treats OOB and high feature rankings as final evidence of performance and causation.",
      "Rừng giúp hàng đợi mô phỏng nhưng báo cáo coi OOB và hạng biến cao là bằng chứng cuối về hiệu quả, nhân quả.",
    ),
    p(
      "Compare the forest with a tree and a simple classifier, report costs and quality, and propose a model audit.",
      "So rừng với cây và mô hình đơn giản, báo chi phí, chất lượng rồi đề xuất kiểm mô hình.",
    ),
    p(
      "Keep the final evaluation independent, show OOB coverage and permutation uncertainty, and explain what importance cannot establish.",
      "Giữ kiểm tra cuối độc lập, nêu độ phủ OOB và bất định hoán vị, giải thích tầm quan trọng không chứng minh điều gì.",
    ),
  ],
  {
    name: p(
      "Variance of a correlated ensemble average",
      "Phương sai trung bình tổ hợp có tương quan",
    ),
    definition: p(
      "This stylized ensemble has equally variable predictions with one common pairwise correlation. Predictions are averaged, not voted as binary labels.",
      "Tổ hợp minh họa có dự báo cùng phương sai và chung một tương quan từng cặp. Dự báo lấy trung bình, không bỏ phiếu nhị phân.",
    ),
    labels: [
      p("Variance per learner", "Phương sai mỗi mô hình"),
      p("Number of learners", "Số mô hình"),
      p("Pairwise correlation (%)", "Tương quan từng cặp (%)"),
      p("Variance of average prediction", "Phương sai dự báo trung bình"),
    ],
    rule: p(
      "Multiply individual variance by [1 + (number−1) × correlation fraction] / number.",
      "Nhân phương sai riêng với [1 + (số mô hình−1) × tương quan phần số] / số mô hình.",
    ),
    interpretation: p(
      "Without correlation, variance falls inversely with ensemble size. Positive correlation gives the average a shared variance component.",
      "Không tương quan, phương sai giảm nghịch với số mô hình. Tương quan dương tạo phần phương sai chung cho trung bình.",
    ),
    examples: [
      [16, 25, 30],
      [16, 25, 5],
      [25, 40, 18],
    ],
    calculate: (a, b, c) => (a * (1 + ((b - 1) * c) / 100)) / b,
    samples: (i) => [12 + i, 5 + (i % 41), 7 + (i % 61)],
    python:
      "correlation = c / 100\nanswer = a * (1 + (b - 1) * correlation) / b",
  },
  {
    localLabs: machineLearningLabs.ensembles,
    reading: [
      "scikit-learn: forests of randomized trees",
      "https://scikit-learn.org/stable/modules/ensemble.html#forests-of-randomized-trees",
      p(
        "Compare random forests with single trees and review out-of-bag estimates.",
        "So rừng với cây đơn rồi ôn ước lượng ngoài túi.",
      ),
    ],
    video: {
      id: "J4Wdy0Wc_xQ",
      minutes: 11,
      credit: "StatQuest with Josh Starmer",
      title: p(
        "Building and evaluating a random forest",
        "Xây dựng và đánh giá rừng ngẫu nhiên",
      ),
      focus: p(
        "Watch how bootstrap draws and random feature subsets affect the forest. Identify why points are out-of-bag for a tree.",
        "Xem bootstrap và chọn tập biến ngẫu nhiên đổi rừng ra sao. Xác định vì sao có điểm ngoài túi của cây.",
      ),
      summary: p(
        "A forest combines randomized predictions. Out-of-bag scoring is useful internally, but a time or group holdout may still be required.",
        "Rừng gộp dự báo ngẫu nhiên. Điểm ngoài túi hữu ích nội bộ, nhưng vẫn có thể cần mẫu giữ lại theo thời gian hoặc nhóm.",
      ),
    },
  },
);

export const treeModules = [trees, ensembles] as const;
