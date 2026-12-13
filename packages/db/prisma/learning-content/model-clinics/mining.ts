import { node, p, value } from "../lesson-figures/model";
import { section, type Clinic } from "./model";

const weka = {
  label: p(
    "Witten et al.: Weka workbench and evaluation manual",
    "Witten và cộng sự: Hướng dẫn sử dụng Weka và đánh giá mô hình",
  ),
  url: "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf",
};

export const miningClinics = [
  {
    key: "feature-availability",
    module: "data-mining-workflow",
    lesson: "cutoff-concept",
    title: p(
      "Audit when each feature actually became available",
      "Kiểm tra lúc nào từng biến thực sự có thể dùng để dự báo",
    ),
    opening: p(
      "Audit an order-level prediction using event and availability timestamps. Identify a feature that exists in today’s extract but could not have been used at decision time.",
      "Dùng mốc sự kiện và mốc hệ thống nhận dữ liệu để kiểm tra bài toán dự báo theo đơn hàng. Nhận ra biến có trong tệp hiện tại nhưng chưa thể dùng lúc ra quyết định.",
    ),
    theory: [
      section(
        p(
          "Two clocks, one decision time",
          "Hai loại thời điểm, một mốc ra quyết định",
        ),
        p(
          "The event time records when something happened. The availability time records when the system could first retrieve it. A point-in-time dataset for forecasting must respect both: the feature reflects past information and is known when the model makes its decision. A later database import may carry old event dates and still leak knowledge about the future into a historical training row.",
          "Thời điểm sự kiện cho biết việc xảy ra lúc nào. Thời điểm có dữ liệu cho biết khi nào hệ thống mới tra cứu được thông tin đó. Tập dữ liệu dự báo theo thời điểm phải thỏa cả hai: thông tin thuộc về quá khứ và đã có lúc mô hình đưa ra dự báo. Một bản ghi được nhập muộn có thể mang ngày sự kiện cũ nhưng vẫn làm rò rỉ thông tin vào dòng dữ liệu huấn luyện của thời điểm trước đó.",
        ),
      ),
      section(
        p(
          "Prediction inputs and labels have opposite roles",
          "Biến đầu vào và nhãn có vai trò khác nhau",
        ),
        p(
          "Predictors must be known at the decision time; the label can be determined after a fixed outcome window. Keep a record of how missing values were handled at the cutoff. An order that has not reached the end of its delivery window is not automatically on time. When rebuilding snapshots, use the versions available then, not the latest corrected row.",
          "Biến đầu vào phải sẵn có lúc ra quyết định; nhãn được xác định sau khi hết khoảng thời gian quan sát kết quả. Hãy lưu cách xử lý giá trị còn thiếu tại mốc dự báo. Đơn hàng chưa đến hạn giao không thể tự động gắn nhãn giao đúng hạn. Khi dựng lại dữ liệu quá khứ, dùng phiên bản từng có tại thời điểm đó, không dùng bản sửa mới nhất.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Feature availability at a 09:00 decision cutoff",
        "Kiểm tra dữ liệu tại mốc dự báo 09:00",
      ),
      caption: p(
        "Simulated warehouse data. Compare the timestamp at which the feature was first queryable, not just the recorded event time.",
        "Dữ liệu kho giả lập. Hãy so thời điểm sớm nhất có thể tra cứu biến, không chỉ nhìn giờ ghi trên sự kiện.",
      ),
      corner: p("Candidate feature", "Biến dự kiến"),
      columns: [
        p("Event", "Sự kiện"),
        p("Available", "Tra cứu được"),
        p("Use at 09:00?", "Dùng lúc 09:00?"),
      ],
      rows: [
        {
          label: p("Order created", "Tạo đơn"),
          cells: [value("08:50"), value("08:50"), p("Yes", "Có")],
        },
        {
          label: p("Carrier scan", "Đơn vị vận chuyển quét mã"),
          cells: [value("08:55"), value("09:20"), p("No", "Không")],
        },
        {
          label: p(
            "Urgency flag assigned by triage",
            "Cờ ưu tiên do bộ phận xử lý gắn",
          ),
          cells: [value("09:05"), value("09:05"), p("No", "Không")],
        },
      ],
    },
    worked: p(
      "A warehouse ranks orders at 09:00 for a daily intervention. A carrier’s scan took place at 08:55 but arrived at 09:20. The scan could not have been used; a historical join on event time alone would include it. Keep the 09:00 row with scan missing or use a feature that explicitly represents 'not yet observed'. Determine the delivery label only after the delivery window has closed.",
      "Kho xếp hạng đơn cần xử lý lúc 09:00. Mã vận chuyển được quét lúc 08:55 nhưng dữ liệu về hệ thống lúc 09:20. Mô hình lúc 09:00 không thể dùng thông tin này; nếu ghép dữ liệu quá khứ chỉ theo giờ quét thì sẽ dùng nhầm. Giữ dòng dự báo 09:00 với giá trị quét còn thiếu hoặc tạo biến thể hiện rõ 'chưa quan sát được'. Chỉ gắn nhãn kết quả sau khi đã hết thời hạn giao hàng.",
    ),
    task: p(
      "An address is entered at 08:50, corrected at 09:10 and overwritten in the export. Which version can you use at 09:00? What should you do if the old value cannot be recovered?",
      "Địa chỉ được nhập lúc 08:50, sửa lúc 09:10 và bị ghi đè trong tệp xuất. Phiên bản nào dùng được lúc 09:00? Làm gì nếu không khôi phục được giá trị cũ?",
    ),
    solution: p(
      "Only the 08:50 version could be used at 09:00. Recover it from a version log or a snapshot if available. Otherwise omit the overwritten feature or mark it unavailable in the historical replay and report the limitation. Do not substitute the corrected value.",
      "Chỉ phiên bản 08:50 dùng được lúc 09:00. Khôi phục từ nhật ký phiên bản hoặc bản chụp dữ liệu nếu có. Nếu không, bỏ biến bị ghi đè hoặc đánh dấu chưa có dữ liệu khi mô phỏng quá khứ, đồng thời nêu hạn chế. Không điền giá trị đã sửa vào chỗ trống.",
    ),
    sources: [weka],
    check: {
      prompt: p(
        "At a 15:00 cutoff, a payment reversal occurred at 14:40 and reached the data store at 15:10. Can its recorded amount be used to score the case at 15:00?",
        "Mô hình chấm điểm lúc 15:00. Giao dịch đảo tiền phát sinh lúc 14:40 nhưng đến kho dữ liệu lúc 15:10. Có được dùng số tiền của giao dịch đó ở mốc 15:00 không?",
      ),
      options: [
        p(
          "Yes; the event happened before the cutoff",
          "Có, vì sự kiện xảy ra trước mốc dự báo",
        ),
        p(
          "No; the amount was not yet available",
          "Không, vì lúc đó chưa tra cứu được số tiền",
        ),
        p(
          "Yes; replace the event time with the decision time",
          "Có, chỉ cần đổi giờ sự kiện thành giờ dự báo",
        ),
      ],
      correct: 1,
    },
  },
  {
    key: "validation-boundaries",
    module: "data-mining-generalization",
    lesson: "split-concept",
    title: p(
      "Validate on the users and dates the model will actually face",
      "Kiểm định trên đúng nhóm người dùng và giai đoạn mô hình sẽ gặp",
    ),
    opening: p(
      "Choose a split that answers the intended deployment question. Then track where imputation, resampling, feature selection and threshold choice are fitted.",
      "Chọn cách chia dữ liệu phù hợp với cách sẽ triển khai mô hình. Sau đó xác định dùng tập nào để học giá trị điền khuyết, lấy mẫu lại, chọn biến và chọn ngưỡng.",
    ),
    theory: [
      section(
        p(
          "The split defines what 'new' means",
          "Cách chia dữ liệu quyết định thế nào là dữ liệu mới",
        ),
        p(
          "A row-random split estimates performance on more rows from a comparable population under suitable independence assumptions. A group split keeps all rows of the same customer, store or device together to assess generalization to unseen entities. A chronological split evaluates predictions for later dates. If the launch target is new stores next quarter, the design must respect both dates and store identity. No single split answers all three questions.",
          "Chia ngẫu nhiên theo dòng giúp đánh giá trên các dòng mới từ tổng thể tương tự nếu giả định độc lập phù hợp. Chia theo nhóm giữ toàn bộ các dòng của một khách hàng, cửa hàng hay thiết bị ở cùng một tập, để đánh giá trên đối tượng chưa gặp. Chia theo thời gian kiểm tra khả năng dự báo ở giai đoạn sau. Nếu mục tiêu là triển khai cho cửa hàng mới trong quý tới, phải giữ cả ranh giới thời gian lẫn ranh giới giữa cửa hàng. Không có một cách chia trả lời được cả ba câu hỏi.",
        ),
      ),
      section(
        p(
          "Fit each learned step inside the training boundary",
          "Chỉ học tham số xử lý từ phần huấn luyện",
        ),
        p(
          "Imputation, scaling, feature selection and resampling learn something from the data. Fit or apply those steps to train the model using only the training fold; evaluation rows receive transformations learned from training and keep their unmodified labels and class mix. Use validation to choose hyperparameters and thresholds. Freeze that choice before using the final test set once.",
          "Điền khuyết, chuẩn hóa, chọn biến và lấy mẫu lại đều dựa vào thông tin trong dữ liệu. Chỉ dùng phần huấn luyện của mỗi lần chia để học các bước đó khi xây dựng mô hình. Dữ liệu đánh giá nhận phép biến đổi đã học từ tập huấn luyện, nhưng giữ nguyên nhãn và tỷ lệ lớp. Dùng tập kiểm định để chọn siêu tham số và ngưỡng; chốt các lựa chọn trước khi dùng tập kiểm tra cuối.",
        ),
      ),
    ],
    figure: {
      kind: "flow",
      title: p(
        "A reproducible training and validation sequence",
        "Trình tự huấn luyện và kiểm định có thể tái lập",
      ),
      caption: p(
        "Arrows indicate the order of operations, not a path for test data back into model development.",
        "Mũi tên biểu thị thứ tự thực hiện; không được đưa dữ liệu kiểm tra quay lại bước phát triển mô hình.",
      ),
      steps: [
        node(
          p("Define holdouts", "Tách dữ liệu giữ lại"),
          p(
            "Separate target dates and stores where required.",
            "Tách theo giai đoạn và cửa hàng đúng mục tiêu.",
          ),
        ),
        node(
          p("Fit inside each fold", "Huấn luyện trong từng phần chia"),
          p(
            "Estimate preprocessing and train on the training fold only.",
            "Học cách tiền xử lý và huấn luyện chỉ trên phần huấn luyện.",
          ),
        ),
        node(
          p("Choose on validation", "Chọn trên tập kiểm định"),
          p(
            "Compare pipelines and fix the threshold.",
            "So sánh các quy trình rồi chốt ngưỡng.",
          ),
        ),
        node(
          p("Report the final test", "Báo cáo kết quả kiểm tra cuối"),
          p(
            "Apply the frozen procedure to held-out observations.",
            "Áp dụng quy trình đã chốt cho dữ liệu giữ lại.",
          ),
        ),
      ],
    },
    worked: p(
      "A retailer develops a shortage alert for stores not yet in its system. Twelve stores have records in quarter 1 and four new stores enter in quarter 2. Use older stores for development and store-grouped validation among those stores. Use quarter-2 outcomes from the four new stores as the final test. Before evaluation, verify that the features needed for new stores do not depend on histories they cannot have. A random row split would mostly test familiar stores and would answer a different question.",
      "Nhà bán lẻ xây dựng cảnh báo thiếu hàng cho các cửa hàng chưa có dữ liệu trong hệ thống. Quý 1 có 12 cửa hàng; quý 2 thêm bốn cửa hàng mới. Dùng các cửa hàng cũ để phát triển, chia theo cửa hàng khi kiểm định. Giữ kết quả quý 2 của bốn cửa hàng mới làm tập kiểm tra cuối. Trước khi đánh giá, kiểm tra rằng mô hình không cần lịch sử mà cửa hàng mới không thể có. Chia ngẫu nhiên theo dòng chủ yếu sẽ kiểm tra trên cửa hàng đã gặp và trả lời câu hỏi khác.",
    ),
    task: p(
      "In Weka, compare the design above with importing a single file after globally imputing missing values and balancing the classes. Identify two reasons the global preparation can make the reported result misleading.",
      "Trong Weka, so sánh cách làm trên với việc nhập một tệp đã điền khuyết và cân bằng lớp trên toàn bộ dữ liệu. Nêu hai lý do khiến cách chuẩn bị toàn tệp có thể làm sai lệch kết quả đánh giá.",
    ),
    solution: p(
      "Global imputation uses held-out values to learn a fill rule. Global balancing can put related or duplicated rows across the split and change the evaluation class proportions. Keep separate development and test files, configure learned filters as part of the training pipeline (for example with Weka's FilteredClassifier for supported filters), and preserve the original test distribution.",
      "Điền khuyết chung dùng cả dữ liệu giữ lại để học quy tắc điền. Cân bằng lớp chung có thể làm các dòng có liên quan hoặc bản sao xuất hiện ở cả hai tập và làm đổi tỷ lệ lớp khi đánh giá. Tách riêng tệp phát triển và tệp kiểm tra, đặt bộ lọc cần học trong quy trình huấn luyện (chẳng hạn dùng FilteredClassifier của Weka với bộ lọc phù hợp) và giữ nguyên phân bố của tập kiểm tra.",
    ),
    sources: [weka],
    check: {
      prompt: p(
        "The same shopper places many orders. The model will be deployed to customers it has never seen. Which validation design best matches that goal?",
        "Một khách có thể đặt nhiều đơn. Mô hình sẽ áp dụng cho những khách chưa từng xuất hiện trong dữ liệu xây dựng. Cách kiểm định nào phù hợp nhất?",
      ),
      options: [
        p(
          "Divide random order rows, even from the same customer",
          "Chia dòng đơn ngẫu nhiên, kể cả các dòng của cùng khách",
        ),
        p(
          "Use the training rows again with a different threshold",
          "Đánh giá lại trên tập huấn luyện với ngưỡng khác",
        ),
        p(
          "Keep all orders from a given customer on one side of the split",
          "Giữ mọi đơn của một khách trong cùng một tập",
        ),
      ],
      correct: 2,
    },
  },
  {
    key: "threshold-cost",
    module: "data-mining-evaluation",
    lesson: "threshold-concept",
    title: p(
      "Select a threshold from cost and report it on new data",
      "Chọn ngưỡng theo chi phí và báo cáo trên dữ liệu mới",
    ),
    opening: p(
      "Read a confusion matrix as a decision table. Compare monetary loss at two thresholds, then name the separate data needed to confirm your choice.",
      "Đọc ma trận nhầm lẫn như một bảng kết quả ra quyết định. So sánh tổn thất ở hai ngưỡng rồi xác định cần tập dữ liệu riêng nào để kiểm tra lựa chọn.",
    ),
    theory: [
      section(
        p(
          "Scores and decisions are different objects",
          "Điểm dự báo khác với quyết định",
        ),
        p(
          "A score ranks cases or estimates their risk; a threshold maps a score to an action. For the same scored population, lowering the threshold adds flagged cases. False positives may rise, false negatives may fall. Precision answers 'of all flags, how many were real?' Recall answers 'of all real cases, how many were flagged?' Neither measure assigns a cost to an error.",
          "Điểm dự báo dùng để xếp hạng hoặc ước tính rủi ro; ngưỡng chuyển điểm thành quyết định. Với cùng tập đối tượng đã chấm điểm, hạ ngưỡng sẽ đưa thêm trường hợp vào danh sách xử lý. Dương tính giả có thể tăng, âm tính giả có thể giảm. Precision cho biết trong các cảnh báo có bao nhiêu ca đúng; recall cho biết phát hiện được bao nhiêu trong tổng số ca thật. Hai chỉ số không cho biết mỗi lỗi tốn bao nhiêu tiền.",
        ),
      ),
      section(
        p(
          "Select the policy, not just the metric",
          "Chọn quy tắc xử lý, không chỉ chọn chỉ số",
        ),
        p(
          "A simple loss model multiplies false positives and false negatives by different costs. Document who bears each cost and whether your staff can handle the total flags. Comparing costs from different validation samples requires compatible class mixes or explicitly adjusted weights. Choose the threshold on development data; assess the frozen rule on new data and monitor changes in costs and prevalence.",
          "Một mô hình tổn thất đơn giản nhân số dương tính giả và số âm tính giả với hai mức chi phí khác nhau. Nêu rõ ai chịu từng khoản và bộ phận thực hiện có đủ người xử lý toàn bộ cảnh báo hay không. Khi so chi phí giữa các mẫu kiểm định, cần tỷ lệ lớp tương đồng hoặc dùng trọng số điều chỉnh có giải thích. Chọn ngưỡng trên dữ liệu phát triển; giữ nguyên ngưỡng khi đánh giá dữ liệu mới và theo dõi thay đổi về chi phí lẫn tỷ lệ ca thật.",
        ),
      ),
    ],
    figure: {
      kind: "matrix",
      title: p(
        "Two threshold candidates on the same 200 orders",
        "Hai ngưỡng ứng viên trên cùng 200 đơn",
      ),
      caption: p(
        "Simulated: 40 actual late orders and 160 on-time orders. Flags = true positives + false positives. This validation comparison is not the final test.",
        "Số liệu giả lập: 40 đơn trễ và 160 đơn đúng hạn. Tổng cảnh báo bằng dương tính thật cộng dương tính giả. Đây là tập kiểm định để chọn ngưỡng, chưa phải tập kiểm tra cuối.",
      ),
      corner: p("Outcome", "Kết quả"),
      columns: [
        p("Higher threshold", "Ngưỡng cao"),
        p("Lower threshold", "Ngưỡng thấp"),
      ],
      rows: [
        {
          label: p("True positive", "Dương tính thật"),
          cells: [value("20"), value("32")],
        },
        {
          label: p("False positive", "Dương tính giả"),
          cells: [value("10"), value("38")],
        },
        {
          label: p("False negative", "Âm tính giả"),
          cells: [value("20"), value("8")],
        },
        {
          label: p("True negative", "Âm tính thật"),
          cells: [value("150"), value("122")],
        },
        {
          label: p("Total flags", "Tổng cảnh báo"),
          cells: [value("30"), value("70")],
          tone: "result",
        },
      ],
    },
    lab: "threshold-cost",
    worked: p(
      "Assume a false alarm costs VND 20,000 and a missed late order costs VND 100,000 in this simplified incremental loss model. Higher threshold costs 10 × 20,000 + 20 × 100,000 = VND 2.20 million. Lower threshold costs 38 × 20,000 + 8 × 100,000 = VND 1.56 million, but requires 70 reviews instead of 30. If staff can review only 50, the lower threshold is infeasible among these two policies.",
      "Giả sử báo động nhầm tốn 20.000 đồng và bỏ sót đơn trễ tốn 100.000 đồng trong mô hình tổn thất tăng thêm đơn giản. Ngưỡng cao tốn 10 × 20.000 + 20 × 100.000 = 2,20 triệu đồng. Ngưỡng thấp tốn 38 × 20.000 + 8 × 100.000 = 1,56 triệu đồng nhưng phải rà soát 70 đơn thay vì 30. Nếu chỉ đủ người xử lý 50 đơn thì trong hai ngưỡng, ngưỡng thấp không khả thi.",
    ),
    task: p(
      "Keep false-alarm cost at 20,000 VND but lower the cost of missing a late order to 40,000 VND. With no capacity limit, recompute both totals. What is the decision if the estimated cost of a miss is uncertain?",
      "Giữ chi phí cảnh báo nhầm là 20.000 đồng, nhưng hạ chi phí bỏ sót đơn trễ xuống 40.000 đồng. Nếu không giới hạn năng lực xử lý, tính lại tổng tổn thất của hai ngưỡng. Nếu chi phí bỏ sót còn bất định, nên làm gì trước khi chốt?",
    ),
    solution: p(
      "High: 1.00 million VND. Low: 1.08 million VND. Lowering the threshold adds 28 false alarms and avoids 12 misses, so the break-even cost per miss is 28 × 20,000 / 12 ≈ 46,667 VND. Compare plausible assumptions on both sides of that break-even point before fixing a rule. Report the chosen policy on a separate test sample.",
      "Ngưỡng cao: 1,00 triệu đồng. Ngưỡng thấp: 1,08 triệu đồng. Hạ ngưỡng làm tăng 28 báo động nhầm và tránh 12 ca bỏ sót, nên chi phí bỏ sót hòa vốn khoảng 28 × 20.000 / 12 ≈ 46.667 đồng. Thử các giả định hợp lý ở hai phía mốc hòa vốn rồi mới chốt. Báo cáo quy tắc đã chọn trên tập kiểm tra riêng.",
    ),
    sources: [weka],
    check: {
      prompt: p(
        "Policy A generates 25 flags and costs 1.4 million VND. Policy B generates 60 flags and costs 1.1 million. Staff can review at most 40 flags. Which rule is feasible as stated?",
        "Quy tắc A tạo 25 cảnh báo và tốn 1,4 triệu đồng; B tạo 60 cảnh báo và tốn 1,1 triệu. Nhân sự chỉ xử lý tối đa 40 cảnh báo. Quy tắc nào khả thi theo đúng mô tả?",
      ),
      options: [
        p("A only", "Chỉ A"),
        p("B only", "Chỉ B"),
        p("Both", "Cả hai"),
      ],
      correct: 0,
    },
  },
] satisfies readonly Clinic[];
