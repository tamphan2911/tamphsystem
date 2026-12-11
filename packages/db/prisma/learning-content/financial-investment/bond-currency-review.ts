import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { investmentBondCurrencyId as id } from "./textbook";

const series = <T>(build: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => build(i + 1));
const number = (x: number, digits = 2): Text =>
  p(x.toFixed(digits), x.toFixed(digits).replace(".", ","));
const pct = (x: number): Text => {
  const [en, vi] = number(x);
  return p(`${en}%`, `${vi}%`);
};
const label = (k: Text, v: Text) => p(`${k[0]}: ${v[0]}`, `${k[1]}: ${v[1]}`);
const pair = (
  en: string,
  vi: string,
  answer: string,
  answerVi: string,
): Pair => [p(en, vi), p(answer, answerVi)];

const principles = [
  one(
    p(
      "How should comparable bond durations be aggregated for a common shock?",
      "Nên gộp các duration đo cùng cách cho một cú sốc chung thế nào?",
    ),
    p(
      "Weight each duration by its share of market value",
      "Lấy bình quân theo tỷ trọng giá trị thị trường",
    ),
    p(
      "Weight all durations equally regardless of positions",
      "Cho mọi duration cùng trọng số bất kể quy mô",
    ),
    p(
      "Use only the longest maturity in the sleeve",
      "Chỉ dùng kỳ hạn dài nhất",
    ),
    p(
      "Use the face value of the smallest bond as the total weight",
      "Lấy mệnh giá trái phiếu nhỏ nhất làm tổng trọng số",
    ),
  ),
  one(
    p(
      "What does a positive-duration sleeve's DV01 magnitude describe?",
      "Độ lớn DV01 của danh mục duration dương cho biết điều gì?",
    ),
    p(
      "Approximate cash value change for a one-basis-point move",
      "Mức thay đổi giá trị theo số tiền, xấp xỉ cho một điểm cơ bản",
    ),
    p(
      "Guaranteed coupon income over one year",
      "Thu nhập coupon chắc chắn trong một năm",
    ),
    p("Default probability over one year", "Xác suất vỡ nợ trong một năm"),
    p(
      "The spread between the dealer's bid and ask",
      "Chênh lệch giá mua và bán của nhà giao dịch",
    ),
  ),
  one(
    p(
      "What do key-rate durations add beyond a parallel duration?",
      "Duration theo từng kỳ hạn bổ sung điều gì so với duration song song?",
    ),
    p(
      "Sensitivity to shifts at different curve points",
      "Độ nhạy khi các điểm trên đường cong dịch chuyển khác nhau",
    ),
    p(
      "Guaranteed protection against every rate move",
      "Bảo đảm trước mọi biến động lãi suất",
    ),
    p("Exact liquidity on the sale date", "Thanh khoản chính xác tại ngày bán"),
    p(
      "Bond-specific probabilities of default",
      "Xác suất vỡ nợ của từng trái phiếu",
    ),
  ),
  one(
    p(
      "What is held fixed in a pure credit-spread shock?",
      "Trong cú sốc chỉ làm đổi chênh lệch tín dụng, đại lượng nào giữ nguyên?",
    ),
    p("The reference yield curve", "Đường cong lợi suất tham chiếu"),
    p("The credit spread itself", "Chính chênh lệch tín dụng"),
    p("The price of every credit bond", "Giá mọi trái phiếu tín dụng"),
    p(
      "The measured response to the changed spread",
      "Phản ứng đo được trước chênh lệch đã đổi",
    ),
  ),
  one(
    p(
      "Which question must be tested separately from duration matching?",
      "Vấn đề nào phải kiểm tra riêng ngoài việc khớp duration?",
    ),
    p(
      "Whether spendable cash is available on the liability date",
      "Có đủ tiền dùng được đúng ngày trả nợ không",
    ),
    p(
      "Whether one basis point equals 0.0001 as a decimal",
      "Một điểm cơ bản có bằng 0,0001 ở dạng thập phân không",
    ),
    p(
      "Whether a market value is a stock rather than a flow",
      "Giá trị thị trường có phải đại lượng tại một thời điểm không",
    ),
    p(
      "Whether coupon rates are reported in percent",
      "Lãi suất coupon có được báo bằng phần trăm không",
    ),
  ),
  one(
    p(
      "If VND per USD rises, which currency appreciates in this quote?",
      "Nếu số đồng trên một USD tăng, đồng tiền nào lên giá theo cách yết này?",
    ),
    p("USD against VND", "USD so với đồng Việt Nam"),
    p("VND against USD", "Đồng Việt Nam so với USD"),
    p("Both against each other", "Cả hai cùng lên giá so với nhau"),
    p(
      "Neither unless a forward is present",
      "Không đồng nào nếu chưa có hợp đồng kỳ hạn",
    ),
  ),
  one(
    p(
      "What is the correct unhedged translation over one period with all proceeds at the end?",
      "Không phòng hộ và chỉ nhận tiền cuối kỳ, quy đổi tỷ suất thế nào?",
    ),
    p(
      "Multiply the local asset growth factor by the foreign-currency growth factor",
      "Nhân hệ số tăng của tài sản theo ngoại tệ với hệ số tăng của đồng ngoại tệ",
    ),
    p(
      "Always add the two return percentages and ignore their product",
      "Luôn cộng hai tỷ suất và bỏ qua tích của chúng",
    ),
    p(
      "Use the beginning spot rate for both values",
      "Dùng tỷ giá giao ngay đầu kỳ cho cả hai giá trị",
    ),
    p(
      "Subtract the two ending proceeds in different currencies",
      "Lấy hai số tiền cuối kỳ khác đồng tiền trừ nhau",
    ),
  ),
  one(
    p(
      "Which forward direction reduces exposure of a long USD asset?",
      "Chiều giao dịch kỳ hạn nào làm giảm rủi ro của tài sản đang nắm bằng USD?",
    ),
    p("Sell USD forward for VND", "Bán USD kỳ hạn để nhận đồng Việt Nam"),
    p(
      "Buy additional USD forward with VND",
      "Mua thêm USD kỳ hạn bằng đồng Việt Nam",
    ),
    p(
      "Buy USD in the same amount at the ending spot without offset",
      "Mua thêm đúng lượng USD theo tỷ giá cuối kỳ mà không bù vị thế",
    ),
    p(
      "Do not specify the currency being delivered",
      "Không ghi ngoại tệ phải giao",
    ),
  ),
  one(
    p(
      "Could hedging the initial USD amount overhedge a risky asset?",
      "Phòng hộ đúng số USD ban đầu có thể phòng hộ vượt mức không?",
    ),
    p(
      "Yes, if the terminal USD asset value falls below the fixed notional",
      "Có, nếu giá trị tài sản USD cuối kỳ thấp hơn số đã cam kết",
    ),
    p(
      "No, initial notional always equals ending USD value",
      "Không, số USD ban đầu luôn bằng giá trị cuối kỳ",
    ),
    p(
      "Only if the forward contract is not denominated in USD",
      "Chỉ khi hợp đồng không ghi theo USD",
    ),
    p(
      "Only if the beginning VND balance is negative",
      "Chỉ khi số dư đồng Việt Nam ban đầu âm",
    ),
  ),
  one(
    p(
      "Why can futures and forwards create different funding needs?",
      "Vì sao hợp đồng tương lai và kỳ hạn có thể đòi hỏi dòng tiền khác nhau?",
    ),
    p(
      "Daily futures settlements can require cash before the hedge horizon",
      "Thanh toán hằng ngày của hợp đồng tương lai có thể cần tiền trước chân trời phòng hộ",
    ),
    p(
      "A forward and a futures contract always settle cash at identical times",
      "Hai hợp đồng luôn thanh toán tiền cùng lúc",
    ),
    p(
      "Only forwards ever mention a hedge notional",
      "Chỉ hợp đồng kỳ hạn mới có số lượng phòng hộ",
    ),
    p(
      "A futures position eliminates every type of basis risk",
      "Hợp đồng tương lai loại bỏ mọi rủi ro cơ sở",
    ),
  ),
];
const dv01 = series((n) => {
  const v = 500 + 100 * n;
  return one(
    p(
      `A bond sleeve has value ${v} million VND and duration 4. What is its DV01 magnitude in million VND per bp?`,
      `Danh mục trị giá ${v} triệu đồng, duration bằng 4. Độ lớn DV01 theo triệu đồng mỗi điểm cơ bản là bao nhiêu?`,
    ),
    number(v * 0.0004),
    number(v * 0.004),
    number(v * 0.0001),
    number(0),
  );
});
const rates = series((n) => {
  const short = 20 + 5 * n,
    long = 10,
    total = -(3 * short + 2 * long) / 100;
  return both(
    p(
      `The 2-year and 10-year key-rate durations are 3 and 2. Their government yields increase by ${short} and ${long} bp, respectively. There is no spread move. Choose two first-order conclusions.`,
      `Duration tại kỳ hạn 2 và 10 năm là 3 và 2. Lãi suất Chính phủ tăng lần lượt ${short} và ${long} điểm cơ bản. Chênh lệch tín dụng không đổi. Chọn hai kết luận bậc nhất.`,
    ),
    label(p("Modeled price change", "Thay đổi giá theo mô hình"), pct(total)),
    p(
      "The two effects are calculated separately before adding",
      "Tính tác động từng kỳ hạn rồi mới cộng",
    ),
    label(
      p("Modeled price change", "Thay đổi giá theo mô hình"),
      pct((-5 * short) / 100),
    ),
    p(
      "The same shock is applied to both points because total duration is known",
      "Biết duration tổng nên dùng một cú sốc cho cả hai kỳ hạn",
    ),
  );
});
const translation = series((n) => {
  const local = 5 + n,
    fx = -4,
    exact = ((1 + local / 100) * 0.96 - 1) * 100;
  return both(
    p(
      `A USD asset returns ${local}% and USD buys 4% fewer VND. All proceeds arrive at the end. Which two statements apply?`,
      `Tài sản sinh lời ${local}% theo USD, nhưng một USD cuối kỳ đổi được ít hơn 4% số đồng. Toàn bộ tiền thu về cuối kỳ. Hai nhận định nào đúng?`,
    ),
    label(
      p("Unhedged VND return", "Tỷ suất theo đồng khi không phòng hộ"),
      pct(exact),
    ),
    p(
      "The currency move reduces the reported VND return",
      "Biến động tỷ giá làm tỷ suất tính bằng đồng giảm",
    ),
    label(
      p("Unhedged VND return", "Tỷ suất theo đồng khi không phòng hộ"),
      pct(local + fx),
    ),
    p(
      "A weaker USD translates the same USD balance into more VND",
      "USD yếu hơn giúp cùng số USD đổi được nhiều đồng hơn",
    ),
  );
});
const mismatch = series((n) => {
  const spread = 20 + 10 * n;
  const actual = -(2.7 * 75 + 1.7 * 25 + 2.4 * spread) / 100,
    policy = -(1.2 * 75 + 3.2 * 25 + 1.8 * spread) / 100;
  const active = (-(75 - 25) * 1.5) / 100 - (0.6 * spread) / 100;
  const cap = 1.1,
    passes = active >= -cap;
  const pass = p(
    "The active stress passes the limit",
    "Chênh lệch so chuẩn nằm trong giới hạn",
  );
  const fail = p(
    "The active stress breaches the limit",
    "Chênh lệch so chuẩn vượt giới hạn",
  );
  return both(
    p(
      `Actual key-rate durations are 2.7 and 1.7; policy durations are 1.2 and 3.2. The curve rises 75 and 25 bp at those points. Actual and policy spread durations are 2.4 and 1.8; spreads rise ${spread} bp. The permitted active loss is at most 1.10 points. Select two results.`,
      `Duration theo hai kỳ hạn của danh mục thực tế là 2,7 và 1,7; của chuẩn là 1,2 và 3,2. Lãi suất tăng 75 và 25 điểm cơ bản tại hai điểm đó. Spread duration thực tế và chuẩn lần lượt 2,4 và 1,8; chênh lệch tín dụng tăng ${spread} điểm cơ bản. Được phép thấp hơn chuẩn tối đa 1,10 điểm phần trăm. Chọn hai kết quả.`,
    ),
    label(
      p(
        "Active price effect (percentage points)",
        "Thay đổi giá so với chuẩn (điểm phần trăm)",
      ),
      number(active),
    ),
    passes ? pass : fail,
    passes ? fail : pass,
    label(
      p(
        "Active price effect (percentage points)",
        "Thay đổi giá so với chuẩn (điểm phần trăm)",
      ),
      number(policy - actual),
    ),
  );
});
const hedge = series((n) => {
  const local = n % 2 === 0 ? n : -n,
    remaining = 1000 * local,
    spot = 24000 + 200 * n,
    payoff = 0.1 * (24900 - spot);
  const change =
    ((((100000 + remaining) * spot) / 1e6 + payoff - 5) / 2500) * 100 - 100;
  return both(
    p(
      `Start with USD 100,000 at 25,000 VND per USD and sell USD 100,000 forward at 24,900. The asset return is ${local}% in USD, ending spot is ${spot}, and the hedge costs 5 million VND at settlement. What are net VND return and terminal USD exposure after the hedge?`,
      `Ban đầu có tài sản 100.000 USD ở tỷ giá 25.000 đồng/USD và bán kỳ hạn 100.000 USD ở mức 24.900. Tài sản sinh lời ${local}% theo USD, tỷ giá cuối kỳ ${spot}, phí phòng hộ 5 triệu đồng lúc thanh toán. Tỷ suất ròng theo đồng và vị thế USD còn chịu tỷ giá sau phòng hộ là bao nhiêu?`,
    ),
    label(p("Net hedged return", "Tỷ suất phòng hộ sau phí"), pct(change)),
    label(
      p("Residual exposure in USD", "Vị thế USD còn chịu tỷ giá"),
      number(remaining, 0),
    ),
    label(p("Net hedged return", "Tỷ suất phòng hộ sau phí"), pct(local)),
    label(
      p("Residual exposure in USD", "Vị thế USD còn chịu tỷ giá"),
      number(-remaining, 0),
    ),
  );
});
const meanings = [
  pair(
    "Cash value sensitivity magnitude for a common one-bp change",
    "Độ lớn thay đổi giá trị theo số tiền khi có cú sốc chung một điểm cơ bản",
    "DV01 magnitude",
    "Độ lớn DV01",
  ),
  pair(
    "Local price sensitivity at a chosen yield-curve maturity",
    "Độ nhạy giá khi lãi suất ở một kỳ hạn cụ thể dịch chuyển",
    "Key-rate duration",
    "Duration theo kỳ hạn",
  ),
  pair(
    "Sensitivity to an issuer premium change at a fixed reference curve",
    "Độ nhạy khi phần bù của bên phát hành đổi nhưng đường cong chuẩn giữ nguyên",
    "Spread duration",
    "Duration theo chênh lệch tín dụng",
  ),
  pair(
    "Aligning dated asset receipts with obligations in their currency",
    "Bố trí dòng tiền thu đúng ngày và đúng đồng tiền cần trả",
    "Cash-flow matching",
    "Khớp dòng tiền",
  ),
  pair(
    "Local asset growth factor times exchange-rate growth factor, minus one",
    "Hệ số tăng tài sản theo ngoại tệ nhân hệ số tỷ giá rồi trừ một",
    "Unhedged home-currency return",
    "Tỷ suất theo nội tệ khi không phòng hộ",
  ),
  pair(
    "USD value at settlement less USD sold at the fixed forward rate",
    "Giá trị USD tại ngày thanh toán trừ số USD đã bán kỳ hạn",
    "Residual USD exposure",
    "Vị thế USD còn chịu tỷ giá",
  ),
];
const corrections = [
  pair(
    "Models report equal parallel durations but face different moves at two maturities",
    "Hai danh mục cùng duration song song nhưng lãi suất hai kỳ hạn không đổi cùng mức",
    "Use a bucket-by-bucket curve stress",
    "Thử cú sốc riêng theo từng kỳ hạn",
  ),
  pair(
    "Someone applies an additional credit weight to a spread duration already measured on total value",
    "Có người nhân thêm tỷ trọng tín dụng dù duration đã tính trên toàn giá trị",
    "Remove the duplicate exposure scaling",
    "Bỏ lần nhân tỷ trọng bị trùng",
  ),
  pair(
    "A price stress is described as all available cash for an upcoming obligation",
    "Kết quả thử giá được gọi là số tiền chắc chắn chi được sắp tới",
    "Check executable sale proceeds and settlement timing",
    "Kiểm tra số tiền thực bán được và ngày nhận tiền",
  ),
  pair(
    "USD/VND is inverted but the original quote direction is still assumed",
    "Tỷ giá bị đảo nhưng phép tính vẫn dùng chiều yết cũ",
    "Restate units and rebuild the spot growth factor",
    "Ghi lại đơn vị và tính lại hệ số tỷ giá",
  ),
  pair(
    "The hedge is declared free because there is no initial cash payment",
    "Có nhận định phòng hộ miễn phí vì lúc ký không trả tiền",
    "Check forward points, fees and collateral terms",
    "Kiểm tra điểm kỳ hạn, phí và điều khoản bảo đảm",
  ),
  pair(
    "Local asset value falls below the USD sold forward",
    "Giá trị tài sản giảm xuống thấp hơn số USD đã bán kỳ hạn",
    "Report an overhedge and assess how to meet settlement",
    "Ghi nhận phòng hộ vượt mức và kiểm tra cách thanh toán",
  ),
];

export function investmentBondCurrencyReview() {
  return composeAssessment(
    `${id}-review`,
    [
      analyticsPool(id, {
        easy: [
          { key: "principles", cases: principles },
          { key: "dv01", cases: dv01 },
        ],
        medium: [
          { key: "key-rate", cases: rates },
          { key: "currency-return", cases: translation },
        ],
        hard: [
          { key: "active-curve-and-spread", cases: mismatch },
          { key: "forward-reconciliation", cases: hedge },
        ],
        match: meanings,
        diagnose: corrections,
      }),
    ],
    "SECTION_REVIEW",
  );
}
