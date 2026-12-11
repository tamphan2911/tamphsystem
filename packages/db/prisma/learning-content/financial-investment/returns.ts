import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { allocationPractice, returnsWorkshop } from "./return-workshops";
import { investmentReturnsId, investmentReturnReadings as r } from "./textbook";

const outline: Omit<TextbookSection, "concepts"> = {
  moduleId: investmentReturnsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Bodie, Kane, and Marcus, Investments, 11th ed., §§5.1–5.7 and §§6.1–6.5. Follow the sequence from rate conventions and historical evidence to a model of capital allocation. §§5.8–5.9 cover historical data and longer horizons; the next unit develops diversification among multiple risky assets.",
    "Bodie, Kane và Marcus, Investments, ấn bản 11, mục 5.1–5.7 và 6.1–6.5. Bắt đầu từ cách đo tỷ suất và đọc số liệu quá khứ, rồi mới dùng mô hình phân bổ vốn. Mục 5.8–5.9 mở rộng về số liệu lịch sử và thời hạn dài; chương sau trình bày cách đa dạng hóa giữa các tài sản rủi ro.",
  ),
  map: p(
    "Reconcile observed changes in wealth before estimating a distribution. Then combine cash with a given risky sleeve and compare the unconstrained model result with the mandate. All models here use original teaching data; hand calculation or a spreadsheet is enough.",
    "Đối chiếu mức thay đổi tài sản đã quan sát trước khi ước tính các tình huống có thể xảy ra. Sau đó kết hợp phần tiền với một nhóm tài sản rủi ro cho trước và so kết quả của mô hình với ràng buộc đầu tư. Có thể tính tay hoặc dùng bảng tính; mọi số liệu đều được biên soạn cho bài học.",
  ),
  review: [
    [
      p(
        "You begin at 80, sell at 84, and receive 4 at exit. What is the total return?",
        "Mua giá 80, bán giá 84 và nhận thêm 4 đúng lúc bán. Tỷ suất toàn phần là bao nhiêu?",
      ),
      p(
        "(84 − 80 + 4)/80 = 10%. A price-only calculation would give 5%.",
        "(84 − 80 + 4)/80 = 10%. Nếu chỉ tính biến động giá, kết quả là 5%.",
      ),
    ],
    [
      p(
        "A value grows by 25% and then falls by 20%. Is the ending value higher?",
        "Giá trị tăng 25% rồi giảm 20%. Cuối hai kỳ, giá trị có cao hơn ban đầu không?",
      ),
      p(
        "No. 1.25 × 0.80 = 1.00; the arithmetic mean is positive, but compounded growth is zero.",
        "Không. 1,25 × 0,80 = 1,00; trung bình số học dương nhưng tăng trưởng ghép qua hai kỳ bằng 0.",
      ),
    ],
    [
      p(
        "Nominal return is 5% and inflation is 6%. Did purchasing power rise?",
        "Tỷ suất danh nghĩa 5%, lạm phát 6%. Sức mua có tăng không?",
      ),
      p(
        "No. 1.05/1.06 − 1 is about −0.94%. Use a ratio of growth factors, not a comparison of end balances alone.",
        "Không. 1,05/1,06 − 1 xấp xỉ −0,94%. Phải chia hai hệ số tăng, không chỉ nhìn số tiền cuối kỳ.",
      ),
    ],
    [
      p(
        "Two modeled states have probabilities 70% and 30% and returns 10% and −10%. What does the mean tell you?",
        "Hai tình huống có xác suất giả định 70% và 30%, tỷ suất 10% và −10%. Trung bình có ý nghĩa gì?",
      ),
      p(
        "The expected return is 4% under those weights, even though 4% occurs in neither state.",
        "Tỷ suất kỳ vọng theo các trọng số này là 4%, dù không tình huống nào cho kết quả đúng 4%.",
      ),
    ],
    [
      p(
        "A risky sleeve has a premium of 6% and volatility 15%. If its weight is 40% with deterministic cash, what is the combined excess return and volatility?",
        "Phần rủi ro có phần bù 6% và độ biến động 15%. Nếu tỷ trọng là 40% và phần tiền sinh lời cố định, phần bù và độ biến động chung bằng bao nhiêu?",
      ),
      p(
        "The combined premium is 2.40 points and volatility is 6%. The modeled Sharpe stays 0.4 for any positive weight with the same cash rate.",
        "Phần bù chung bằng 2,40 điểm phần trăm, độ biến động bằng 6%. Trong mô hình, Sharpe vẫn là 0,4 với mọi tỷ trọng dương nếu lãi suất phần tiền không đổi.",
      ),
    ],
    [
      p(
        "The unconstrained risky weight is 80%, but policy requires 30% cash and forbids shorts. What is the feasible choice in the quadratic model?",
        "Tỷ trọng rủi ro tối ưu nếu không bị giới hạn là 80%, nhưng chính sách yêu cầu giữ 30% tiền và không bán khống. Mô hình bậc hai chọn tỷ trọng nào?",
      ),
      p(
        "The cap is 70%. For a concave utility increasing up to 80%, the best feasible choice is the cap.",
        "Mức trần là 70%. Vì điểm đánh giá còn tăng cho đến 80%, trong vùng được phép mức tốt nhất là 70%.",
      ),
    ],
    [
      p(
        "Why can two assets with the same mean and variance still be different for a fund?",
        "Vì sao hai tài sản có cùng kỳ vọng và phương sai vẫn có thể không tương đương đối với quỹ?",
      ),
      p(
        "Their large-loss tails, cash timing or prices under stress can differ. A variance model does not capture all those differences.",
        "Khả năng lỗ rất lớn, lịch tiền về hoặc giá khi thị trường xấu có thể khác. Phương sai không phản ánh hết các khác biệt đó.",
      ),
    ],
  ],
  reviewLinks: [r.practice],
  practiceSource: p(
    "Try OpenStax Chapter 15 problems 2–4 for a fresh return series, then explain the choice of averaging method without relying on the printed answer. The other problems extend into later topics.",
    "Làm thêm bài 2–4 cuối chương 15 của OpenStax, rồi giải thích vì sao dùng từng cách lấy bình quân. Các bài còn lại dùng thêm nội dung của những chương sau.",
  ),
};

