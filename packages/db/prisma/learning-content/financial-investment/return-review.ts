import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentReturnsId } from "./textbook";

const seq = <T>(fn: (n: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i + 1));
const decimal = (n: number, digits = 2): Text =>
  p(n.toFixed(digits), n.toFixed(digits).replace(".", ","));
const pct = (r: number): Text => {
  const [en, vi] = decimal(100 * r);
  return p(`${en}%`, `${vi}%`);
};
const label = (k: Text, v: Text) => p(`${k[0]}: ${v[0]}`, `${k[1]}: ${v[1]}`);
const card = (en: string, vi: string, answer: Text): Pair => [
  p(en, vi),
  answer,
];

const essentials = [
  one(
    p(
      "What does a holding-period return describe?",
      "Tỷ suất trong kỳ nắm giữ mô tả điều gì?",
    ),
    p(
      "Gain or loss relative to starting value over that interval",
      "Mức lãi hoặc lỗ so với giá trị đầu kỳ trong thời gian đó",
    ),
    p("Probability of a gain next year", "Xác suất có lãi năm sau"),
    p(
      "The same figure as the cash contribution",
      "Số tiền góp thêm vào danh mục",
    ),
    p("The long-run policy target", "Mục tiêu dài hạn của chính sách"),
  ),
  one(
    p(
      "A published total-return series already reinvests dividends. How should dividends be treated when using it?",
      "Chuỗi tỷ suất toàn phần đã tính cổ tức tái đầu tư. Khi dùng chuỗi này, xử lý cổ tức thế nào?",
    ),
    p("Do not add them again", "Không cộng cổ tức lần nữa"),
    p(
      "Add them again at their payment dates",
      "Cộng lại vào các ngày trả cổ tức",
    ),
    p(
      "Replace the growth factor with their cash value",
      "Thay hệ số tăng trưởng bằng số tiền cổ tức",
    ),
    p(
      "Count them as external investor contributions",
      "Xem chúng là tiền nhà đầu tư nộp thêm",
    ),
  ),
  one(
    p(
      "A six-month result is annualized by repeating its growth factor. What does this imply?",
      "Quy tỷ suất sáu tháng thành năm bằng cách lặp lại hệ số tăng. Phép tính này hàm ý gì?",
    ),
    p(
      "The second half is assumed to repeat; this is not a realized annual result",
      "Giả định nửa năm sau lặp lại kết quả; chưa phải tỷ suất năm thực tế",
    ),
    p(
      "The second half has already been observed",
      "Nửa năm sau đã có số liệu thực tế",
    ),
    p("Annualization eliminates risk", "Quy đổi thành năm loại bỏ rủi ro"),
    p(
      "Both periods must have different inflation rates",
      "Hai kỳ nhất thiết có lạm phát khác nhau",
    ),
  ),
  one(
    p(
      "Which mean reproduces ending wealth from a series of equal-length linked returns?",
      "Bình quân nào tái tạo đúng giá trị cuối kỳ từ chuỗi tỷ suất của các kỳ dài bằng nhau?",
    ),
    p("Geometric mean", "Trung bình nhân"),
    p("Arithmetic mean in every case", "Luôn là trung bình số học"),
    p("Largest observed return", "Tỷ suất cao nhất trong mẫu"),
    p(
      "A weighted average by end-of-period holdings",
      "Trung bình theo tỷ trọng nắm giữ cuối kỳ",
    ),
  ),
  one(
    p(
      "Why is the scenario mean not necessarily a realized outcome?",
      "Vì sao mức kỳ vọng có thể khác mọi kết quả trong bảng tình huống?",
    ),
    p(
      "It averages possible outcomes using assumed probabilities",
      "Đó là bình quân các kết quả có thể xảy ra theo xác suất giả định",
    ),
    p(
      "It is always the median scenario",
      "Nó luôn bằng trung vị các tình huống",
    ),
    p(
      "The forecast ignores every negative outcome",
      "Phép tính bỏ qua tất cả kết quả âm",
    ),
    p(
      "The mean is fixed by the cash weight only",
      "Kỳ vọng chỉ do tỷ trọng tiền quyết định",
    ),
  ),
  one(
    p(
      "What does scenario volatility leave out by itself?",
      "Chỉ nhìn độ biến động theo mô hình thì chưa biết được điều gì?",
    ),
    p(
      "Which side contains exceptionally large losses",
      "Phía nào có nguy cơ thua lỗ đặc biệt lớn",
    ),
    p(
      "Whether squared deviations contribute to dispersion",
      "Bình phương chênh lệch có tham gia phép đo phân tán không",
    ),
    p("The units of a standard deviation", "Đơn vị của độ lệch chuẩn"),
    p("That variance cannot be negative", "Phương sai không thể âm"),
  ),
  one(
    p(
      "In the stated complete, probability-weighted scenario model, how do you calculate variance?",
      "Trong mô hình cho đầy đủ kết quả và xác suất, phương sai tính thế nào?",
    ),
    p(
      "Weight squared deviations from the model mean by the state probabilities",
      "Nhân bình phương chênh lệch với kỳ vọng theo xác suất tương ứng rồi cộng",
    ),
    p(
      "Divide the probability-weighted sum again by number of states minus one",
      "Chia thêm tổng có trọng số cho số tình huống trừ một",
    ),
    p(
      "Take the mean of signed deviations",
      "Lấy bình quân các chênh lệch có dấu",
    ),
    p(
      "Sum all outcomes without weighting",
      "Cộng mọi tỷ suất không xét xác suất",
    ),
  ),
  one(
    p(
      "When is cash modeled as having zero nominal volatility?",
      "Khi nào phần tiền có độ biến động danh nghĩa bằng 0 trong mô hình?",
    ),
    p(
      "When its return is known over the stated horizon and currency",
      "Khi tỷ suất phần tiền đã biết trong đúng thời hạn và đồng tiền đã nêu",
    ),
    p(
      "Whenever cash is described as liquid",
      "Cứ khi nào tài sản có thanh khoản cao",
    ),
    p(
      "When inflation is unknown but assumed zero in the report",
      "Khi chưa biết lạm phát nhưng báo cáo ghi bằng 0",
    ),
    p(
      "Only after the risky sleeve has a negative return",
      "Chỉ sau khi tài sản rủi ro sinh lời âm",
    ),
  ),
  one(
    p(
      "What is meant by a risky weight of 120% in a two-asset model?",
      "Tỷ trọng rủi ro 120% có nghĩa gì trong mô hình hai tài sản?",
    ),
    p(
      "The extra risky exposure is funded by borrowing",
      "Phần vượt vốn tự có được tài trợ bằng vay",
    ),
    p("Only 20% is exposed to risk", "Chỉ có 20% vốn chịu rủi ro"),
    p("Cash still accounts for a positive 20%", "Tỷ trọng tiền vẫn dương 20%"),
    p(
      "The risky return has become deterministic",
      "Tỷ suất tài sản rủi ro đã trở nên chắc chắn",
    ),
  ),
  one(
    p(
      "Which quantity is an investor preference in the unit's quadratic utility model?",
      "Đại lượng nào phản ánh sở thích nhà đầu tư trong mô hình bậc hai của bài?",
    ),
    p(
      "The variance penalty parameter A",
      "Hệ số A dùng để trừ điểm khi phương sai tăng",
    ),
    p(
      "The required cash payment due next month",
      "Khoản chi tiền bắt buộc tháng tới",
    ),
    p("The portfolio balance at the start", "Số dư danh mục đầu kỳ"),
    p("A measured historical dividend", "Cổ tức đã quan sát trong quá khứ"),
  ),
];

