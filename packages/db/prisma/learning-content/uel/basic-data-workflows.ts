import { dataModule, p, topic, worksheet } from "./basic-data-kit";

const clustering = dataModule(
  "clustering",
  [
    topic(
      "distance-scales",
      p(
        "Clustering starts with a definition of similarity",
        "Gom cụm bắt đầu từ định nghĩa tương tự",
      ),
      p(
        "Clustering groups observations without a known target label. Numerical distance defines similarity; features and their scales determine what the resulting groups mean.",
        "Gom cụm chia quan sát thành nhóm mà không có nhãn đích đã biết. Khoảng cách số định nghĩa tương tự; đặc trưng và thang đo quyết định ý nghĩa của các nhóm.",
      ),
      p(
        "Choose relevant features, convert their differences into comparable units and calculate Euclidean distance as the square root of the sum of squared differences. Document any weights.",
        "Chọn đặc trưng liên quan, đưa khoảng chênh về đơn vị có thể so và tính khoảng cách Euclid bằng căn của tổng bình phương chênh lệch. Ghi rõ mọi trọng số.",
      ),
      p(
        "Two sites differ by 30 visits and 4 minutes. If 10 visits and 1 minute are one comparison unit each, their scaled differences are 3 and 4, so distance = √(9 + 16) = 5.",
        "Hai điểm dịch vụ chênh 30 lượt và 4 phút. Nếu 10 lượt và 1 phút lần lượt là một đơn vị so sánh, chênh đã đổi thang là 3 và 4, nên khoảng cách = √(9 + 16) = 5.",
      ),
      p(
        "Avoid treating numeric identifiers such as branch codes as distances. Codes 101 and 102 are not necessarily more similar than codes 101 and 201.",
        "Không dùng mã định danh dạng số như mã chi nhánh làm khoảng cách. Mã 101 và 102 không nhất thiết giống hơn 101 và 201.",
      ),
      p(
        "A distance calculation uses postal code, service time and number of daily visits.",
        "Phép tính khoảng cách dùng mã bưu chính, thời gian phục vụ và số lượt mỗi ngày.",
      ),
      p(
        "Remove the numeric postal identifier or encode a justified geographic measure.",
        "Bỏ mã bưu chính dạng số hoặc thay bằng thước đo địa lý có căn cứ.",
      ),
      p(
        "Give postal code equal weight to all meaningful measurements.",
        "Cho mã bưu chính trọng số ngang với mọi số đo có ý nghĩa.",
      ),
      p(
        "Compare cluster profiles with and without the geographic feature. If location matters, consider actual travel distance plus appropriate scaling instead of the identifier number.",
        "So đặc trưng cụm khi có và không có biến địa lý. Nếu vị trí quan trọng, cân nhắc khoảng cách đi lại thực và thang đo phù hợp thay cho số định danh.",
      ),
    ),
    topic(
      "partitioning",
      p("Partitioning with k-means", "Phân hoạch bằng k-means"),
      p(
        "K-means partitions observations into k groups. A centroid is the mean vector of a group. The objective minimizes the sum of squared distances from observations to their assigned centroids.",
        "K-means phân quan sát thành k nhóm. Tâm cụm là vectơ trung bình của nhóm. Mục tiêu tối thiểu tổng bình phương khoảng cách từ quan sát đến tâm được gán.",
      ),
      p(
        "Start from k centers, assign each row to its nearest center, update centers to the means and iterate until assignments or the objective settle. Compare different initializations at fixed k.",
        "Bắt đầu từ k tâm, gán mỗi dòng vào tâm gần nhất, cập nhật tâm bằng trung bình rồi lặp đến khi gán nhóm hay hàm mục tiêu ổn định. So các khởi tạo khác nhau tại cùng k.",
      ),
      p(
        "For points 1, 2, 8 and 9 with initial centers 1 and 8, the first assignments are {1, 2} and {8, 9}. The updated centers are 1.5 and 8.5; squared distances sum to 4×0.25 = 1.",
        "Với điểm 1, 2, 8 và 9, tâm đầu 1 và 8, gán ban đầu là {1, 2} và {8, 9}. Tâm mới là 1,5 và 8,5; tổng bình phương khoảng cách là 4×0,25 = 1.",
      ),
      p(
        "The objective usually falls as k increases. A group per observation would fit perfectly but is rarely useful for describing a larger population.",
        "Hàm mục tiêu thường giảm khi k tăng. Mỗi quan sát một nhóm có thể khớp hoàn hảo nhưng hiếm khi hữu ích để mô tả tổng thể lớn hơn.",
      ),
      p(
        "Two runs with k = 3 produce very different groups on the same scaled data.",
        "Hai lần chạy với k = 3 tạo nhóm rất khác trên cùng dữ liệu đã đổi thang.",
      ),
      p(
        "Compare objective values and group stability across fixed-seed repeats and inspect the profiles.",
        "So hàm mục tiêu và độ ổn định qua các lần lặp có hạt giống xác định rồi xem đặc trưng nhóm.",
      ),
      p(
        "Treat the cluster labels from the first run as ground truth.",
        "Coi nhãn cụm lần đầu là nhãn thật.",
      ),
      p(
        "Match groups by membership or profile, not by numeric label. If assignments stay unstable after matching, report that the grouping is not reliable for individual decisions.",
        "Ghép nhóm theo thành viên hoặc đặc trưng, không theo số nhãn. Nếu gán vẫn thiếu ổn định sau khi ghép, báo rằng phân nhóm không đáng tin cho quyết định cá thể.",
      ),
    ),
    topic(
      "hierarchy-and-density",
      p("Hierarchies, density and noise", "Phân cấp, mật độ và nhiễu"),
      p(
        "Agglomerative clustering starts with singletons and merges groups by a linkage rule. A density-based method groups connected dense neighborhoods and may leave sparse observations unassigned as noise.",
        "Gom cụm phân cấp kết tụ bắt đầu từ nhóm một phần tử rồi hợp nhóm theo quy tắc liên kết. Phương pháp mật độ nhóm các lân cận dày liên thông và có thể để quan sát thưa là nhiễu.",
      ),
      p(
        "For hierarchy, inspect a dendrogram: the height records the merge criterion and cutting at different heights changes group count. For density-based spatial clustering of applications with noise (DBSCAN), set a neighborhood radius and minimum neighbor count, then inspect core, border and noise points.",
        "Với phân cấp, xem cây phân cụm: độ cao ghi tiêu chí hợp và cắt ở độ cao khác nhau làm đổi số nhóm. Với gom cụm không gian theo mật độ có nhiễu (DBSCAN), đặt bán kính lân cận và số điểm tối thiểu, rồi xem điểm lõi, biên và nhiễu.",
      ),
      p(
        "Four positions lie at 1, 2, 9 and 10. In a nearest-pair merge, gaps of 1 combine each pair before the 7-unit gap joins the two groups. A point far from every dense group could be noise under DBSCAN.",
        "Bốn vị trí là 1, 2, 9 và 10. Theo hợp cặp gần nhất, khoảng cách 1 ghép từng cặp trước khi khoảng 7 hợp hai nhóm. Điểm xa mọi nhóm dày có thể là nhiễu trong DBSCAN.",
      ),
      p(
        "Single linkage can chain groups through bridges. A single DBSCAN radius can miss a sparse but valid group while merging denser groups; do not choose parameters only for a neat plot.",
        "Liên kết đơn có thể nối cụm qua cầu điểm. Một bán kính DBSCAN duy nhất có thể bỏ sót cụm thưa hợp lệ trong khi nhập cụm dày; không chọn tham số chỉ để hình đẹp.",
      ),
      p(
        "A facility map has two irregular dense groups and isolated sites. The question allows unassigned sites.",
        "Bản đồ có hai nhóm dày hình bất quy tắc và vài cơ sở cô lập. Câu hỏi cho phép cơ sở không thuộc nhóm.",
      ),
      p(
        "Compare a density method under documented radius choices, then review isolated sites.",
        "So phương pháp mật độ theo các bán kính có ghi chép rồi rà soát cơ sở cô lập.",
      ),
      p(
        "Force every point into a group and interpret all as equally central.",
        "Ép mọi điểm vào nhóm và coi chúng đều ở trung tâm như nhau.",
      ),
      p(
        "Inspect whether cluster boundaries and noise assignments persist under modest parameter changes. An isolated site could be valid, so do not delete it just because it is labeled noise.",
        "Kiểm tra ranh giới cụm và điểm nhiễu có bền khi đổi tham số nhẹ không. Cơ sở cô lập có thể hợp lệ, nên không xóa chỉ vì được đánh dấu nhiễu.",
      ),
    ),
    topic(
      "cluster-validation",
      p(
        "Validate and interpret a grouping",
        "Kiểm chứng và diễn giải phân nhóm",
      ),
      p(
        "Internal clustering checks compare cohesion and separation. External checks use independent labels or outcomes. Practical validation asks whether the group descriptions support the intended decision.",
        "Kiểm tra nội bộ gom cụm so độ gắn kết và tách biệt. Kiểm tra ngoài dùng nhãn hoặc kết quả độc lập. Kiểm chứng thực tế hỏi mô tả nhóm có hỗ trợ quyết định định trước không.",
      ),
      p(
        "For a point, silhouette uses mean distance to its own cluster, a, and the smallest mean distance to another cluster, b. The value (b − a)/max(a, b) favors a point that is much closer to its own group. Also inspect group size and stability.",
        "Với một điểm, silhouette dùng khoảng cách trung bình đến cụm mình, a, và khoảng cách trung bình nhỏ nhất đến cụm khác, b. Giá trị (b − a)/max(a, b) cao nếu điểm gần cụm mình hơn nhiều. Cũng xem kích thước và độ ổn định cụm.",
      ),
      p(
        "A point has a = 2 and b = 5, giving (5 − 2)/5 = 0.6. Another point with a = 5 and b = 3 has −0.4 and may lie nearer a different group.",
        "Điểm có a = 2 và b = 5 cho (5 − 2)/5 = 0,6. Điểm khác có a = 5 và b = 3 cho −0,4 và có thể gần nhóm khác hơn.",
      ),
      p(
        "A good silhouette does not prove policy relevance, and cannot create labels. Keep measurement units, model limits and terminology in a profile for each cluster.",
        "Silhouette tốt không chứng minh tính hữu ích cho chính sách và không tạo nhãn thật. Giữ đơn vị đo, giới hạn mô hình và thuật ngữ trong hồ sơ từng cụm.",
      ),
      p(
        "A clustering has high separation but groups almost entirely by whether records came from a newer database.",
        "Gom cụm có độ tách cao nhưng nhóm gần như chỉ theo việc bản ghi đến từ cơ sở dữ liệu mới hơn.",
      ),
      p(
        "Check for collection artifacts and re-evaluate whether the profiles answer the business question.",
        "Kiểm tra dấu vết thu thập và đánh giá lại hồ sơ nhóm có trả lời câu hỏi kinh doanh không.",
      ),
      p(
        "Name the groups as real customer types based on separation alone.",
        "Đặt tên nhóm là các loại khách hàng thực chỉ dựa vào độ tách.",
      ),
      p(
        "Compare missingness, definitions and group composition by source. If the collection channel drives separation, fix comparability or restrict interpretation to that channel.",
        "So tỷ lệ thiếu, định nghĩa và cơ cấu nhóm theo nguồn. Nếu kênh thu thập quyết định độ tách, sửa khả năng so sánh hoặc giới hạn diễn giải theo kênh.",
      ),
    ),
  ],
  [
    p(
      "A district wants to compare facilities using caseload and average delay, whose physical units differ.",
      "Một quận muốn so cơ sở dùng số lượt và thời gian trễ trung bình, hai đại lượng khác đơn vị.",
    ),
    p(
      "Choose comparison units, calculate a pair distance and test sensitivity to the visit scale.",
      "Chọn đơn vị so sánh, tính khoảng cách cặp và thử độ nhạy với thang số lượt.",
    ),
    p(
      "Show scaled differences and the squared contributions. Explain why a changed unit may shift memberships near a cluster boundary.",
      "Ghi chênh đã đổi thang và đóng góp bình phương. Giải thích vì sao đổi đơn vị có thể làm đổi nhóm gần ranh giới cụm.",
    ),
  ],
  {
    name: p(
      "Scale a two-feature distance",
      "Đổi thang khoảng cách hai đặc trưng",
    ),
    definition: p(
      "Distance is calculated in comparison units, not by adding visits and minutes directly. Only the visit scaling changes in the comparison case.",
      "Khoảng cách tính theo đơn vị so sánh, không cộng trực tiếp lượt với phút. Chỉ thang lượt thay đổi trong trường hợp đối chiếu.",
    ),
    labels: [
      p("Difference in visits", "Chênh số lượt"),
      p("Visits per comparison unit", "Số lượt mỗi đơn vị so sánh"),
      p("Difference in delay units", "Chênh độ trễ đã đổi thang"),
      p("Euclidean distance", "Khoảng cách Euclid"),
    ],
    rule: p(
      "Divide the visit difference by visits per comparison unit. Square both scaled differences, add, then take the square root.",
      "Chia chênh lượt cho số lượt mỗi đơn vị so sánh. Bình phương hai chênh đã đổi thang, cộng rồi lấy căn.",
    ),
    interpretation: p(
      "The reference difference is (3, 4), distance 5. Doubling visits per unit lowers the horizontal contribution while the delay difference stays unchanged.",
      "Chênh chuẩn là (3, 4), khoảng cách 5. Tăng gấp đôi lượt mỗi đơn vị làm giảm đóng góp ngang trong khi chênh độ trễ giữ nguyên.",
    ),
    examples: [
      [30, 10, 4],
      [30, 20, 4],
      [24, 6, 3],
    ],
    calculate: (visits, scale, delay) => Math.hypot(visits / scale, delay),
    samples: (i) => [15 + (i % 57), 4 + (i % 17), 1 + (i % 13)],
    visual: (studio) => ({
      kind: "coordinate-diagram",
      title: p(
        "Two standardized differences make the distance",
        "Hai chênh lệch chuẩn hóa tạo khoảng cách",
      ),
      purpose: p(
        "Compare the marked point and origin. The horizontal leg changes when the visit scale changes; the vertical leg stays fixed in the first comparison.",
        "So điểm đánh dấu với gốc. Cạnh ngang đổi khi thang lượt đổi; cạnh dọc giữ nguyên trong so sánh đầu.",
      ),
      axes: [
        p("Visit difference (scaled)", "Chênh lượt (đổi thang)"),
        p("Delay difference (scaled)", "Chênh độ trễ (đổi thang)"),
      ],
      xDomain: [0, 5],
      yDomain: [0, 5],
      equalUnits: true,
      frames: studio.examples.map(([, [a, b, c]]) => ({
        lines: [
          {
            points: [
              [0, 0],
              [a / b, c],
            ],
            tone: 0,
          },
          {
            points: [
              [0, 0],
              [a / b, 0],
              [a / b, c],
            ],
            tone: 1,
            dashed: true,
          },
        ],
        points: [
          { at: [0, 0], tone: 0 },
          { at: [a / b, c], tone: 0 },
        ],
      })),
    }),
  },
  {
    structuredReadings: true,
    workshops: [
      worksheet(
        "assign-then-update",
        p(
          "Assign points and update the centroids",
          "Gán điểm và cập nhật tâm cụm",
        ),
        p(
          "Put the points 2, 3, 4, 12 and 15 on a number line. Begin with centers 2 and 12. Assign each point to its closest center, calculate each new center, and check whether any point changes groups on the next pass.",
          "Đặt các điểm 2, 3, 4, 12 và 15 lên trục số. Chọn tâm đầu 2 và 12. Gán từng điểm vào tâm gần nhất, tính tâm mới và kiểm tra điểm nào đổi cụm ở lượt sau.",
        ),
        p(
          "First groups are {2, 3, 4} and {12, 15}; the means are 3 and 13.5. The boundary shifts from 7 to 8.25, still in the empty gap, so memberships stay fixed.",
          "Hai nhóm đầu là {2, 3, 4} và {12, 15}; trung bình là 3 và 13,5. Ranh giới từ 7 sang 8,25, vẫn ở khoảng trống, nên thành viên không đổi.",
        ),
        p(
          "If a point at 9 is now assigned using the fixed updated centers, which center is closer?",
          "Nếu gán điểm 9 theo hai tâm vừa cập nhật và giữ cố định, tâm nào gần hơn?",
        ),
        p("13.5: distance 4.5", "13,5: cách 4,5"),
        [
          p("3: distance 6", "3: cách 6"),
          p("The distances are equal", "Hai khoảng cách bằng nhau"),
        ],
      ),
    ],
  },
);

