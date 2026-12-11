import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeForwardId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const n = (x: number, places = 2): Text =>
  p(x.toFixed(places), x.toFixed(places).replace(".", ","));
const label = (text: Text, amount: Text): Text =>
  p(text[0] + ": " + amount[0], text[1] + ": " + amount[1]);
const card = (question: Text, answer: Text): Pair => [question, answer];

const principles = [
  one(
    p("What does D(t,T) measure?", "D(t,T) đo đại lượng nào?"),
    p(
      "Units of money at t needed for one unit at T in the same currency",
      "Số tiền tại t cần để có một đơn vị cùng đồng tiền tại T",
    ),
    p("A spot price forecast", "Giá giao ngay dự báo"),
    p(
      "The forward's full delivery payment",
      "Toàn bộ tiền phải trả khi giao theo hợp đồng",
    ),
    p("An exchange rate between two currencies", "Tỷ giá giữa hai đồng tiền"),
  ),
  one(
    p(
      "What does a zero rate price?",
      "Lãi suất giao ngay theo kỳ hạn (zero rate) dùng để định giá gì?",
    ),
    p(
      "A single payment at the specified maturity",
      "Một khoản thanh toán duy nhất vào ngày đáo hạn tương ứng",
    ),
    p(
      "All coupon dates at their average maturity",
      "Mọi kỳ coupon theo kỳ hạn trung bình",
    ),
    p("Only payments due today", "Chỉ khoản phải trả hôm nay"),
    p("The price of an underlying share", "Giá của cổ phiếu cơ sở"),
  ),
  one(
    p(
      "What is the value of a new forward struck at the fair delivery price, under the lesson assumptions?",
      "Theo giả định trong bài, giá trị hợp đồng kỳ hạn mới ký đúng giá giao hợp lý là bao nhiêu?",
    ),
    p(
      "Zero before the first change in market inputs",
      "Bằng không trước khi thông số thị trường thay đổi",
    ),
    p("The quoted delivery price", "Bằng giá giao hàng"),
    p(
      "The spot price plus the delivery price",
      "Bằng giá giao ngay cộng giá giao hàng",
    ),
    p(
      "The cost of buying one unit today",
      "Bằng chi phí mua một đơn vị hôm nay",
    ),
  ),
  one(
    p(
      "Who receives the known dividend paid before forward delivery?",
      "Ai nhận cổ tức đã biết được trả trước ngày giao kỳ hạn?",
    ),
    p(
      "The holder of the share, not the forward buyer merely by signing",
      "Người giữ cổ phiếu; ký hợp đồng mua kỳ hạn không tự cho quyền nhận",
    ),
    p("The forward buyer in every case", "Luôn là người mua kỳ hạn"),
    p("Both parties always receive it", "Cả hai bên luôn nhận"),
    p("Neither party can receive it", "Không bên nào có thể nhận"),
  ),
  one(
    p(
      "Which spot and forward quotes apply to buy-and-carry?",
      "Chiều mua và giữ dùng cột nào ở giao ngay và kỳ hạn?",
    ),
    p(
      "Buy spot at ask; sell forward at bid",
      "Mua giao ngay theo giá bán và bán kỳ hạn theo giá mua của bên báo giá",
    ),
    p(
      "Sell spot at bid; buy forward at ask",
      "Bán giao ngay theo giá mua và mua kỳ hạn theo giá bán của bên báo giá",
    ),
    p(
      "Use both mids as if executable",
      "Dùng trung điểm cả hai thị trường như thể giao dịch được",
    ),
    p(
      "Use the spot bid to buy and the forward ask to sell",
      "Dùng giá mua của bên báo giá để mua giao ngay và giá bán để bán kỳ hạn",
    ),
  ),
  one(
    p(
      "Why might a holder value inventory even without cash income?",
      "Vì sao hàng tồn kho có lợi dù không tạo dòng tiền thu trực tiếp?",
    ),
    p(
      "Having it on hand can prevent production disruptions",
      "Có sẵn hàng có thể tránh gián đoạn sản xuất",
    ),
    p(
      "Inventory pays a scheduled dividend",
      "Hàng tồn kho luôn trả cổ tức theo lịch",
    ),
    p("It fixes the interest rate automatically", "Nó tự cố định lãi suất"),
    p(
      "It ensures borrowing the identical grade is possible",
      "Nó bảo đảm mượn được hàng đúng phẩm cấp",
    ),
  ),
  one(
    p(
      "A matched new forward price is lower than the old strike K. What is the old long's model value?",
      "Giá kỳ hạn mới thấp hơn giá K đã khóa. Giá trị theo mô hình của vị thế mua cũ mang dấu gì?",
    ),
    p(
      "Negative at a positive discount factor",
      "Âm khi hệ số chiết khấu dương",
    ),
    p("Always positive", "Luôn dương"),
    p("Exactly the same as the spot price", "Đúng bằng giá giao ngay"),
    p("Always zero at any date", "Luôn bằng không ở mọi ngày"),
  ),
  one(
    p(
      "Why might daily-settled futures differ from forwards when rates are stochastic?",
      "Vì sao giá tương lai thanh toán hằng ngày có thể khác giá kỳ hạn khi lãi suất chưa biết trước?",
    ),
    p(
      "Early variation flows are financed or invested at changing rates",
      "Lãi lỗ nhận hoặc nộp sớm chịu lãi suất thay đổi",
    ),
    p(
      "A future never settles any cash",
      "Hợp đồng tương lai không có dòng tiền",
    ),
    p(
      "The two must have different underlyings",
      "Hai loại luôn có tài sản cơ sở khác nhau",
    ),
    p(
      "Stochastic rates eliminate funding cost",
      "Lãi suất biến động làm chi phí vốn biến mất",
    ),
  ),
  one(
    p(
      "With spot quoted in VND per USD, which discount factor goes in the numerator of the FX forward ratio?",
      "Yết đồng trên mỗi USD thì hệ số nào đứng ở tử số của tỷ số định giá kỳ hạn?",
    ),
    p("USD", "Hệ số USD"),
    p("VND", "Hệ số VND"),
    p("The average of both", "Trung bình hai hệ số"),
    p(
      "Neither; just use spot as forward",
      "Không dùng hệ số nào, lấy giao ngay làm kỳ hạn",
    ),
  ),
  one(
    p(
      "Does a new matched short legally terminate the old long by itself?",
      "Ký thêm hợp đồng bán tương ứng có tự chấm dứt hợp đồng mua cũ về pháp lý không?",
    ),
    p(
      "No; verify close-out or netting terms",
      "Không; phải kiểm tra thỏa thuận tất toán hoặc bù trừ",
    ),
    p(
      "Yes, as soon as both model values are known",
      "Có ngay khi biết giá trị mô hình của cả hai",
    ),
    p("Yes, whenever both use the same currency", "Có nếu cùng đồng tiền"),
    p(
      "Yes, whenever there is no upfront payment",
      "Có nếu không phải trả tiền trước",
    ),
  ),
];

