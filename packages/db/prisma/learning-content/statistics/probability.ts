import { p } from "../textbook-path/model";
import { concept, workshopContent } from "./chapter-tools";
import { bookPassage, statisticsChapter } from "./model";

const concepts = [
  concept(
    "outcomes-and-events",
    p(
      "Outcomes, events, and probability rules",
      "Kết quả, biến cố và quy tắc xác suất",
    ),
    91,
    "§3.1: Defining probability",
    p(
      "Follow the distinction between a single outcome and an event. Check where the addition rule changes for overlapping events.",
      "Phân biệt một kết quả đơn lẻ với một biến cố. Chú ý quy tắc cộng thay đổi thế nào khi hai biến cố có phần chung.",
    ),
    [
      p("Specify the experiment", "Xác định phép thử"),
      p(
        "A random experiment is a repeatable procedure whose result is not known in advance. Its sample space lists all outcomes at the chosen level of detail. An event is a set of outcomes. The probability of the whole space is 1 and the probability of no outcome is 0. Counting favorable outcomes and dividing by the number of possible outcomes works only when the listed outcomes are equally likely.",
        "Phép thử ngẫu nhiên là một quy trình có thể lặp lại nhưng chưa biết trước kết quả. Không gian mẫu liệt kê mọi kết quả có thể xảy ra ở mức chi tiết đã chọn. Biến cố là một tập hợp kết quả. Xác suất của cả không gian mẫu bằng 1; xác suất của biến cố không thể xảy ra bằng 0. Chỉ lấy số kết quả thuận lợi chia cho tổng số kết quả khi các kết quả được liệt kê đồng khả năng.",
      ),
    ],
    [
      p(
        "Combine events without counting twice",
        "Kết hợp các biến cố mà không đếm trùng",
      ),
      p(
        "The intersection A ∩ B contains outcomes that meet both conditions; the union A ∪ B includes at least one condition, including outcomes that meet both. Add the two probabilities and subtract the intersection once. Disjoint events have no outcomes in common; only then can you add their probabilities directly. The complement Aᶜ contains exactly the outcomes outside A, so P(Aᶜ) = 1 − P(A).",
        "Giao A ∩ B gồm các kết quả thỏa cả hai điều kiện. Hợp A ∪ B gồm các kết quả thỏa ít nhất một điều kiện, kể cả khi thỏa cả hai. Cộng hai xác suất rồi trừ phần giao một lần để tránh đếm trùng. Hai biến cố xung khắc không có kết quả chung, nên có thể cộng trực tiếp. Biến cố đối Aᶜ gồm đúng các kết quả nằm ngoài A, vì vậy P(Aᶜ) = 1 − P(A).",
      ),
    ],
  ),
  concept(
    "conditional-probability-and-independence",
    p(
      "Joint, marginal, and conditional probability",
      "Xác suất đồng thời, xác suất biên và xác suất có điều kiện",
    ),
    107,
    "§3.2: Conditional probability",
    p(
      "Look for the change of denominator from the whole table to a row or column. Distinguish multiplication with a conditional probability from multiplication under independence.",
      "Theo dõi lúc mẫu số đổi từ toàn bộ bảng sang một hàng hoặc cột. Phân biệt khi nhân với xác suất có điều kiện và khi được nhân hai xác suất riêng.",
    ),
    [
      p(
        "Three quantities, two denominators",
        "Ba loại xác suất, hai cách chọn mẫu số",
      ),
      p(
        "In a two-way table, a joint probability uses the count in one cell over the whole total. A marginal probability uses a row or column total over the whole total. A conditional probability restricts the reference group: P(A | B) = P(A ∩ B) / P(B) when P(B) > 0. The numerator is still the overlap, but the denominator is now the size or probability of B.",
        "Trong bảng hai chiều, xác suất đồng thời lấy số trường hợp trong một ô chia cho tổng số trường hợp. Xác suất biên lấy tổng của một hàng hoặc cột chia cho tổng chung. Xác suất có điều kiện thu hẹp nhóm đang xét: P(A | B) = P(A ∩ B) / P(B) khi P(B) > 0. Tử số vẫn là phần giao, nhưng mẫu số chỉ tính nhóm B.",
      ),
    ],
    [
      p(
        "What independence does and does not mean",
        "Độc lập khác gì xung khắc?",
      ),
      p(
        "Rearranging gives P(A ∩ B) = P(B) × P(A | B). If learning B does not change the probability of A, the events are independent and the joint probability is P(A) × P(B). The product test also covers zero-probability events. Positive-probability disjoint events are not independent: once B happens, A cannot happen.",
        "Đổi vế được P(A ∩ B) = P(B) × P(A | B). Nếu biết B đã xảy ra mà xác suất của A không đổi, hai biến cố độc lập và xác suất đồng thời bằng P(A) × P(B). Có thể dùng phép kiểm tra bằng tích cả khi một xác suất bằng 0. Hai biến cố xung khắc có xác suất dương không độc lập: khi B xảy ra thì A không thể xảy ra.",
      ),
    ],
  ),
  concept(
    "trees-and-bayes",
    p(
      "Tree diagrams, total probability, and Bayes' rule",
      "Sơ đồ cây, xác suất toàn phần và công thức Bayes",
    ),
    115,
    "§3.2: Tree diagrams and Bayes",
    p(
      "Trace why a reverse conditional probability needs all the paths that yield the observed result.",
      "Theo dõi vì sao khi đảo điều kiện, mẫu số phải tính mọi nhánh dẫn đến kết quả đã quan sát.",
    ),
    [
      p(
        "Trace paths, then combine them",
        "Tính xác suất từng đường đi rồi cộng",
      ),
      p(
        "A tree begins with a set of disjoint branches that cover all possible outcomes. At each later split, the probabilities describe what can happen given the preceding path, so sibling probabilities sum to 1. Multiply along a path to obtain its joint probability. Add the disjoint paths that reach the same observation to obtain its total probability.",
        "Sơ đồ cây bắt đầu bằng các nhánh không giao nhau và bao quát mọi khả năng. Ở mỗi lần rẽ tiếp theo, xác suất trên nhánh được tính với điều kiện đã đi qua các nhánh trước đó. Tổng xác suất của các nhánh tách từ cùng một nút bằng 1. Nhân dọc một đường đi để tính xác suất đồng thời; cộng các đường đi rời nhau dẫn đến cùng một kết quả để tính xác suất toàn phần của kết quả đó.",
      ),
    ],
    [
      p("Reverse a conditional probability", "Đảo chiều điều kiện"),
      p(
        "For a cause or group H and an observation E, Bayes' rule gives P(H | E) = P(H)P(E | H) / P(E). The numerator is the path that starts in H and ends at E. The denominator includes that path and all other paths that end at E. A high P(E | H) does not necessarily make H common among the observed E cases. The starting group share P(H), called a base rate, matters.",
        "Với nhóm H và kết quả quan sát E, công thức Bayes cho P(H | E) = P(H)P(E | H) / P(E). Tử số là xác suất đi từ H đến E. Mẫu số tính cả đường này lẫn mọi đường khác dẫn đến E. Dù P(E | H) cao, nhóm H chưa chắc chiếm tỷ lệ cao trong các trường hợp có E. Tỷ lệ ban đầu P(H) cũng ảnh hưởng đến kết quả.",
      ),
    ],
  ),
  concept(
    "sampling-without-replacement",
    p(
      "Sampling with and without replacement",
      "Lấy mẫu có hoàn lại và không hoàn lại",
    ),
    125,
    "§3.3: Sampling from a small population",
    p(
      "Compare the eligible pool after the first draw. Note how the calculation depends on whether the drawn item is returned.",
      "So sánh tập đối tượng còn đủ điều kiện sau lần rút đầu tiên. Chú ý điều gì đổi khi trả hoặc không trả đối tượng đã rút.",
    ),
    [
      p(
        "The sampling protocol changes the model",
        "Quy trình lấy mẫu quyết định mô hình",
      ),
      p(
        "When simple random draws are made with replacement and the pool is reset before each draw, the probability of a particular type stays fixed and the draws are independent. Without replacement, the next draw comes from a smaller pool. The count of the type of interest also changes if that type was just drawn. Therefore, successive type indicators are generally dependent.",
        "Khi rút ngẫu nhiên có hoàn lại và khôi phục tập ban đầu trước mỗi lần rút, xác suất rút được một loại nhất định giữ nguyên và các lần rút độc lập. Khi lấy không hoàn lại, lần sau rút từ tập ít phần tử hơn. Nếu vừa rút đúng loại đang xét, số phần tử thuộc loại đó cũng giảm. Vì vậy, các kết quả theo loại qua nhiều lần rút thường phụ thuộc nhau.",
      ),
    ],
    [
      p("Account for order only where it matters", "Chỉ xét thứ tự khi cần"),
      p(
        "For a sequence, update the denominator and relevant numerator after each draw and multiply along that sequence. If an event can be produced by several distinct orders, add those path probabilities. Alternatively count equally likely unordered samples and divide by the number of such samples. For a large population, the changes may be negligible when only a small fraction is sampled, but independence is then an approximation, not a fact.",
        "Khi xét một thứ tự cụ thể, cập nhật mẫu số và số trường hợp thuận lợi sau mỗi lần rút, rồi nhân xác suất dọc thứ tự đó. Nếu nhiều thứ tự khác nhau cùng tạo ra biến cố cần tính, cộng xác suất của các đường đi ấy. Cũng có thể đếm các mẫu không xét thứ tự rồi chia cho tổng số mẫu đồng khả năng. Nếu tổng thể lớn và chỉ lấy một phần rất nhỏ, thay đổi có thể không đáng kể; khi đó độc lập chỉ là giả định gần đúng.",
      ),
    ],
  ),
  concept(
    "random-variables-and-moments",
    p(
      "Random variables, expected value, and variance",
      "Biến ngẫu nhiên, kỳ vọng và phương sai",
    ),
    128,
    "§3.4: Random variables",
    p(
      "Compare an ordinary average with a probability-weighted average, then check which formulas for spread require a relationship assumption.",
      "So sánh trung bình thông thường với trung bình có trọng số xác suất. Sau đó xem công thức nào cần giả định về mối liên hệ giữa các biến.",
    ),
    [
      p("Outcomes become numbers", "Gán giá trị số cho kết quả"),
      p(
        "A random variable assigns a number to each outcome. The distribution of a discrete random variable states the probability of each possible value; probabilities are nonnegative and sum to 1. Its expected value is the sum of each value times its probability. It describes the long-run mean under repeated comparable conditions, not a guarantee or even necessarily a possible value on a single trial.",
        "Biến ngẫu nhiên gán một số cho mỗi kết quả của phép thử. Phân phối của biến ngẫu nhiên rời rạc cho biết xác suất của từng giá trị có thể nhận; các xác suất không âm và tổng bằng 1. Kỳ vọng là tổng của từng giá trị nhân với xác suất tương ứng. Đó là giá trị trung bình về lâu dài khi lặp lại trong điều kiện tương đương, không phải kết quả được bảo đảm hay nhất thiết xuất hiện trong một lần thử.",
      ),
    ],
    [
      p("Center is not risk", "Giá trị trung tâm không cho biết độ phân tán"),
      p(
        "Variance is the probability-weighted mean of squared deviations from expectation. Standard deviation is its square root and uses the variable's original unit. Adding a fixed amount shifts the expectation but leaves variance unchanged; multiplying by c multiplies variance by c². Expected values add even for dependent variables. For a sum, variances add if covariance is zero; independence is sufficient. When variables vary together, the covariance contribution matters.",
        "Phương sai là trung bình có trọng số của bình phương độ lệch so với kỳ vọng. Độ lệch chuẩn là căn bậc hai của phương sai và có cùng đơn vị với biến. Cộng một lượng cố định làm đổi kỳ vọng nhưng giữ nguyên phương sai; nhân biến với c làm phương sai nhân với c². Kỳ vọng của tổng bằng tổng các kỳ vọng, kể cả khi các biến phụ thuộc. Phương sai của tổng chỉ bằng tổng các phương sai nếu hiệp phương sai bằng 0; độc lập là một điều kiện đủ. Khi các biến cùng biến động, phải xét phần đóng góp của hiệp phương sai.",
      ),
    ],
  ),
  concept(
    "continuous-density",
    p(
      "Continuous distributions and probability as area",
      "Phân phối liên tục: đọc xác suất qua diện tích",
    ),
    140,
    "§3.5: Continuous distributions",
    p(
      "Use the area over an interval, not a curve's height, and separate exact points from rounded measurements.",
      "Dùng diện tích trên một khoảng, không dùng chiều cao đường cong. Phân biệt giá trị đúng tại một điểm với số đo đã làm tròn.",
    ),
    [
      p(
        "A density allocates probability over intervals",
        "Mật độ phân bổ xác suất theo khoảng",
      ),
      p(
        "A continuous model with a density gives probability as area under a nonnegative curve whose total area is 1. The curve height measures density, not the probability of a value. For a variable measured in minutes, density is per minute; integrating over a time interval produces a unitless probability. A narrower interval can have less probability than a wider interval even where the curve is taller.",
        "Trong mô hình liên tục có hàm mật độ, xác suất bằng diện tích dưới đường cong không âm có tổng diện tích bằng 1. Chiều cao của đường cong là mật độ, không phải xác suất tại một giá trị. Nếu biến đo bằng phút thì mật độ có đơn vị nghịch đảo phút; tính diện tích trên một khoảng thời gian cho xác suất không có đơn vị. Một khoảng hẹp có thể có xác suất thấp hơn khoảng rộng, ngay cả khi đường cong ở đó cao hơn.",
      ),
    ],
    [
      p("One point has no width", "Một điểm không có bề rộng"),
      p(
        "For these models, P(X = x) = 0 because a single point has no area. Including or excluding endpoints does not change an interval's probability. A recorded whole-minute value is different: if it was rounded to the nearest minute, a recording of 7 represents an interval around 7, not the event that the unrounded value was exactly 7.",
        "Trong các mô hình này, P(X = x) = 0 vì một điểm không có diện tích. Tính hay không tính đầu mút không làm đổi xác suất của khoảng. Tuy nhiên, số phút ghi thành số nguyên là chuyện khác: nếu làm tròn đến phút gần nhất, số 7 đại diện cho một khoảng quanh 7 chứ không có nghĩa thời gian thực đúng bằng 7 phút.",
      ),
    ],
  ),
];

