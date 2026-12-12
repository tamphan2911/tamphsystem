import { note, source, term as t } from "./notes";

const ref = (chapter: number) =>
  source(
    `OpenIntro Statistics, 4e, Chapter ${chapter}`,
    "https://www.openintro.org/book/os/",
  );
export const statisticsOpenings = {
  "data-and-study-design": note(
    t(
      "Data and study design: from a row to a claim",
      "Dữ liệu và thiết kế nghiên cứu: từ dòng dữ liệu đến kết luận",
    ),
    t(
      "Identify the observed unit and determine which population or causal claims the design can support.",
      "Xác định đơn vị quan sát và phạm vi kết luận về quần thể hoặc nhân quả mà thiết kế cho phép.",
    ),
    [
      t(
        "Define the unit, population, and sampling frame",
        "Xác định đơn vị, quần thể và khung mẫu",
      ),
      t(
        "A unit is the person, object or event measured. A variable is a recorded characteristic; numeric labels do not make a category quantitative. A population is the group the claim concerns; the sampling frame is the list or mechanism used to reach units. If eligible people are missing from the frame or response depends on the outcome, a large sample can still give a distorted estimate.",
        "Đơn vị là người, vật hoặc sự kiện được đo. Biến là đặc điểm được ghi lại; dùng số để mã hóa không biến một nhóm thành biến định lượng. Quần thể là nhóm ta muốn kết luận; khung mẫu là danh sách hoặc cách tiếp cận các đơn vị. Nếu khung bỏ sót người đủ điều kiện hoặc việc trả lời phụ thuộc vào kết quả, mẫu lớn vẫn có thể cho ước lượng sai lệch.",
      ),
    ],
    [
      t(
        "Sampling and assignment answer different questions",
        "Lấy mẫu và phân nhóm trả lời hai câu hỏi khác nhau",
      ),
      t(
        "Random sampling can improve representation of the frame. Random assignment makes treatment independent of other characteristics on average, allowing a causal comparison under the design assumptions. An observational study records choices or exposures without assigning them. Its groups may differ before exposure, so a difference in their outcomes is not automatically a causal effect.",
        "Lấy mẫu ngẫu nhiên giúp mẫu đại diện tốt hơn cho khung mẫu. Phân nhóm ngẫu nhiên làm việc nhận can thiệp độc lập với các đặc điểm khác về trung bình, nhờ vậy có thể so tác động nhân quả dưới giả định của thiết kế. Nghiên cứu quan sát chỉ ghi lại lựa chọn hoặc mức tiếp xúc, không phân nhóm. Các nhóm có thể đã khác nhau trước đó nên chênh lệch kết quả không tự động là tác động.",
      ),
    ],
    [
      [
        t("Random sampling", "Lấy mẫu ngẫu nhiên"),
        t("Who does the sample represent?", "Mẫu đại diện cho ai?"),
      ],
      [
        t("Random assignment", "Phân nhóm ngẫu nhiên"),
        t(
          "Can a difference be attributed to treatment within the study?",
          "Trong nghiên cứu, có thể quy chênh lệch cho can thiệp không?",
        ),
      ],
    ],
    t(
      "An instructor randomly assigns 80 volunteers to two review methods. The comparison can support a causal claim for the experiment if implementation is sound, but the volunteers were not a random sample of all students.",
      "Giảng viên chia ngẫu nhiên 80 sinh viên tình nguyện vào hai cách ôn tập. Nếu triển khai đúng, phép so có thể hỗ trợ kết luận nhân quả trong thí nghiệm, nhưng nhóm tình nguyện không phải mẫu ngẫu nhiên của toàn bộ sinh viên.",
    ),
    [
      t(
        "Would a much larger volunteer sample fix the generalization problem?",
        "Tăng nhiều số người tình nguyện có giải quyết được vấn đề suy rộng không?",
      ),
      t(
        "Not by itself. It can improve precision within the recruited group without removing systematic selection.",
        "Không tự khắc phục được. Mẫu lớn có thể tăng độ chính xác trong nhóm tuyển được nhưng không loại bỏ việc tự chọn tham gia có hệ thống.",
      ),
    ],
    t(
      "Define rows and variables, then examine sampling and assignment before interpreting differences.",
      "Xác định dòng và biến, rồi xét lấy mẫu và phân nhóm trước khi diễn giải chênh lệch.",
    ),
    ref(1),
  ),
  "summarizing-data": note(
    t(
      "Summarizing data: shape, center, and spread",
      "Tóm tắt dữ liệu: hình dạng, tâm và độ phân tán",
    ),
    t(
      "Choose a graph and summary that preserve the feature you need to explain.",
      "Chọn đồ thị và số tóm tắt giữ được đặc điểm cần giải thích.",
    ),
    [
      t(
        "Visualize the distribution before condensing it",
        "Xem phân phối trước khi rút gọn",
      ),
      t(
        "A dot plot shows individual observations; a histogram groups numerical observations into intervals. A scatterplot shows paired numerical observations and can reveal direction, curvature, changing spread or unusual points. Histogram shape can depend on bin width; groups should use comparable axes and bin boundaries. A frequency chart for nominal categories does not describe a continuous distribution.",
        "Biểu đồ chấm cho thấy từng quan sát; biểu đồ tần số histogram gom số liệu thành các khoảng. Biểu đồ phân tán giữ từng cặp số và có thể cho thấy chiều liên hệ, độ cong, độ phân tán thay đổi hoặc điểm bất thường. Hình dạng histogram phụ thuộc độ rộng khoảng; khi so nhóm nên dùng cùng thang đo và ranh giới khoảng. Biểu đồ tần số của nhóm định danh không mô tả một phân phối liên tục.",
      ),
    ],
    [
      t(
        "Center and spread should match the shape",
        "Chọn tâm và độ phân tán phù hợp hình dạng",
      ),
      t(
        "The mean uses all magnitudes and is pulled by extreme observations. The median depends on order and is less sensitive to tails. Standard deviation measures spread around the mean in the original units; the interquartile range spans the middle half. Two datasets can have the same mean and very different tails, so a center should not replace a plot and a spread measure.",
        "Trung bình dùng độ lớn của mọi giá trị nên bị kéo bởi giá trị cực đoan. Trung vị dựa vào thứ tự nên ít nhạy với phần đuôi. Độ lệch chuẩn đo mức phân tán quanh trung bình theo đơn vị gốc; khoảng tứ phân vị bao phủ nửa giữa dữ liệu. Hai bộ dữ liệu cùng trung bình có thể rất khác ở phần đuôi, nên không dùng một số chỉ tâm thay cho đồ thị và thước đo phân tán.",
      ),
    ],
    [
      [
        t("Mean and standard deviation", "Trung bình và độ lệch chuẩn"),
        t(
          "Useful when magnitudes and overall spread are the focus.",
          "Hữu ích khi quan tâm độ lớn và độ phân tán chung.",
        ),
      ],
      [
        t("Median and IQR", "Trung vị và khoảng tứ phân vị"),
        t(
          "Useful for describing typical position and middle spread with a long tail.",
          "Hữu ích để mô tả vị trí điển hình và phần giữa khi phân phối có đuôi dài.",
        ),
      ],
    ],
    t(
      "For waiting times 2, 3, 3, 4 and 18 minutes, the median is 3 while the mean is 6. The large wait is real information, not an automatic reason to delete a row. Report the center and note the long right tail.",
      "Với thời gian chờ 2, 3, 3, 4 và 18 phút, trung vị là 3 còn trung bình là 6. Lượt chờ lâu là thông tin thật, không phải lý do tự động xóa dòng. Hãy báo chỉ tiêu tâm và lưu ý đuôi phải dài.",
    ),
    [
      t(
        "Which plot would you use to check if the relationship between distance and waiting time bends?",
        "Dùng đồ thị nào để xem quan hệ giữa khoảng cách và thời gian chờ có cong không?",
      ),
      t(
        "A scatterplot with one dot per paired observation. Separate histograms do not retain the pairing.",
        "Biểu đồ phân tán, mỗi chấm là một cặp quan sát. Hai histogram riêng không giữ được thông tin ghép cặp.",
      ),
    ],
    t(
      "Read plots, then connect shape to measures of center and spread before comparing groups.",
      "Đọc đồ thị, rồi nối hình dạng với các thước đo tâm và độ phân tán trước khi so các nhóm.",
    ),
    ref(2),
  ),
  probability: note(
    t(
      "Probability: events, conditions, and base rates",
      "Xác suất: biến cố, điều kiện và tỷ lệ nền",
    ),
    t(
      "Choose the correct reference group when reading a joint or conditional probability.",
      "Chọn đúng nhóm làm mẫu số khi đọc xác suất đồng thời hoặc xác suất có điều kiện.",
    ),
    [
      t("Events and the reference set", "Biến cố và tập làm mốc"),
      t(
        "A sample space lists possible outcomes of the process. An event is a set of outcomes. A joint probability counts outcomes in both events relative to the full sample space. A conditional probability uses only outcomes satisfying the condition as the new reference set. P(A given B) generally differs from P(B given A) because their denominators differ.",
        "Không gian mẫu gồm các kết quả có thể xảy ra. Biến cố là một tập kết quả. Xác suất đồng thời xét phần thuộc cả hai biến cố trên toàn bộ không gian mẫu. Xác suất có điều kiện chỉ lấy các kết quả thỏa điều kiện làm tập gốc mới. Xác suất A khi biết B thường khác xác suất B khi biết A vì hai mẫu số khác nhau.",
      ),
    ],
    [
      t(
        "Independence is not the same as disjointness",
        "Độc lập không giống xung khắc",
      ),
      t(
        "Independent events do not change each other's probability; for independent A and B, the joint probability is the product of their separate probabilities. Disjoint events cannot happen together. If both have positive probability, learning one occurred rules out the other, so they are not independent. Bayes' rule reverses conditioning by using the base rates and likelihoods together.",
        "Hai biến cố độc lập không làm xác suất của nhau thay đổi; khi độc lập, xác suất đồng thời bằng tích hai xác suất riêng. Hai biến cố xung khắc không thể cùng xảy ra. Nếu cả hai có xác suất dương, biết một biến cố xảy ra sẽ loại biến cố còn lại nên chúng không độc lập. Quy tắc Bayes đảo chiều điều kiện bằng cách kết hợp tỷ lệ nền với xác suất quan sát dưới từng nhóm.",
      ),
    ],
    [
      [
        t("Joint", "Đồng thời"),
        t(
          "Both events, divided by the full reference group.",
          "Cả hai biến cố, chia cho toàn bộ nhóm gốc.",
        ),
      ],
      [
        t("Conditional", "Có điều kiện"),
        t(
          "Both events, divided only by those satisfying the condition.",
          "Cả hai biến cố, chỉ chia cho nhóm đã thỏa điều kiện.",
        ),
      ],
    ],
    t(
      "Of 100 applications, 20 are flagged and 5 of those are actually ineligible. Joint probability is 5/100. The chance of ineligibility among flagged applications is 5/20. The chance of being flagged among all ineligible applications requires the total count ineligible.",
      "Trong 100 hồ sơ có 20 bị gắn cờ và 5 trong số đó thực sự không đủ điều kiện. Xác suất đồng thời là 5/100. Xác suất không đủ điều kiện trong nhóm gắn cờ là 5/20. Muốn biết xác suất bị gắn cờ trong tất cả hồ sơ không đủ điều kiện thì còn cần tổng số hồ sơ không đủ điều kiện.",
    ),
    [
      t(
        "Two positive-probability outcomes are mutually exclusive. Can they be independent?",
        "Hai biến cố có xác suất dương và xung khắc. Chúng có thể độc lập không?",
      ),
      t(
        "No. Once one occurred, the other's conditional probability is zero rather than its positive unconditional probability.",
        "Không. Khi một biến cố đã xảy ra, xác suất có điều kiện của biến cố kia bằng 0, khác xác suất dương ban đầu.",
      ),
    ],
    t(
      "Build a two-way table first, then use trees and Bayes' rule for reversed questions.",
      "Lập bảng hai chiều trước, sau đó dùng sơ đồ cây và Bayes cho câu hỏi đảo điều kiện.",
    ),
    ref(3),
  ),
  "probability-distributions": note(
    t(
      "Probability distributions: select a model before calculating",
      "Phân phối xác suất: chọn mô hình trước khi tính",
    ),
    t(
      "Identify the random quantity and check the assumptions that make its distribution appropriate.",
      "Xác định đại lượng ngẫu nhiên và kiểm tra các giả định làm phân phối phù hợp.",
    ),
    [
      t(
        "A model describes repeated outcomes",
        "Mô hình mô tả các kết quả lặp lại",
      ),
      t(
        "A random variable maps each outcome to a number. Its distribution allocates probability over those values. A normal model is continuous and symmetric; its mean locates the center and standard deviation controls spread. A z-score expresses a value's distance from the mean in standard-deviation units. Standardizing a skewed variable does not make it normal.",
        "Biến ngẫu nhiên gán một số cho mỗi kết quả. Phân phối cho biết xác suất được phân bổ ra sao. Mô hình chuẩn liên tục và đối xứng; trung bình xác định tâm còn độ lệch chuẩn xác định độ rộng. Điểm z đo khoảng cách đến trung bình theo đơn vị độ lệch chuẩn. Chuẩn hóa biến lệch không làm nó tự có phân phối chuẩn.",
      ),
    ],
    [
      t(
        "Counts and waiting times use different models",
        "Số lần và thời gian chờ dùng mô hình khác nhau",
      ),
      t(
        "A binomial variable counts successes in a fixed number of independent trials with a common success probability. A geometric variable counts trials until the first success under the same trial conditions, so the number of trials is not fixed. Sampling without replacement from a small population can make trials dependent; counting rare events in exposure time uses yet another model.",
        "Biến nhị thức đếm số lần thành công trong một số phép thử cố định, độc lập và cùng xác suất thành công. Biến hình học đếm số phép thử tới thành công đầu tiên với cùng điều kiện, nên số phép thử không cố định. Lấy không hoàn lại từ quần thể nhỏ có thể làm các lần thử phụ thuộc. Đếm sự kiện hiếm trong một khoảng thời gian lại là câu hỏi khác.",
      ),
    ],
    [
      [
        t("Fixed trials", "Số lần thử cố định"),
        t(
          "Count successes: consider binomial.",
          "Đếm lần thành công: cân nhắc nhị thức.",
        ),
      ],
      [
        t("Stop at first success", "Dừng khi thành công lần đầu"),
        t(
          "Count trials: consider geometric.",
          "Đếm số lần thử: cân nhắc hình học.",
        ),
      ],
    ],
    t(
      "If independent messages generate a reply with probability 0.2, the number of replies in five messages is binomial. The number of messages sent until the first reply is geometric if the same trial assumptions hold.",
      "Nếu mỗi tin nhắn độc lập có xác suất được trả lời là 0,2, số phản hồi trong năm tin nhắn có phân phối nhị thức. Số tin cần gửi đến phản hồi đầu tiên có phân phối hình học nếu các giả định về lần thử vẫn đúng.",
    ),
    [
      t(
        "Replies become less likely after each reminder to the same person. What assumption fails?",
        "Sau mỗi lần nhắc cùng một người, khả năng được trả lời giảm. Giả định nào không còn đúng?",
      ),
      t(
        "The success probability is not constant; repeated messages to the same person may also be dependent.",
        "Xác suất thành công không còn cố định; các lần gửi cùng một người cũng có thể phụ thuộc.",
      ),
    ],
    t(
      "Study the normal model first, then compare trial counts, waiting time, and rare-event counts.",
      "Học mô hình chuẩn trước, rồi so số lần thành công, số lần chờ và số sự kiện hiếm.",
    ),
    ref(4),
  ),
};
