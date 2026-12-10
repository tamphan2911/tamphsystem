import {
  p,
  type Concept,
  type Passage,
  type ReviewItem,
  type TextbookSection,
} from "./model";

export const statsPage = (slug: string, label: string): Passage => [
  label,
  "https://openstax.org/books/introductory-statistics-2e/pages/" + slug,
];

export function statsExercises(...chapters: number[]) {
  return chapters.flatMap((n) => [
    statsPage(n + "-chapter-review", `OpenStax Ch. ${n}: Chapter review`),
    statsPage(n + "-practice", `OpenStax Ch. ${n}: Practice`),
  ]);
}

type Part = readonly [
  heading: string,
  headingVi: string,
  body: string,
  bodyVi: string,
];

export function theory(
  key: string,
  after: string,
  title: ReturnType<typeof p>,
  passage: Passage,
  focus: ReturnType<typeof p>,
  ...parts: Part[]
): Concept {
  return {
    key,
    after,
    title,
    passage,
    focus,
    theory: parts.map(([h, hv, b, bv]) => [p(h, hv), p(b, bv)]),
  };
}

export function check(
  question: string,
  questionVi: string,
  answer: string,
  answerVi: string,
): ReviewItem {
  return [p(question, questionVi), p(answer, answerVi)];
}

export function dataSection(
  key: string,
  core: string[],
  rest: Omit<
    TextbookSection,
    "moduleId" | "introKey" | "inheritedBriefAsApplication" | "coreKeys"
  >,
): TextbookSection {
  return {
    ...rest,
    moduleId: "basic-data-analysis-" + key,
    introKey: key + "-brief",
    inheritedBriefAsApplication: true,
    coreKeys: core.map((name) => name + "-concept"),
  };
}

