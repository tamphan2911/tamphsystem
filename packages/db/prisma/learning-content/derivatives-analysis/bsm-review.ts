import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeBsmId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const digits = (x: number, places = 4): Text => {
  const s = x.toFixed(places);
  return p(s, s.replace(".", ","));
};
const tag = (label: Text, value: number, places = 4): Text => {
  const [en, vi] = digits(value, places);
  return p(label[0] + ": " + en, label[1] + ": " + vi);
};

const concepts = [
  one(
    p(
      "What happens to the stock's physical expected return in the basic BSM hedge argument?",
      "Tỷ suất sinh lời kỳ vọng thực tế của cổ phiếu ra sao trong lập luận phòng hộ BSM cơ bản?",
    ),
    p(
      "It cancels from the pricing equation",
      "Không còn trong phương trình định giá",
    ),
    p("It becomes the strike", "Trở thành giá thực hiện"),
    p("It replaces volatility", "Thay cho độ biến động"),
    p("It is exactly the option premium", "Đúng bằng phí quyền chọn"),
  ),
  one(
    p(
      "Which distribution function enters the non-dividend call formula?",
      "Công thức quyền mua không cổ tức dùng hàm phân phối nào?",
    ),
    p("Standard normal cumulative N", "Hàm tích lũy chuẩn tắc N"),
    p("Normal density alone", "Chỉ mật độ chuẩn"),
    p("Uniform distribution of strike", "Phân phối đều của giá thực hiện"),
    p(
      "A historical price percentile used directly",
      "Dùng thẳng phân vị giá lịch sử",
    ),
  ),
  one(
    p(
      "What does N(d₂) describe in the no-dividend European call model?",
      "N(d₂) mô tả gì trong mô hình quyền mua châu Âu không cổ tức?",
    ),
    p(
      "Risk-neutral probability of finishing above K",
      "Xác suất trung lập rủi ro giá cuối kỳ cao hơn K",
    ),
    p("The call's delta in that model", "Delta của quyền mua trong mô hình đó"),
    p(
      "The observed fraction of past days with gains",
      "Tỷ lệ ngày tăng giá trong quá khứ",
    ),
    p("The option's initial cash premium", "Phí quyền chọn lúc mở"),
  ),
  one(
    p(
      "Which exposure cannot be removed by holding only shares against a short call?",
      "Chỉ dùng cổ phiếu để bù vị thế bán quyền mua thì không thể khử độ nhạy nào?",
    ),
    p("The short call's gamma", "Gamma của vị thế bán quyền mua"),
    p("The initial first-order delta", "Delta bậc nhất ban đầu"),
    p("The sign of the share hedge itself", "Dấu riêng của vế cổ phiếu"),
    p("The number of listed shares", "Số cổ phiếu niêm yết"),
  ),
  one(
    p(
      "Which change is compatible with raw vega per 1.00 annual decimal volatility?",
      "Mức thay đổi nào nhất quán với vega gốc trên mỗi 1,00 độ biến động năm dạng thập phân?",
    ),
    p("Use +0.02 for 20% to 22%", "Dùng +0,02 khi tăng từ 20% lên 22%"),
    p("Use +2 for 20% to 22%", "Dùng +2 khi tăng từ 20% lên 22%"),
    p("Use +20", "Dùng +20"),
    p("Use +200", "Dùng +200"),
  ),
  one(
    p(
      "How do you apply annual calendar-time theta to three elapsed Actual/365 days?",
      "Áp dụng theta năm theo thời gian lịch cho ba ngày đã qua theo Actual/365 thế nào?",
    ),
    p("Multiply by +3/365", "Nhân với +3/365"),
    p("Multiply by −3/365", "Nhân với −3/365"),
    p("Multiply by +3 directly", "Nhân thẳng +3"),
    p("Divide the strike by 3", "Chia giá thực hiện cho 3"),
  ),
  one(
    p(
      "An interior European call quote gives what in the stated BSM model?",
      "Giá quyền mua châu Âu nằm hẳn trong hai cận cho kết quả gì trong mô hình BSM đã nêu?",
    ),
    p(
      "One model-implied positive volatility with other inputs fixed",
      "Một mức biến động hàm ý dương nếu giữ các đầu vào khác cố định",
    ),
    p(
      "A guaranteed future realized volatility",
      "Biến động thực tế tương lai chắc chắn",
    ),
    p(
      "Any positive volatility fits equally well",
      "Mọi độ biến động dương đều khớp như nhau",
    ),
    p(
      "No finite volatility under any conditions",
      "Không có độ biến động hữu hạn trong mọi trường hợp",
    ),
  ),
  one(
    p(
      "Why can different strikes at one expiry have different implied volatilities?",
      "Vì sao các giá thực hiện khác nhau ở cùng ngày hết hạn có thể có biến động hàm ý khác nhau?",
    ),
    p(
      "Their quotes need not all fit one constant-volatility model",
      "Các báo giá có thể không cùng khớp một mô hình biến động cố định",
    ),
    p(
      "The strike determines the elapsed days",
      "Giá thực hiện quyết định số ngày đã qua",
    ),
    p(
      "An option changes its currency automatically",
      "Quyền chọn tự đổi đồng tiền",
    ),
    p(
      "All strike prices have identical payoffs",
      "Mọi giá thực hiện có dòng tiền giống nhau",
    ),
  ),
  one(
    p(
      "What do you use at zero time to expiry?",
      "Khi không còn thời gian đến hết hạn, dùng gì?",
    ),
    p("The contract's expiry payoff", "Dòng tiền hợp đồng tại ngày hết hạn"),
    p(
      "The annual vol divided by zero time",
      "Độ biến động năm chia cho thời gian bằng không",
    ),
    p("Yesterday's quote for every outcome", "Báo giá hôm qua cho mọi kết quả"),
    p(
      "The call's opening delta as the payoff",
      "Delta quyền mua lúc mở làm dòng tiền",
    ),
  ),
  one(
    p(
      "What does a repricing residual exclude by definition in the workshop?",
      "Theo định nghĩa trong bài, phần dư khi tính lại giá không phải đại lượng nào?",
    ),
    p(
      "Cash actually transacted or trading fees",
      "Tiền đã giao dịch hay phí giao dịch",
    ),
    p(
      "Differences caused by omitted cross effects in the approximation",
      "Chênh lệch do bỏ tương tác trong ước lượng",
    ),
    p(
      "Changes in local Greeks across a move",
      "Độ nhạy thay đổi khi các biến dịch chuyển",
    ),
    p("Higher-order spot effects", "Hiệu ứng giá bậc cao hơn"),
  ),
];

