import { independentPractice } from "../reading-structure";
import { p } from "../textbook-path/model";

type Pair = ReturnType<typeof p>;
type Case = readonly [heading: Pair, evidence: Pair, task: Pair, answer: Pair];

export const miningAuditCases = {
  "preparation-textbook-data-value-states-v1": [
    p("Measure coverage before filling any gap", "Đo mức độ đầy đủ trước khi điền ô thiếu"),
    p(
      "A service export gives six elapsed times in minutes: 0, 14, blank, −5, 23 and 110. Zero is verified, negative elapsed time is impossible under the clock rule, and the 110-minute wait is confirmed. There are four observed valid times, one unknown and one invalid. The observed median is (14 + 23)/2 = 18.5 minutes. An estimate filled from that median must not be added to the observed count.",
      "Tệp dịch vụ có sáu thời lượng tính bằng phút: 0, 14, ô trống, −5, 23 và 110. Số 0 đã xác minh; theo quy tắc đo, thời lượng âm là không hợp lệ; 110 phút đã được xác nhận. Có bốn số đo hợp lệ, một giá trị thiếu và một giá trị không hợp lệ. Trung vị của các số đo là (14 + 23)/2 = 18,5 phút. Giá trị điền từ trung vị không được cộng vào số đã đo.",
    ),
    p("A source log verifies that the row recorded as −5 actually took 5 minutes. No log is available for the blank. Update the counts and median. Which row, if any, still needs imputation?", "Nhật ký nguồn xác nhận dòng ghi −5 thực ra mất 5 phút. Dòng trống không có nhật ký. Cập nhật số đếm và trung vị. Dòng nào còn cần ước tính nếu mô hình bắt buộc đủ đầu vào?"),
    p("Five valid, one missing, none invalid. The valid sorted values are 0, 5, 14, 23, 110, so the median is 14. Only the blank is a candidate for imputation if needed. Preserve the repair audit and any imputation flag.", "Năm số hợp lệ, một ô thiếu, không còn số sai. Sắp lại được 0, 5, 14, 23, 110 nên trung vị là 14. Chỉ ô trống cần xem xét điền nếu mô hình yêu cầu. Lưu lại bằng chứng sửa và đánh dấu mọi giá trị ước tính."),
  ],
  "visualization-textbook-chart-comparison-design-v1": [
    p("Give the comparison its denominator", "Cho người đọc thấy mẫu số của phép so sánh"),
    p("A support desk logged 18 reopenings from 90 eligible tickets on Monday and 30 from 300 on Tuesday. For staffing, show counts; an extra 12 cases require handling. For process quality, compare rates: 20% versus 10%. Plot the two measures separately with a common date order, not with a second axis that makes the marks appear comparable.", "Bộ phận hỗ trợ mở lại 18 trong 90 phiếu đủ điều kiện ngày thứ Hai và 30 trong 300 phiếu ngày thứ Ba. Để bố trí nhân sự, hãy xem số phiếu: có thêm 12 trường hợp phải xử lý. Để đánh giá quy trình, so tỷ lệ 20% và 10%. Vẽ hai chỉ tiêu riêng nhưng cùng thứ tự ngày, không dùng thêm trục khiến người đọc tưởng có thể so chiều cao trực tiếp."),
    p("Wednesday has 24 reopenings from 160 eligible tickets, but a late export may exclude a channel. Describe where Wednesday belongs on each chart now and what to verify before comparing quality.", "Thứ Tư có 24 phiếu mở lại trong 160 phiếu đủ điều kiện, nhưng tệp xuất muộn có thể thiếu một kênh. Hiện nên đặt thứ Tư ở đâu trên hai biểu đồ, và cần xác minh gì trước khi so chất lượng?"),
    p("The observed count is between Monday and Tuesday; the observed rate is 24/160 = 15%, also between them. Mark both as incomplete and verify that both the numerator and eligible denominator cover the same channels before comparing the days.", "Số đếm nằm giữa thứ Hai và thứ Ba; tỷ lệ quan sát là 24/160 = 15%, cũng nằm giữa. Đánh dấu cả hai là chưa đầy đủ và kiểm tra tử số lẫn mẫu số có bao phủ cùng các kênh trước khi so ngày."),
  ],
  "features-textbook-selection-versus-projection-v1": [
    p("Distinguish dropping a column from combining columns", "Phân biệt bỏ một cột với gộp thông tin từ các cột"),
    p("A service team measures standardized ticket volume and handling minutes. Selection could retain volume alone, preserving its meaning. A simplified projection s = (volume + minutes)/√2 combines both and gives the same score to (2, 0) and (0, 2). Only the first method directly preserves the distinction in volume. The displayed coefficients illustrate a projection; do not infer that PCA would choose them without a fitted covariance structure.", "Nhóm dịch vụ chuẩn hóa số phiếu và số phút xử lý. Chọn biến có thể giữ riêng số phiếu, vẫn giữ nguyên ý nghĩa. Phép chiếu minh họa s = (số phiếu + số phút)/√2 cho cùng điểm ở (2, 0) và (0, 2). Chỉ cách giữ biến số phiếu phân biệt trực tiếp hai trường hợp về sản lượng. Các hệ số minh họa một phép chiếu; chưa biết cấu trúc hiệp phương sai thì không thể khẳng định PCA sẽ chọn chúng."),
    p("Two new shifts have standardized pairs (1, −1) and (0, 0). Compare the projected scores and the retained volume. Which would help if staffing depends directly on ticket count?", "Hai ca mới có cặp đã chuẩn hóa (1, −1) và (0, 0). So điểm chiếu với số phiếu nếu giữ riêng biến đó. Nếu định biên phụ thuộc trực tiếp vào số phiếu thì cách nào hữu ích hơn?"),
    p("Both projected scores are zero, but retained volume scores are 1 and 0. A volume-based staffing rule needs that distinction; validate any compression against the decision, not explained variance alone.", "Hai điểm chiếu đều bằng 0, nhưng biến số phiếu lần lượt là 1 và 0. Quy tắc bố trí nhân sự theo số phiếu cần giữ khác biệt đó; kiểm định phép giảm chiều theo quyết định cần ra, không chỉ theo phương sai giải thích."),
  ],
  "similarity-textbook-neighbors-and-clusters-v1": [
    p("Check whether there is a response to predict", "Xác định có biến đích cần dự đoán hay không"),
    p("Nearest neighbors can predict a known outcome for a new route by borrowing labels from similar historical routes. K-means instead uses locations in feature space to form groups; it has no outcome label to vote on. Both depend on the feature scale, but a neighbor vote and a cluster assignment have different meanings.", "Láng giềng gần có thể dự báo kết quả cho tuyến mới bằng nhãn của các tuyến cũ tương tự. K-means dùng vị trí trong không gian đặc trưng để tạo nhóm và không có nhãn kết quả để bỏ phiếu. Cả hai phụ thuộc thang đo, nhưng dự báo theo láng giềng và gán cụm không cùng ý nghĩa."),
    p("At your chosen scale the three nearest labeled routes are late, on time, late. What does a simple majority predict? If only features are available, could you assign a new route to its nearest fitted cluster and call it late?", "Ở thang đo đã chọn, ba tuyến có nhãn gần nhất lần lượt trễ, đúng hạn, trễ. Bỏ phiếu đa số dự báo gì? Nếu chỉ có biến đầu vào, việc gán tuyến vào cụm gần nhất đã đủ để gọi tuyến đó là trễ chưa?"),
    p("The neighbor vote predicts late (two of three). The cluster assignment identifies a group by similarity, not a late label. Estimating lateness still requires observed outcomes and a valid test.", "Bỏ phiếu dự báo trễ (hai trên ba). Cụm chỉ cho biết nhóm tương tự, không cho nhãn trễ. Muốn ước tính khả năng trễ vẫn cần kết quả đã quan sát và cách kiểm định phù hợp."),
  ],
  "similarity-partition-concept": [
    p("Assign first, then update the centers", "Gán vào cụm trước, rồi cập nhật tâm"),
    p("Use a one-dimensional feature so both steps are visible. Given observations 1, 3, 8 and 10 and starting centers 1 and 8, the first assignment produces {1, 3} and {8, 10}. Recompute centers as (1 + 3)/2 = 2 and (8 + 10)/2 = 9. The new centers need not be observations.", "Dùng dữ liệu một chiều để thấy rõ hai bước. Với các điểm 1, 3, 8, 10 và tâm đầu 1, 8, bước gán đầu tiên cho hai cụm {1, 3} và {8, 10}. Lấy trung bình để cập nhật tâm: (1 + 3)/2 = 2 và (8 + 10)/2 = 9. Tâm mới không nhất thiết trùng điểm quan sát nào."),
    p("Without updating the centers, assign a new point 5 and give the squared distance to both centers. Would refitting after adding the point answer the same question?", "Không cập nhật tâm, hãy gán điểm mới 5 và tính bình phương khoảng cách tới cả hai tâm. Thêm điểm rồi huấn luyện lại có trả lời cùng câu hỏi không?"),
    p("Distances squared are 9 to center 2 and 16 to center 9, so assign 5 to the first fitted cluster. Refitting changes the clusters and can change the assignments of existing points; it is not the same as scoring a new point with frozen centers.", "Bình phương khoảng cách tới tâm 2 là 9, tới tâm 9 là 16, nên gán 5 vào cụm thứ nhất. Huấn luyện lại làm đổi cụm và có thể đổi cụm của các điểm cũ; đó không phải phép gán điểm mới với tâm đã chốt."),
  ],
  "generalization-textbook-split-design-v1": [
    p("Draw the boundary before fitting", "Vạch ranh giới dữ liệu trước khi huấn luyện"),
    p("To score incoming orders in April, tune on earlier data, then freeze preprocessing, inputs and model selection before opening April labels. A random row split questions interpolation within the historical mix. A date split tests the later period; a customer-group split tests whether the model works on customers it has never seen. These are different deployment questions.", "Nếu dự báo cho đơn vào tháng Tư, hãy chọn mô hình trên dữ liệu trước đó rồi chốt cách xử lý, tập biến và lựa chọn mô hình trước khi mở nhãn tháng Tư. Chia ngẫu nhiên theo dòng kiểm tra dự báo trong cơ cấu dữ liệu quá khứ. Chia theo ngày kiểm tra kỳ sau; chia theo nhóm khách kiểm tra trên khách chưa từng có dữ liệu. Đây là các câu hỏi triển khai khác nhau."),
    p("The intended users are new customers signing up after June 1. Customer IDs recur across tables, and one customer signs up May 20 but places an order June 4. How would you select the holdout and treat that customer?", "Đối tượng dự kiến là khách mới đăng ký sau ngày 1/6. Mã khách lặp giữa các bảng; một khách đăng ký ngày 20/5 nhưng đặt đơn ngày 4/6. Chọn tập kiểm định thế nào và xử lý khách đó ra sao?"),
    p("Define the later cohort by the registration rule and keep customers disjoint from training. The May registrant is outside this evaluation even though the order is later. If established customers matter, evaluate them separately.", "Xác định nhóm kỳ sau theo ngày đăng ký và không để mã khách trùng với tập huấn luyện. Khách đăng ký tháng Năm không thuộc phép đánh giá này dù đặt đơn sau mốc. Nếu cần đánh giá khách cũ, lập tập riêng."),
  ],
  "evaluation-textbook-score-decision-outcome-v1": [
    p("Compare error cost at a workable threshold", "So chi phí sai sót tại ngưỡng có thể thực hiện"),
    p("An operations team has eight review slots. At one threshold it flags 8 orders, of which 3 really return; 5 of the 8 actual returns are missed. If each false alarm costs 1 unit and each missed case costs 4, total modeled error cost is 5 × 1 + 5 × 4 = 25. The score ranks cases; the threshold creates this workload and these errors.", "Nhóm vận hành có tám lượt rà soát. Tại một ngưỡng, mô hình chọn tám đơn, trong đó ba đơn thực sự bị trả; bỏ sót năm trong tổng tám ca trả. Nếu mỗi báo động nhầm tốn một đơn vị và mỗi ca bỏ sót tốn bốn, chi phí sai sót theo mô hình là 5 × 1 + 5 × 4 = 25. Điểm dùng để xếp hạng; ngưỡng mới tạo ra số lượt và sai sót này."),
    p("A higher threshold on the same score flags six orders and catches two of the same eight actual returns. Compute cost under the same assumptions and name one condition you would confirm before changing policy.", "Tăng ngưỡng trên cùng điểm dự báo khiến chỉ còn sáu đơn được chọn và phát hiện hai trong cùng tám ca trả. Tính chi phí theo giả định cũ và nêu một điều cần xác minh trước khi đổi chính sách."),
    p("Four false alarms and six missed cases cost 28. Both plans fit the eight-slot cap; the first costs less on this cohort under the stated costs. Check that the cohort has mature outcomes and that missed cases really cost four times as much. These figures do not measure prevention.", "Bốn báo động nhầm và sáu ca bỏ sót có chi phí 28. Cả hai cách đều trong giới hạn tám lượt; với nhóm quan sát và giả định này, cách đầu ít tốn kém hơn. Kiểm tra đã theo dõi đủ kết quả và chi phí bỏ sót có thực sự gấp bốn lần không. Các số này không đo tác dụng ngăn trả hàng."),
  ],
  "web-textbook-web-source-representations-v1": [
    p("Match each source to the evidence it can provide", "Đối chiếu nguồn với bằng chứng có thể rút ra"),
    p("An approved export provides product descriptions, links between pages and session event rows. Descriptions can support a content taxonomy; the link list can expose navigation relations; event rows can count observed visits. None of them supplies overall conversion unless you can define the eligible session denominator and verify capture coverage.", "Một bản xuất được phép dùng có mô tả sản phẩm, liên kết giữa các trang và các dòng sự kiện theo phiên. Mô tả dùng để phân nhóm nội dung; danh sách liên kết cho thấy quan hệ điều hướng; dòng sự kiện cho phép đếm lượt quan sát được. Không nguồn nào tự cho tỷ lệ chuyển đổi chung nếu chưa xác định các phiên đủ điều kiện và kiểm tra độ bao phủ ghi nhận."),
    p("The event export contains purchases but loses mobile visits without purchases. Which of the three sources can repair the overall conversion denominator? What could you report instead?", "Bản xuất sự kiện có giao dịch mua nhưng mất lượt truy cập di động không mua. Nguồn nào trong ba nguồn tự sửa được mẫu số chuyển đổi chung? Có thể báo gì thay thế?"),
    p("None of the supplied sources can recover those visits. Obtain a complete authorized session register or report documented counts and a coverage limitation. Do not present observed mobile visits as all eligible visits.", "Không nguồn nào trong ba nguồn khôi phục được các lượt bị thiếu. Cần sổ phiên đầy đủ được phép dùng, hoặc chỉ báo số đã ghi nhận kèm giới hạn độ bao phủ. Không coi lượt di động nhìn thấy là mọi lượt đủ điều kiện."),
  ],
  "text-textbook-text-representation-boundaries-v1": [
    p("Inspect what the representation discards", "Kiểm tra phần thông tin bị mất khi biểu diễn"),
    p("The phrases `đã giao nhưng không nhận` and `đã nhận nhưng không giao` contain the same whitespace-delimited tokens. A count of each token alone cannot tell which verb follows `không`. Ordered features such as `không nhận` and `không giao` preserve this distinction, though tokenization rules must still be checked on local phrases.", "Hai cụm `đã giao nhưng không nhận` và `đã nhận nhưng không giao` có cùng các đơn vị nếu tách theo khoảng trắng. Đếm từng đơn vị riêng không biết động từ nào đứng sau `không`. Đặc trưng giữ thứ tự như `không nhận`, `không giao` phân biệt được hai cụm; vẫn cần kiểm tra cách tách từ trên cụm tiếng Việt thực tế."),
    p("Compare `chưa thu phí` and `đã thu phí`. Which feature directly indicates the distinction? If the vectorizer is fit before the test split, what other concern arises?", "So `chưa thu phí` với `đã thu phí`. Đặc trưng nào cho thấy trực tiếp điểm khác? Nếu tạo bộ từ vựng trước khi tách tập kiểm định thì có thêm rủi ro gì?"),
    p("A phrase feature such as `chưa thu` versus `đã thu` keeps the time or completion distinction. A vocabulary chosen using the held-out set lets the evaluation data influence the representation; fit vocabulary and weights on training only, then transform the held-out text.", "Đặc trưng cụm như `chưa thu` và `đã thu` giữ được khác biệt về tình trạng thực hiện. Nếu chọn từ vựng trên cả tập kiểm định, dữ liệu dùng để đánh giá đã ảnh hưởng cách biểu diễn. Chỉ xây từ vựng và trọng số trên tập huấn luyện, rồi dùng chúng để biến đổi văn bản kiểm định."),
  ],
} satisfies Record<string, Case>;