export const probability = statisticsChapter({
  key: "probability",
  title: p("Probability", "Xác suất"),
  bookRange: p(
    "OpenIntro Statistics 4e, Chapter 3, §§3.1–3.5.",
    "OpenIntro Statistics, ấn bản 4, chương 3, mục 3.1–3.5.",
  ),
  map: p(
    "Use whole-group and within-group proportions from Chapter 2. Define events and probability rules, then study conditioning, independence, trees and Bayes. Examine sampling without replacement before studying random variables and continuous density.",
    "Vận dụng cách tính tỷ lệ trên toàn bộ và trong từng nhóm từ chương 2. Bắt đầu với biến cố và quy tắc xác suất, sau đó học xác suất có điều kiện, tính độc lập, sơ đồ cây và công thức Bayes. Xét lấy mẫu không hoàn lại trước khi học biến ngẫu nhiên và mật độ liên tục.",
  ),
  outcomes: [
    p(
      "Describe events and choose the right probability rule and denominator.",
      "Mô tả biến cố, chọn quy tắc xác suất và mẫu số phù hợp.",
    ),
    p(
      "Distinguish independence from disjointness and explain a change in conditional probability.",
      "Phân biệt độc lập với xung khắc và giải thích sự thay đổi của xác suất có điều kiện.",
    ),
    p(
      "Explain what expectation, spread, and density measure.",
      "Giải thích ý nghĩa của kỳ vọng, độ phân tán và mật độ.",
    ),
  ],
  concepts,
  practice: [
    [
      p(
        "Can two different events be both disjoint and independent if each has positive probability?",
        "Hai biến cố khác nhau có xác suất dương có thể vừa xung khắc vừa độc lập không?",
      ),
      p(
        "No. Disjointness makes their intersection probability zero. Independence would make it the product of two positive probabilities. The two values cannot agree.",
        "Không. Nếu xung khắc thì xác suất giao bằng 0. Nếu độc lập thì xác suất giao bằng tích hai xác suất dương. Hai kết quả này không thể bằng nhau.",
      ),
    ],
    [
      p(
        "How do the denominators differ for P(late | online) and P(online | late)?",
        "Mẫu số của P(trễ | trực tuyến) khác mẫu số của P(trực tuyến | trễ) thế nào?",
      ),
      p(
        "Both have the count of late online orders in the numerator. The first divides by all online orders; the second by all late orders. Neither divides by the total count of orders.",
        "Cả hai có tử số là số đơn trực tuyến bị trễ. Xác suất thứ nhất chia cho mọi đơn trực tuyến; xác suất thứ hai chia cho mọi đơn bị trễ. Không xác suất nào chia cho tổng số đơn.",
      ),
    ],
    [
      p(
        "Why can the same rain alert be less convincing during a dry month than a wet one?",
        "Vì sao cùng một cảnh báo mưa có thể kém thuyết phục hơn trong tháng khô so với tháng mưa?",
      ),
      p(
        "With the same positive alert rate on rainy days and the same nonzero false alert rate on dry days, fewer days start on the rainy branch. A smaller share of all alerts then comes from rainy days. The alert rules can be unchanged while P(rain | alert) falls.",
        "Giả sử tỷ lệ báo có mưa trong ngày mưa không đổi và tỷ lệ báo nhầm trong ngày khô vẫn dương và không đổi. Khi ít ngày mưa hơn, trong tổng số cảnh báo có ít cảnh báo xuất phát từ ngày mưa hơn về tỷ trọng. Quy tắc phát cảnh báo vẫn như cũ nhưng P(mưa | có cảnh báo) giảm.",
      ),
    ],
    [
      p(
        "Two of five cards are special. After drawing a special card without replacement, is a second special card more or less likely than at the first draw?",
        "Trong năm thẻ có hai thẻ đặc biệt. Nếu đã rút một thẻ đặc biệt và không trả lại, lần sau dễ hay khó rút được thẻ đặc biệt hơn lần đầu?",
      ),
      p(
        "Less likely: only one special card among four remains, rather than two among five. The multiplication rule uses 2/5 × 1/4 = 1/10 for two consecutive specials. Squaring 2/5 would assume independent draws.",
        "Khó hơn: chỉ còn một thẻ đặc biệt trong bốn thẻ, thay vì hai trong năm. Xác suất rút hai thẻ đặc biệt liên tiếp là 2/5 × 1/4 = 1/10. Bình phương 2/5 sẽ ngầm coi hai lần rút độc lập.",
      ),
    ],
    [
      p(
        "Can two plans have the same expected cost yet differ in how risky their costs are?",
        "Hai phương án có cùng chi phí kỳ vọng nhưng mức biến động chi phí khác nhau được không?",
      ),
      p(
        "Yes. A certain cost of 10 and an equal chance of costs 0 or 20 both have expectation 10. The first has zero variance; the second does not. Neither expectation alone nor the other plan's lower minimum identifies the risk.",
        "Có. Chi phí chắc chắn bằng 10 và chi phí nhận 0 hoặc 20 với xác suất như nhau đều có kỳ vọng 10. Phương án thứ nhất có phương sai bằng 0, còn phương án thứ hai thì không. Chỉ nhìn kỳ vọng hoặc mức chi thấp nhất không đủ để đánh giá mức biến động.",
      ),
    ],
    [
      p(
        "A sensor rounds to the nearest gram. Can its display show 150 g often if the continuous model assigns zero probability to exactly 150 g?",
        "Cân làm tròn đến gam gần nhất. Số 150 g có thể xuất hiện thường xuyên trên màn hình dù mô hình liên tục cho xác suất đúng 150 g bằng 0 không?",
      ),
      p(
        "Yes. The display represents the interval from 149.5 g to 150.5 g under ordinary nearest-gram rounding, not an exact weight. For a continuous density, how the endpoints are handled does not change the probability.",
        "Có. Khi làm tròn đến gam gần nhất, số trên màn hình đại diện cho khoảng 149,5 g đến 150,5 g chứ không phải khối lượng đúng bằng 150 g. Với mật độ liên tục, cách xử lý hai đầu mút không đổi xác suất của khoảng.",
      ),
    ],
  ],
  practiceSource: p(
    "Start with 3.1 for probability statements and 3.13 for joint and conditional probabilities. Compare 3.23–3.24 for replacement, then use the §3.4 and §3.5 pages to practice expectation, spread, and continuous areas. Try 3.39 to check whether tables are valid distributions. The assigned pages are in English.",
    "Bắt đầu với câu 3.1 về các nhận định xác suất và câu 3.13 về xác suất đồng thời và có điều kiện. Dùng câu 3.23–3.24 để so sánh cách rút có và không hoàn lại, rồi luyện kỳ vọng, độ phân tán và diện tích ở mục 3.4–3.5. Thử câu 3.39 để kiểm tra bảng nào là phân phối hợp lệ. Các trang được giao bằng tiếng Anh.",
  ),
  links: [
    bookPassage(104, "§3.1 exercises: probability rules"),
    bookPassage(122, "§3.2 exercises: conditioning"),
    bookPassage(127, "§3.3 exercises: sampling"),
    bookPassage(139, "§3.4 exercises: random variables"),
    bookPassage(144, "§3.5 exercises: continuous distributions"),
    bookPassage(145, "Chapter 3 review exercises"),
  ],
  workshop: {
    key: "workshop-quality-screening",
    title: p(
      "Read a quality screening table",
      "Đọc bảng kết quả sàng lọc chất lượng",
    ),
    minutes: 22,
    content: workshopContent(
      p(
        "A fictional labeling check screens 200 packages. A reference inspection finds 20 with an actual labeling error. The screen flags 16 of the 20 erroneous packages and 18 of the 180 correctly labeled packages. For this activity, assume the reference inspection is correct and treat these counts as the model proportions.",
        "Một phép sàng lọc giả lập kiểm tra nhãn của 200 kiện hàng. Đối chiếu thủ công cho thấy 20 kiện thật sự sai nhãn. Hệ thống gắn cờ 16 trong 20 kiện sai và 18 trong 180 kiện đúng. Trong bài này, coi kết quả đối chiếu là chính xác và dùng tỷ lệ từ số liệu trên cho mô hình.",
      ),
      p(
        "1. Build a two-way table with labeling status as rows and flag status as columns. Include the margins.\n2. Compare the chance that an erroneous package is flagged with the chance that a flagged package is erroneous. Explain why they differ.\n3. Suppose only 5% of incoming packages now have a labeling error. The flag rates within each labeling group stay fixed. Find the new share of flagged packages with an error.\n4. For the original set, verifying every flag costs 4 units per flagged package and resolves all flagged errors. An uncorrected labeling error costs 100 units. Compare average cost per package with and without the screen. Ignore all other costs.",
        "1. Lập bảng hai chiều: các hàng thể hiện nhãn đúng hoặc sai, các cột thể hiện có hoặc không có cờ. Ghi tổng hàng và tổng cột.\n2. So sánh xác suất một kiện sai nhãn được gắn cờ với xác suất một kiện đã gắn cờ thật sự sai nhãn. Giải thích vì sao hai xác suất khác nhau.\n3. Giả sử tỷ lệ kiện sai nhãn đầu vào giảm còn 5%, nhưng tỷ lệ gắn cờ trong từng nhóm nhãn giữ nguyên. Tính tỷ lệ sai nhãn trong số kiện bị gắn cờ.\n4. Với bộ số liệu ban đầu, kiểm tra mỗi kiện đã gắn cờ tốn 4 đơn vị chi phí và sửa được mọi lỗi trong nhóm đó. Mỗi kiện sai nhãn chưa sửa gây tốn 100 đơn vị. So sánh chi phí trung bình trên mỗi kiện khi có và khi không sàng lọc. Bỏ qua mọi chi phí khác.",
      ),
      p(
        "The erroneous row is (16 flagged, 4 not flagged); the correct row is (18, 162). Column totals are 34 and 166. The chance of a flag given an error is 16/20 = 80%; the chance of an error given a flag is 16/34 ≈ 47.06%. Both counts start with the same overlap but compare it to different groups.\n\nAt 5% prevalence, the erroneous flagged share of all packages is 0.05 × 0.80 = 0.04. The correctly labeled flagged share is 0.95 × 0.10 = 0.095. The share of flags with an error becomes 0.04 / 0.135 = 8/27 ≈ 29.63%, even though the screen behavior within each labeling group did not change.\n\nScreening costs (34 × 4 + 4 × 100) / 200 = 2.68 units per package. Without screening the cost is (20 × 100) / 200 = 10. This comparison applies only under the assumed verification success and cost model.",
        "Hàng sai nhãn gồm 16 kiện có cờ và 4 kiện không cờ; hàng đúng nhãn gồm 18 và 162. Tổng hai cột lần lượt là 34 và 166. Xác suất gắn cờ trong nhóm sai nhãn là 16/20 = 80%; xác suất sai nhãn trong nhóm có cờ là 16/34 ≈ 47,06%. Tử số giống nhau nhưng mẫu số thuộc hai nhóm khác nhau.\n\nKhi tỷ lệ sai nhãn là 5%, phần kiện sai nhãn có cờ trên toàn bộ là 0,05 × 0,80 = 0,04. Phần kiện đúng nhãn có cờ trên toàn bộ là 0,95 × 0,10 = 0,095. Trong các kiện có cờ, phần sai nhãn còn 0,04 / 0,135 = 8/27 ≈ 29,63%, dù tỷ lệ gắn cờ trong từng nhóm không đổi.\n\nCó sàng lọc, chi phí là (34 × 4 + 4 × 100) / 200 = 2,68 đơn vị mỗi kiện. Không sàng lọc, chi phí là (20 × 100) / 200 = 10. So sánh này chỉ đúng với giả định về khả năng sửa nhãn và các khoản chi phí đã nêu.",
      ),
    ),
  },
});