const vega = series((i) => {
  const derivative = 14 + 2 * i,
    points = 2 + (i % 4);
  return one(
    p(
      "Only volatility moves from " +
        (18 + i) +
        "% to " +
        (18 + i + points) +
        "%. Raw vega per 1.00 decimal volatility is " +
        derivative +
        ". What is the first-order premium change per share?",
      "Chỉ độ biến động đổi từ " +
        (18 + i) +
        "% lên " +
        (18 + i + points) +
        "%. Vega trên mỗi 1,00 biến động dạng thập phân là " +
        derivative +
        ". Giá quyền mỗi cổ phiếu thay đổi bậc nhất bao nhiêu?",
    ),
    digits((derivative * points) / 100),
    digits(derivative * points),
    digits((-derivative * points) / 100),
    digits((derivative * points) / 10000),
  );
});

const cdfPairs = [
  [0.719188, 0.677322],
  [0.708764, 0.66367],
  [0.699489, 0.651207],
  [0.691217, 0.639784],
  [0.683827, 0.629276],
  [0.677213, 0.619572],
  [0.671284, 0.610578],
  [0.665962, 0.602215],
  [0.661179, 0.594411],
  [0.656878, 0.587107],
] as const;
const formula = series((i) => {
  const s = 95 + 2 * i,
    k = s - 3;
  const d = 0.97,
    [n1, n2] = cdfPairs[i]!;
  const c = s * n1 - k * d * n2;
  const call = p("Call model price", "Giá quyền mua theo mô hình");
  const put = p("Parity put price", "Giá quyền bán theo ngang giá");
  return both(
    p(
      "Formula drill with supplied intermediates: S=" +
        s +
        ", K=" +
        k +
        ", discount factor " +
        digits(d, 2)[0] +
        ", N(d1)=" +
        digits(n1, 6)[0] +
        ", N(d2)=" +
        digits(n2, 6)[0] +
        ". For the matched non-dividend European claims, choose the call and parity put.",
      "Luyện công thức với số trung gian cho sẵn: S=" +
        s +
        ", K=" +
        k +
        ", hệ số chiết khấu " +
        digits(d, 2)[1] +
        ", N(d1)=" +
        digits(n1, 6)[1] +
        ", N(d2)=" +
        digits(n2, 6)[1] +
        ". Với cặp quyền châu Âu không cổ tức, chọn giá quyền mua và quyền bán theo ngang giá.",
    ),
    tag(call, c),
    tag(put, c - s + k * d),
    tag(call, s * n2 - k * d * n1),
    tag(put, c - s + k),
  );
});

