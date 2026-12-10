import { check, dataSection, theory } from "./basic-data-statistics";
import { miningChapter, wekaLesson } from "./mining-foundations";
import { p, type Passage } from "./model";

const algorithm = (section: string) => miningChapter(section, "00004-0");
const evaluation = (section: string) => miningChapter(section, "00005-2");
const wekaGuide: Passage = [
  "University of Waikato: Weka documentation",
  "https://waikato.github.io/weka-wiki/",
];
const arff: Passage = [
  "University of Waikato: ARFF format",
  "https://waikato.github.io/weka-wiki/formats_and_processing/arff_stable/",
];
const practiceSource = p(
  "The assigned fourth edition has no dedicated chapter exercise set. The questions above are original; use the linked reference for the indicated topic after answering them.",
  "Ấn bản thứ tư không có bộ bài tập riêng ở cuối chương. Sau khi làm các câu hỏi ở trên, dùng tài liệu tiếng Anh được dẫn để ôn chủ đề tương ứng.",
);

export const basicModels = [
  dataSection(
    "classification",
    ["learn-a-label", "bayes-updating", "rule-and-tree", "nearest-neighbor"],
    {
      bookRange: p(
        "Witten et al., *Data Mining*, 4e, §§4.2–4.4 and §4.7. These chapters extend the statistics text to predictive models.",
        "Witten và cộng sự, *Data Mining*, ấn bản 4, mục 4.2–4.4 và 4.7. Các mục này bổ sung mô hình dự đoán cho phần thống kê.",
      ),
      map: p(
        "Define when the label is known and what can be used to predict it. Compare probabilistic classification, trees and rules, and nearest neighbors before tracing a model by hand.",
        "Xác định khi nào biết nhãn và có thể dùng thông tin gì để dự đoán nhãn đó. So sánh phân lớp xác suất, cây và luật, rồi phương pháp láng giềng trước khi lần theo một mô hình bằng tay.",
      ),
      concepts: [
        theory(
          "tree-rule-neighbor-comparison",
          "nearest-neighbor-concept",
          p(
            "How trees, rules, and neighbors form a prediction",
            "Cây, luật và láng giềng dự đoán theo cách nào?",
          ),
          algorithm("§§4.3–4.4 and §4.7"),
          p(
            "Compare what is fitted in training with what is done for a new record.",
            "So sánh mô hình học gì trong lúc huấn luyện và làm gì khi có một hồ sơ mới.",
          ),
          [
            "Trees and ordered rules",
            "Cây và tập luật có thứ tự",
            "A classification tree learns a sequence of splits. A new record follows one path to a leaf, where the model uses the labels of training records in that leaf. A rule list may instead stop at the first eligible rule. If several rules could apply, the ordering or conflict policy is part of the model.",
            "Cây phân lớp học cách chia dữ liệu theo nhiều bước. Hồ sơ mới đi theo một nhánh đến nút lá; tại đó, mô hình dùng nhãn của các hồ sơ huấn luyện rơi vào cùng nút. Tập luật có thứ tự có thể dừng ở luật phù hợp đầu tiên. Nếu nhiều luật cùng áp dụng được, thứ tự hoặc cách xử lý xung đột cũng là một phần của mô hình.",
          ],
          [
            "Nearest neighbors",
            "Phương pháp láng giềng gần nhất",
            "A nearest-neighbor model keeps labeled training records available. For a new input it finds the closest records by a specified distance and combines their labels. Scaling inputs can change which records are closest, even if the label distribution is unchanged.",
            "Phương pháp láng giềng giữ lại các hồ sơ huấn luyện đã có nhãn. Khi có đầu vào mới, mô hình dùng một thước đo khoảng cách để tìm các hồ sơ gần nhất rồi kết hợp nhãn của chúng. Đổi thang đo đầu vào có thể làm thay đổi các láng giềng được chọn dù tỷ lệ các nhãn không đổi.",
          ],
          [
            "Different explanations and risks",
            "Cách giải thích và rủi ro khác nhau",
            "A short tree path can explain a particular prediction while still fitting poorly on other records. A neighbor prediction is explained through similar records, but only if the similarity is meaningful. Compare both on the same held-out records; do not infer reliability from the apparent simplicity of an explanation.",
            "Một đường đi ngắn trong cây giúp giải thích một dự đoán cụ thể, nhưng cây vẫn có thể dự đoán kém với hồ sơ khác. Có thể giải thích dự đoán của mô hình láng giềng bằng các hồ sơ tương tự, miễn là cách đo độ tương tự có ý nghĩa. Hãy so sánh hai phương pháp trên cùng tập dữ liệu để riêng; lời giải thích dễ hiểu không chứng minh mô hình đáng tin.",
          ],
        ),
      ],
      review: [
        check(
          "Why should an input recorded after the prediction deadline be excluded even if it improves training accuracy?",
          "Vì sao phải loại biến chỉ được ghi nhận sau thời điểm dự đoán dù biến đó làm tăng độ chính xác trên tập huấn luyện?",
          "It would not be known at the real decision time. The improvement uses information that will not be available in deployment.",
          "Tại thời điểm ra quyết định thật, ta chưa biết giá trị biến đó. Độ chính xác tăng nhờ dùng thông tin mà hệ thống không có khi vận hành.",
        ),
        check(
          "Where does a tree use labeled training data to predict for a new record?",
          "Cây dùng nhãn của dữ liệu huấn luyện ở đâu để dự đoán cho hồ sơ mới?",
          "The fitted splits send the record to a terminal leaf. The training labels at that leaf determine its class rule or score.",
          "Các điều kiện đã học đưa hồ sơ đến một nút lá. Nhãn của dữ liệu huấn luyện tại nút đó xác định lớp hoặc điểm dự đoán.",
        ),
        check(
          "Why can a change from measuring distance in meters to centimeters alter the nearest neighbor in a dataset with several inputs?",
          "Vì sao đổi một biến từ mét sang xăng-ti-mét có thể làm thay đổi láng giềng gần nhất khi có nhiều biến đầu vào?",
          "That numeric difference becomes much larger relative to the other variables unless the distance accounts for scale. Neighbor order can change without any observations physically moving.",
          "Chênh lệch dạng số của biến này lớn hơn nhiều so với các biến khác nếu công thức khoảng cách không xử lý vấn đề thang đo. Thứ tự láng giềng có thể đổi dù các quan sát không hề thay đổi trong thực tế.",
        ),
      ],
      practiceSource,
      reviewLinks: [algorithm("§4.3 (trees) and §4.7 (neighbors)")],
    },
  ),
  dataSection(
    "classification-check",
    [
      "stable-splits",
      "confusion-matrix",
      "imbalance-baseline",
      "decision-threshold",
    ],
    {
      bookRange: p(
        "Witten et al., *Data Mining*, 4e, §§5.1, 5.3, 5.7–5.8: testing, scores and decision costs.",
        "Witten và cộng sự, *Data Mining*, ấn bản 4, mục 5.1, 5.3, 5.7–5.8: kiểm tra trên dữ liệu mới, điểm và chi phí quyết định.",
      ),
      map: p(
        "Set aside suitable evaluation observations before fitting. Define the errors and baseline, then read how adjusting a threshold changes which errors occur. The worksheet comes after this comparison.",
        "Để riêng dữ liệu đánh giá phù hợp trước khi huấn luyện. Định nghĩa từng loại sai và mốc đối chứng, rồi xem cách đổi ngưỡng làm thay đổi các quyết định sai. Sau phần so sánh này mới làm phiếu thực hành.",
      ),
      concepts: [
        theory(
          "decision-cost-and-threshold",
          "decision-threshold-concept",
          p(
            "From scores to decisions and error costs",
            "Từ điểm dự đoán đến quyết định và chi phí sai",
          ),
          evaluation("§§5.7–5.8"),
          p(
            "Separate comparing scores from choosing an operating threshold.",
            "Phân biệt so sánh điểm dự đoán với chọn ngưỡng dùng thực tế.",
          ),
          [
            "Scores do not decide by themselves",
            "Điểm dự đoán tự nó chưa phải quyết định",
            "A score assigns a number to an observation. A threshold converts the score to a class decision. The same fitted model can produce different decisions and confusion matrices under different thresholds.",
            "Mô hình gán một điểm cho từng quan sát. Ngưỡng chuyển điểm đó thành quyết định xếp lớp. Cùng một mô hình có thể tạo ra các quyết định và ma trận nhầm lẫn khác nhau khi đổi ngưỡng.",
          ],
          [
            "Thresholds trade one type of error for another",
            "Đổi ngưỡng làm thay đổi các loại sai",
            "If higher scores indicate the positive class, lowering the threshold flags at least as many records on a fixed set. False negatives cannot increase, but false positives may. The suitable tradeoff depends on which errors matter, their costs and how many alerts can be handled.",
            "Nếu điểm cao hơn nghiêng về lớp dương, hạ ngưỡng không làm giảm số hồ sơ bị gắn cờ trên cùng tập dữ liệu. Số âm tính giả không thể tăng, nhưng số dương tính giả có thể tăng. Mức đánh đổi phù hợp tùy vào loại sai cần tránh, chi phí của chúng và số cảnh báo có thể xử lý.",
          ],
          [
            "Do not tune on the final test",
            "Không dùng tập kiểm tra cuối để chọn ngưỡng",
            "Select a threshold using training or validation evidence, then estimate its performance on data not used to choose it. Compare at a stated prevalence and capacity constraint; a threshold that works in one setting need not work in another.",
            "Chọn ngưỡng dựa trên dữ liệu huấn luyện hoặc tập xác thực, rồi ước lượng hiệu quả trên dữ liệu chưa dùng để chọn ngưỡng. Khi so sánh, nêu tỷ lệ lớp dương và giới hạn xử lý. Một ngưỡng phù hợp ở nơi này chưa chắc phù hợp ở nơi khác.",
          ],
        ),
      ],
      review: [
        check(
          "When is random splitting by row a poor test of performance on new customers?",
          "Khi nào chia ngẫu nhiên theo dòng không phù hợp để đánh giá trên khách hàng mới?",
          "When customers have repeated rows that can enter both splits. Split by customer if the deployment question concerns customers the model has never seen.",
          "Khi một khách hàng có nhiều dòng và có thể xuất hiện ở cả hai tập. Nếu cần đánh giá trên khách hàng hoàn toàn mới, hãy chia theo khách hàng.",
        ),
        check(
          "Of 100 records only five are positive. What would always predicting negative achieve, and miss?",
          "Trong 100 hồ sơ có năm hồ sơ thuộc lớp dương. Nếu luôn dự đoán âm thì được gì và bỏ sót gì?",
          "It achieves 95% accuracy but detects none of the five positives. Accuracy must be read with class prevalence and class-specific errors.",
          "Độ chính xác đạt 95%, nhưng không nhận diện được hồ sơ nào trong năm hồ sơ dương. Cần đọc độ chính xác cùng tỷ lệ từng lớp và các lỗi theo lớp.",
        ),
        check(
          "For fixed scores, can lowering the positive threshold increase the number of false negatives?",
          "Giữ nguyên điểm dự đoán, hạ ngưỡng xếp lớp dương có thể làm số âm tính giả tăng không?",
          "No. Previously flagged records stay flagged; some previously unflagged records may be added. Some of the additional flags may be false positives.",
          "Không. Các hồ sơ đã được gắn cờ vẫn giữ nguyên; có thể thêm một số hồ sơ trước đây không bị gắn cờ. Trong số mới thêm có thể có dương tính giả.",
        ),
      ],
      practiceSource,
      reviewLinks: [
        evaluation("§5.3 (cross-validation) and §5.8 (error costs)"),
      ],
    },
  ),
  dataSection(
    "clustering",
    [
      "distance-scales",
      "partitioning",
      "hierarchy-and-density",
      "cluster-validation",
    ],
    {
      bookRange: p(
        "Witten et al., *Data Mining*, 4e, §4.8: partitioning and hierarchies; use the existing density lesson as an extension.",
        "Witten và cộng sự, *Data Mining*, ấn bản 4, mục 4.8: gom cụm phân hoạch và phân cấp; bài về mật độ là phần mở rộng.",
      ),
      map: p(
        "Choose the representation, scale and distance before learning how a partition or hierarchy is formed. Compare a density-based method, then ask whether a proposed grouping is stable and useful.",
        "Chọn cách biểu diễn, thang đo và khoảng cách trước khi tìm hiểu cách tạo phân hoạch hay cây phân cấp. Tiếp theo so sánh với phương pháp dựa trên mật độ, rồi đánh giá cách chia nhóm có ổn định và hữu ích không.",
      ),
      concepts: [
        theory(
          "cluster-objective-and-validation",
          "hierarchy-and-density-concept",
          p(
            "Why clustering methods disagree",
            "Vì sao các phương pháp gom cụm có thể cho kết quả khác nhau?",
          ),
          algorithm("§4.8 (clustering)"),
          p(
            "Compare what each method treats as a group; a disagreement is not automatically an error.",
            "So sánh mỗi phương pháp coi thế nào là một nhóm. Kết quả khác nhau không nhất thiết là lỗi.",
          ),
          [
            "Different definitions of a group",
            "Tiêu chí tạo nhóm khác nhau",
            "K-means favors compact groups around their means under squared Euclidean distance. Hierarchical methods organize successive merges based on a chosen linkage. A density-based method instead connects sufficiently dense neighborhoods and may leave isolated observations unassigned.",
            "K-means ưu tiên nhóm tập trung quanh tâm, đo bằng bình phương khoảng cách Euclid. Phương pháp phân cấp lần lượt gộp các cụm theo cách đo khoảng cách giữa cụm đã chọn. Phương pháp dựa trên mật độ nối các vùng đủ dày và có thể không gán những điểm đứng riêng vào cụm nào.",
          ],
          [
            "Inputs define what 'near' means",
            "Đầu vào quyết định thế nào là gần",
            "Changing columns, units or the distance can substantially change which pairs count as close. Choose variables for the grouping question, and test reasonable alternatives to see which groups survive such changes.",
            "Đổi cột dữ liệu, đơn vị hoặc thước đo khoảng cách có thể làm thay đổi đáng kể những cặp được xem là gần nhau. Hãy chọn biến phù hợp với mục đích chia nhóm và thử các lựa chọn hợp lý khác để xem nhóm nào vẫn giữ được.",
          ],
          [
            "A good score is not a substantive label",
            "Chỉ số tốt chưa cho biết cụm có ý nghĩa gì",
            "An internal score evaluates some property of a chosen grouping under a distance. It does not prove that clusters are categories in the world or that assigning people to them is useful. Inspect stability and the original variables before naming groups.",
            "Chỉ số đánh giá nội bộ đo một đặc điểm của cách gom cụm theo khoảng cách đã chọn. Nó không chứng minh các cụm là những nhóm có thật hoặc việc gán người vào các cụm đó là hữu ích. Trước khi đặt tên, hãy xem cụm có ổn định không và các biến gốc cho biết điều gì.",
          ],
        ),
      ],
      review: [
        check(
          "Why does the largest numerical column risk dominating an unscaled Euclidean distance?",
          "Vì sao một cột có giá trị biến động trên thang rất lớn dễ chi phối khoảng cách Euclid chưa chuẩn hóa?",
          "Large differences on that scale contribute disproportionately to squared distance, whether or not the variable is more important.",
          "Chênh lệch lớn trên thang đó đóng góp nhiều vào bình phương khoảng cách, cho dù biến này không quan trọng hơn biến khác.",
        ),
        check(
          "Which method can naturally leave isolated observations unassigned: ordinary k-means or a density-based method?",
          "Phương pháp nào có thể không gán điểm cô lập vào cụm: k-means thông thường hay phương pháp dựa trên mật độ?",
          "A density-based method can label isolated observations as noise. Ordinary k-means assigns every included record to a center.",
          "Phương pháp dựa trên mật độ có thể đánh dấu điểm cô lập là nhiễu. K-means thông thường gán mọi quan sát trong tập phân tích vào một tâm cụm.",
        ),
        check(
          "What should you do if a cluster disappears after a plausible rescaling?",
          "Nên làm gì nếu một cụm biến mất sau khi đổi sang thang đo hợp lý khác?",
          "Treat the cluster as sensitive. Explain why the scale was chosen and look for evidence of stability before making decisions based on that group.",
          "Coi cụm này là nhạy với cách chọn thang đo. Giải thích lý do chọn thang đo và tìm bằng chứng về độ ổn định trước khi dùng cụm để ra quyết định.",
        ),
      ],
      practiceSource,
      reviewLinks: [
        algorithm("§4.8 (partitioning and hierarchical clustering)"),
      ],
    },
  ),
  dataSection(
    "weka",
    [
      "weka-schema",
      "weka-preprocessing",
      "weka-classify",
      "weka-cluster-visual",
    ],
    {
      bookRange: p(
        "Tool supplement: Witten et al., *Data Mining*, 4e, Weka workbench material, alongside the official Weka ARFF and Explorer documentation.",
        "Phần bổ trợ công cụ: tài liệu về Weka trong Witten và cộng sự, *Data Mining*, ấn bản 4, cùng hướng dẫn ARFF và Explorer chính thức.",
      ),
      map: p(
        "Understand the file schema and treatment of missing values first. Identify the target and the split before running a classifier, then deliberately remove the target for clustering. Check which settings are needed to repeat both analyses.",
        "Trước hết, hiểu cấu trúc tệp và cách xử lý giá trị thiếu. Xác định biến đích và cách chia dữ liệu trước khi phân lớp; khi gom cụm, chủ động bỏ biến đích. Ghi lại những thiết lập cần thiết để người khác có thể lặp lại hai phân tích.",
      ),
      concepts: [
        theory(
          "arff-meaning-and-missingness",
          "weka-schema-concept",
          p(
            "ARFF types, labels, and missing values",
            "Kiểu dữ liệu, nhãn và giá trị thiếu trong tệp ARFF",
          ),
          arff,
          p(
            "Check how the attribute header distinguishes numeric values, categories and missing data.",
            "Xem phần khai báo thuộc tính phân biệt số, danh mục và dữ liệu thiếu như thế nào.",
          ),
          [
            "A type changes the operations",
            "Kiểu dữ liệu quyết định phép xử lý",
            "An ARFF header declares attributes before the data rows. A numeric column permits numerical operations. A nominal column declares category labels; a code like 3 can identify a group without implying a greater amount than group 2.",
            "Phần đầu tệp ARFF khai báo thuộc tính trước các dòng dữ liệu. Cột kiểu số cho phép thực hiện phép toán. Cột danh mục khai báo nhãn nhóm: mã 3 có thể chỉ tên một nhóm, không nhất thiết mang nghĩa lớn hơn nhóm 2.",
          ],
          [
            "Unknown is not zero",
            "Giá trị chưa biết không phải số không",
            "A question mark in an ordinary ARFF field indicates a missing value. Zero is a recorded number. Collapsing the two changes the distribution and may affect the fitted model. Record the missing counts first, then choose and document a treatment.",
            "Dấu hỏi ở một ô ARFF thông thường biểu thị giá trị thiếu. Số 0 là một giá trị đã ghi nhận. Gộp hai trường hợp sẽ làm đổi phân phối và có thể ảnh hưởng mô hình. Trước hết ghi số ô thiếu, rồi chọn và ghi lại cách xử lý.",
          ],
          [
            "Schema checks before modeling",
            "Kiểm tra cấu trúc trước khi dùng mô hình",
            "Confirm that each row has the expected meaning, the columns have appropriate types and the class is set only for the supervised task. Any learned replacement or scaling must be fitted within the training data or fold, not from the entire dataset before evaluation.",
            "Kiểm tra mỗi dòng có đúng ý nghĩa dự kiến không, các cột có đúng kiểu không và chỉ đặt biến đích cho bài toán có giám sát. Nếu điền giá trị thiếu hoặc đổi thang đo dựa trên thống kê mẫu, hãy tính thông số trong tập huấn luyện của từng lượt, không tính trên toàn bộ dữ liệu trước khi đánh giá.",
          ],
        ),
      ],
      review: [
        check(
          "What is the difference between 0 and ? in a numeric ARFF column?",
          "Trong cột số của tệp ARFF, 0 khác ? ở điểm nào?",
          "Zero is observed as a numeric value; ? says the number is not known. The preprocessing step must treat those differently.",
          "Số 0 là giá trị quan sát được; dấu ? cho biết chưa biết giá trị. Không xử lý hai trường hợp theo cùng một cách khi tiền xử lý.",
        ),
        check(
          "Why fit a missing-value replacement inside each training fold rather than before splitting?",
          "Vì sao phải tính giá trị điền vào ô thiếu trong từng phần huấn luyện, thay vì tính trước khi chia dữ liệu?",
          "The latter uses information from evaluation rows in the preprocessing step. Fitting inside the fold keeps that information out of the training pipeline.",
          "Tính trước sẽ đưa thông tin từ các dòng dùng để đánh giá vào bước tiền xử lý. Tính trong phần huấn luyện giúp mô hình không dùng thông tin đó.",
        ),
        check(
          "What should be recorded to repeat a comparison of two classifiers in Explorer?",
          "Cần ghi gì để lặp lại phép so sánh hai mô hình phân lớp trong Explorer?",
          "Record the data version, target, filter order, split or fold settings, random seed and model parameters. Use the same evaluation records for both models.",
          "Ghi phiên bản dữ liệu, biến đích, thứ tự bộ lọc, cách chia dữ liệu, hạt giống ngẫu nhiên và tham số từng mô hình. Dùng cùng dữ liệu đánh giá cho cả hai.",
        ),
      ],
      practiceSource: p(
        "Use the documentation or the guided Weka reading below to check file syntax and your evaluation setup.",
        "Dùng tài liệu hoặc bài hướng dẫn Weka bằng tiếng Anh bên dưới để kiểm tra cú pháp tệp và thiết lập đánh giá.",
      ),
      reviewLinks: [
        arff,
        wekaGuide,
        wekaLesson("Weka Explorer introduction", "1-4"),
      ],
    },
  ),
];