const c = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  after: outline.introKey,
  title,
  passage,
  focus,
  theory,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});
const section: TextbookSection = {
  ...outline,
  concepts: [
    c(
      "holding-return",
      p(
        "Holding-period return, income and purchasing power",
        "Tỷ suất trong kỳ nắm giữ, khoản được chia và sức mua",
      ),
      r.holding,
      p(
        "Use Individual Investment Realized Return to separate income from price change. Identify the initial amount in the denominator.",
        "Đọc mục Individual Investment Realized Return để tách phần tiền được chia khỏi khoản tăng giảm giá. Xác định giá trị đầu kỳ ở mẫu số.",
      ),
      [
        [
          p(
            "Follow one investor's wealth",
            "Theo dõi giá trị tài sản của cùng một người",
          ),
          p(
            "Holding-period return is the gain or loss over a stated interval relative to the initial value. For one unit with a distribution at the end, divide closing price minus opening price plus the distribution by the opening price. Use the ex-distribution closing price to avoid counting the same income twice. If a dividend reinvestment or total-return series already includes income, do not add dividends again. Separate contributions by the investor from distributions earned by the investment; an outside deposit is not investment profit.",
            "Tỷ suất trong kỳ nắm giữ bằng mức lãi hoặc lỗ so với giá trị đầu kỳ. Nếu theo dõi một đơn vị và nhận tiền cuối kỳ, lấy giá cuối kỳ trừ giá đầu kỳ, cộng tiền được chia rồi chia cho giá đầu kỳ. Dùng giá sau khi tách quyền nhận khoản chia để không tính trùng. Nếu chuỗi tỷ suất toàn phần đã tính phần thu nhập tái đầu tư, không cộng cổ tức thêm lần nữa. Tiền người đầu tư nộp thêm khác khoản do tài sản tạo ra: tiền góp ngoài không phải lãi đầu tư.",
          ),
        ],
        [
          p(
            "Nominal, real and gross are not interchangeable",
            "Danh nghĩa, thực và trước phí trả lời các câu hỏi khác nhau",
          ),
          p(
            "Nominal return measures change in currency units. Real return measures change in purchasing power: divide one plus nominal return by one plus matched inflation, then subtract one. Gross return is before specified costs; a real return may still be gross. Record currency, dates, treatment of income and fees before comparing two figures.",
            "Tỷ suất danh nghĩa đo mức thay đổi của số tiền, còn tỷ suất thực đo mức thay đổi sức mua. Để tính tỷ suất thực, chia hệ số tăng tài sản cho hệ số tăng mức giá trong cùng kỳ rồi trừ 1. Tỷ suất trước phí chưa trừ các khoản chi phí đã quy định; đã loại lạm phát không có nghĩa là đã trừ phí. Trước khi so hai con số, ghi rõ đồng tiền, mốc thời gian, cách tính thu nhập và phí.",
          ),
        ],
      ],
    ),
    c(
      "compound-return",
      p(
        "Compounding, arithmetic averages and effective rates",
        "Ghép tỷ suất qua nhiều kỳ và tính bình quân",
      ),
      r.compounding,
      p(
        "Read Effective Rates and Period of Compounding. Explain what must be assumed if you mechanically annualize one short-period return.",
        "Đọc mục Effective Rates and Period of Compounding. Nêu giả định cần có nếu quy đổi máy móc tỷ suất một kỳ ngắn thành tỷ suất năm.",
      ),
      [
        [
          p(
            "Multiply wealth factors, not returns",
            "Nhân hệ số tăng tài sản, không nhân trực tiếp tỷ suất",
          ),
          p(
            "For sequential comparable returns without unaccounted outside flows, cumulative growth is the product of one-plus-return factors minus one. Withdrawals or contributions require appropriately measured subperiods; the later performance unit handles external-flow timing. An arithmetic mean describes a typical one-period observation in a data set. The geometric mean is the constant per-period rate that reproduces the linked ending wealth for equally long periods with positive wealth factors. A high arithmetic mean cannot undo a large loss simply by addition.",
            "Với các kỳ nối tiếp có tỷ suất cùng cơ sở và không lẫn dòng tiền ngoài, tỷ suất lũy kế bằng tích các hệ số (1 + tỷ suất), trừ 1. Nếu có góp hoặc rút tiền, cần chia kỳ theo mốc phù hợp; phần đánh giá kết quả sau sẽ xử lý riêng. Trung bình số học mô tả mức tỷ suất bình quân của một kỳ trong mẫu. Trung bình nhân là tỷ suất không đổi qua các kỳ dài bằng nhau, tạo ra đúng giá trị cuối kỳ khi các hệ số tài sản dương. Không thể cộng đơn giản các tỷ suất để bù một năm lỗ lớn.",
          ),
        ],
        [
          p(
            "A rate conversion is not a forecast",
            "Quy đổi kỳ hạn không phải dự báo",
          ),
          p(
            "If a rate r repeats m times a year with compounding, the effective annual rate is (1+r)^m−1. Multiplying r by m only gives a simple annualized quote. For an observed multi-year linked growth factor, take the appropriate root instead. Extending an unusually strong month to twelve months assumes a repetition that did not occur; label the assumption and distinguish the annualized result from a realized annual return.",
            "Nếu tỷ suất r lặp lại m lần trong năm và có ghép lãi, tỷ suất hiệu dụng năm là (1+r)^m−1. Phép nhân r với m chỉ cho tỷ suất quy đổi đơn giản. Với hệ số tăng đã quan sát qua nhiều năm, lấy căn tương ứng để ra tỷ suất bình quân năm. Quy một tháng đặc biệt tốt thành cả năm giả định tháng đó lặp lại; phải nêu rõ và không gọi đó là kết quả thực tế của năm.",
          ),
        ],
      ],
    ),
    c(
      "distribution",
      p(
        "Expected return, variance and limits of the model",
        "Tỷ suất kỳ vọng, phương sai và giới hạn của mô hình",
      ),
      r.probabilities,
      p(
        "Read Calculate and Interpret Expected Values; distinguish weights across possible states from weights across assets held together.",
        "Đọc mục Calculate and Interpret Expected Values. Phân biệt xác suất giữa các tình huống với tỷ trọng vốn giữa các tài sản nắm giữ cùng lúc.",
      ),
      [
        [
          p(
            "States describe a model, a sample describes a record",
            "Các tình huống thuộc mô hình; mẫu số liệu là kết quả đã ghi nhận",
          ),
          p(
            "An expected return is the sum of state returns multiplied by their probabilities, which must total one. The mean need not be one of the outcomes. Variance is the probability-weighted mean of squared deviations from that mean; its square root is volatility in return units. If you estimate variance from a finite historical sample instead, a common estimator divides the sum of squared deviations from the sample mean by n−1. Do not apply that correction to a complete scenario distribution. Use decimals for calculation and percentages for display.",
            "Tỷ suất kỳ vọng bằng tổng tỷ suất từng tình huống nhân với xác suất tương ứng; các xác suất phải cộng lại thành 1. Mức kỳ vọng có thể không xảy ra trong tình huống nào. Phương sai là bình quân có trọng số của bình phương chênh lệch với kỳ vọng; căn bậc hai của phương sai là độ biến động, cùng đơn vị với tỷ suất. Khi ước tính từ một mẫu lịch sử, cách thường dùng là chia tổng bình phương chênh lệch so với trung bình mẫu cho n−1. Không chia như vậy với bảng tình huống đã cho đủ xác suất. Tính bằng số thập phân, rồi đổi sang phần trăm khi trình bày.",
          ),
        ],
        [
          p(
            "Look beyond symmetric dispersion",
            "Không chỉ nhìn mức dao động quanh trung bình",
          ),
          p(
            "Volatility counts positive and negative deviations alike. It does not tell you the probability of a payment shortfall unless you have a credible distribution and dated liabilities. Skew and large-loss tails can differ even with the same mean and variance. Historical means and volatilities depend on the sample window, benchmarks and changes in market conditions. Keep scenario magnitude apart from estimated probability, and stress-test inputs before trusting the output.",
            "Độ biến động tính cả lúc cao hơn lẫn thấp hơn trung bình. Muốn ước tính xác suất thiếu tiền, còn cần một phân phối đáng tin và lịch chi cụ thể. Hai tài sản cùng kỳ vọng và phương sai vẫn có thể lệch về hai phía khác nhau hoặc có nguy cơ lỗ lớn khác nhau. Các ước tính lịch sử phụ thuộc giai đoạn lấy mẫu, chuẩn dùng để đo và điều kiện thị trường. Tách mức lỗ theo kịch bản khỏi xác suất của nó, rồi thử đổi giả định trước khi tin vào kết quả.",
          ),
        ],
      ],
    ),
    c(
      "capital-allocation",
      p(
        "Cash, the risky sleeve and the capital allocation line",
        "Phần tiền, phần tài sản rủi ro và đường phân bổ vốn",
      ),
      r.allocation,
      p(
        "Use the public introduction and learning outcomes to identify what investor preferences add after the feasible combinations have been found.",
        "Dựa vào phần giới thiệu và mục tiêu bài học công khai, giải thích vai trò của sở thích nhà đầu tư sau khi biết các phương án có thể chọn.",
      ),
      [
        [
          p(
            "One risky sleeve, one deterministic cash return",
            "Một nhóm tài sản rủi ro và một mức sinh lời chắc chắn trong mô hình",
          ),
          p(
            "Let y be the risky weight, μ its expected return, σ its volatility, and r_f the known cash return over the same time and currency. The total expected return is r_f+y(μ−r_f); volatility is |y|σ. Cash is deterministic only in this model. In practice verify maturity, reinvestment, credit and inflation exposure. For positive y the slope of the capital allocation line, expected excess return divided by volatility, is (μ−r_f)/σ. Changing y alone moves along the same line, not to a better Sharpe ratio.",
            "Gọi y là tỷ trọng rủi ro, μ là tỷ suất kỳ vọng của phần đó, σ là độ biến động và r_f là tỷ suất phần tiền đã biết trong cùng kỳ, cùng đồng tiền. Tỷ suất kỳ vọng chung bằng r_f+y(μ−r_f); độ biến động bằng |y|σ. Phần tiền chỉ có tỷ suất chắc chắn trong giả định này. Ngoài thực tế phải xét kỳ hạn, tái đầu tư, tín dụng và lạm phát. Với y dương, độ dốc đường phân bổ vốn là phần bù rủi ro chia độ biến động, bằng (μ−r_f)/σ. Chỉ đổi y thì di chuyển trên cùng một đường, không tự cải thiện Sharpe.",
          ),
        ],
        [
          p(
            "The line has assumptions and boundaries",
            "Đường phân bổ phụ thuộc giả định và giới hạn",
          ),
          p(
            "At y=0 the portfolio is all cash, with zero modeled volatility and an undefined Sharpe ratio. At y=1 it is all risky. A weight above one means funding the extra exposure by borrowing. If borrowing costs more than the lending rate, the extension beyond one generally has a different slope. Constraints on borrowing, short sales or cash reserves can eliminate points even when the algebra produces them.",
            "Khi y=0, danh mục chỉ giữ tiền, độ biến động trong mô hình bằng 0 nên không xác định Sharpe. Khi y=1, toàn bộ vốn nằm ở nhóm rủi ro. Nếu y lớn hơn 1 thì phải đi vay để mua thêm. Nếu lãi vay cao hơn lãi của phần tiền, đoạn kéo dài sau y=1 thường có độ dốc khác. Quy định cấm vay, cấm bán khống hoặc bắt buộc giữ tiền có thể loại các nghiệm dù tính được trên giấy.",
          ),
        ],
      ],
    ),
    c(
      "risk-aversion",
      p(
        "Risk aversion, utility and constrained choice",
        "Mức ngại rủi ro và cách chọn tỷ trọng trong giới hạn",
      ),
      r.allocation,
      p(
        "In the public summary, distinguish choosing a risky portfolio from deciding how much of it a particular investor holds.",
        "Ở phần tóm tắt công khai, phân biệt việc chọn nhóm tài sản rủi ro với việc quyết định mỗi người nên dành bao nhiêu vốn cho nhóm đó.",
      ),
      [
        [
          p(
            "A preference model, not a measure of capacity",
            "Mô hình sở thích không thay được phép kiểm khả năng chịu lỗ",
          ),
          p(
            "In a one-period mean-variance model U=E[r]−A Var(r)/2, with A>0, the investor values higher expected return but penalizes additional variance. Use decimal returns. For a fixed risky sleeve with positive variance, substituting the allocation formulas and maximizing the concave quadratic yields y*=(μ−r_f)/(Aσ²) before constraints. A larger A lowers the optimal risky weight when the premium is positive. The model does not infer preference from income alone, predict tail losses, or determine a cash reserve.",
            "Trong mô hình một kỳ U=E[r]−A Var(r)/2 với A>0, điểm đánh giá tăng theo tỷ suất kỳ vọng nhưng giảm khi phương sai tăng. Nhập tỷ suất dưới dạng thập phân. Nếu phần tài sản rủi ro đã cố định và phương sai dương, thay biểu thức của danh mục vào và tìm cực đại của hàm bậc hai lõm, ta được y*=(μ−r_f)/(Aσ²) trước khi xét ràng buộc. Nếu phần bù dương, A càng lớn thì tỷ trọng tối ưu càng thấp. Công thức không suy được mức ngại rủi ro chỉ từ thu nhập, không dự báo khoản lỗ cực đoan và không thay được quy định giữ tiền.",
          ),
        ],
        [
          p(
            "Find the best feasible point",
            "Chọn phương án tốt nhất trong vùng được phép",
          ),
          p(
            "With only a lower bound of zero and an upper bound c, use the interior optimum if it lies in [0,c]; otherwise use the nearer endpoint. For instance, a negative risky premium in this model implies no risky position when shorting is barred. If cash is required today, derive c from spendable cash before comparing choices. Compare a second set of return or variance assumptions to see whether the answer or the binding constraint changes. More complex funding rules can require a different model.",
            "Nếu chỉ có cận dưới 0 và cận trên c, dùng nghiệm tối ưu nếu nằm trong đoạn [0,c]; nếu nằm ngoài thì lấy đầu mút gần nhất. Chẳng hạn, mô hình cho tỷ trọng bằng 0 khi phần bù rủi ro âm và không được bán khống. Nếu phải giữ tiền ngay, hãy dùng số tiền cần giữ để tính c trước khi chọn. Tính lại theo bộ kỳ vọng hoặc phương sai khác để xem tỷ trọng hay giới hạn đang chi phối kết quả có đổi không. Quy định vay vốn phức tạp hơn có thể cần một mô hình khác.",
          ),
        ],
      ],
    ),
  ],
};

const { texts, review } = lessonRows(section);
const title = p(
  "Returns, risk and capital allocation",
  "Tỷ suất sinh lời, rủi ro và phân bổ vốn",
);
export const investmentReturns = {
  id: investmentReturnsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "return-workshop",
      title: "Workshop: Reconcile two years of returns",
      titleVi: "Ví dụ có hướng dẫn: Đối chiếu tỷ suất qua hai năm",
      content: returnsWorkshop[0],
      contentVi: returnsWorkshop[1],
      estimatedMinutes: 26,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "allocation-practice",
      title: "Independent practice: Allocate under a cash rule",
      titleVi: "Tự luyện: Phân bổ vốn khi phải giữ tiền để chi",
      content: allocationPractice[0],
      contentVi: allocationPractice[1],
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
