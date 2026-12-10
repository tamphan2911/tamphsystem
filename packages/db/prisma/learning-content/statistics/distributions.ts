import { p } from "../textbook-path/model";
import { concept, workshopContent } from "./chapter-tools";
import { bookPassage, statisticsChapter } from "./model";

const concepts = [
  concept(
    "normal-shape-and-standardization",
    p("Normal models and z-scores", "Mô hình chuẩn và điểm z"),
    149,
    "§4.1: Normal distribution",
    p(
      "Follow the conversion between a measurement, its z-score and its position on the curve.",
      "Theo dõi cách đổi giữa số đo, điểm z và vị trí trên đường cong.",
    ),
    [
      p("The shape and its parameters", "Hình dạng và tham số"),
      p(
        "A normal distribution is a continuous, symmetric, bell-shaped model. Its mean μ locates the center and its standard deviation σ sets the spread. Larger σ makes the curve wider but leaves its total area at 1. About 68%, 95%, and 99.7% of a normal distribution lie within one, two, and three standard deviations of the mean, respectively.",
        "Phân phối chuẩn là mô hình liên tục, đối xứng và có dạng hình chuông. Trung bình μ xác định tâm, còn độ lệch chuẩn σ xác định độ rộng. σ lớn hơn làm đường cong rộng ra nhưng tổng diện tích vẫn bằng 1. Trong mô hình chuẩn, khoảng 68%, 95% và 99,7% xác suất nằm cách trung bình không quá một, hai và ba độ lệch chuẩn tương ứng.",
      ),
    ],
    [
      p("Position is not probability", "Vị trí không phải là xác suất"),
      p(
        "To find the z-score of x, subtract μ and divide by σ: z = (x − μ)/σ. The result is unitless and carries a sign that tells you which side of the mean the value is on. Standardizing a normally distributed variable gives a standard normal variable with mean 0 and standard deviation 1. Any variable with positive spread can be standardized, but standardizing does not make skewed data normal.",
        "Muốn tính điểm z của x, lấy x trừ μ rồi chia cho σ: z = (x − μ)/σ. Điểm z không có đơn vị; dấu của nó cho biết x nằm về phía nào so với trung bình. Chuẩn hóa một biến có phân phối chuẩn cho biến chuẩn tắc với trung bình 0 và độ lệch chuẩn 1. Có thể chuẩn hóa một biến có độ lệch chuẩn dương, nhưng phép đổi này không biến dữ liệu lệch thành phân phối chuẩn.",
      ),
    ],
  ),
  concept(
    "normal-areas-and-quantiles",
    p(
      "Normal tail areas, intervals, and quantiles",
      "Xác suất ở đuôi, trên khoảng và phân vị của phân phối chuẩn",
    ),
    152,
    "§4.1: Normal areas and percentiles",
    p(
      "Compare a cutoff-to-area question with an area-to-cutoff question. Shade the region before reading a table.",
      "Phân biệt câu hỏi cho ngưỡng để tìm diện tích với câu hỏi cho diện tích để tìm ngưỡng. Tô vùng cần tính trước khi tra bảng.",
    ),
    [
      p("Choose the region before the computation", "Chọn vùng trước khi tính"),
      p(
        "The standard normal cumulative probability Φ(z) is the area to the left of z. A right-tail probability is 1 − Φ(z); the probability between a and b on the standardized scale is Φ(b) − Φ(a). These are different regions even though they use the same curve. For a one-sided limit two standard deviations above the mean, the upper tail is about 2.28%, not the roughly 5% outside both sides.",
        "Xác suất tích lũy Φ(z) của phân phối chuẩn tắc là diện tích phía trái z. Xác suất ở đuôi phải bằng 1 − Φ(z); xác suất từ a đến b trên thang chuẩn hóa bằng Φ(b) − Φ(a). Dù dùng cùng một đường cong, đó là các vùng khác nhau. Với ngưỡng một phía cao hơn trung bình hai độ lệch chuẩn, đuôi phải khoảng 2,28%, không phải khoảng 5% ở cả hai đuôi.",
      ),
    ],
    [
      p(
        "Work backward for a cutoff and check fit",
        "Tìm ngược ngưỡng và kiểm tra mô hình",
      ),
      p(
        "A quantile answers the reverse question: find the cutoff with a specified area to its left. For the 90th percentile, find z with Φ(z) = 0.90 and convert back with x = μ + σz. A bell shape is a model assumption, not a consequence of knowing μ and σ. Check for skew, multiple peaks or unusual tails, especially if decisions depend on extreme values.",
        "Phân vị trả lời câu hỏi ngược lại: tìm ngưỡng sao cho diện tích bên trái bằng mức cho trước. Với phân vị thứ 90, tìm z sao cho Φ(z) = 0,90 rồi đổi lại bằng x = μ + σz. Dạng hình chuông là giả định, không thể suy ra chỉ vì đã biết μ và σ. Kiểm tra độ lệch, nhiều đỉnh hoặc đuôi bất thường, nhất là khi quyết định phụ thuộc vào các giá trị cực đoan.",
      ),
    ],
  ),
  concept(
    "bernoulli-and-geometric",
    p(
      "Bernoulli trials and the geometric distribution",
      "Phép thử Bernoulli và phân phối hình học",
    ),
    162,
    "§4.2: Geometric distribution",
    p(
      "Notice that the unknown is the stopping trial, not the number of successes in a fixed batch.",
      "Chú ý đại lượng chưa biết là lần thử phải dừng, không phải số lần thành công trong một nhóm có cỡ cố định.",
    ),
    [
      p("A single two-outcome trial", "Một phép thử có hai kết quả"),
      p(
        "A Bernoulli trial records success as 1 and failure as 0, with probabilities p and 1 − p. Success is just the outcome being counted; it need not be desirable. Calling the outcomes binary does not make successive trials independent or give them all the same probability.",
        "Phép thử Bernoulli ghi 1 nếu thành công, 0 nếu thất bại, với xác suất tương ứng là p và 1 − p. Thành công chỉ là tên gọi cho kết quả cần đếm, không nhất thiết là kết quả tốt. Hai kết quả có thể có không có nghĩa các lần thử độc lập hay đều có cùng xác suất.",
      ),
    ],
    [
      p("Wait for the first success", "Chờ đến lần thành công đầu tiên"),
      p(
        "With independent trials and fixed p > 0, the geometric variable T counts trials up to and including the first success, so T starts at 1. To stop on trial k, the first k − 1 trials must fail and trial k must succeed: P(T = k) = (1 − p)^(k − 1) × p. Waiting more than k trials instead means the first k all failed.\n\nThe expected wait is 1/p trials. If p = 0.2, the average wait over many repeats is five trials, but some repeats end immediately and others take longer. If the process learns or depletes its pool, the same fixed-p model may not apply.",
        "Với các lần thử độc lập có p > 0 không đổi, biến hình học T đếm số lần thử đến và kể cả lần thành công đầu tiên, nên T bắt đầu từ 1. Để dừng ở lần k, k − 1 lần đầu phải thất bại và lần k phải thành công: P(T = k) = (1 − p)^(k − 1) × p. Chờ quá k lần lại có nghĩa cả k lần đầu đều thất bại.\n\nSố lần thử kỳ vọng bằng 1/p. Nếu p = 0,2 thì qua nhiều đợt, trung bình mỗi đợt cần năm lần thử. Có đợt thành công ngay; có đợt phải chờ lâu hơn. Nếu quy trình thay đổi theo kinh nghiệm hoặc tập đối tượng vơi dần, mô hình với p cố định có thể không còn phù hợp.",
      ),
    ],
  ),
  concept(
    "binomial-count-and-approximation",
    p(
      "Binomial counts and the normal approximation",
      "Số đếm nhị thức và xấp xỉ chuẩn",
    ),
    167,
    "§4.3: Binomial distribution",
    p(
      "Identify what is fixed, why different success orders are counted, and where the normal approximation can fail.",
      "Xác định đại lượng nào được ấn định trước, vì sao phải đếm nhiều thứ tự thành công và khi nào xấp xỉ chuẩn dễ sai.",
    ),
    [
      p(
        "Count successes in a fixed number of trials",
        "Đếm số lần thành công trong số lần thử cố định",
      ),
      p(
        "If n independent Bernoulli trials share the same p, their success count X follows a binomial distribution. One order with k successes has probability p^k × (1 − p)^(n − k). Multiply that by the number of ways to choose k of n positions. The mean is np and variance is np(1 − p). The exact formula describes an integer count from 0 to n, not a waiting time.",
        "Nếu n phép thử Bernoulli độc lập có cùng p, số lần thành công X có phân phối nhị thức. Một thứ tự cụ thể có k lần thành công có xác suất p^k × (1 − p)^(n − k). Nhân xác suất đó với số cách chọn k vị trí trong n vị trí. Kỳ vọng bằng np, phương sai bằng np(1 − p). Công thức chính xác mô tả số nguyên từ 0 tới n, không mô tả thời gian chờ.",
      ),
    ],
    [
      p("Approximate only when suitable", "Chỉ dùng xấp xỉ khi phù hợp"),
      p(
        "The normal approximation uses binomial mean np and standard deviation √(np(1 − p)). Check expected successes and failures first: at least 10 each is a rule of thumb, not a guarantee of good tail accuracy. A continuity correction covers an integer by the band extending 0.5 on each side, so X ≤ k corresponds to a cutoff at k + 0.5. Prefer exact binomial probabilities for small samples, extreme p, or whenever accuracy is important.",
        "Xấp xỉ chuẩn dùng trung bình np và độ lệch chuẩn √(np(1 − p)). Kiểm tra số thành công và thất bại kỳ vọng trước: mỗi số ít nhất bằng 10 là quy tắc kinh nghiệm, không bảo đảm tính chính xác ở đuôi. Hiệu chỉnh liên tục dành cho mỗi số nguyên một dải rộng thêm 0,5 ở hai bên, nên X ≤ k tương ứng với ngưỡng k + 0,5. Nên dùng nhị thức chính xác khi mẫu nhỏ, p rất gần 0 hoặc 1, hoặc cần kết quả chính xác.",
      ),
    ],
  ),
  concept(
    "negative-binomial-stopping",
    p(
      "Negative binomial: wait for a target number of successes",
      "Phân phối nhị thức âm: chờ đủ số lần thành công",
    ),
    177,
    "§4.4: Negative binomial distribution",
    p(
      "Trace why the last position is fixed rather than part of the set of positions you choose.",
      "Xem vì sao vị trí cuối phải cố định, không nằm trong nhóm vị trí được tự do chọn.",
    ),
    [
      p(
        "The stopping count, rather than a fixed batch",
        "Đếm đến lúc dừng thay vì ấn định cỡ nhóm",
      ),
      p(
        "With fixed success probability p > 0 and independent trials, a negative binomial variable T can count how many trials it takes to reach the r-th success. T cannot be less than r. The geometric distribution is the special case r = 1. Some tools count failures before the r-th success instead; their value is T − r. Check the convention before comparing results.",
        "Với xác suất thành công p > 0 không đổi và các lần thử độc lập, biến nhị thức âm T có thể đếm số lần thử cần để đạt lần thành công thứ r. T không thể nhỏ hơn r. Phân phối hình học là trường hợp r = 1. Một số công cụ đếm số lần thất bại trước lần thành công thứ r; khi đó giá trị là T − r. Kiểm tra cách đếm trước khi đối chiếu kết quả.",
      ),
    ],
    [
      p("The last trial must be a success", "Lần cuối phải thành công"),
      p(
        "For T = k, trial k must succeed and exactly r − 1 of the first k − 1 trials must succeed. Choose where those earlier successes occurred, then multiply by the probability of one such sequence. Counting all placements of r successes among k trials would include sequences that reached the target before k, which answer a binomial question about a fixed batch instead.",
        "Để T = k, lần k phải thành công và trong k − 1 lần đầu phải có đúng r − 1 lần thành công. Chọn vị trí của các lần thành công trước đó rồi nhân với xác suất của một thứ tự như vậy. Nếu đếm mọi cách đặt r lần thành công trong k lần thử, sẽ tính cả thứ tự đạt đủ r trước lần k. Đó là câu hỏi nhị thức về một nhóm có cỡ cố định.",
      ),
    ],
  ),
  concept(
    "poisson-counts-and-exposure",
    p(
      "Poisson counts, rates, and exposure",
      "Số đếm Poisson, cường độ và độ dài quan sát",
    ),
    183,
    "§4.5: Poisson distribution",
    p(
      "Notice the difference between a rate per unit and an expected count over a specified interval.",
      "Phân biệt cường độ trên một đơn vị với số lần kỳ vọng trong một khoảng đã xác định.",
    ),
    [
      p(
        "An event count over a defined window",
        "Đếm sự kiện trong một khoảng xác định",
      ),
      p(
        "A Poisson model counts events in a fixed window, such as a time interval or length of material. In the basic constant-rate process, counts in disjoint windows are independent. If the rate is two arrivals per hour, a three-hour window has expected count λ = 6. Both the mean and variance are λ.\n\nThe chance of exactly k events is exp(−λ) × λ^k / k!, where k! is the product from 1 through k and 0! = 1. The expected count λ is not itself a probability. For k = 0 the formula reduces to exp(−λ); for at least one arrival use the complement.",
        "Mô hình Poisson đếm sự kiện trong một khoảng cố định, chẳng hạn một khoảng thời gian hoặc một đoạn vật liệu. Trong mô hình cơ bản có cường độ không đổi, số đếm ở các khoảng không chồng nhau độc lập. Nếu trung bình có hai lượt đến mỗi giờ thì trong ba giờ số đếm kỳ vọng là λ = 6. Cả kỳ vọng và phương sai đều bằng λ.\n\nXác suất có đúng k sự kiện là exp(−λ) × λ^k / k!, trong đó k! là tích từ 1 đến k và quy ước 0! = 1. Số đếm kỳ vọng λ không phải xác suất. Với k = 0, công thức rút gọn thành exp(−λ); để tính xác suất có ít nhất một lượt, lấy phần bù.",
      ),
    ],
    [
      p(
        "An average does not prove a Poisson process",
        "Có trung bình chưa đủ để kết luận là quá trình Poisson",
      ),
      p(
        "This model starts with an exposure and event rate, unlike a binomial model that starts with a fixed number of trials. Clustering, a rate that changes by hour, or comparing unequal durations as though they were equal can spoil a simple Poisson fit. Compare intervals of equal length and similar operating conditions before making decisions based on estimated probabilities.",
        "Mô hình này bắt đầu từ độ dài quan sát và cường độ sự kiện. Mô hình nhị thức bắt đầu từ số lần thử cố định. Sự kiện đến theo cụm, cường độ đổi theo giờ hoặc việc so sánh những khoảng dài ngắn khác nhau như thể chúng bằng nhau có thể làm mô hình Poisson đơn giản không phù hợp. Hãy so các khoảng cùng độ dài và có điều kiện vận hành tương tự trước khi ra quyết định dựa trên xác suất ước tính.",
      ),
    ],
  ),
];