export const basicStatistics = [
  dataSection(
    "overview",
    [
      "unit-of-analysis",
      "decision-types",
      "describe-distribution",
      "ethics-workflow",
    ],
    {
      bookRange: p(
        "OpenStax, *Introductory Statistics 2e*, §§1.1–1.2 and Ch. 2 on descriptive statistics.",
        "OpenStax, *Introductory Statistics 2e*, mục 1.1–1.2 và chương 2 về thống kê mô tả.",
      ),
      map: p(
        "Define the population, sample and unit of analysis first. Distinguish analytical questions, then summarize the distribution and consider how data were obtained. Audit a table only after establishing what each row represents.",
        "Trước hết, xác định tổng thể, mẫu và đơn vị phân tích. Sau đó phân biệt các loại câu hỏi phân tích, tóm tắt phân phối và xem dữ liệu được thu thập ra sao. Chỉ kiểm tra bảng sau khi đã xác định mỗi dòng đại diện cho gì.",
      ),
      concepts: [
        theory(
          "parameter-and-statistic",
          "overview-brief",
          p(
            "Population, sample, parameter, and statistic",
            "Tổng thể, mẫu, tham số và thống kê mẫu",
          ),
          statsPage(
            "1-1-definitions-of-statistics-probability-and-key-terms",
            "OpenStax §1.1",
          ),
          p(
            "Identify the target quantity before looking at a sample summary.",
            "Xác định đại lượng cần biết trước khi xem số liệu tóm tắt từ mẫu.",
          ),
          [
            "The target and what was observed",
            "Đối tượng cần biết và đối tượng được quan sát",
            "The population is the full set of units in the question. The sample is the subset observed. A parameter describes the population; a statistic is computed from the sample. The same formula can produce different kinds of quantities depending on which units it covers.",
            "Tổng thể là toàn bộ các đơn vị mà câu hỏi đề cập. Mẫu là phần được quan sát. Tham số mô tả tổng thể, còn thống kê mẫu được tính từ mẫu. Cùng một công thức có thể cho ra tham số hoặc thống kê mẫu, tùy vào những đơn vị được đưa vào phép tính.",
          ],
          [
            "Rows are not automatically study units",
            "Một dòng dữ liệu chưa chắc là một đơn vị nghiên cứu",
            "One person may have several rows in a transaction table. Averaging all rows answers a question about transactions; averaging totals per person answers a different question. State the observation unit and the target unit before aggregating.",
            "Một người có thể có nhiều dòng trong bảng giao dịch. Tính trung bình trên mọi dòng trả lời câu hỏi về giao dịch; tính tổng cho từng người rồi lấy trung bình lại trả lời câu hỏi về con người. Trước khi tổng hợp, hãy nêu đơn vị quan sát và đơn vị mà câu hỏi hướng đến.",
          ],
          [
            "A statistic is not automatic evidence about everyone",
            "Thống kê mẫu chưa hẳn đại diện cho tổng thể",
            "A large dataset can omit part of the target population. More rows reduce some sampling variation, but do not repair systematic exclusions or unequal chances of being observed.",
            "Tập dữ liệu lớn vẫn có thể bỏ sót một phần tổng thể. Thêm dữ liệu có thể giảm một phần dao động do lấy mẫu, nhưng không khắc phục việc một số nhóm bị bỏ sót có hệ thống hoặc có ít cơ hội xuất hiện hơn.",
          ],
        ),
      ],
      review: [
        check(
          "A table has one row per payment. What must change to report an average monthly amount per customer?",
          "Bảng có một dòng cho mỗi khoản thanh toán. Phải làm gì để tính số tiền bình quân mỗi tháng trên một khách hàng?",
          "Define the customer population and month, sum payments per customer, then divide by the number of customers in scope, including eligible zero-payment customers.",
          "Xác định nhóm khách hàng và tháng cần đo, cộng khoản thanh toán theo từng người, rồi chia cho số khách hàng thuộc phạm vi, kể cả người không phát sinh thanh toán nếu họ thuộc nhóm đó.",
        ),
        check(
          "A small random sample has a different median than another random sample. Must one be defective?",
          "Hai mẫu ngẫu nhiên nhỏ có trung vị khác nhau. Có nhất thiết một mẫu bị lỗi không?",
          "No. Different observed units can give different sample statistics, even when both samples target the same population.",
          "Không. Các đơn vị được chọn khác nhau có thể cho thống kê mẫu khác nhau dù hai mẫu hướng đến cùng một tổng thể.",
        ),
        check(
          "Can a dashboard showing lower delays after a schedule change establish a causal effect by itself?",
          "Bảng theo dõi cho thấy thời gian chờ giảm sau khi đổi lịch. Chỉ riêng bảng này có chứng minh được tác động của việc đổi lịch không?",
          "No. It describes a change over time; demand, staffing or the set of cases may have changed as well. A causal claim needs a comparison that addresses those alternatives.",
          "Không. Bảng chỉ mô tả biến động theo thời gian. Nhu cầu, nhân sự hoặc nhóm hồ sơ cũng có thể đã thay đổi. Muốn kết luận về tác động, cần cách so sánh xử lý được các khả năng đó.",
        ),
      ],
      reviewLinks: statsExercises(1, 2),
    },
  ),
  dataSection(
    "probability",
    [
      "sampling-design",
      "conditional-probability",
      "random-variables",
      "binomial-assumptions",
    ],
    {
      bookRange: p(
        "OpenStax, *Introductory Statistics 2e*, §§1.2, 3.1–3.2 and selected parts of Chs. 4–6.",
        "OpenStax, *Introductory Statistics 2e*, mục 1.2, 3.1–3.2 và các phần chọn lọc của chương 4–6.",
      ),
      map: p(
        "Start with how observations enter a sample. Define events and conditional probabilities before introducing random variables. Compare discrete models with continuous ones, then identify when a binomial count is appropriate.",
        "Bắt đầu từ cách chọn đơn vị vào mẫu. Định nghĩa biến cố và xác suất có điều kiện trước khi học biến ngẫu nhiên. Phân biệt mô hình rời rạc với mô hình liên tục, sau đó xác định khi nào có thể dùng phân phối nhị thức.",
      ),
      concepts: [
        theory(
          "independent-or-mutually-exclusive",
          "conditional-probability-concept",
          p(
            "Independence and mutually exclusive events",
            "Biến cố độc lập và biến cố xung khắc",
          ),
          statsPage(
            "3-2-independent-and-mutually-exclusive-events",
            "OpenStax §3.2",
          ),
          p(
            "Compare the role of the intersection in each definition.",
            "Xem phần giao nhau có vai trò gì trong từng định nghĩa.",
          ),
          [
            "Independence concerns information",
            "Độc lập nói về thông tin",
            "If two events are independent, learning that one occurred does not change the probability of the other. For a conditioning event with positive probability, compare the conditional probability with the unconditional probability. Equivalently, the probability of both equals the product of the two probabilities.",
            "Hai biến cố độc lập nếu biết một biến cố xảy ra không làm thay đổi xác suất của biến cố kia. Khi biến cố dùng làm điều kiện có xác suất dương, hãy so xác suất có điều kiện với xác suất ban đầu. Tương đương, xác suất cả hai cùng xảy ra bằng tích hai xác suất.",
          ],
          [
            "Mutual exclusion concerns possible outcomes",
            "Xung khắc nói về kết quả có thể xảy ra",
            "Mutually exclusive events cannot occur on the same trial: their intersection is empty. If both have positive probability, they cannot be independent, because observing one rules out the other.",
            "Hai biến cố xung khắc không thể cùng xảy ra trong một lần thực hiện: phần giao của chúng rỗng. Nếu cả hai có xác suất dương, chúng không thể độc lập vì thấy biến cố này xảy ra thì loại trừ biến cố kia.",
          ],
          [
            "Where dependence enters a count model",
            "Các lần thử có thể phụ thuộc nhau ở đâu?",
            "The binomial model assumes independent trials with the same success probability. Sampling without replacement from a small finite group can change the success probability on the next draw. A group-wide shock can also make several results move together.",
            "Mô hình nhị thức giả định các lần thử độc lập và có cùng xác suất thành công. Lấy mẫu không hoàn lại từ một nhóm nhỏ có thể làm xác suất ở lượt sau thay đổi. Một biến cố tác động lên cả nhóm cũng có thể khiến nhiều kết quả biến động cùng nhau.",
          ],
        ),
        theory(
          "mass-density-and-area",
          "binomial-assumptions-concept",
          p(
            "Probability mass, density, and area",
            "Xác suất tại từng giá trị và xác suất theo khoảng",
          ),
          statsPage(
          "5-1-continuous-probability-functions",
            "OpenStax §5.1",
          ),
          p(
            "Identify why probabilities come from areas and not the height at a point.",
            "Xác định vì sao xác suất được tính bằng diện tích chứ không phải độ cao tại một điểm.",
          ),
          [
            "Discrete values",
            "Biến rời rạc",
            "A discrete random variable assigns probability to each possible value. To find the probability of an event, add the masses for values in that event without counting any value twice.",
            "Biến ngẫu nhiên rời rạc có xác suất tại từng giá trị có thể nhận. Muốn tính xác suất một biến cố, cộng xác suất của các giá trị thuộc biến cố, không đếm giá trị nào hai lần.",
          ],
          [
            "Continuous intervals",
            "Khoảng giá trị của biến liên tục",
            "A continuous probability density assigns probability to intervals through area under a nonnegative curve with total area one. Height alone is not a probability. At a single exact point, area and therefore probability are zero.",
            "Với biến liên tục, xác suất của một khoảng bằng diện tích dưới đường mật độ trên khoảng đó. Đường mật độ không âm và tổng diện tích bằng một. Độ cao của đường không phải là xác suất. Tại đúng một điểm, diện tích và xác suất đều bằng không.",
          ],
          [
            "Rounding changes the reported quantity",
            "Làm tròn làm thay đổi đại lượng được ghi",
            "An instrument that records minutes to the nearest integer can report exactly 10 even under a continuous duration model. That record corresponds to an interval of underlying durations near 10, not the event that the true duration is exactly 10.",
            "Thiết bị làm tròn tới phút gần nhất có thể ghi đúng 10 phút dù thời gian được mô hình hóa là liên tục. Số 10 trên thiết bị tương ứng với một khoảng thời gian thực quanh 10 phút, không phải biến cố thời gian thực đúng bằng 10.",
          ],
        ),
      ],
      review: [
        check(
          "If a person can appear in only one of two categories and both are possible, can the categories be independent?",
          "Nếu mỗi người chỉ có thể thuộc một trong hai nhóm và cả hai nhóm đều có thể xuất hiện, hai biến cố thuộc nhóm có độc lập không?",
          "No. The categories are mutually exclusive. Membership in one makes membership in the other impossible.",
          "Không. Hai biến cố xung khắc. Biết một người ở nhóm này thì loại trừ việc họ ở nhóm kia.",
        ),
        check(
          "What quantity under a continuous density represents the probability of an interval?",
          "Dưới đường mật độ liên tục, đại lượng nào biểu diễn xác suất của một khoảng?",
          "The area under the curve over that interval. Neither endpoint height determines the probability.",
          "Diện tích dưới đường mật độ trên khoảng đó. Độ cao ở một trong hai đầu mút không cho biết xác suất của cả khoảng.",
        ),
        check(
          "Why might ten payments made by the same customer violate a binomial assumption?",
          "Vì sao mười khoản thanh toán của cùng một khách hàng có thể không thỏa giả định nhị thức?",
          "Outcomes may share a customer-specific cause such as a payment setting, so knowing the result of one can change the probability of another.",
          "Các kết quả có thể cùng phụ thuộc vào thiết lập thanh toán của khách hàng. Biết kết quả của một giao dịch có thể làm thay đổi xác suất của giao dịch khác.",
        ),
      ],
      reviewLinks: statsExercises(3, 4, 5),
    },
  ),
  dataSection(
    "inference",
    [
      "standard-error",
      "confidence-interval",
      "hypothesis-testing",
      "errors-and-effect",
    ],
    {
      bookRange: p(
        "OpenStax, *Introductory Statistics 2e*, §7.1, Ch. 8 and Ch. 9.",
        "OpenStax, *Introductory Statistics 2e*, mục 7.1, chương 8 và chương 9.",
      ),
      map: p(
        "Learn why sample statistics vary. Use that variation to interpret an interval before reading tests, decisions and errors. Distinguish statistical evidence from practical importance.",
        "Tìm hiểu vì sao thống kê mẫu dao động. Dùng sự dao động đó để diễn giải khoảng tin cậy trước khi học kiểm định, quyết định và sai lầm. Phân biệt bằng chứng thống kê với ý nghĩa thực tiễn.",
      ),
      concepts: [
        theory(
          "sampling-distribution-and-coverage",
          "standard-error-concept",
          p(
            "Sampling distributions and confidence coverage",
            "Phân phối lấy mẫu và mức tin cậy",
          ),
          statsPage(
            "8-1-a-single-population-mean-using-the-normal-distribution",
            "OpenStax §8.1",
          ),
          p(
            "Distinguish the estimate, its standard error and the long-run coverage of a procedure.",
            "Phân biệt giá trị ước lượng, sai số chuẩn và tỷ lệ bao phủ về lâu dài của cách lập khoảng.",
          ),
          [
            "Repeated sampling defines a distribution",
            "Lặp lại việc lấy mẫu tạo ra một phân phối",
            "The sampling distribution is the distribution of a statistic over repeated samples taken under the same design. Its standard deviation is the standard error. This is not the spread of the individual observations in one sample.",
            "Phân phối lấy mẫu mô tả các giá trị của thống kê khi lặp lại việc lấy mẫu theo cùng một thiết kế. Độ lệch chuẩn của phân phối này là sai số chuẩn. Đó không phải độ phân tán của từng quan sát trong một mẫu.",
          ],
          [
            "Coverage describes a procedure",
            "Mức tin cậy mô tả cách lập khoảng",
            "A 95% confidence procedure produces intervals covering the fixed parameter in about 95% of repeated samples under its assumptions. After an interval is calculated, it either contains the parameter or it does not. The confidence level is not the percentage of observations between the endpoints.",
            "Nếu các giả định thỏa mãn, cách lập khoảng tin cậy 95% sẽ cho các khoảng chứa tham số cố định trong khoảng 95% số lần lấy mẫu lặp lại. Khi đã lập một khoảng cụ thể, tham số hoặc nằm trong khoảng đó, hoặc không. Mức 95% không phải là tỷ lệ các quan sát nằm giữa hai đầu mút.",
          ],
          [
            "Precision is not representativeness",
            "Độ chính xác không thay thế tính đại diện",
            "The usual standard error for an independent sample gets smaller as sample size grows. If the sampling process excludes an important group or incorrectly treats correlated rows as independent, a narrow interval can still be misleading.",
            "Với mẫu gồm các quan sát độc lập, sai số chuẩn thông thường nhỏ đi khi cỡ mẫu tăng. Nếu thiết kế bỏ sót nhóm quan trọng hoặc xem các dòng phụ thuộc nhau là độc lập, khoảng hẹp vẫn có thể dẫn đến kết luận sai.",
          ],
        ),
      ],
      review: [
        check(
          "What does a 95% confidence level describe: the observations, one realized interval, or repeated intervals?",
          "Mức tin cậy 95% mô tả các quan sát, một khoảng đã lập hay các khoảng lập qua nhiều lần lấy mẫu?",
          "It describes the long-run coverage of the interval procedure under its assumptions, not the share of data in one interval.",
          "Nó mô tả tỷ lệ các khoảng chứa tham số qua nhiều lần lấy mẫu nếu giả định thỏa mãn, không phải tỷ lệ dữ liệu nằm trong một khoảng.",
        ),
        check(
          "Is a p-value of 0.03 a 3% probability that the null hypothesis is true?",
          "Giá trị p bằng 0,03 có nghĩa là giả thuyết không đúng với xác suất 3% không?",
          "No. Given the null and the test assumptions, it is the probability of a test statistic at least as extreme in the specified direction or directions.",
          "Không. Nếu giả thuyết không và các giả định kiểm định đúng, đó là xác suất thu được thống kê kiểm định ít nhất cũng cực đoan như giá trị quan sát, theo một phía hoặc hai phía đã chọn.",
        ),
        check(
          "Can a statistically detectable difference be too small to matter in a decision?",
          "Chênh lệch có ý nghĩa thống kê có thể quá nhỏ để ảnh hưởng tới quyết định không?",
          "Yes. Consider the estimated magnitude, uncertainty and the smallest difference that would change the decision.",
          "Có. Hãy xem độ lớn ước tính, mức bất định và chênh lệch nhỏ nhất đủ để làm thay đổi quyết định.",
        ),
      ],
      reviewLinks: statsExercises(7, 8, 9),
    },
  ),
  dataSection(
    "regression",
    [
      "line-slope",
      "partial-effect",
      "residual-diagnostics",
      "validation-baseline",
    ],
    {
      bookRange: p(
        "OpenStax, *Introductory Statistics 2e*, §§12.1–12.3 and §12.5. Multiple predictors extend the book's one-predictor model.",
        "OpenStax, *Introductory Statistics 2e*, mục 12.1–12.3 và 12.5. Hồi quy nhiều biến giải thích mở rộng mô hình một biến của sách.",
      ),
      map: p(
        "Read the response and slope first. Distinguish a predicted value from the prediction error, then compare one-predictor and multiple-predictor coefficients. Inspect residuals and check performance beyond the fitted data.",
        "Trước hết, xác định biến cần dự đoán và đọc hệ số góc. Phân biệt giá trị dự đoán với sai số, rồi so sánh hệ số của mô hình một biến với mô hình nhiều biến. Cuối cùng, kiểm tra phần dư và đánh giá trên dữ liệu ngoài mẫu dùng để ước lượng.",
      ),
      concepts: [
        theory(
          "ordinary-least-squares",
          "line-slope-concept",
          p(
            "Fitted values, residuals, and least squares",
            "Giá trị dự đoán, phần dư và bình phương tối thiểu",
          ),
          statsPage("12-3-the-regression-equation", "OpenStax §12.3"),
          p(
            "Trace how a line determines a residual for each observed pair.",
            "Theo dõi cách tính phần dư từ đường hồi quy và từng cặp số liệu quan sát.",
          ),
          [
            "A statement about the response",
            "Mô hình dự đoán biến nào?",
            "In a regression of Y on X, the fitted value is the response the fitted line assigns to an input X. The residual is the observed response minus its fitted value. A positive residual means the line predicted too low, not that X was underestimated.",
            "Khi hồi quy Y theo X, giá trị dự đoán là giá trị của Y mà đường hồi quy gán cho một mức X. Phần dư bằng Y quan sát trừ Y dự đoán. Phần dư dương nghĩa là mô hình dự đoán Y thấp hơn thực tế, không phải dự đoán X quá thấp.",
          ],
          [
            "What the fitting rule minimizes",
            "Phương pháp ước lượng làm nhỏ đại lượng nào?",
            "Ordinary least squares chooses coefficients to minimize the sum of squared vertical residuals in the fitting data. Squaring prevents positive and negative errors from canceling and gives large residuals more influence. Reversing response and predictor therefore changes the problem.",
            "Bình phương tối thiểu thông thường chọn hệ số sao cho tổng bình phương phần dư theo phương dọc nhỏ nhất trên dữ liệu dùng để ước lượng. Bình phương khiến phần dư dương và âm không triệt tiêu nhau, đồng thời làm phần dư lớn có ảnh hưởng mạnh hơn. Đổi chỗ biến đáp ứng và biến giải thích sẽ đổi bài toán.",
          ],
          [
            "Good fit need not travel",
            "Khớp tốt trong mẫu chưa chắc dự đoán tốt ngoài mẫu",
            "The rule optimizes fit on observed inputs. It does not verify a linear relationship outside that range, remove omitted-variable bias or establish causality. For prediction, compare errors on an appropriate held-out set and inspect systematic patterns.",
            "Phương pháp này tối ưu độ khớp trên các giá trị đầu vào đã quan sát. Nó không kiểm chứng quan hệ tuyến tính bên ngoài phạm vi đó, không loại sai lệch do bỏ sót biến và không chứng minh quan hệ nhân quả. Nếu cần dự đoán, hãy so sai số trên tập dữ liệu để riêng phù hợp và xem sai số có biến động theo quy luật nào không.",
          ],
        ),
      ],
      review: [
        check(
          "The observed response is above the line. Is the residual positive, and what does it mean?",
          "Giá trị quan sát nằm phía trên đường hồi quy. Phần dư có dương không và cho biết điều gì?",
          "Yes. Observed minus fitted is positive; the model predicted a smaller response than was observed.",
          "Có. Lấy giá trị quan sát trừ giá trị dự đoán được số dương; mô hình dự đoán biến đáp ứng thấp hơn thực tế.",
        ),
        check(
          "If adding a second predictor changes the first coefficient, are the two estimates necessarily inconsistent?",
          "Nếu thêm biến giải thích thứ hai làm hệ số của biến thứ nhất đổi, hai ước lượng có nhất thiết mâu thuẫn không?",
          "No. The first model describes the association without that control. The second describes the association at the same value of the added predictor. Neither coefficient is automatically causal.",
          "Không. Mô hình đầu mô tả mối liên hệ khi chưa kiểm soát biến mới. Mô hình sau mô tả mối liên hệ khi giữ biến mới ở cùng một giá trị. Không thể mặc nhiên diễn giải hệ số nào là tác động nhân quả.",
        ),
        check(
          "What would a systematic U-shape in residuals against fitted values suggest?",
          "Phần dư có dạng chữ U rõ rệt khi vẽ theo giá trị dự đoán gợi ý điều gì?",
          "The model may be missing curvature. Investigate the relationship and test a justified change against a held-out baseline rather than relying on in-sample fit alone.",
          "Mô hình có thể bỏ sót quan hệ phi tuyến. Hãy xem lại dạng quan hệ rồi kiểm tra cách điều chỉnh có căn cứ trên tập để riêng, so với mô hình đối chứng; không chỉ dựa vào độ khớp trong mẫu.",
        ),
      ],
      reviewLinks: statsExercises(12),
    },
  ),
];
