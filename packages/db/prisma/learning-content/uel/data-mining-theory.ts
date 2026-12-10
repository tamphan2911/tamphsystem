import { readingSection, type Locale } from "../reading-structure";
import { pair as p } from "../studios/model";
import type { Text } from "./types";

type Foundation = {
  definition: Text;
  reasoning: Text;
  limits: Text;
  reading?: readonly [string, Text];
};
const chapter = "https://doi.org/10.1016/B978-0-12-804291-5.";

export const miningTheory = {
  "workflow-decision": {
    definition: p(
      "Data mining looks for patterns that can support a stated purpose. Classification predicts a category, regression predicts a numerical quantity, and clustering looks for groups without known labels. Association rules describe values or events that occur together. A classification score and a causal explanation answer different questions.",
      "Khai thác dữ liệu tìm quy luật phục vụ một mục đích đã nêu. Phân lớp dự báo một nhóm; hồi quy dự báo một đại lượng số; phân cụm tìm nhóm khi chưa có nhãn. Luật kết hợp mô tả những giá trị hoặc sự kiện thường đi cùng nhau. Điểm dự báo và lời giải thích nguyên nhân trả lời hai câu hỏi khác nhau.",
    ),
    reasoning: p(
      "Start with the decision or description you need, then identify what you observe and when you observe it. A known outcome makes it possible to check predictions. Without outcomes, judge a grouping by stability and how well it serves the purpose, not by classification accuracy. Compare any proposed rule with a simple alternative that can be applied under the same conditions.",
      "Bắt đầu từ quyết định cần đưa ra hoặc điều cần mô tả, rồi xác định quan sát cái gì và tại thời điểm nào. Khi đã biết kết quả thực tế, bạn có thể đối chiếu dự báo. Khi chưa có nhãn, hãy xem cách chia nhóm có ổn định và phục vụ được mục đích không, thay vì tính tỷ lệ phân lớp đúng. So quy tắc đề xuất với một cách làm đơn giản có thể áp dụng trong cùng điều kiện.",
    ),
    limits: p(
      "Mining can draw attention to records worth checking. A pattern found in past data may not persist and does not show that an intervention changes the outcome. Check with new data or an evaluation designed for the intervention.",
      "Khai thác dữ liệu có thể chỉ ra những hồ sơ đáng kiểm tra. Quy luật tìm được trong dữ liệu cũ chưa chắc còn đúng về sau và không chứng minh một biện pháp làm thay đổi kết quả. Cần kiểm tra trên dữ liệu mới hoặc đánh giá riêng tác dụng của biện pháp đó.",
    ),
  },
  "workflow-grain": {
    definition: p(
      "The unit of analysis is what you want to make a statement about. Row grain is what one row in the file represents. A file can store several rows for the same unit, or one row can summarize several units. A key identifies a record at its declared grain; the same identifier can legitimately recur in a finer-grained file.",
      "Đơn vị phân tích là đối tượng bạn muốn rút ra kết luận. Cấp chi tiết của bảng cho biết mỗi dòng đại diện cho điều gì. Một đối tượng có thể xuất hiện ở nhiều dòng; ngược lại, một dòng cũng có thể tổng hợp nhiều đối tượng. Khóa dùng để nhận diện bản ghi ở cấp đã chọn. Cùng một mã vẫn có thể lặp lại hợp lệ trong bảng chi tiết hơn.",
    ),
    reasoning: p(
      "Write the numerator and denominator in words before counting. Group rows to that unit, using the key. Add quantities only where they are additive. For a label repeated on several rows, verify agreement and count the unit once; disagreeing labels require investigation rather than an arbitrary first value.",
      "Viết rõ tử số và mẫu số đếm gì trước khi tổng hợp. Dùng khóa để gom về cùng đơn vị. Chỉ cộng những đại lượng có thể cộng được. Nếu cùng một nhãn xuất hiện ở nhiều dòng, kiểm tra xem các dòng có thống nhất không rồi chỉ đếm đối tượng một lần. Nếu nhãn mâu thuẫn, tìm nguyên nhân thay vì lấy đại dòng đầu.",
    ),
    limits: p(
      "Grouping reduces double counting but can hide useful detail. A rate calculated at one grain cannot answer a question at another unless the source contains the needed measurements at that grain.",
      "Gom dòng tránh đếm trùng nhưng có thể làm mất chi tiết hữu ích. Tỷ lệ tính ở cấp này không trả lời được câu hỏi ở cấp khác nếu nguồn không có số đo cần thiết ở cấp đó.",
    ),
    reading: [
      chapter + "00002-7",
      p(
        "Witten et al., §2.2, What's in an Example? Identify the instance being described and distinguish it from its attributes.",
        "Witten và cộng sự, mục 2.2 về đơn vị quan sát (tiếng Anh). Xác định đối tượng mà mỗi quan sát biểu diễn và phân biệt đối tượng đó với các thuộc tính của nó.",
      ),
    ],
  },
  "preparation-missing-outliers": {
    definition: p(
      "A missing value is a measurement we do not have. A recorded zero is a known value. An outlier is far from most values by some criterion; it may be a real event, a unit mismatch, or a recording error. These three cases are not interchangeable.",
      "Giá trị thiếu là số liệu chưa có. Số 0 được ghi nhận là một kết quả đã biết. Giá trị ngoại lệ nằm xa phần lớn số liệu theo một tiêu chí nào đó; nó có thể là một trường hợp có thật, sai đơn vị hoặc lỗi nhập liệu. Không xử lý ba tình huống này như nhau.",
    ),
    reasoning: p(
      "Check how omissions occur and verify unusual values against the source. If an analysis requires a complete column, an imputation rule supplies estimates for missing values without changing observed ones. The median is less sensitive to extreme values than the mean. Estimate the fill rule on the training or reference period; record which values were filled.",
      "Tìm nguyên nhân ô bị thiếu và đối chiếu các giá trị bất thường với dữ liệu gốc. Nếu phép phân tích cần một cột không còn ô trống, dùng quy tắc điền giá trị ước lượng và giữ nguyên số liệu đã ghi. Trung vị ít bị kéo lệch bởi các giá trị cực đoan hơn trung bình. Tính giá trị điền từ tập huấn luyện hoặc kỳ làm mốc, rồi đánh dấu các ô đã điền.",
    ),
    limits: p(
      "Filling makes some analyses possible, but an estimate is not an observation. If a particular group or period has many missing values, a single fill value can conceal the differences you need to investigate.",
      "Điền ô thiếu giúp thực hiện một số phép phân tích, nhưng giá trị điền vẫn là ước lượng. Nếu một nhóm hoặc một kỳ có nhiều ô thiếu, dùng chung một giá trị điền có thể che mất chính sự khác biệt cần tìm hiểu.",
    ),
    reading: [
      chapter + "00002-7",
      p(
        "Witten et al., §2.4, Missing Values and Inaccurate Values, pp. 62–63. Identify why an omitted measurement and a suspect recorded value need different checks.",
        "Witten và cộng sự, mục 2.4, phần giá trị thiếu và giá trị không chính xác, trang 62–63 (tiếng Anh). Tìm lý do phải kiểm tra ô thiếu và số liệu đáng ngờ theo hai cách khác nhau.",
      ),
    ],
  },
  "visualization-scatter": {
    definition: p(
      "A scatterplot draws one point per observation, positioned by two numerical values. It shows association, variation and unusual points without reducing the data to one coefficient. Plotting group colors or separate panels lets you compare the pattern across groups.",
      "Biểu đồ phân tán dùng mỗi điểm để biểu diễn một quan sát. Vị trí của điểm do hai giá trị số quyết định. Nhờ đó ta thấy mối liên hệ, độ phân tán và điểm bất thường mà không phải gói tất cả vào một hệ số. Có thể tô màu theo nhóm hoặc tách thành các ô biểu đồ để so sánh.",
    ),
    reasoning: p(
      "Choose and label the unit behind each point and the units of both axes. Compare pooled and grouped views on the same scales. Groups can occupy different regions of the plot, so a trend across all points can weaken or even reverse within groups.",
      "Ghi rõ mỗi điểm tượng trưng cho đối tượng nào và hai trục đo bằng đơn vị gì. Dùng cùng thang đo để xem biểu đồ chung và biểu đồ từng nhóm. Khi các nhóm nằm ở những vùng khác nhau, xu hướng nhìn thấy trên toàn bộ điểm có thể yếu đi, thậm chí đổi chiều khi xem riêng từng nhóm.",
    ),
    limits: p(
      "Points summarize only what was measured. A slope through group averages need not describe individual observations. Neither a pooled nor a grouped trend alone shows that changing one variable causes the other to change.",
      "Biểu đồ chỉ phản ánh dữ liệu đã đo. Đường xu hướng vẽ qua các điểm trung bình của nhóm không nhất thiết mô tả từng quan sát riêng lẻ. Cả xu hướng chung lẫn xu hướng trong nhóm đều chưa đủ để kết luận biến này gây thay đổi ở biến kia.",
    ),
    reading: [
      "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33qc.htm",
      p(
        "NIST, §1.3.3.26.12, Conditioning Plot. Compare how the relationship changes when a third variable defines the panels. The Weka controls are listed after the example.",
        "NIST, mục 1.3.3.26.12 về biểu đồ phân tán theo nhóm (tiếng Anh). Xem mối liên hệ thay đổi ra sao khi dùng biến thứ ba để chia ô biểu đồ. Thao tác trong Weka nằm ở phần đọc thêm cuối bài.",
      ),
    ],
  },
  "features-pca": {
    definition: p(
      "Principal component analysis (PCA) creates new numerical features as weighted combinations of the original columns. The first component points in the direction of greatest variance. Later components capture as much remaining variance as possible in perpendicular directions. Feature selection, in contrast, keeps some of the original columns unchanged.",
      "Phân tích thành phần chính (PCA) tạo biến số mới bằng cách lấy các cột gốc nhân với trọng số rồi cộng lại. Thành phần đầu tiên chỉ hướng dữ liệu biến thiên nhiều nhất. Các thành phần sau lần lượt giữ phần biến thiên lớn nhất còn lại theo những hướng vuông góc. Khác với PCA, chọn đặc trưng là giữ lại một số cột gốc.",
    ),
    reasoning: p(
      "Center each numerical input before forming components. Standardize as well if equal variance before projection is appropriate, for example when units differ. An observation's component score is its coordinate along the new axis. Explained variance tells you how much of the original spread the component retains, not how often a prediction is right.",
      "Trừ trung bình của từng cột số trước khi tính thành phần. Có thể chia thêm cho độ lệch chuẩn nếu muốn các cột có cùng phương sai trước khi chiếu, chẳng hạn khi chúng khác đơn vị. Điểm thành phần của một quan sát là tọa độ của nó trên trục mới. Tỷ lệ phương sai giải thích được cho biết trục giữ bao nhiêu độ biến thiên ban đầu, không phải tỷ lệ dự báo đúng.",
    ),
    limits: p(
      "Fewer components make some patterns easier to see, but the new axes are often harder to name. A direction with little variance may still matter for the decision. Fit scaling and component directions on training observations if you later evaluate a predictive use.",
      "Giảm số thành phần có thể giúp nhìn quy luật rõ hơn, nhưng trục mới thường khó gọi tên hơn cột gốc. Một hướng ít biến thiên vẫn có thể quan trọng với quyết định. Nếu dùng PCA để dự báo, chỉ dùng tập huấn luyện để tính thang đo và hướng của các thành phần.",
    ),
  },
  "similarity-partition": {
    definition: p(
      "K-means is an unsupervised algorithm that divides numerical observations into k mutually exclusive clusters. Each cluster is represented by its centroid, the mean of the points assigned to it. Unlike k-nearest neighbors, it does not use known class labels to learn the groups.",
      "K-means là thuật toán học không giám sát chia các quan sát dạng số thành k cụm, mỗi quan sát chỉ thuộc một cụm. Tâm cụm là điểm trung bình của các quan sát thuộc cụm đó. Khác với k láng giềng gần nhất, K-means không dùng nhãn có sẵn để tìm nhóm.",
    ),
    reasoning: p(
      "Choose k and initial centers. Assign each observation to its closest center, then recompute each center as the mean of its assigned observations. Repeat until assignments stabilize or a stopping limit is reached. These steps reduce or preserve the within-cluster sum of squared distances for the fixed k.",
      "Chọn k và các tâm ban đầu. Gán từng quan sát vào tâm gần nhất, rồi tính lại mỗi tâm bằng trung bình các điểm đã được gán vào cụm. Lặp đến khi cách chia không đổi hoặc đạt giới hạn dừng. Với k cố định, mỗi vòng làm giảm hoặc giữ nguyên tổng bình phương khoảng cách từ các điểm tới tâm cụm của chúng.",
    ),
    limits: p(
      "The procedure is simple to trace, but different starting centers and scales can give different results. A small sum of squares is not enough: increasing k can improve that number even when the groups are not more useful or stable.",
      "Các bước dễ kiểm tra, nhưng đổi tâm ban đầu hoặc đổi thang đo có thể làm kết quả khác đi. Tổng bình phương nhỏ chưa đủ để chọn cách chia: tăng k có thể làm số đó giảm dù các nhóm không hữu ích hơn hay ổn định hơn.",
    ),
    reading: [
      chapter + "00004-0",
      p(
        "Witten et al., §4.8, Iterative Distance-Based Clustering, pp. 142–145. Identify which steps use the old centers and which use the newly assigned rows.",
        "Witten và cộng sự, mục 4.8 về phân cụm lặp theo khoảng cách, trang 142–145 (tiếng Anh). Chỉ ra bước nào dùng tâm cũ và bước nào dùng các điểm vừa được gán.",
      ),
    ],
  },
  "generalization-errors": {
    definition: p(
      "Generalization is how well a rule works on relevant cases not used to build or choose it. Training data fits the rule and any preprocessing. Validation data helps choose among candidate rules. A separate test estimates how the chosen rule performs under the conditions the test represents.",
      "Khả năng khái quát hóa cho biết quy tắc làm việc tốt đến đâu trên những trường hợp phù hợp chưa dùng để xây dựng hay lựa chọn quy tắc. Tập huấn luyện dùng để khớp mô hình và xác định cách tiền xử lý. Tập kiểm định giúp chọn phương án. Tập kiểm tra riêng ước lượng chất lượng của phương án đã chốt trong điều kiện mà tập đó đại diện.",
    ),
    reasoning: p(
      "Use the same metric to compare training and validation performance against a baseline. Underfitting means the model misses useful structure even on training data. Overfitting means the model learns details of the training sample that do not carry over. For a rule to be used in a later period, keep a later cohort separate and train only on outcomes already known at the cutoff. Compare the frozen rule and baseline on those same later rows.",
      "Dùng cùng một chỉ số để so kết quả huấn luyện và kiểm định với một cách dự báo làm mốc. Khớp chưa đủ nghĩa là mô hình chưa nắm được quy luật hữu ích ngay cả trên tập huấn luyện. Quá khớp nghĩa là mô hình học cả những chi tiết riêng của mẫu huấn luyện, nên sang dữ liệu khác không còn đúng. Nếu quy tắc sẽ dùng cho kỳ sau, giữ riêng dữ liệu của kỳ đó. Chỉ huấn luyện trên các kết quả đã biết tại mốc cắt. Dùng cùng các dòng kỳ sau để so quy tắc đã chốt với cách dự báo làm mốc.",
    ),
    limits: p(
      "A holdout reveals errors a training score can hide, but it says little about groups or conditions it does not cover. A small sample also gives uncertain estimates. Report the sample size and how its rows were chosen.",
      "Tập giữ riêng cho thấy những sai sót mà điểm huấn luyện có thể che mất, nhưng ít nói được về nhóm hay điều kiện không có trong tập đó. Mẫu nhỏ cũng cho ước lượng kém chắc chắn. Hãy ghi cỡ mẫu và cách chọn các dòng.",
    ),
    reading: [
      chapter + "00005-2",
      p(
        "Witten et al., §5.1, Training and Testing, pp. 163–165. Explain why looking at the training labels twice cannot estimate future error.",
        "Witten và cộng sự, mục 5.1 về huấn luyện và kiểm tra, trang 163–165 (tiếng Anh). Giải thích vì sao chấm lại trên chính nhãn đã dùng để khớp mô hình không ước lượng được sai số về sau.",
      ),
    ],
  },
  "generalization-split": {
    definition: p(
      "A split is a design for keeping different roles for the data. A chronological holdout orders records by when the decision would be made. A group holdout keeps related observations together when the intended use is prediction for a new group. A random row split is more appropriate when observations can reasonably be treated as independent and future cases resemble past ones.",
      "Chia dữ liệu là cách dành mỗi phần cho một mục đích riêng. Chia theo thời gian dựa vào lúc ra quyết định. Chia theo nhóm giữ các quan sát liên quan trong cùng một tập khi cần dự báo cho nhóm chưa từng gặp. Chia ngẫu nhiên từng dòng phù hợp hơn khi có thể xem các quan sát là độc lập và trường hợp về sau tương tự trường hợp trước đó.",
    ),
    reasoning: p(
      "Choose the training cutoff, prediction inputs and outcome window before fitting. For a later-period test, only labels that would already be known may inform training. Compare a frozen rule and a baseline on the same test rows. Model settings chosen after looking at a test score require a new independent evaluation.",
      "Trước khi huấn luyện, chốt mốc cắt dữ liệu, thông tin dùng để dự báo và thời gian chờ kết quả. Khi kiểm tra trên kỳ sau, chỉ dùng để huấn luyện những nhãn lẽ ra đã biết tại mốc cắt. So quy tắc đã chốt và cách dự báo làm mốc trên cùng các dòng kiểm tra. Nếu đổi thiết lập sau khi xem điểm kiểm tra, cần một đợt đánh giá độc lập mới.",
    ),
    limits: p(
      "A chronological test better represents forward use, but one period may be unusual and contain too few cases. A time split does not by itself keep the same person out of both sets. The right split depends on whether deployment faces later cases, new people, or both.",
      "Tập kiểm tra theo thời gian gần với cách dùng về sau hơn, nhưng một kỳ có thể bất thường hoặc có quá ít trường hợp. Chia theo kỳ cũng không tự ngăn cùng một người xuất hiện ở hai tập. Cách chia phải phù hợp với mục tiêu: dự báo cho kỳ sau, cho người mới, hay cả hai.",
    ),
    reading: [
      chapter + "00005-2",
      p(
        "Witten et al., §5.12, Using a Validation Set for Model Selection. Trace where model complexity is chosen and distinguish that choice from the final evaluation.",
        "Witten và cộng sự, mục 5.12 về dùng tập kiểm định để chọn mô hình (tiếng Anh). Xem độ phức tạp được chọn ở bước nào và vì sao bước đó khác đánh giá cuối.",
      ),
    ],
  },
  "evaluation-threshold": {
    definition: p(
      "A decision threshold converts a score into a label or action. Under an inclusive rule a score at or above the threshold triggers the action. A top-k rule instead fills up to k slots by rank; it needs an explicit tie rule. A score is not necessarily a calibrated probability.",
      "Ngưỡng quyết định chuyển điểm số thành nhãn hoặc hành động. Nếu quy tắc tính cả điểm bằng ngưỡng, điểm từ ngưỡng trở lên sẽ kích hoạt hành động. Quy tắc lấy k điểm cao nhất thì xếp hạng rồi chọn tối đa k trường hợp; phải nói rõ cách xử lý điểm bằng nhau. Điểm số không nhất thiết là xác suất sát với tần suất thực tế.",
    ),
    reasoning: p(
      "With fixed scores, lowering an inclusive threshold can add alerts but cannot remove them. It can catch more actual positives and also add false alerts. Compare confusion counts, recall and workload at several thresholds on validation data. Choose against a stated cost or capacity, then check the frozen rule on a separate sample.",
      "Khi điểm số đã cố định, hạ ngưỡng chỉ có thể thêm cảnh báo chứ không loại bớt. Cách này có thể phát hiện thêm trường hợp dương thật, đồng thời tăng cảnh báo nhầm. So số đếm trong ma trận nhầm lẫn, tỷ lệ phát hiện và khối lượng xử lý ở vài ngưỡng trên tập kiểm định. Chọn theo chi phí hoặc số hồ sơ xử lý được, sau đó kiểm tra quy tắc đã chốt trên mẫu riêng.",
    ),
    limits: p(
      "A fixed threshold is easy to apply consistently but cannot guarantee the same number of alerts in every batch. A capacity rule can control workload but might flag weak evidence or leave some high-risk cases unreviewed. Neither rule shows that reviewing cases changes outcomes.",
      "Ngưỡng cố định dễ áp dụng nhất quán nhưng không giữ được số cảnh báo như nhau qua mọi đợt. Quy tắc giới hạn số hồ sơ giúp kiểm soát khối lượng việc, nhưng có thể đưa vào trường hợp bằng chứng yếu hoặc bỏ lại trường hợp rủi ro cao. Không quy tắc nào chứng minh việc rà soát làm thay đổi kết quả.",
    ),
    reading: [
      "https://developers.google.com/machine-learning/crash-course/classification/thresholding?hl=en",
      p(
        "Google, Thresholds and the Confusion Matrix. Watch both the missed positives and the false alerts as the threshold changes.",
        "Google, phần ngưỡng phân lớp và ma trận nhầm lẫn (tiếng Anh). Theo dõi cả số trường hợp bị bỏ sót lẫn số cảnh báo nhầm khi đổi ngưỡng.",
      ),
    ],
  },
  "web-coverage": {
    definition: p(
      "Coverage is the share of eligible units for which an outcome was actually observed. An observed outcome rate divides successes by units with known outcomes. A full-cohort rate uses all eligible units. These are different quantities whenever some outcomes are missing.",
      "Độ bao phủ là tỷ lệ đối tượng đủ điều kiện mà ta thực sự biết kết quả. Tỷ lệ quan sát lấy số lần thành công chia cho số đối tượng đã biết kết quả. Tỷ lệ của cả nhóm dùng toàn bộ đối tượng đủ điều kiện làm mẫu số. Khi còn kết quả bị thiếu, hai tỷ lệ này trả lời hai câu hỏi khác nhau.",
    ),
    reasoning: p(
      "Count eligible units from a register, then match their outcomes after the observation window ends. With a binary outcome, bound the full-cohort rate by treating every unknown first as a failure, then as a success. Report the observed rate, coverage, and both bounds with their denominators.",
      "Đếm số đối tượng đủ điều kiện từ danh sách gốc, rồi ghép kết quả sau khi hết thời gian theo dõi. Nếu chỉ có hai kết quả thành công hoặc không, tính cận dưới khi giả sử tất cả trường hợp chưa biết đều không thành công; tính cận trên khi giả sử ngược lại. Báo tỷ lệ quan sát, độ bao phủ và hai cận, kèm mẫu số của từng tỷ lệ.",
    ),
    limits: p(
      "The bounds stay valid without assuming missing outcomes behave like known ones. They may be too wide to support a decision. If an outage removes data more often for one group, even a high overall coverage rate can hide a misleading comparison.",
      "Hai cận không cần giả định rằng nhóm chưa biết kết quả giống nhóm đã biết. Khoảng này có thể quá rộng để ra quyết định. Nếu lỗi ghi nhận thường xảy ra ở một nhóm hơn, tỷ lệ bao phủ chung cao vẫn có thể che khuất một phép so sánh lệch.",
    ),
    reading: [
      "https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework#completeness",
      p(
        "UK Government Data Quality Framework, Completeness. Separate records that should be present but are absent from records present with an essential field missing.",
        "Khung chất lượng dữ liệu của Chính phủ Anh, phần tính đầy đủ (tiếng Anh). Phân biệt thiếu cả bản ghi với có bản ghi nhưng thiếu một trường quan trọng.",
      ),
    ],
  },
  "text-weights": {
    definition: p(
      "Term frequency (TF) counts occurrences within one document in this lesson. Document frequency (DF) counts how many training documents contain the term at least once. Inverse document frequency (IDF) gives relatively less influence to words that occur in many documents. TF–IDF multiplies the two weights, TF and IDF.",
      "Trong bài này, TF đếm số lần một từ xuất hiện trong một tài liệu. DF đếm số tài liệu huấn luyện có từ đó, dù chỉ xuất hiện một lần. IDF làm giảm trọng số tương đối của những từ có mặt trong nhiều tài liệu. Trọng số TF–IDF là tích của TF và IDF.",
    ),
    reasoning: p(
      "Fix the vocabulary and document counts using training documents only. In this workshop, IDF = ln(N/DF), where N is the number of training documents. A word in all training documents has IDF zero; a term not in the vocabulary is ignored. The earlier interactive example adds smoothing and therefore uses a different numerical convention.",
      "Lập danh sách từ và đếm số tài liệu chỉ từ tập huấn luyện. Trong bài thực hành này, IDF = ln(N/DF), với N là tổng số tài liệu huấn luyện. Từ có mặt trong mọi tài liệu huấn luyện có IDF bằng 0; từ nằm ngoài danh sách thì bỏ qua. Hoạt động tương tác trước đó có làm trơn nên dùng công thức khác và cho số khác.",
    ),
    limits: p(
      "Weighting can highlight terms that distinguish documents, but a typo can also be rare and get a large weight. The weights alone do not preserve word order or indicate meaning, importance to a decision, or a predicted class.",
      "Trọng số giúp làm nổi những từ phân biệt tài liệu, nhưng lỗi gõ hiếm gặp cũng có thể nhận trọng số lớn. Chỉ nhìn trọng số thì không biết thứ tự từ, nghĩa của từ, mức hữu ích với quyết định hay nhãn dự báo.",
    ),
  },
} satisfies Record<string, Foundation>;