export function miningAuditConcept([heading, evidence, task, answer]: Case, lang: 0 | 1) {
  return [`## ${heading[lang]}`, evidence[lang], independentPractice([task, answer], lang)].join("\n\n");
}

const videoCases = {
  "similarity-watch-4b5d3muPQmA": [
    p("One center update without the recording", "Tính một bước cập nhật tâm mà không cần mở video"),
    p("Four synthetic points, 1, 4, 9 and 12, were assigned to centers 2 and 10 by absolute distance. The first cluster has 1 and 4; the second has 9 and 12.", "Bốn điểm mô phỏng 1, 4, 9 và 12 được gán vào hai tâm 2 và 10 theo khoảng cách tuyệt đối. Cụm đầu gồm 1 và 4; cụm sau gồm 9 và 12."),
    p("Calculate both updated means. Would dividing into four separate groups prove a better operating policy?", "Tính hai trung bình mới. Chia thành bốn cụm riêng có chứng minh được chính sách vận hành tốt hơn không?"),
    p("The new centers are 2.5 and 10.5. One group per point gives zero within-cluster squared error, but supplies no evidence that four groups remain stable or useful on a new sample.", "Hai tâm mới là 2,5 và 10,5. Mỗi điểm một cụm thì tổng bình phương nội cụm bằng 0, nhưng không có bằng chứng bốn cụm sẽ ổn định hay hữu ích trên mẫu mới."),
  ],
  "evaluation-watch-Kdsp6soqA7o": [
    p("Read a confusion matrix without the recording", "Đọc ma trận nhầm lẫn mà không cần mở video"),
    p("The positive class is a confirmed return. There are 40 orders, with rows for the alert decision and columns for the actual outcome.\n\n| Decision | Returned | Did not return |\n| --- | ---: | ---: |\n| Alert | 6 | 4 |\n| No alert | 2 | 28 |", "Lớp dương là đơn đã xác nhận bị trả. Có 40 đơn; hàng biểu thị quyết định cảnh báo, cột biểu thị kết quả thực.\n\n| Quyết định | Bị trả | Không bị trả |\n| --- | ---: | ---: |\n| Cảnh báo | 6 | 4 |\n| Không cảnh báo | 2 | 28 |"),
    p("Find the false positives, false negatives, precision and recall. Explain which rate is relevant if the manager asks what share of the alert queue actually returned.", "Tìm số báo động nhầm, số ca bỏ sót, precision và recall. Nếu quản lý hỏi bao nhiêu phần trăm đơn trong danh sách cảnh báo thật sự bị trả, phải dùng tỷ lệ nào?"),
    p("There are 4 false positives and 2 false negatives. Precision = 6/(6+4) = 60%, the share of the alert queue that returned. Recall = 6/(6+2) = 75%, the share of all returns found.", "Có 4 báo động nhầm và 2 ca bỏ sót. Precision = 6/(6+4) = 60%, tỷ lệ đơn bị trả trong danh sách cảnh báo. Recall = 6/(6+2) = 75%, tỷ lệ phát hiện trên tất cả ca trả."),
  ],
} as const satisfies Record<string, Case>;
export const miningAuditVideos = videoCases;