const file = "/course-materials/basic-data-analysis/appointments.arff";
const weka = dataModule(
  "weka",
  [
    topic(
      "weka-schema",
      p(
        "Import a typed table in Weka Explorer",
        "Nhập bảng có kiểu dữ liệu vào Weka Explorer",
      ),
      p(
        "Attribute-Relation File Format (ARFF) declares a relation, column types and then records in that order. The Weka Explorer shows attributes and distributions before you fit any model.",
        "Attribute-Relation File Format (ARFF) khai báo quan hệ, kiểu cột rồi dữ liệu theo thứ tự ấy. Weka Explorer hiển thị thuộc tính và phân phối trước khi khớp mô hình.",
      ),
      p(
        "Install the stable release using the official guide. In Explorer → Preprocess, use Open file, then check instance and attribute counts. Click each attribute and verify numeric ranges, nominal values and missing counts against the dictionary.",
        "Cài bản ổn định theo hướng dẫn chính thức. Trong Explorer → Preprocess, chọn Open file, rồi kiểm tra số bản ghi và thuộc tính. Bấm từng thuộc tính để đối chiếu khoảng số, mức danh mục và số thiếu với từ điển dữ liệu.",
      ),
      p(
        "The synthetic appointments file holds one row per appointment and four columns: lead_days and prior_misses are numeric, reminder is on/off, and outcome is attended/missed. A question mark is a missing value; zero lead days means a same-day booking.",
        "Tệp lịch hẹn mô phỏng có một dòng mỗi lịch và bốn cột: lead_days và prior_misses là số, reminder là on/off, outcome là attended/missed. Dấu hỏi là giá trị thiếu; số ngày đặt trước 0 nghĩa là hẹn cùng ngày.",
      ),
      p(
        "Header order is data order. If fields are accidentally swapped but still have compatible types, the file may load and still be wrong.",
        "Thứ tự tiêu đề là thứ tự dữ liệu. Nếu lỡ đảo cột mà kiểu vẫn tương thích, tệp có thể tải được nhưng nội dung sai.",
      ),
      p(
        "On import, lead_days shows a missing record and a valid minimum of zero.",
        "Khi nhập, lead_days có bản ghi thiếu và giá trị nhỏ nhất hợp lệ là 0.",
      ),
      p(
        "Keep zero as same-day booking and handle the missing value separately.",
        "Giữ 0 là lịch cùng ngày và xử lý giá trị thiếu riêng.",
      ),
      p(
        "Recode zero to missing with no check of the field meaning.",
        "Đổi 0 thành thiếu mà không xem ý nghĩa trường.",
      ),
      p(
        "Inspect a few rows against the source. If the file uses a question mark for no measurement, zero and missing encode different facts and should have different counts.",
        "Đối chiếu vài dòng với nguồn. Nếu tệp dùng dấu hỏi cho trường không đo, số 0 và thiếu mã hóa hai sự việc khác nhau và cần được đếm riêng.",
      ),
    ),
    topic(
      "weka-preprocessing",
      p(
        "Preprocess without learning from the test fold",
        "Tiền xử lý không học từ phần kiểm tra",
      ),
      p(
        "A filter changes a dataset, for example by filling missing feature values or scaling a numeric feature. A learned transformation estimates parameters from the training data and reuses those parameters on new data.",
        "Bộ lọc biến đổi dữ liệu, như điền đặc trưng thiếu hoặc đổi thang số. Biến đổi học được ước lượng tham số từ dữ liệu huấn luyện rồi dùng lại tham số trên dữ liệu mới.",
      ),
      p(
        "Inspect the raw file in Preprocess, but do not fill missing values on all rows before cross-validation. In Classify, a FilteredClassifier fits the selected filter within each training fold, then applies it to the evaluation fold.",
        "Xem tệp gốc trong Preprocess nhưng không điền thiếu trên toàn bộ dòng trước xác thực chéo. Trong Classify, FilteredClassifier khớp bộ lọc trong từng phần huấn luyện rồi áp dụng vào phần đánh giá.",
      ),
      p(
        "A training fold's lead times 2, 4, 6 and missing have mean 4 days using observed records. A held-out observed 20 must not increase that fill value. When used, the same 4 is supplied for any held-out missing lead time.",
        "Tập huấn luyện có thời gian đặt trước 2, 4, 6 và thiếu nên trung bình quan sát là 4 ngày. Quan sát giữ lại 20 không được làm tăng giá trị điền. Khi dùng, cùng số 4 áp dụng cho thời gian đặt trước thiếu trong tập giữ lại.",
      ),
      p(
        "Do not fill missing class labels with a guessed outcome. Separate those records from supervised evaluation and report why.",
        "Không điền nhãn lớp thiếu bằng kết quả đoán. Tách các dòng đó khỏi đánh giá có giám sát và báo lý do.",
      ),
      p(
        "An analyst applies ReplaceMissingValues to the complete file, then reports cross-validation scores.",
        "Người phân tích áp dụng ReplaceMissingValues lên cả tệp rồi báo điểm xác thực chéo.",
      ),
      p(
        "Repeat with the filter fitted inside each training fold.",
        "Lặp lại với bộ lọc được khớp trong từng phần huấn luyện.",
      ),
      p(
        "Keep the full-file fill because the filter never sees the class labels.",
        "Giữ cách điền trên cả tệp vì bộ lọc không xem nhãn lớp.",
      ),
      p(
        "Check that a fold's fill values only depend on its training portion. The absence of label access does not justify using held-out feature statistics.",
        "Kiểm tra giá trị điền của mỗi phần chỉ dựa trên dữ liệu huấn luyện tương ứng. Không xem nhãn không có nghĩa được dùng thống kê đặc trưng từ tập giữ lại.",
      ),
    ),
    topic(
      "weka-classify",
      p(
        "Classify and read the evaluation report",
        "Phân lớp và đọc báo cáo đánh giá",
      ),
      p(
        "The Classify tab trains a selected classifier and evaluates it using an explicit test option. ZeroR predicts the majority class for nominal labels. J48 builds a decision tree.",
        "Thẻ Classify huấn luyện bộ phân lớp đã chọn và đánh giá bằng tùy chọn kiểm tra rõ ràng. ZeroR dự đoán lớp đa số cho nhãn danh mục. J48 xây cây quyết định.",
      ),
      p(
        "Select outcome as the class. Start with ZeroR, then use J48 with the same evaluation settings and seed. Read the reported class labels next to the confusion matrix before calculating miss or false-flag counts.",
        "Chọn outcome làm lớp. Bắt đầu với ZeroR, rồi dùng J48 cùng thiết lập đánh giá và hạt giống. Đọc nhãn lớp cạnh ma trận nhầm lẫn trước khi tính bỏ sót hoặc cờ sai.",
      ),
      p(
        "A dataset with 14 attended and 6 missed records gives a full-data majority reference of 70%. This reference is not a J48 accuracy result and the procedure should still report an evaluation split.",
        "Tệp có 14 lịch đến và 6 lịch bỏ cho mốc đa số toàn tệp 70%. Mốc này không phải độ chính xác J48 và quy trình vẫn cần báo cách chia đánh giá.",
      ),
      p(
        "A 20-row teaching file is too small to authorize real deployment. Report splits and instability rather than claiming that one model is universally better.",
        "Tệp dạy học 20 dòng quá nhỏ để quyết định triển khai thực tế. Báo cách chia và mức thiếu ổn định thay vì tuyên bố một mô hình luôn tốt hơn.",
      ),
      p(
        "An analyst reports a classifier evaluated with Use training set and compares it to a baseline evaluated by cross-validation.",
        "Người phân tích báo bộ phân lớp đánh giá bằng Use training set rồi so với mốc đánh giá xác thực chéo.",
      ),
      p(
        "Re-run both models with the same held-out design before comparing.",
        "Chạy lại cả hai mô hình cùng thiết kế giữ lại trước khi so.",
      ),
      p(
        "Compare the percentages directly because both are in the same units.",
        "So trực tiếp tỷ lệ vì cùng đơn vị phần trăm.",
      ),
      p(
        "Log model options, folds, seed, class label counts and the two confusion matrices. An advantage that disappears under matched evaluation was not established.",
        "Ghi tùy chọn mô hình, số phần, hạt giống, số từng nhãn và hai ma trận nhầm lẫn. Lợi thế biến mất khi đánh giá cùng cách chưa phải lợi thế được chứng minh.",
      ),
    ),
    topic(
      "weka-cluster-visual",
      p(
        "Cluster without outcome and inspect visually",
        "Gom cụm không dùng kết quả và xem trực quan",
      ),
      p(
        "Clustering describes groups in the feature data, not correctness against an outcome. A cluster profile summarizes size and feature centers; the cluster identifier itself has no ranking or predicted class meaning.",
        "Gom cụm mô tả nhóm trong dữ liệu đặc trưng, không chấm đúng sai với kết quả đích. Hồ sơ cụm tóm tắt kích thước và tâm đặc trưng; số hiệu cụm tự nó không là thứ hạng hay lớp dự báo.",
      ),
      p(
        "Work on a copy. Remove outcome in Preprocess, document retained fields, and run SimpleKMeans in Cluster with k = 2. Inspect cluster sizes and centers. In Visualize, choose lead_days and prior_misses to check overlap in those two features.",
        "Làm trên bản sao. Bỏ outcome tại Preprocess, ghi các trường giữ lại rồi chạy SimpleKMeans tại Cluster với k = 2. Xem kích thước và tâm cụm. Trong Visualize, chọn lead_days và prior_misses để xem chồng lấn theo hai đặc trưng.",
      ),
      p(
        "A group with longer lead times may still contain both reminder states and both outcomes. Describe it as longer lead time only if the center and distribution support that description.",
        "Nhóm đặt xa ngày hơn vẫn có thể chứa cả hai trạng thái nhắc và cả hai kết quả. Chỉ mô tả là đặt xa ngày hơn nếu tâm và phân phối hỗ trợ.",
      ),
      p(
        "A two-axis view projects the data and can hide separation based on other attributes. Add a second axis pair or a profile table before calling the groups distinct.",
        "Hình hai trục là phép chiếu và có thể che sự phân biệt theo thuộc tính khác. Thêm cặp trục khác hoặc bảng hồ sơ rồi mới gọi nhóm là khác biệt.",
      ),
      p(
        "After changing k and the seed, an analyst sees different groups but relies on cluster numbers as persistent identities.",
        "Sau khi đổi k và hạt giống, người phân tích thấy nhóm khác nhưng dựa vào số hiệu cụm như mã cố định.",
      ),
      p(
        "Match and compare groups by their membership and feature profiles.",
        "Ghép và so nhóm theo thành viên và hồ sơ đặc trưng.",
      ),
      p(
        "Declare cluster 0 the same group over all runs.",
        "Coi cụm 0 là cùng một nhóm trong mọi lần chạy.",
      ),
      p(
        "Record changes in size, centroid and membership. If groups are very unstable, describe that instead of deploying an automatic label.",
        "Ghi thay đổi về kích thước, tâm và thành viên. Nếu nhóm rất thiếu ổn định, mô tả điều đó thay vì dùng nhãn tự động.",
      ),
    ),
  ],
  [
    p(
      "A teammate asks for an analysis they can reproduce using the synthetic appointment file.",
      "Đồng đội muốn tái lập phân tích bằng tệp lịch hẹn mô phỏng.",
    ),
    p(
      "Document the data import, baseline, model and split. For a separate task, remove the known class and describe the unsupervised result.",
      "Ghi cách nhập dữ liệu, mốc, mô hình và cách chia. Trong bài riêng, bỏ lớp đã biết và mô tả kết quả không giám sát.",
    ),
    p(
      "Check 20 rows and four attributes on import. Distinguish the confusion matrix from the unsupervised cluster assignments, and state the limits of the small file.",
      "Kiểm tra 20 dòng và bốn thuộc tính khi nhập. Phân biệt ma trận nhầm lẫn với kết quả gán cụm không giám sát và nêu giới hạn của tệp nhỏ.",
    ),
  ],
  {
    name: p(
      "Audit rows after a preprocessing filter",
      "Rà soát dòng sau bộ lọc tiền xử lý",
    ),
    definition: p(
      "A row count audit checks how much data remains after exclusions. It is a traceable accounting of records, not an endorsement of dropping missing values.",
      "Rà soát số dòng kiểm tra còn bao nhiêu dữ liệu sau khi loại. Đó là đối soát có thể truy vết, không phải khuyến nghị xóa giá trị thiếu.",
    ),
    labels: [
      p("Imported rows", "Dòng đã nhập"),
      p("Outside study scope", "Dòng ngoài phạm vi"),
      p("In-scope rows without a label", "Dòng trong phạm vi thiếu nhãn"),
      p("Eligible labeled rows", "Dòng đủ điều kiện có nhãn"),
    ],
    rule: p(
      "Subtract the out-of-scope rows and the unlabeled in-scope rows from the import count. These exclusion counts are disjoint.",
      "Trừ các dòng ngoài phạm vi và dòng trong phạm vi thiếu nhãn khỏi số nhập. Hai số loại này không trùng nhau.",
    ),
    interpretation: p(
      "From 90 rows, 12 out-of-scope and 8 unlabeled leave 70 eligible labels. Compare exclusions by group before interpreting classification performance.",
      "Từ 90 dòng, 12 ngoài phạm vi và 8 thiếu nhãn để lại 70 dòng có nhãn đủ điều kiện. So số bị loại theo nhóm trước khi diễn giải hiệu quả phân lớp.",
    ),
    examples: [
      [90, 12, 8],
      [90, 20, 8],
      [120, 14, 18],
    ],
    calculate: (rows, scope, unlabeled) => rows - scope - unlabeled,
    samples: (i) => [120 + ((3 * i) % 101), 6 + (i % 23), 4 + (i % 31)],
  },
  {
    structuredReadings: true,
    reading: [
      "Weka Wiki: Downloading and installing Weka",
      "https://waikato.github.io/weka-wiki/downloading_weka/",
      p(
        "Use the stable version and the package for your operating system.",
        "Dùng bản ổn định và gói cho hệ điều hành của bạn.",
      ),
    ],
    video: {
      title: p(
        "Watch: Inspect a typed dataset in Weka",
        "Video: Kiểm tra tệp dữ liệu có kiểu trong Weka",
      ),
      credit: "University of Waikato, WekaMOOC",
      id: "BO6XJSaFYzk",
      minutes: 15,
      focus: p(
        "Identify where Explorer shows row count, type and the distribution of an attribute.",
        "Xác định vị trí Explorer hiển thị số dòng, kiểu và phân phối một thuộc tính.",
      ),
      summary: p(
        "Use the Preprocess panel to inspect and describe records before training. Verify the range, category levels and any missing values against your data dictionary.",
        "Dùng Preprocess để xem và mô tả bản ghi trước huấn luyện. Đối chiếu khoảng giá trị, mức danh mục và số thiếu với từ điển dữ liệu.",
      ),
    },
    workshops: [
      worksheet(
        "explorer-reproduction",
        p(
          "Reproduce a complete Explorer run",
          "Tái lập một lượt làm việc trong Explorer",
        ),
        p(
          `1. Download [the synthetic appointment file](${file}) and open it in Explorer → Preprocess. Verify types using the [official ARFF reference](https://waikato.github.io/weka-wiki/formats_and_processing/arff_stable/).\n2. Inspect missing lead_days and the outcome counts. Record these before filtering.\n3. In Classify, choose outcome, five-fold cross-validation and a fixed seed. Run ZeroR and J48 with identical settings. Record both confusion matrices and calculate recall for missed appointments.\n4. Reload the original, remove outcome for clustering, and record the two SimpleKMeans cluster sizes. Keep the classification and clustering results separate.`,
          `1. Tải [tệp lịch hẹn mô phỏng](${file}) và mở bằng Explorer → Preprocess. Kiểm tra kiểu với [tài liệu ARFF chính thức](https://waikato.github.io/weka-wiki/formats_and_processing/arff_stable/) (tiếng Anh).\n2. Xem số lead_days thiếu và số từng outcome. Ghi lại trước khi lọc.\n3. Trong Classify chọn outcome, xác thực chéo năm phần và hạt giống cố định. Chạy ZeroR và J48 cùng thiết lập. Ghi hai ma trận nhầm lẫn rồi tính độ bao phủ với nhãn bỏ hẹn.\n4. Mở lại tệp gốc, xóa outcome khi gom cụm và ghi kích thước hai cụm SimpleKMeans. Tách kết quả phân lớp và gom cụm.`,
        ),
        p(
          "Import checks: 20 rows, 4 attributes, 2 missing lead times, 14 attended and 6 missed. The majority rule cannot flag missed cases. Tree scores depend on the exact run; keep the seed, folds, version, and predicted/actual axis labels with each result. Cluster counts should total 20 if no rows were filtered out.",
          "Kiểm tra nhập: 20 dòng, 4 thuộc tính, 2 thời gian đặt trước thiếu, 14 đến và 6 bỏ hẹn. Luật đa số không phát hiện ca bỏ hẹn. Điểm cây phụ thuộc lượt chạy; giữ hạt giống, số phần, phiên bản và nhãn trục dự báo/thực cho mỗi kết quả. Tổng số dòng các cụm là 20 nếu không lọc dòng.",
        ),
        p(
          "What is the missed share in the original appointment file?",
          "Tỷ lệ bỏ hẹn trong tệp lịch hẹn gốc là bao nhiêu?",
        ),
        p("6/20 = 30%", "6/20 = 30%"),
        [p("6/14 ≈ 42.86%", "6/14 ≈ 42,86%"), p("2/20 = 10%", "2/20 = 10%")],
      ),
    ],
  },
);

export const dataWorkflows = [clustering, weka] as const;