const discount = series((i) => {
  const rate = 4 + i;
  const factor = (1 + rate / 100 / 12) ** 12;
  return one(
    p(
      "A nominal " +
        rate +
        "% annual rate compounds monthly. What is the effective annual rate? Round to two decimals.",
      "Lãi danh nghĩa " +
        rate +
        "% một năm, ghép lãi hằng tháng. Lãi hiệu dụng năm là bao nhiêu? Làm tròn hai chữ số.",
    ),
    n((factor - 1) * 100),
    n(rate),
    n(rate / 12),
    n((1 - 1 / factor) * 100),
  );
});

const carry = series((i) => {
  const spot = 90 + 4 * i,
    dividend = 2 + i / 4,
    d = 0.96,
    dDiv = 0.98;
  const pv = dividend * dDiv;
  const fair = (spot - pv) / d;
  return both(
    p(
      "Spot is " +
        spot +
        " VND/share. A known dividend of " +
        n(dividend)[0] +
        " VND/share has factor 0.98; delivery has factor 0.96. Select the dividend's present value and the fair delivery price in VND/share.",
      "Giá giao ngay " +
        spot +
        " đồng/cổ phiếu. Cổ tức biết trước " +
        n(dividend)[1] +
        " đồng/cổ phiếu có hệ số 0,98; hệ số ngày giao là 0,96. Chọn giá trị hiện tại cổ tức và giá giao hợp lý theo đồng/cổ phiếu.",
    ),
    label(p("PV of dividend", "Hiện giá cổ tức"), n(pv)),
    label(p("Fair delivery price", "Giá giao hợp lý"), n(fair)),
    label(p("PV of dividend", "Hiện giá cổ tức"), n(dividend / dDiv)),
    label(p("Fair delivery price", "Giá giao hợp lý"), n(spot / d - pv * d)),
  );
});