export const miningPracticeCorrections = {
  "evaluation-matrix-practice": [
    [p("detects eight of the ten misses", "phát hiện 8 trong 10 ca trễ"), p("detects eight of the ten late payments", "phát hiện đúng tám trong mười khoản trả chậm")],
    [p("total flagged and actual returns", "tổng cảnh báo và tổng thực tế"), p("total flagged and the actual number of late payments", "tổng số cảnh báo và số khoản thực tế trả chậm")],
  ],
  "evaluation-comparison-practice": [
    [
      p("On five rows A totals 22 and B 26, so MAE is 4.4 vs 5.2. With fallback, A's total becomes 26 over six, while B totals 30; coverage without fallback is 5/6. These answer different questions about model versus policy.", "Trên năm dòng, A tổng 22 và B 26, nên MAE là 4,4 so 5,2. Có dự phòng, A tổng 26 trên sáu, B tổng 30; độ bao phủ không dùng dự phòng là 5/6. Hai phép so trả lời hai câu hỏi về mô hình và quy tắc."),
      p("On the five shared rows, A reduces MAE by (26 − 22)/5 = 0.80 minutes. Over all six, A with fallback reduces MAE from 30/6 = 5.00 to 26/6 ≈ 4.33 minutes, a gain of about 0.67 minutes. A alone covers 5/6 of orders (83.3%); the fallback policy supplies the sixth result.", "Trên năm dòng chung, A giảm MAE (26 − 22)/5 = 0,80 phút. Trên đủ sáu dòng, A kết hợp dự phòng giảm MAE từ 30/6 = 5,00 xuống 26/6 ≈ 4,33 phút, tức giảm khoảng 0,67 phút. Riêng A dự báo được 5/6 đơn (83,3%); phương án dự phòng xử lý đơn thứ sáu."),
    ],
  ],
} as const satisfies Record<string, readonly (readonly [Pair, Pair])[]>;
