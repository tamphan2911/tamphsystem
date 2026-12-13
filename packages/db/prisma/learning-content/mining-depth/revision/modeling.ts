import { t, topic, type Section } from "./types";

export const modeling: readonly Section[] = [
  {
    key: "features",
    question: t(
      "Keep information that improves decisions on new records",
      "Giữ thông tin giúp ra quyết định tốt hơn trên dữ liệu mới",
    ),
    opening: t(
      "A feature is an input available when a model is used. A smaller set can be easier to operate and interpret, but removing features can lose information. Selection keeps original columns. Projection builds new coordinates from combinations of columns. Neither is a shortcut around the need to validate on new records or to check whether an input will be available in production.",
      "Đặc trưng là đầu vào có thể dùng tại thời điểm mô hình hoạt động. Ít biến hơn thường dễ vận hành và giải thích, nhưng có thể làm mất thông tin. Chọn đặc trưng là giữ một số cột gốc; phép chiếu tạo tọa độ mới từ tổ hợp các cột. Dù dùng cách nào, vẫn phải kiểm tra trên dữ liệu mới và xác nhận đầu vào có thật sự sẵn khi triển khai.",
    ),
    sequence: t(
      "First distinguish selection from projection. Learn to screen columns with filters, then compare subsets using wrapper or embedded methods. Only then study what principal components preserve and what they can discard. The final lesson evaluates whether a gain justifies acquisition, maintenance and inference costs.",
      "Trước hết phân biệt chọn biến với phép chiếu. Học cách sàng lọc cột, rồi so các tập biến bằng phương pháp bao ngoài hoặc cách chọn biến tích hợp trong mô hình. Sau đó mới xem thành phần chính giữ lại và có thể bỏ mất điều gì. Bài cuối kiểm tra lợi ích có đáng với chi phí thu thập, duy trì và sử dụng đặc trưng không.",
    ),
    workshop: t(
      "Compare candidates on the same validation records while preserving the time each field became usable. Measure the gain alongside feature cost and keep a final test separate. If a candidate cannot compute its score in time, its measured gain is not deployable.",
      "So các phương án trên cùng bản ghi xác thực, đồng thời giữ lại thông tin về lúc từng biến bắt đầu dùng được. Đặt mức cải thiện cạnh chi phí của biến và để riêng tập kiểm định cuối. Nếu phương án không thể tạo điểm đúng lúc, mức cải thiện đo được không thể đem triển khai.",
    ),
    review: t(
      "Distinguish filter, wrapper, embedded selection and projection. Explain why availability comes before model quality and why variance retained is not the same as predictive information retained.",
      "Phân biệt sàng lọc, phương pháp bao ngoài, chọn biến tích hợp và phép chiếu. Giải thích vì sao phải xét khả năng có dữ liệu trước chất lượng mô hình, và vì sao giữ phương sai không đồng nghĩa với giữ thông tin dự báo.",
    ),
    topics: [
      topic(
        "filters",
        t(
          "Screen features without mistaking a check for a verdict",
          "Sàng lọc biến nhưng không biến phép kiểm tra thành phán quyết",
        ),
        t(
          "A filter scores or removes columns without repeatedly fitting the final predictor. A constant column cannot distinguish training cases; two columns may be redundant when they record the same amount in different units. A filter that uses the target, such as a univariate association check, must learn from the training part of each split. Marginal weakness does not rule out a joint effect: two variables can matter together even when neither is useful by itself.",
          "Phương pháp sàng lọc đánh giá hoặc loại cột mà không cần huấn luyện lại mô hình dự báo cuối ở mỗi lần thử. Cột hằng không phân biệt được các hồ sơ huấn luyện; hai cột có thể trùng thông tin nếu chỉ ghi cùng một số tiền bằng hai đơn vị. Nếu phép lọc dùng biến đích, chẳng hạn kiểm tra liên hệ của từng biến riêng lẻ, phải học quy tắc trên phần huấn luyện của mỗi lần chia. Một biến yếu khi xét riêng vẫn có thể hữu ích khi kết hợp với biến khác.",
        ),
        t(
          "Start with the field dictionary and availability, then check variation and redundancy. Test the surviving set against a fair baseline.",
          "Bắt đầu với từ điển dữ liệu và khả năng có đầu vào, rồi mới xét độ biến thiên và trùng lặp. So tập biến còn lại với một quy tắc mốc công bằng.",
        ),
        t(
          "A high correlation alone does not prove two fields are duplicates. Verify units and meaning before removing one.",
          "Tương quan cao chưa chứng minh hai trường là bản sao. Kiểm tra đơn vị và ý nghĩa trước khi bỏ một trường.",
        ),
      ),
      topic(
        "wrappers",
        t(
          "Compare feature sets without tuning on the final test",
          "So tập biến mà không tinh chỉnh theo tập kiểm định cuối",
        ),
        t(
          "A wrapper fits the chosen model with different subsets and compares them on validation data. Because each new subset is another choice, testing many subsets can overfit the selection procedure. Embedded methods select features as part of fitting; for example, under some models an L1 penalty can shrink coefficients to zero. This can make a solution simpler, but a zero coefficient depends on scaling, penalty strength, correlated predictors and model form. It does not prove that the corresponding real-world factor is unimportant.",
          "Phương pháp bao ngoài huấn luyện cùng loại mô hình với nhiều tập biến, rồi so trên dữ liệu xác thực. Mỗi tập biến là thêm một lựa chọn; thử quá nhiều có thể khiến chính quá trình chọn biến khớp quá sát tập xác thực. Phương pháp tích hợp chọn biến ngay trong khi huấn luyện; chẳng hạn phạt L1 có thể đưa một số hệ số về 0. Điều đó giúp mô hình gọn hơn, nhưng hệ số bằng 0 còn phụ thuộc vào thang đo, mức phạt, tương quan giữa các biến và dạng mô hình. Nó không chứng minh yếu tố ngoài thực tế không quan trọng.",
        ),
        t(
          "Set the metric, folds or periods, and minimum worthwhile improvement before comparing subsets. Reserve independent data for the final estimate.",
          "Chốt thước đo, các lượt chia hoặc kỳ đánh giá và mức cải thiện đáng kể trước khi so tập biến. Giữ dữ liệu độc lập cho phép đánh giá cuối.",
        ),
        t(
          "When the gain is small, inspect paired losses and recurring costs. A numerical win can still be a poor operating decision.",
          "Nếu mức cải thiện nhỏ, xem chênh lệch sai số trên cùng hồ sơ và chi phí lặp lại. Thắng về con số chưa chắc đáng chọn để vận hành.",
        ),
      ),
      topic(
        "pca",
        t(
          "Read what a principal component preserves and discards",
          "Đọc thành phần chính giữ lại và bỏ mất điều gì",
        ),
        t(
          "Principal component analysis rotates centered data to axes ordered by variance. The first direction captures the greatest training variance among unit directions; later components are orthogonal to earlier ones. A loading describes how an original variable contributes to a component, and a score is a record's coordinate along that direction. Units matter because a variable with large numerical variance can dominate an unscaled PCA. A low-variance direction can still carry the distinction that matters to a decision, so variance explained is not evidence of predictive value.",
          "Phân tích thành phần chính xoay dữ liệu đã quy về tâm sang các trục được sắp theo phương sai. Trục đầu tiên giữ phương sai lớn nhất trong các hướng có độ dài bằng 1; các trục sau vuông góc với những trục trước. Hệ số tải cho biết một biến gốc đóng góp thế nào vào thành phần; điểm thành phần là tọa độ của một hồ sơ trên trục đó. Đơn vị ảnh hưởng đến kết quả vì một biến có phương sai số học lớn dễ chi phối PCA nếu chưa đổi thang. Hướng có phương sai thấp vẫn có thể chứa khác biệt quan trọng cho quyết định, nên tỷ lệ phương sai giữ lại không đo giá trị dự báo.",
        ),
        t(
          "Fit centering, scaling and loadings on training data, then project later records using the same parameters. Compare the compressed representation against original variables on the same outcomes.",
          "Tính tâm, tham số đổi thang và hệ số tải trên tập huấn luyện, rồi chiếu bản ghi sau bằng đúng các tham số đó. So biểu diễn rút gọn với biến gốc trên cùng kết quả quan sát.",
        ),
        t(
          "Two records with the same retained score may differ along discarded directions. Check whether those differences drive an operational need.",
          "Hai hồ sơ có cùng điểm thành phần được giữ vẫn có thể khác ở hướng bị bỏ. Hãy xem khác biệt đó có ảnh hưởng đến nhu cầu vận hành không.",
        ),
      ),
      topic(
        "holdout",
        t(
          "Decide whether a feature is both available and worth keeping",
          "Quyết định biến có sẵn và có đáng giữ hay không",
        ),
        t(
          "Availability is an eligibility requirement, not a statistical preference. A field populated after the action cannot support an immediate decision even when it predicts the outcome almost perfectly. Among available fields, compare the model with and without the proposed input on the same validation records. A paired comparison holds the evaluation population fixed. Report the effect in the metric's own units, together with operating cost, delays, missing coverage and any subgroup that loses access to the feature.",
          "Khả năng có đầu vào là điều kiện bắt buộc, không phải sở thích thống kê. Trường chỉ có sau khi hành động không thể dùng cho quyết định ngay lập tức, dù nó dự báo kết quả gần như hoàn hảo. Với các trường dùng được, so mô hình có và không có biến đề xuất trên cùng hồ sơ xác thực. So theo cặp giữ cố định đối tượng đánh giá. Báo mức tác động theo đơn vị của thước đo cùng chi phí, độ trễ, phần dữ liệu thiếu và nhóm nào có thể không nhận được biến đó.",
        ),
        t(
          "Treat fields with uncertain delivery time as a separate scenario. Measure a usable fallback and state when it takes over.",
          "Đánh giá riêng tình huống trường dữ liệu đến muộn. Đo chất lượng của phương án dự phòng và nêu khi nào phải chuyển sang dùng.",
        ),
        t(
          "A large improvement from a future field can diagnose leakage; it cannot support deploying that model.",
          "Mức cải thiện lớn nhờ biến tương lai là dấu hiệu cần kiểm tra rò rỉ dữ liệu; không phải lý do để triển khai mô hình.",
        ),
      ),
    ],
  },
  {
    key: "similarity",
    question: t(
      "Define closeness before using neighbors or clusters",
      "Định nghĩa sự gần nhau trước khi dùng láng giềng hoặc phân cụm",
    ),
    opening: t(
      "Similarity does not come from the data alone. It depends on the variables, their scales, and the rule for combining differences. A nearest-neighbor predictor transfers information from labelled examples. A clustering method finds a partition or hierarchy without a target label. Both can use distance, but they produce different outputs and require different kinds of evidence.",
      "Mức độ giống nhau không có sẵn trong dữ liệu. Nó phụ thuộc vào biến được chọn, thang đo và cách gộp các chênh lệch. Dự báo theo láng giềng dùng thông tin từ các bản ghi đã có nhãn. Phân cụm tìm cách chia nhóm hoặc cấu trúc phân cấp mà không cần nhãn đích. Cả hai có thể dùng khoảng cách, nhưng tạo đầu ra khác nhau và cần cách kiểm tra khác nhau.",
    ),
    sequence: t(
      "Learn how the distance rule can change the ranking. Then study how many labeled neighbors vote in a prediction, how k-means updates a partition, and how linkage defines the distance between groups in a hierarchy. The two meanings of k are different: number of neighbors versus number of clusters.",
      "Trước hết xem cách đo khoảng cách có thể đổi thứ tự gần xa. Sau đó học số láng giềng bỏ phiếu khi dự báo, cách k-means cập nhật cách chia nhóm và cách liên kết xác định khoảng cách giữa hai cụm. Hai chữ k không cùng nghĩa: một bên là số láng giềng, bên kia là số cụm.",
    ),
    workshop: t(
      "Trace assignments and centroid updates with a small delivery example. Keep feature scales fixed and inspect whether an apparently useful partition remains similar when reasonable settings or fresh observations change.",
      "Theo dõi bước gán nhóm và cập nhật tâm cụm trong ví dụ giao hàng nhỏ. Giữ nguyên thang đo biến và kiểm tra xem cách chia hữu ích ban đầu có còn tương tự khi đổi thiết lập hợp lý hoặc thêm quan sát mới không.",
    ),
    review: t(
      "Explain how scaling, metric, neighbor count, centroid updates and linkage change the output. Do not describe a cluster as a pre-existing class without external evidence.",
      "Giải thích thang đo, cách đo khoảng cách, số láng giềng, cập nhật tâm và quy tắc liên kết làm đổi đầu ra ra sao. Không coi cụm là một lớp vốn có nếu chưa có bằng chứng bên ngoài.",
    ),
    topics: [
      topic(
        "distance",
        t(
          "Make the distance rule reflect the comparison",
          "Chọn cách đo khoảng cách phù hợp với điều cần so",
        ),
        t(
          "Euclidean distance gives the straight-line length between numerical points; Manhattan distance adds the absolute change along each coordinate. The two can rank the same candidates differently. Before choosing either, make scales meaningful. If distance in metres ranges into thousands while a second variable ranges from zero to five, the first can dominate the calculation even when the second matters to the decision. Document any scaling or weighting, and use a matching rule for categories rather than treating arbitrary category codes as positions.",
          "Khoảng cách Euclid đo độ dài đường thẳng giữa hai điểm số; khoảng cách Manhattan cộng độ lệch tuyệt đối theo từng trục. Hai cách đo có thể xếp cùng các ứng viên theo thứ tự khác nhau. Trước khi chọn, hãy đưa các biến về thang có ý nghĩa. Nếu một biến tính bằng mét có giá trị hàng nghìn còn biến kia từ 0 đến 5, biến thứ nhất có thể lấn át dù biến thứ hai quan trọng với quyết định. Ghi lại cách đổi thang hoặc đặt trọng số, và dùng quy tắc so khớp cho biến phân loại thay vì coi mã nhóm tùy ý là tọa độ.",
        ),
        t(
          "Explain the cost or meaning of a difference in each variable, then test whether a plausible change to the metric changes which records count as close.",
          "Giải thích một đơn vị chênh lệch của mỗi biến có ý nghĩa hay chi phí gì, rồi thử xem đổi cách đo trong phạm vi hợp lý có thay danh sách bản ghi gần không.",
        ),
        t(
          "Calculate one contribution at a time. A distance is not useful just because a software package returns a number.",
          "Tính đóng góp từng biến. Phần mềm trả về một con số không có nghĩa con số đó hữu ích.",
        ),
      ),
      topic(
        "neighborhood",
        t(
          "Interpret what a nearest-neighbor vote can tell you",
          "Diễn giải kết quả bỏ phiếu của các láng giềng gần nhất",
        ),
        t(
          "Nearest-neighbor classification first orders labelled training records by distance to a new case. It then uses the labels of the first k records, by equal vote or a stated weighting rule. Small k preserves a local distinction but is vulnerable to noise in a single record. Large k smooths over individual errors but can miss a small group. A tie must have a declared resolution, and a unanimous group of distant neighbors is still weak evidence of local similarity.",
          "Phân lớp theo láng giềng gần nhất trước hết xếp các bản ghi huấn luyện có nhãn theo khoảng cách tới hồ sơ mới. Sau đó phương pháp dùng nhãn của k bản ghi đầu, có thể bỏ phiếu ngang nhau hoặc dùng trọng số đã nêu. k nhỏ giữ khác biệt cục bộ nhưng nhạy với một bản ghi nhiễu. k lớn làm giảm ảnh hưởng lỗi riêng lẻ nhưng dễ bỏ sót một nhóm nhỏ. Phải quy định cách xử lý hòa phiếu; các láng giềng ở rất xa dù đồng thuận vẫn không phải bằng chứng tốt rằng hồ sơ mới giống nhóm đó.",
        ),
        t(
          "Fix the metric and preprocessing before comparing values of k on a validation set. Record both the vote and how far the reference records were.",
          "Chốt cách đo và chuẩn bị dữ liệu trước khi so các giá trị k trên tập xác thực. Ghi cả kết quả bỏ phiếu lẫn khoảng cách tới các bản ghi tham chiếu.",
        ),
        t(
          "The fraction of votes is not automatically a calibrated probability; evaluate calibration separately if a policy needs probabilities.",
          "Tỷ lệ phiếu không mặc nhiên là xác suất đã hiệu chuẩn. Nếu quy tắc vận hành cần xác suất, hãy kiểm tra hiệu chuẩn riêng.",
        ),
      ),
      topic(
        "partition",
        t(
          "Follow the assignment and update steps of k-means",
          "Theo dõi bước gán điểm và cập nhật tâm trong k-means",
        ),
        t(
          "K-means seeks a partition with small total squared Euclidean distance from points to their assigned centroids. Starting from initial centroids, assign each point to its nearest center, then replace each center with the mean of its members. Each step works on a different part of the objective. The procedure can converge to different partitions under different initializations; the same sum of squares also naturally falls as more clusters are allowed. Choose a useful k using stability, interpretability and the decision, not the smallest within-cluster number alone.",
          "K-means tìm cách chia nhóm sao cho tổng bình phương khoảng cách Euclid từ điểm đến tâm cụm của nó nhỏ. Từ các tâm ban đầu, gán mỗi điểm cho tâm gần nhất rồi thay mỗi tâm bằng trung bình các điểm trong cụm. Hai bước tối ưu hai phần khác nhau của cùng mục tiêu. Khởi tạo khác có thể cho cách chia khác; tổng bình phương cũng có xu hướng giảm khi cho phép nhiều cụm hơn. Chọn k dựa vào độ ổn định, khả năng giải thích và mục đích sử dụng, không chỉ nhìn con số trong cụm nhỏ nhất.",
        ),
        t(
          "Keep the input scale fixed, write the members beside each centroid update, and check how a later point would be assigned without refitting.",
          "Giữ nguyên thang đầu vào, ghi thành viên cạnh mỗi lần cập nhật tâm, rồi kiểm tra điểm mới sẽ vào cụm nào nếu không huấn luyện lại.",
        ),
        t(
          "A centroid need not be an observed point. A compact mathematical cluster is not automatically a group that should receive a different service.",
          "Tâm cụm không nhất thiết là điểm có thật trong dữ liệu. Một cụm gọn về toán học chưa chắc là nhóm cần một cách phục vụ riêng.",
        ),
      ),
      topic(
        "hierarchy",
        t(
          "Read linkage and cut height as separate choices",
          "Phân biệt quy tắc liên kết với độ cao cắt cây",
        ),
        t(
          "Agglomerative clustering starts with individual records and repeatedly merges the closest pair of clusters. Single linkage uses the closest cross-cluster pair, so a short bridge can connect two long groups. Complete linkage uses the farthest pair, which penalizes merging spread-out groups. The dendrogram records successive joins at their linkage values. Cutting the same tree at a different height changes the number of groups, while changing linkage can change the tree itself.",
          "Phân cụm kết tụ bắt đầu với từng bản ghi riêng, rồi liên tiếp gộp cặp cụm gần nhất. Liên kết đơn dùng cặp điểm gần nhau nhất giữa hai cụm, nên một đoạn nối ngắn có thể gộp hai nhóm dài. Liên kết hoàn toàn dùng cặp xa nhau nhất, do đó khó gộp các nhóm trải rộng. Cây phân cụm ghi lại thứ tự gộp và giá trị liên kết tại mỗi bước. Đổi độ cao cắt trên cùng cây làm đổi số nhóm; đổi cách liên kết có thể làm đổi cả cây.",
        ),
        t(
          "Compare the same data and scale under two linkage rules. Check the distances associated with the merge that changes your interpretation.",
          "So cùng dữ liệu và thang đo dưới hai quy tắc liên kết. Kiểm tra khoảng cách ở lần gộp làm kết luận thay đổi.",
        ),
        t(
          "A left-to-right order of the leaves is not itself evidence about distance; read a merge by its height.",
          "Vị trí lá từ trái sang phải không tự nó cho biết khoảng cách; hãy đọc độ cao của lần gộp.",
        ),
      ),
    ],
  },
];