const oldMark = series((i) => {
  const k = 90 + 3 * i,
    delivery = k + (i % 2 === 0 ? 1 : -1) * (3 + i);
  return both(
    p(
      "An old long pays K=" +
        k +
        " at expiry. A new matched forward trades at " +
        delivery +
        ". D=0.95. Select the locked maturity net of the old long plus new short and the old long's value today (currency per unit).",
      "Vị thế mua cũ trả K=" +
        k +
        " lúc đáo hạn. Giá kỳ hạn mới cùng điều khoản là " +
        delivery +
        ". D=0,95. Chọn số tiền ròng đã khóa khi ghép mua cũ với bán mới và giá trị hôm nay của vị thế mua cũ (tiền trên mỗi đơn vị).",
    ),
    label(p("Maturity net", "Ròng đáo hạn"), n(delivery - k)),
    label(
      p("Long mark today", "Giá trị mua hôm nay"),
      n(0.95 * (delivery - k)),
    ),
    label(p("Maturity net", "Ròng đáo hạn"), n(k - delivery)),
    label(
      p("Long mark today", "Giá trị mua hôm nay"),
      n((delivery - k) / 0.95),
    ),
  );
});

const bidAsk = series((i) => {
  const spotBid = 88 + 3 * i,
    spotAsk = spotBid + 0.6,
    d = 0.98;
  const upper = spotAsk / d,
    lower = spotBid / d;
  const forwardBid = Number((upper + (i % 2 ? 0.32 : -0.11)).toFixed(2));
  const forwardAsk = Number((forwardBid + 0.65).toFixed(2));
  return both(
    p(
      "No-income share; no additional costs, shorts allowed; D=0.98. Spot bid/ask " +
        n(spotBid)[0] +
        "/" +
        n(spotAsk)[0] +
        "; same-date forward bid/ask " +
        n(forwardBid)[0] +
        "/" +
        n(forwardAsk)[0] +
        ". Select the net maturity cash per share for each carry direction.",
      "Cổ phiếu không trả thu nhập; không có phí khác, được bán khống; D=0,98. Giá giao ngay bạn bán/mua được " +
        n(spotBid)[1] +
        "/" +
        n(spotAsk)[1] +
        "; giá kỳ hạn cùng ngày giao bạn bán/mua được " +
        n(forwardBid)[1] +
        "/" +
        n(forwardAsk)[1] +
        ". Chọn dòng tiền ròng khi đáo hạn trên mỗi cổ phiếu cho cả hai chiều.",
    ),
    label(p("Buy and carry", "Mua và giữ"), n(forwardBid - upper)),
    label(p("Reverse carry", "Chiều bán khống"), n(lower - forwardAsk)),
    label(p("Buy and carry", "Mua và giữ"), n(forwardAsk - upper)),
    label(p("Reverse carry", "Chiều bán khống"), n(lower - forwardBid)),
  );
});

const fx = series((i) => {
  const spot = 24400 + 85 * i,
    usd = 2.5 + i / 10,
    vnd = 6.0 + i / 5;
  const a = 1 + vnd / 100,
    b = 1 + usd / 100;
  return both(
    p(
      "Spot " +
        spot +
        " VND per USD; annual effective VND " +
        n(vnd, 1)[0] +
        "%, USD " +
        n(usd, 1)[0] +
        "%. With a frictionless one-year hedge, select the USD deposit today to deliver 1 USD and the fair forward quote in VND per USD.",
      "Giao ngay " +
        spot +
        " đồng/USD; lãi hiệu dụng VND " +
        n(vnd, 1)[1] +
        "%, USD " +
        n(usd, 1)[1] +
        "%. Phòng hộ một năm không có ma sát. Chọn số USD gửi hôm nay để giao 1 USD và giá kỳ hạn hợp lý theo đồng/USD.",
    ),
    label(p("USD deposit", "Tiền gửi USD"), n(1 / b, 5)),
    label(p("Forward quote", "Giá kỳ hạn"), n((spot * a) / b)),
    label(p("USD deposit", "Tiền gửi USD"), n(1 / a, 5)),
    label(p("Forward quote", "Giá kỳ hạn"), n((spot * b) / a)),
  );
});