export function withMiningTheory(
  theory: Foundation,
  body: string,
  lang: Locale,
) {
  // The PCA and TF–IDF cases already carry a passage; place it before the case.
  const related = lang
    ? "\n\n## Đọc thêm (tiếng Anh)\n\n"
    : "\n\n## Related reading\n\n";
  const at = theory.reading ? -1 : body.lastIndexOf(related);
  const reading = theory.reading
    ? `[Source](${theory.reading[0]}). ${theory.reading[1][lang]}`
    : at < 0
      ? undefined
      : body.slice(at + related.length);
  return [
    readingSection(
      p("Definition and scope", "Định nghĩa và phạm vi"),
      theory.definition[lang],
      lang,
    ),
    readingSection(
      p("How it works", "Cơ chế và cách áp dụng"),
      theory.reasoning[lang],
      lang,
    ),
    readingSection(
      p("Advantages and limits", "Ưu điểm và giới hạn"),
      theory.limits[lang],
      lang,
    ),
    reading &&
      readingSection(
        p("Read before the case", "Đọc trước khi xem tình huống"),
        reading,
        lang,
      ),
    at < 0 ? body : body.slice(0, at),
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const miningDistanceBridge = p(
  "## From distance to clusters\n\nClustering groups observations without preassigned class labels. In K-means, choose a number of groups k. Assign each point to the nearest center and compute each new center as the mean of the points in its group. Repeat those steps to reduce within-group squared distances. A different scale or starting point can change the groups. In this section's K-means video, watch the center updates rather than treating k as a known number of true groups.",
  "## Từ khoảng cách đến phân cụm\n\nPhân cụm gom các quan sát khi chưa có sẵn nhãn. Với K-means, chọn trước số cụm k. Gán từng điểm vào tâm gần nhất rồi lấy trung bình các điểm trong cụm để tính tâm mới. Lặp hai bước để giảm tổng bình phương khoảng cách trong cụm. Thay thang đo hoặc tâm ban đầu có thể làm cách chia thay đổi. Khi xem video K-means trong phần này, hãy chú ý cách cập nhật tâm; đừng coi k là số nhóm có thật đã biết trước.",
);

export const miningTextBridge = p(
  "## Count within a document and across documents\n\nA document is one text record whose boundaries you choose. A token is one unit counted after splitting the text, such as a word. Term frequency counts a token's occurrences within one document; document frequency counts training documents containing it at least once. Inverse document frequency down-weights tokens that occur in many documents. Multiplying these weights can distinguish texts, but neither weight preserves order. This activity adds smoothing; use its own formula, not the unsmoothed formula used in the later spreadsheet workshop.",
  "## Đếm trong một tài liệu và đếm số tài liệu\n\nTài liệu là một đơn vị văn bản mà ta đã xác định ranh giới. Token là đơn vị đếm sau khi tách văn bản, chẳng hạn một từ. Tần số từ đếm số lần token xuất hiện trong một tài liệu; tần số tài liệu đếm số tài liệu huấn luyện chứa token đó ít nhất một lần. IDF giảm trọng số của token có mặt trong nhiều tài liệu. Tích hai trọng số giúp phân biệt văn bản nhưng không giữ thứ tự từ. Hoạt động này dùng công thức có làm trơn, khác công thức không làm trơn ở bài bảng tính sau.",
);