export const distributions = statisticsChapter({
  key: "probability-distributions",
  title: p(
    "Common probability distributions",
    "Các phân phối xác suất thường dùng",
  ),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 4, §§4.1–4.5.",
    "OpenIntro Statistics, ấn bản 4, chương 4, mục 4.1–4.5.",
  ),
  map: p(
    "Use Chapter 3's ideas about random variables, density, and independence. Study normal measurements and their areas first. Then compare the geometric, binomial, negative binomial, and Poisson models by what each one counts.",
    "Vận dụng kiến thức ở chương 3 về biến ngẫu nhiên, mật độ và tính độc lập. Học mô hình chuẩn cho số đo và cách đọc diện tích trước. Tiếp đó, so sánh phân phối hình học, nhị thức, nhị thức âm và Poisson theo đại lượng mà từng mô hình đếm.",
  ),
  outcomes: [
    p(
      "Interpret normal z-scores, one- and two-sided areas, and quantiles.",
      "Giải thích điểm z, xác suất một phía và hai phía, cùng phân vị của phân phối chuẩn.",
    ),
    p(
      "Distinguish a fixed trial count, a stopping trial, and a fixed exposure window.",
      "Phân biệt số lần thử cố định, lần thử phải dừng và khoảng quan sát cố định.",
    ),
    p(
      "Check assumptions before applying a distribution or approximating discrete probabilities.",
      "Kiểm tra giả định trước khi dùng một phân phối hoặc xấp xỉ xác suất rời rạc.",
    ),
  ],
  concepts,
  practice: [
    [
      p(
        "Can a z-score of 2 be interpreted as the same percentile for any numerical variable?",
        "Điểm z bằng 2 có luôn ứng với cùng một phân vị với mọi biến định lượng không?",
      ),
      p(
        "No. The score states how far above the mean the value is in standard deviations. The percentile depends on distribution shape; the normal percentile only applies under a normal model.",
        "Không. Điểm này nói giá trị cao hơn trung bình hai độ lệch chuẩn. Phân vị còn phụ thuộc vào hình dạng phân phối; chỉ dùng phân vị chuẩn nếu mô hình chuẩn phù hợp.",
      ),
    ],
    [
      p(
        "For a normal variable, a table gives Φ(1.5) = 0.9332. Which area answers a question about exceeding the cutoff at z = 1.5?",
        "Với biến có phân phối chuẩn, bảng cho Φ(1,5) = 0,9332. Muốn biết xác suất vượt ngưỡng z = 1,5 thì lấy diện tích nào?",
      ),
      p(
        "Exceeding is the right tail: 1 − 0.9332 = 0.0668. The table value is the left area. Do not double the right tail unless the question asks about both extremes.",
        "Vượt ngưỡng là đuôi phải: 1 − 0,9332 = 0,0668. Giá trị tra bảng là diện tích bên trái. Không nhân đôi đuôi phải trừ khi câu hỏi xét cả hai phía cực đoan.",
      ),
    ],
    [
      p(
        "Which model fits the number of independently inspected cables until the first damaged one if every cable has the same damage probability?",
        "Nếu các dây cáp được kiểm độc lập và có cùng xác suất hỏng, mô hình nào phù hợp với số dây phải kiểm đến khi gặp dây hỏng đầu tiên?",
      ),
      p(
        "Geometric, because the stopping target is one and the number of trials is random. The first damaged cable is included in the trial count.",
        "Phân phối hình học, vì dừng ở dây hỏng đầu tiên trong khi số lần kiểm chưa biết trước. Số lần kiểm tính cả dây hỏng đó.",
      ),
    ],
    [
      p(
        "For 12 independent items with error probability 0.05 each, does the normal approximation look appropriate for the error count?",
        "Với 12 món độc lập, mỗi món có xác suất lỗi 0,05, xấp xỉ chuẩn cho số món lỗi có phù hợp không?",
      ),
      p(
        "The exact binomial model applies. Expected errors are only 12 × 0.05 = 0.60, far below the usual approximation guideline. Many batches have no errors, and the few nonzero values are to the right.",
        "Có thể dùng nhị thức chính xác. Số lỗi kỳ vọng chỉ là 12 × 0,05 = 0,60, thấp hơn nhiều so với ngưỡng kinh nghiệm để xấp xỉ. Nhiều nhóm không có lỗi; những nhóm có lỗi nằm về phía bên phải.",
      ),
    ],
    [
      p(
        "Why must the third acceptance occur on trial seven when a negative binomial wait ends on trial seven?",
        "Vì sao lần chấp nhận thứ ba phải đúng ở lần thử thứ bảy nếu thời điểm dừng của mô hình nhị thức âm là lần bảy?",
      ),
      p(
        "The rule stops immediately at the third acceptance. The first six trials therefore include exactly two, and trial seven is an acceptance. Counting every placement of three acceptances among seven trials would allow an earlier stop.",
        "Quy tắc dừng ngay ở lần chấp nhận thứ ba. Vì vậy, sáu lần đầu chỉ có đúng hai lần chấp nhận và lần bảy phải được chấp nhận. Nếu đếm mọi cách đặt ba lần chấp nhận trong bảy lần thử, sẽ tính cả trường hợp đã dừng trước lần bảy.",
      ),
    ],
    [
      p(
        "A depot receives vehicle requests in bursts at shift change. What is missing from an hourly average when checking a single constant-rate Poisson model?",
        "Kho nhận yêu cầu xe thành từng đợt lúc đổi ca. Chỉ có số yêu cầu trung bình theo giờ thì còn thiếu gì để kiểm tra mô hình Poisson với một cường độ cố định?",
      ),
      p(
        "The average does not show whether the rate is stable within an hour, whether arrivals cluster, or whether counts have the modeled spread. Compare equal windows around shift changes and ordinary periods rather than assuming they behave alike.",
        "Trung bình không cho biết cường độ có ổn định trong giờ không, yêu cầu có đến theo cụm không, hay độ phân tán có đúng như mô hình không. Nên so các khoảng cùng độ dài quanh lúc đổi ca và lúc bình thường thay vì mặc định chúng giống nhau.",
      ),
    ],
  ],
  practiceSource: p(
    "Try 4.1–4.2 for normal areas, 4.11 for independent trials, §4.3 for fixed-size counts, 4.27 for comparing fixed trials and stopping, and 4.31 for Poisson rates. In the chapter review, select questions about model choice or checking assumptions before doing additional computations. These pages are in English.",
    "Thử câu 4.1–4.2 để luyện diện tích chuẩn, câu 4.11 để kiểm tra giả định các lần thử độc lập, mục 4.3 về số đếm với số lần thử cố định, câu 4.27 để so sánh đếm cố định với đếm đến lúc dừng, và câu 4.31 về cường độ Poisson. Trong phần ôn cuối chương, ưu tiên câu chọn mô hình hoặc kiểm tra giả định rồi mới làm thêm bài tính. Các trang này bằng tiếng Anh.",
  ),
  links: [
    bookPassage(160, "§4.1 exercises: normal areas"),
    bookPassage(166, "§4.2 exercises: Bernoulli and geometric"),
    bookPassage(175, "§4.3 exercises: binomial"),
    bookPassage(182, "§4.4 exercises: negative binomial"),
    bookPassage(185, "§4.5 exercises: Poisson"),
    bookPassage(186, "Chapter 4 review exercises"),
  ],
  workshop: {
    key: "workshop-model-choice",
    title: p(
      "Match a question to a probability model",
      "Chọn mô hình xác suất theo câu hỏi",
    ),
    minutes: 24,
    content: workshopContent(
      p(
        "A fictional equipment center considers three models. Setup time is approximately normal with mean 40 minutes and standard deviation 5 minutes. Independently of each other, jobs need a recheck with probability 0.20 per job. During a quiet shift, service calls follow a constant-rate Poisson process averaging 2 calls per half-hour. Use Φ(2) ≈ 0.9772 and exp(−2) ≈ 0.1353; no software is required.",
        "Một trung tâm thiết bị giả lập xét ba mô hình. Thời gian chuẩn bị gần chuẩn, có trung bình 40 phút và độ lệch chuẩn 5 phút. Mỗi công việc có xác suất cần kiểm tra lại là 0,20, độc lập với công việc khác. Trong ca vắng, cuộc gọi dịch vụ đến theo quá trình Poisson có cường độ không đổi, trung bình 2 cuộc mỗi nửa giờ. Dùng Φ(2) ≈ 0,9772 và exp(−2) ≈ 0,1353; không cần phần mềm.",
      ),
      p(
        "For each question, name the variable, what is fixed, and a model before calculating.\n\n1. How often will setup take more than 50 minutes?\n2. What is the chance that exactly two of the first five jobs need rechecks?\n3. What is the chance the first recheck is on job three? What is the chance the second recheck is on job four?\n4. What is the chance of at least one call in half an hour? If the first ten minutes now attract calls in bursts, which assumption should you revisit?",
        "Với mỗi câu, nêu biến cần xét, đại lượng được cố định và mô hình trước khi tính.\n\n1. Xác suất thời gian chuẩn bị vượt 50 phút là bao nhiêu?\n2. Xác suất đúng hai trong năm công việc đầu cần kiểm tra lại là bao nhiêu?\n3. Xác suất lần kiểm tra lại đầu tiên rơi vào việc thứ ba là bao nhiêu? Xác suất lần kiểm tra lại thứ hai rơi vào việc thứ tư là bao nhiêu?\n4. Xác suất có ít nhất một cuộc gọi trong nửa giờ là bao nhiêu? Nếu cuộc gọi thường đến dồn dập trong mười phút đầu, cần xem lại giả định nào?",
      ),
      p(
        "1. Setup time is a continuous normal measurement. The fixed cutoff is at z = (50 − 40) / 5 = 2. The upper tail is 1 − 0.9772 = 0.0228.\n2. The fixed batch has five jobs. For a binomial count of two rechecks there are ten placements with two rechecks and three non-rechecks: 10 × 0.20² × 0.80³ = 0.2048.\n3. Geometric: two jobs without recheck, then one with it, so 0.80² × 0.20 = 0.128. Negative binomial: exactly one recheck in the first three jobs and the second on job four. There are three eligible placements for the first recheck, giving 3 × 0.20² × 0.80² = 0.0768. The target, rather than the number of jobs, is fixed.\n4. Poisson: the half-hour window is fixed. Use 1 − exp(−2) ≈ 0.8647. Bursts are a reason to check both the constant rate and independence; the same half-hour mean does not make the old model valid.",
        "1. Thời gian chuẩn bị là số đo liên tục có mô hình chuẩn. Ngưỡng cố định có z = (50 − 40) / 5 = 2. Xác suất ở đuôi phải bằng 1 − 0,9772 = 0,0228.\n2. Số công việc cố định là năm. Theo nhị thức, có mười cách xếp hai việc cần kiểm tra lại và ba việc không cần: 10 × 0,20² × 0,80³ = 0,2048.\n3. Theo hình học, hai việc đầu không cần kiểm tra lại và việc thứ ba có, nên 0,80² × 0,20 = 0,128. Theo nhị thức âm, đúng một trong ba việc đầu cần kiểm tra lại, và việc thứ tư là lần thứ hai. Có ba vị trí cho lần đầu, được 3 × 0,20² × 0,80² = 0,0768. Đại lượng cố định là số lần kiểm tra lại cần gặp, không phải số việc.\n4. Theo Poisson, khoảng quan sát cố định là nửa giờ. Lấy 1 − exp(−2) ≈ 0,8647. Khi cuộc gọi đến dồn dập, cần kiểm tra cả cường độ không đổi lẫn tính độc lập; cùng trung bình nửa giờ không bảo đảm mô hình cũ còn phù hợp.",
      ),
    ),
  },
});