const holding = seq((n) =>
  one(
    p(
      `Buy at 100, sell at ${100 + n} and receive 3 at sale, all per unit. No costs. What is total return?`,
      `Mua giá 100, bán giá ${100 + n} và nhận 3 đúng lúc bán, tính trên mỗi đơn vị. Không có phí. Tỷ suất toàn phần là bao nhiêu?`,
    ),
    pct((n + 3) / 100),
    pct(n / 100),
    pct((n - 3) / 100),
    pct((n + 6) / 100),
  ),
);
const rets = seq((n) => {
  const first = (10 + n) / 100,
    second = -0.1;
  return both(
    p(
      `Two equal-length periods have returns ${10 + n}% and −10%, with no outside flows. Which two statements fit?`,
      `Hai kỳ dài bằng nhau có tỷ suất ${10 + n}% và −10%. Không có tiền góp hoặc rút. Hai nhận định nào đúng?`,
    ),
    label(
      p("Linked return", "Tỷ suất lũy kế"),
      pct((1 + first) * (1 + second) - 1),
    ),
    label(p("Arithmetic mean", "Trung bình số học"), pct((first + second) / 2)),
    label(p("Linked return", "Tỷ suất lũy kế"), pct(first + second)),
    p(
      "The arithmetic mean is always the annual compound rate",
      "Trung bình số học luôn là tỷ suất ghép bình quân năm",
    ),
  );
});
const mix = seq((n) => {
  const y = (20 + 5 * n) / 100;
  return both(
    p(
      `The cash rate is 3%, the risky sleeve mean is 9% and its volatility 16%. Risky weight is ${20 + 5 * n}%, cash is deterministic. Which two values follow?`,
      `Phần tiền sinh lời 3%; phần tài sản rủi ro kỳ vọng 9% với độ biến động 16%. Tỷ trọng rủi ro ${20 + 5 * n}%; tỷ suất phần tiền đã biết. Hai kết quả nào đúng?`,
    ),
    label(
      p("Combined expected return", "Tỷ suất kỳ vọng chung"),
      pct(0.03 + y * 0.06),
    ),
    label(p("Combined volatility", "Độ biến động chung"), pct(y * 0.16)),
    label(
      p("Combined expected return", "Tỷ suất kỳ vọng chung"),
      pct(y * 0.09),
    ),
    p("Combined volatility is still 16%", "Độ biến động chung vẫn là 16%"),
  );
});
const choices = seq((n) => {
  const A = 3 + n / 2,
    raw = 0.04 / (A * 0.01),
    cap = 0.6;
  return both(
    p(
      `A risky sleeve has mean 7%, volatility 10%, and deterministic cash earns 3%. A=${decimal(A)[0]}; the mandate requires at least 40% cash and no shorts. Which two values follow in the quadratic utility model?`,
      `Phần tài sản rủi ro kỳ vọng 7%, độ biến động 10%; tiền có tỷ suất chắc chắn 3%. A=${decimal(A)[1]}; chính sách yêu cầu giữ ít nhất 40% tiền và không bán khống. Hai kết quả nào đúng theo mô hình bậc hai?`,
    ),
    label(
      p("Unconstrained risky weight", "Tỷ trọng rủi ro nếu không giới hạn"),
      pct(raw),
    ),
    label(p("Chosen risky weight", "Tỷ trọng rủi ro được chọn"), pct(Math.min(cap, raw))),
    label(p("Chosen risky weight", "Tỷ trọng rủi ro được chọn"), pct(0.4)),
    label(
      p("Unconstrained risky weight", "Tỷ trọng rủi ro nếu không giới hạn"),
      pct(0.04 / (A * 0.1)),
    ),
  );
});
const variance = seq((n) => {
  const low = -0.1,
    high = (10 + 2 * n) / 100,
    mean = (high + low) / 2,
    v = (high - low) ** 2 / 4;
  return both(
    p(
      `An annual risky sleeve can return −10% or ${10 + 2 * n}% with equal probabilities. Which two figures describe this specified distribution?`,
      `Phần tài sản rủi ro có thể sinh lời −10% hoặc ${10 + 2 * n}% trong năm, hai xác suất bằng nhau. Hai con số nào mô tả đúng phân phối đã cho?`,
    ),
    label(p("Expected return", "Tỷ suất kỳ vọng"), pct(mean)),
    label(
      p(
        "Variance using decimal returns",
        "Phương sai khi nhập tỷ suất thập phân",
      ),
      decimal(v, 4),
    ),
    label(
      p(
        "Variance using decimal returns",
        "Phương sai khi nhập tỷ suất thập phân",
      ),
      decimal(v * 2, 4),
    ),
    label(p("Expected return", "Tỷ suất kỳ vọng"), pct(2 * mean)),
  );
});
const meanings = [
  card(
    "A change in purchasing power after matching price-level growth",
    "Mức thay đổi sức mua sau khi tính mức giá tăng cùng kỳ",
    p("Real return", "Tỷ suất thực"),
  ),
  card(
    "A return before the specified management fees",
    "Tỷ suất chưa trừ khoản phí quản lý đã nêu",
    p("Gross return", "Tỷ suất trước phí"),
  ),
  card(
    "Return exactly earned from buying through selling and collecting income",
    "Tỷ suất thực sự thu được từ lúc mua đến lúc bán và nhận thu nhập",
    p("Realized holding-period return", "Tỷ suất thực tế trong kỳ nắm giữ"),
  ),
  card(
    "Constant equal-period rate matching the linked ending wealth",
    "Tỷ suất không đổi ở các kỳ dài bằng nhau, tạo đúng giá trị cuối kỳ",
    p("Geometric mean", "Trung bình nhân"),
  ),
  card(
    "The square root of the weighted average squared deviation",
    "Căn bậc hai của trung bình có trọng số các bình phương chênh lệch",
    p("Scenario volatility", "Độ biến động theo kịch bản"),
  ),
  card(
    "Modeled premium per unit of standard deviation at the same cash rate",
    "Phần bù rủi ro trên mỗi đơn vị độ lệch chuẩn so với cùng mức sinh lời phần tiền",
    p("Sharpe ratio", "Tỷ số Sharpe"),
  ),
];
const diagnose = [
  card(
    "Nominal gains are reported as a rise in purchasing power despite inflation",
    "Báo cáo suy mức tăng sức mua trực tiếp từ khoản lãi danh nghĩa dù có lạm phát",
    p(
      "Divide the nominal growth factor by the inflation factor",
      "Chia hệ số tăng tài sản danh nghĩa cho hệ số tăng mức giá",
    ),
  ),
  card(
    "The analyst treats a deposit by the investor as investment income",
    "Chuyên viên tính tiền nhà đầu tư nộp thêm là thu nhập đầu tư",
    p(
      "Separate external contributions from gains",
      "Tách tiền góp ngoài khỏi lợi nhuận",
    ),
  ),
  card(
    "A negative premium yields a negative risky weight, but shorting is barred",
    "Phần bù âm cho nghiệm tỷ trọng rủi ro âm, nhưng chính sách cấm bán khống",
    p(
      "Use the lower bound of zero in this model",
      "Dùng cận dưới bằng 0 trong mô hình này",
    ),
  ),
  card(
    "Changing only a positive allocation weight is claimed to improve the same sleeve's Sharpe ratio",
    "Có nhận định rằng chỉ đổi tỷ trọng dương sẽ cải thiện Sharpe của cùng phần tài sản rủi ro",
    p(
      "The excess return and volatility scale together",
      "Phần bù và độ biến động cùng thay đổi theo một tỷ lệ",
    ),
  ),
  card(
    "A high-utility point requires less cash than the mandate allows",
    "Điểm đánh giá cao cần giữ ít tiền hơn mức chính sách yêu cầu",
    p(
      "Restrict the choice to the feasible cash cap on risky weight",
      "Giới hạn tỷ trọng rủi ro theo số tiền phải giữ",
    ),
  ),
  card(
    "Two models have equal variance, but one has rare extreme losses",
    "Hai mô hình có cùng phương sai nhưng một bên có khoản lỗ rất lớn dù hiếm khi xảy ra",
    p(
      "Inspect the downside states in addition to variance",
      "Kiểm tra riêng các tình huống lỗ ngoài việc so phương sai",
    ),
  ),
];

export function investmentReturnReview() {
  return composeAssessment(
    `${investmentReturnsId}-review`,
    [
      analyticsPool(investmentReturnsId, {
        easy: [
          { key: "principles", cases: essentials },
          { key: "holding-return", cases: holding },
        ],
        medium: [
          { key: "link-returns", cases: rets },
          { key: "cash-and-risk", cases: mix },
        ],
        hard: [
          { key: "constrained-utility", cases: choices },
          { key: "variance", cases: variance },
        ],
        match: meanings,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