const hedge = series((i) => {
  const contracts = 3 + i,
    units = 50,
    initial = 70 - 2 * i,
    next = initial + 10;
  const first = p("Initial shares to buy", "Cổ phiếu cần mua ban đầu");
  const trade = p("Extra shares to buy", "Cổ phiếu cần mua thêm");
  return both(
    p(
      "A desk writes " +
        contracts +
        " contracts of " +
        units +
        " shares each. Each underlying unit has a call delta of " +
        digits(initial / 100, 2)[0] +
        " initially and " +
        digits(next / 100, 2)[0] +
        " after the shock. Select the initial shares and the additional share trade to restore delta neutrality.",
      "Bàn giao dịch bán " +
        contracts +
        " hợp đồng, mỗi hợp đồng " +
        units +
        " cổ phiếu. Delta quyền mua mỗi đơn vị là " +
        digits(initial / 100, 2)[1] +
        " lúc đầu và " +
        digits(next / 100, 2)[1] +
        " sau cú sốc. Chọn lượng cổ phiếu mua ban đầu và lượng mua thêm để bù delta.",
    ),
    tag(first, (contracts * units * initial) / 100, 0),
    tag(trade, (contracts * units * (next - initial)) / 100, 0),
    tag(first, (-contracts * units * initial) / 100, 0),
    tag(trade, (contracts * units * next) / 100, 0),
  );
});

const shock = series((i) => {
  const ds = 2 + i,
    delta = 52 + i,
    gamma = 24 + i,
    v = 15 + i,
    dv = 2 + (i % 3),
    days = 4 + i,
    theta = -6 - i / 4;
  const full = 1.6 + 0.6 * i;
  const est =
    (delta / 100) * ds +
    ((gamma / 1000) * ds * ds) / 2 +
    (v * dv) / 100 +
    (theta * days) / 365;
  const estimate = p("Local price change", "Mức đổi giá ước lượng");
  const residual = p("Full change minus estimate", "Tính lại trừ ước lượng");
  return both(
    p(
      "Shock ledger: delta " +
        digits(delta / 100, 2)[0] +
        ", gamma " +
        digits(gamma / 1000, 3)[0] +
        ", raw vega " +
        v +
        ", annual calendar theta " +
        digits(theta, 2)[0] +
        ". Spot rises " +
        ds +
        ", volatility rises " +
        dv +
        " percentage points, " +
        days +
        " Actual/365 days pass. Full change " +
        digits(full, 4)[0] +
        ". Select the delta-gamma-vega-theta estimate and the residual.",
      "Bảng cú sốc: delta " +
        digits(delta / 100, 2)[1] +
        ", gamma " +
        digits(gamma / 1000, 3)[1] +
        ", vega gốc " +
        v +
        ", theta năm theo lịch " +
        digits(theta, 2)[1] +
        ". Giá tăng " +
        ds +
        ", biến động tăng " +
        dv +
        " điểm phần trăm, qua " +
        days +
        " ngày theo Actual/365. Tính lại giá cho mức đổi " +
        digits(full, 4)[1] +
        ". Chọn ước lượng đủ bốn độ nhạy và phần dư.",
    ),
    tag(estimate, est),
    tag(residual, full - est),
    tag(estimate, est - ((gamma / 1000) * ds * ds) / 2),
    tag(residual, est - full),
  );
});

const brackets = series((i) => {
  const start = 17 + i,
    base = 500 + 18 * i;
  const values = [base, base + 20, base + 45, base + 67];
  const bid = base + 10,
    ask = base + 58;
  const interval = (label: Text, a: number, b: number): Text =>
    p(label[0] + ": " + a + "–" + b + "%", label[1] + ": " + a + "–" + b + "%");
  const lo = p("Bid IV bracket", "Khoảng hàm ý phía giá bạn bán");
  const hi = p("Ask IV bracket", "Khoảng hàm ý phía giá bạn mua");
  return both(
    p(
      "IV bracket check: volatility trials " +
        [start, start + 1, start + 2, start + 3].join(", ") +
        "% give increasing model call prices " +
        values.map((v) => digits(v / 100, 2)[0]).join(", ") +
        ". Bid " +
        digits(bid / 100, 2)[0] +
        ", ask " +
        digits(ask / 100, 2)[0] +
        ". Select separately the adjacent bid-IV and ask-IV brackets.",
      "Tìm khoảng hàm ý: thử các mức " +
        [start, start + 1, start + 2, start + 3].join("; ") +
        "% cho giá quyền mua tăng dần " +
        values.map((v) => digits(v / 100, 2)[1]).join("; ") +
        ". Giá bạn bán " +
        digits(bid / 100, 2)[1] +
        ", giá bạn mua " +
        digits(ask / 100, 2)[1] +
        ". Chọn riêng khoảng giữa hai mức thử liền nhau cho mỗi phía.",
    ),
    interval(lo, start, start + 1),
    interval(hi, start + 2, start + 3),
    interval(lo, start + 1, start + 2),
    interval(hi, start + 1, start + 2),
  );
});

