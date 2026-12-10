import { miningChapter, miningSection, wekaLesson } from "./mining-foundations";
import { p } from "./model";

export const miningModels = [
  miningSection("features", {
    coreKeys: [
      "filters-concept",
      "wrappers-concept",
      "pca-concept",
      "holdout-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§8.1 and 8.3, with §5.12 for model selection.",
      "Witten và cộng sự, ấn bản 4: mục 8.1 và 8.3, dùng thêm mục 5.12 khi chọn mô hình.",
    ),
    map: p(
      "Distinguish retaining columns from creating new coordinates. Compare selection methods, then examine principal components and check the cost and out-of-sample value of the chosen inputs.",
      "Phân biệt giữ lại cột gốc với tạo tọa độ mới. So sánh các cách chọn biến, rồi học thành phần chính và đánh giá chi phí cũng như giá trị của các biến trên dữ liệu chưa dùng để chọn.",
    ),
    foundation: {
      key: "selection-versus-projection",
      title: p(
        "Feature selection versus projection",
        "Chọn biến khác với chiếu dữ liệu",
      ),
      passage: miningChapter(
        "§8.1 and §8.3, pp. 288–290 and 304–307",
        "00008-8",
      ),
      focus: p(
        "Identify which approach preserves the names and meanings of the original columns.",
        "Xác định phương pháp nào giữ tên và ý nghĩa của các cột gốc.",
      ),
      theory: [
        [
          p("Two ways to use fewer inputs", "Hai cách giảm số đầu vào"),
          p(
            "Feature selection chooses a subset of recorded columns. Projection constructs new coordinates from original columns, often combining several at once. Both can reduce the number of model inputs, but projection may still require measuring every original variable used in its formula.",
            "Chọn biến là giữ lại một số cột đã ghi nhận. Phép chiếu tạo các tọa độ mới từ các cột gốc, thường kết hợp nhiều cột cùng lúc. Cả hai đều có thể giảm số đầu vào của mô hình, nhưng phép chiếu vẫn có thể đòi hỏi đo mọi biến gốc có trong công thức.",
          ),
        ],
        [
          p(
            "Preserved information depends on the criterion",
            "Giữ lại thông tin nào tùy vào tiêu chí",
          ),
          p(
            "A filter may rank variables by an association with the target; a wrapper compares subsets by model performance. Principal component analysis constructs directions of high input variance without consulting the target. A high-variance direction can be useful for describing input variation but poor for separating rare outcomes.",
            "Phương pháp lọc có thể xếp biến theo mức liên hệ với biến đích; phương pháp bao ngoài đánh giá các tập biến bằng kết quả mô hình. Phân tích thành phần chính tìm hướng có phương sai đầu vào lớn mà không dùng biến đích. Hướng biến thiên mạnh có thể mô tả dữ liệu tốt nhưng không giúp nhận diện kết quả hiếm.",
          ),
        ],
        [
          p(
            "Fit and evaluate the whole pipeline",
            "Ước lượng và đánh giá cả quy trình",
          ),
          p(
            "Fit selection or projection and any scaling using training records only. Apply the same transformation to a later evaluation set. Compare the result against a simpler pipeline using the same metric, and include measurement cost and interpretation needs in the recommendation.",
            "Chỉ dùng dữ liệu huấn luyện để chọn biến, tính phép chiếu và ước lượng thông số đổi thang. Áp dụng đúng phép biến đổi đó cho tập đánh giá sau. So kết quả với quy trình đơn giản hơn trên cùng thước đo, đồng thời xét chi phí thu thập và nhu cầu giải thích kết quả.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "A two-component projection uses seven original fields. Can the team stop collecting any five fields?",
          "Phép chiếu tạo hai thành phần từ bảy trường gốc. Nhóm có thể tùy ý bỏ thu thập năm trường không?",
        ),
        p(
          "No. The two coordinates may depend on all seven fields. Dropping a required input changes or prevents the calculation.",
          "Không. Cả hai tọa độ có thể cần đủ bảy trường. Bỏ trường mà công thức cần sẽ làm kết quả thay đổi hoặc không tính được.",
        ),
      ],
      [
        p(
          "Can the first principal component explain substantial variance and still miss the target?",
          "Thành phần chính thứ nhất giải thích nhiều phương sai nhưng vẫn không giúp dự đoán biến đích, được không?",
        ),
        p(
          "Yes. It is fitted to input dispersion, not to target separation. Test target performance separately.",
          "Được. Thành phần đó được chọn theo độ phân tán của đầu vào, không theo khả năng phân biệt kết quả đích. Cần đo chất lượng dự đoán riêng.",
        ),
      ],
      [
        p(
          "Why is choosing variables on all rows before the split unfair even if the final model sees only training rows?",
          "Vì sao chọn biến trên toàn bộ dữ liệu trước khi chia là không công bằng dù mô hình sau đó chỉ học trên tập huấn luyện?",
        ),
        p(
          "The feature choice already used information from the evaluation rows. It influences what the final model can learn, so the evaluation is no longer independent of those choices.",
          "Bước chọn biến đã dùng thông tin của tập đánh giá. Việc đó ảnh hưởng đến những gì mô hình học được, nên phép đánh giá không còn độc lập với các lựa chọn trước đó.",
        ),
      ],
    ],
    reviewLinks: [
      [
        "University of Waikato, More Data Mining with Weka: selecting attributes and counting the cost",
        "https://ml.cms.waikato.ac.nz/weka/mooc/moredataminingwithweka/slides/Class4-MoreDataMiningWithWeka-2014.pdf",
      ],
    ],
  }),
  miningSection("similarity", {
    coreKeys: [
      "distance-concept",
      "neighborhood-concept",
      "partition-concept",
      "hierarchy-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§4.7–4.8.",
      "Witten và cộng sự, ấn bản 4: mục 4.7–4.8.",
    ),
    map: p(
      "Define the distance and scaling, then distinguish using neighbors to predict a label from learning a partition or a hierarchy. The spreadsheet lab audits the consequence of the chosen distance.",
      "Xác định cách tính khoảng cách và đổi thang. Sau đó, phân biệt dùng láng giềng để dự đoán nhãn với việc tìm cách chia cụm hoặc dựng cây phân cấp. Bài bảng tính dùng để kiểm tra hệ quả của cách đo khoảng cách đã chọn.",
    ),
    foundation: {
      key: "neighbors-and-clusters",
      title: p(
        "Nearest-neighbor prediction versus clustering",
        "Dự đoán theo láng giềng gần nhất khác với phân cụm",
      ),
      passage: miningChapter(
        "§§4.7–4.8, instance-based learning and clustering",
        "00004-0",
      ),
      focus: p(
        "Compare where labeled outcomes are used and what the two meanings of k count.",
        "So sánh khi nào cần nhãn và tham số k đếm đối tượng nào ở mỗi phương pháp.",
      ),
      theory: [
        [
          p("Different learning tasks", "Hai nhiệm vụ học khác nhau"),
          p(
            "In k-nearest neighbors for classification, k counts labeled training observations used to vote for the new observation's label. In k-means, k counts centers of an unlabeled partition. K-means assigns observations to centers and recomputes the centers; there is no label vote.",
            "Trong phân loại theo k láng giềng gần nhất, k là số quan sát huấn luyện đã có nhãn được dùng để bỏ phiếu cho nhãn của quan sát mới. Trong k-means, k là số tâm của các cụm chưa có nhãn. Thuật toán gán điểm vào tâm gần nhất rồi tính lại tâm; không có bước bỏ phiếu theo nhãn.",
          ),
        ],
        [
          p(
            "A distance is a choice, not a property of raw columns",
            "Khoảng cách phụ thuộc vào cách đo",
          ),
          p(
            "The contribution of a numerical variable to a distance depends on its scale and weight. Changing a variable from hours to minutes without compensating for units can change the ordering of neighbors. Treat unordered category codes as categories, not quantities with a meaningful numerical difference.",
            "Mức đóng góp của một biến số vào khoảng cách phụ thuộc thang đo và trọng số. Đổi một biến từ giờ sang phút mà không xử lý thay đổi đơn vị có thể làm thứ tự các láng giềng đổi theo. Với mã nhóm không có thứ tự, phải xử lý như biến phân loại, không lấy hiệu các mã làm khoảng cách có ý nghĩa.",
          ),
        ],
        [
          p(
            "Different evidence of usefulness",
            "Cách kiểm tra mức hữu ích khác nhau",
          ),
          p(
            "Test a classifier on held-out labels. For clustering, inspect stability when initialization, inputs or scale change, and ask whether the groups are interpretable for the stated purpose. A compact partition in one metric does not guarantee useful groups or prove a natural class exists.",
            "Đánh giá bộ phân loại bằng nhãn giữ riêng. Với phân cụm, xem nhóm có ổn định khi đổi tâm ban đầu, đầu vào hay thang đo không, và nhóm có dễ giải thích theo mục tiêu đề ra không. Cụm chặt theo một thước đo chưa chắc hữu ích và không chứng minh tồn tại một lớp tự nhiên.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "What does k = 3 mean in a classifier and in k-means?",
          "k = 3 có ý nghĩa gì trong bộ phân loại theo láng giềng và trong k-means?",
        ),
        p(
          "In the first it is three labeled neighbors used for the vote; in the second it is three centers for an unlabeled partition.",
          "Trong bộ phân loại, đó là ba láng giềng có nhãn tham gia bỏ phiếu. Trong k-means, đó là ba tâm dùng để chia cụm khi không có nhãn.",
        ),
      ],
      [
        p(
          "Why can converting a column from days to hours change the clusters even if the source measurements are identical?",
          "Vì sao đổi một cột từ ngày sang giờ có thể làm các cụm đổi dù số đo gốc không thay đổi?",
        ),
        p(
          "A raw distance treats larger numerical differences as more important. The unit conversion changes their contribution unless the pipeline compensates for scale.",
          "Khoảng cách tính trực tiếp coi chênh lệch số lớn hơn là quan trọng hơn. Đổi đơn vị làm mức đóng góp thay đổi nếu quy trình không điều chỉnh thang đo.",
        ),
      ],
      [
        p(
          "What would you investigate before acting on a cluster that disappears under a different initialization?",
          "Trước khi dùng một cụm biến mất khi đổi cách khởi tạo, em cần kiểm tra gì?",
        ),
        p(
          "Compare several runs with the same data, scale and number of centers first. If membership remains sensitive, report that instability and avoid treating the boundary as a fixed category.",
          "Trước tiên, so nhiều lần chạy giữ nguyên dữ liệu, thang đo và số tâm. Nếu thành viên cụm vẫn phụ thuộc nhiều vào khởi tạo, nêu rõ điểm yếu đó và không coi ranh giới cụm là một nhóm cố định.",
        ),
      ],
    ],
    reviewLinks: [
      wekaLesson("Class 3.6: Nearest neighbor", "3-6"),
      [
        "University of Waikato, More Data Mining with Weka: clustering",
        "https://ml.cms.waikato.ac.nz/weka/mooc/moredataminingwithweka/slides/Class3-MoreDataMiningWithWeka-2014.pdf",
      ],
    ],
  }),
  miningSection("generalization", {
    coreKeys: [
      "errors-concept",
      "split-concept",
      "curve-concept",
      "regularize-concept",
    ],
    bookRange: p(
      "Witten et al., 4e: §§5.1–5.5 and §5.12.",
      "Witten và cộng sự, ấn bản 4: mục 5.1–5.5 và 5.12.",
    ),
    map: p(
      "Separate fitting, selecting and testing. Then interpret training and validation errors, learning curves and model complexity before the later-cohort Weka exercise.",
      "Tách riêng huấn luyện, chọn mô hình và đánh giá. Sau đó đọc sai số huấn luyện và kiểm định, đường cong học và độ phức tạp trước khi dùng Weka kiểm tra trên nhóm dữ liệu kỳ sau.",
    ),
    foundation: {
      key: "split-design",
      title: p(
        "Choosing a split that matches future use",
        "Chọn cách chia dữ liệu giống tình huống sử dụng sau này",
      ),
      passage: miningChapter(
        "§§5.1 and 5.3, training/testing and cross-validation",
        "00005-2",
      ),
      focus: p(
        "Separate the reason for withholding data from the choice of which records must stay together.",
        "Phân biệt lý do cần giữ riêng dữ liệu với việc xác định những dòng nào phải nằm cùng nhau.",
      ),
      theory: [
        [
          p("Each split has a role", "Mỗi tập có một vai trò"),
          p(
            "Training data determine model parameters and fitted preparation rules. Validation data guide choices such as tree depth. Test data estimate performance after those choices are fixed. Repeatedly choosing based on a test score turns that test sample into another validation set.",
            "Dữ liệu huấn luyện dùng để ước lượng mô hình và quy tắc chuẩn bị dữ liệu. Tập kiểm định giúp chọn độ sâu cây hoặc cấu hình khác. Tập kiểm tra dùng để ước lượng chất lượng sau khi đã chốt các lựa chọn. Nếu liên tục chọn mô hình dựa trên điểm của tập kiểm tra, tập đó trở thành một tập kiểm định nữa.",
          ),
        ],
        [
          p(
            "Split by the unit that will be new",
            "Chia theo đơn vị sẽ xuất hiện mới",
          ),
          p(
            "Random row folds can be suitable if rows are exchangeable for the intended use. Keep members of the same customer or order together when the next deployment serves new customers or orders. Use earlier records for fitting and later records for evaluation when the deployment predicts future periods. Do not tune on information available only after the prediction date.",
            "Có thể chia ngẫu nhiên theo dòng nếu các dòng có thể hoán đổi trong tình huống sử dụng dự kiến. Nếu cần dự đoán cho khách hoặc đơn mới, hãy giữ mọi dòng của cùng một khách hoặc đơn trong cùng tập. Nếu cần dự đoán kỳ sau, dùng dữ liệu trước để huấn luyện và dữ liệu sau để đánh giá. Không điều chỉnh mô hình bằng thông tin chỉ có sau thời điểm dự đoán.",
          ),
        ],
        [
          p(
            "Why cross-validation is not a cure for drift",
            "Kiểm định chéo không tự xử lý biến động theo thời gian",
          ),
          p(
            "Cross-validation reuses several partitions to reduce dependence on one split. It still answers the question defined by those partitions. Random folds across a policy change can hide the direction of time, so compare a frozen model on a later period when that is the actual deployment risk.",
            "Kiểm định chéo dùng nhiều lần chia để kết quả bớt phụ thuộc vào một lần chia. Tuy nhiên, nó vẫn chỉ trả lời câu hỏi mà cách chia đặt ra. Chia ngẫu nhiên qua thời điểm đổi chính sách có thể che khuất thứ tự thời gian. Nếu rủi ro sử dụng là dự đoán kỳ sau, hãy đánh giá mô hình đã chốt trên kỳ đó.",
          ),
        ],
      ],
    },
    review: [
      [
        p(
          "A customer appears in both halves of a random row split. What risk arises if future users will be new customers?",
          "Cùng một khách có dòng ở cả hai tập khi chia ngẫu nhiên. Có rủi ro gì nếu sau này dự đoán cho khách mới?",
        ),
        p(
          "The model can benefit from patterns specific to a customer seen during fitting. Split by customer so neither the model nor preparation sees the held-out customers during fitting.",
          "Mô hình có thể tận dụng đặc điểm riêng của khách đã gặp khi huấn luyện. Hãy chia theo khách để mô hình và bước chuẩn bị đều chưa dùng dữ liệu của các khách giữ riêng.",
        ),
      ],
      [
        p(
          "A team adjusts pruning after seeing the test score. Can that same score remain the final independent estimate?",
          "Nhóm điều chỉnh cắt tỉa cây sau khi xem điểm tập kiểm tra. Điểm đó còn là ước lượng độc lập cuối cùng không?",
        ),
        p(
          "No. Test results affected model selection. Treat it as validation and use a separate untouched set for the final estimate.",
          "Không. Kết quả kiểm tra đã ảnh hưởng đến việc chọn mô hình. Hãy coi tập đó là tập kiểm định và dành tập chưa dùng cho đánh giá cuối.",
        ),
      ],
      [
        p(
          "Training error is high and validation error is similarly high. Is overfitting proven?",
          "Sai số huấn luyện cao và sai số kiểm định cũng cao gần bằng. Đã đủ để kết luận mô hình quá khớp chưa?",
        ),
        p(
          "No. The near-equal poor performance is consistent with underfitting, weak features or noisy labels. Compare a baseline and examine the inputs before changing complexity.",
          "Chưa. Hai tập cùng cho kết quả kém gần nhau có thể do mô hình chưa đủ linh hoạt, biến đầu vào yếu hoặc nhãn nhiễu. Hãy so với phương án đối chứng và kiểm tra dữ liệu trước khi đổi độ phức tạp.",
        ),
      ],
    ],
    reviewLinks: [
      wekaLesson("Class 2.5: Cross-validation", "2-5"),
      wekaLesson("Class 3.2: Overfitting", "3-2"),
    ],
  }),
];