const match = [
  card(
    p("D = 0.97 for September", "Hệ số tháng 9 bằng 0,97"),
    p(
      "0.97 today funds one unit at that date",
      "0,97 hôm nay tạo được một đơn vị vào ngày đó",
    ),
  ),
  card(
    p(
      "Disclosed cash dividend payable in June",
      "Cổ tức bằng tiền đã công bố, trả tháng 6",
    ),
    p(
      "Subtract its present value when pricing forward delivery",
      "Trừ hiện giá khoản thu này khi tính giá giao kỳ hạn",
    ),
  ),
  card(
    p(
      "Old strike K and new delivery price F",
      "Giá K cũ và giá giao F của hợp đồng mới",
    ),
    p(
      "The long receives F−K at expiry when perfectly offset",
      "Vị thế mua thu F−K lúc đáo hạn nếu bù khớp hoàn toàn",
    ),
  ),
  card(
    p(
      "Continuous reinvested index yield q",
      "Tỷ suất thu nhập liên tục q được tái đầu tư",
    ),
    p(
      "Buy e^(−qτ) units initially to build one unit by expiry",
      "Mua e^(−qτ) đơn vị ban đầu để có một đơn vị lúc đáo hạn",
    ),
  ),
  card(
    p(
      "FX ask for the matched date",
      "Giá bạn mua ngoại tệ được đúng ngày giao",
    ),
    p(
      "Use for a new contract that buys the foreign currency",
      "Dùng để ký hợp đồng mới mua ngoại tệ",
    ),
  ),
  card(
    p(
      "Fixed storage cost paid before delivery",
      "Phí lưu kho cố định trả trước ngày giao",
    ),
    p(
      "Add its discounted value to acquisition cost for the carry comparison",
      "Cộng hiện giá khoản phí vào chi phí mua khi so chiều mua giữ",
    ),
  ),
];

const diagnose = [
  card(
    p(
      "The quoted discount factor matures after the dividend payment",
      "Hệ số được báo cho ngày sau ngày trả cổ tức",
    ),
    p(
      "Obtain the factor ending on the dividend date",
      "Lấy hệ số kết thúc đúng ngày trả cổ tức",
    ),
  ),
  card(
    p(
      "A spot–forward gap compares mids but the desk can only trade at bids and asks",
      "Chênh lệch lấy giá giữa nhưng doanh nghiệp chỉ giao dịch theo hai cột bán, mua",
    ),
    p(
      "Recompute both strategies with executable sides and funding terms",
      "Tính lại từng chiều theo giá giao dịch được và nguồn vốn",
    ),
  ),
  card(
    p(
      "A report treats the new forward quote as the full value of a prior long",
      "Báo cáo lấy giá kỳ hạn mới làm giá trị của hợp đồng mua cũ",
    ),
    p(
      "Discount the same-date delivery spread against the old strike",
      "Chiết khấu chênh lệch giữa giá giao mới và giá đã khóa, cùng ngày giao",
    ),
  ),
  card(
    p(
      "A dealer flips the FX quotation but leaves the displayed forward premium unchanged",
      "Người báo giá đảo chiều yết tỷ giá nhưng giữ nguyên chênh giá kỳ hạn",
    ),
    p(
      "Recompute from reciprocals of both spot and forward quotes",
      "Tính lại từ nghịch đảo của cả giá giao ngay và giá kỳ hạn",
    ),
  ),
  card(
    p(
      "A commodity analyst assumes reverse carry while the asset cannot be borrowed",
      "Giả sử bán khống hàng hóa dù không thể mượn tài sản",
    ),
    p(
      "Remove the unsupported reverse trade; check the feasible upper bound separately",
      "Bỏ chiều bán khống không làm được; kiểm tra riêng cận trên khả thi",
    ),
  ),
  card(
    p(
      "A quote is marked using a futures contract settled daily rather than an otherwise matched forward",
      "Đánh giá theo hợp đồng tương lai thanh toán hằng ngày thay vì kỳ hạn tương ứng",
    ),
    p(
      "Check settlement timing and whether funding rates are deterministic",
      "Kiểm tra lịch thanh toán và xem lãi suất có biết trước không",
    ),
  ),
];

export function derivativeForwardReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "pricing-principles", cases: principles },
          { key: "rate-conventions", cases: discount },
        ],
        medium: [
          { key: "dividend-carry", cases: carry },
          { key: "existing-long-mark", cases: oldMark },
        ],
        hard: [
          { key: "executable-carry", cases: bidAsk },
          { key: "currency-replication", cases: fx },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