const match: Pair[] = [
  [
    p("Normal cumulative probability", "Xác suất chuẩn tích lũy"),
    p(
      "Use it in the BSM European pricing formula",
      "Dùng trong công thức giá châu Âu BSM",
    ),
  ],
  [
    p("Delta of an option", "Delta của quyền chọn"),
    p("First-order sensitivity to spot", "Độ nhạy bậc nhất theo giá cơ sở"),
  ],
  [
    p("Gamma", "Gamma"),
    p(
      "Local change in delta per unit of spot",
      "Mức đổi delta cục bộ khi giá đổi một đơn vị",
    ),
  ],
  [
    p("Vega per point", "Vega theo mỗi điểm"),
    p(
      "Raw volatility derivative divided by 100",
      "Đạo hàm theo biến động chia 100",
    ),
  ],
  [
    p("Calendar-time theta", "Theta theo thời gian lịch"),
    p(
      "Sensitivity as the calendar advances at fixed other inputs",
      "Độ nhạy khi thời gian trôi qua, giữ các đầu vào khác",
    ),
  ],
  [
    p("Implied volatility surface", "Bề mặt biến động hàm ý"),
    p(
      "Model-inverted volatilities across strikes and expiries",
      "Các độ biến động giải từ giá theo nhiều giá thực hiện và kỳ hạn",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A discounted call is shown below the zero-volatility lower bound",
      "Giá quyền mua nằm dưới cận biến động bằng không",
    ),
    p(
      "Verify matched quote and inputs before solving for IV",
      "Kiểm tra báo giá và đầu vào khớp nhau trước khi giải hàm ý",
    ),
  ],
  [
    p(
      "A vega quoted per point is multiplied by 0.02 for a two-point shock",
      "Nhân vega theo mỗi điểm với 0,02 khi biến động tăng hai điểm",
    ),
    p(
      "Use two points for that quote convention",
      "Dùng hai điểm theo quy ước báo vega đó",
    ),
  ],
  [
    p(
      "Annual calendar theta is multiplied by −5 for five days elapsed",
      "Nhân theta năm theo lịch với −5 khi qua năm ngày",
    ),
    p(
      "Use +5/365 with an Actual/365 convention",
      "Dùng +5/365 theo Actual/365",
    ),
  ],
  [
    p(
      "A writer's hedge takes the same sign as the signed net negative call delta",
      "Vế phòng hộ của bên bán quyền mua lấy cùng dấu với delta ròng âm",
    ),
    p(
      "Take the opposite side of signed position delta",
      "Lấy dấu đối diện delta có dấu của vị thế",
    ),
  ],
  [
    p(
      "A large shock is explained with delta alone",
      "Giải thích cú sốc lớn chỉ bằng delta",
    ),
    p(
      "Reprice fully and compare with an expanded local estimate",
      "Tính lại giá và đối chiếu với ước lượng cục bộ mở rộng",
    ),
  ],
  [
    p(
      "One mid implied volatility is reported with no timestamp or side information",
      "Báo một mức biến động hàm ý ở giá giữa, không ghi thời điểm hay phía giá",
    ),
    p(
      "Record the contemporaneous sides and translate the bid–ask range",
      "Ghi hai phía cùng thời điểm rồi suy khoảng từ giá mua bán",
    ),
  ],
];

export function derivativeBsmReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "bsm-principles", cases: concepts },
          { key: "vega-scale", cases: vega },
        ],
        medium: [
          { key: "pricing-formula", cases: formula },
          { key: "share-hedge", cases: hedge },
        ],
        hard: [
          { key: "shock-residual", cases: shock },
          { key: "quote-iv-brackets", cases: brackets },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
