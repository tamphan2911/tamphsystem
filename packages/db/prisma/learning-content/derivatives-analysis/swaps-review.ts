import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import { derivativeSwapsId as id } from "./textbook";

const series = <T>(fn: (i: number) => T) =>
  Array.from({ length: 10 }, (_, i) => fn(i));
const f = (amount: number, digits = 2): Text =>
  p(amount.toFixed(digits), amount.toFixed(digits).replace(".", ","));
const tagged = (title: Text, value: number, digits = 2): Text => {
  const [en, vi] = f(value, digits);
  return p(title[0] + ": " + en, title[1] + ": " + vi);
};

const concepts = [
  one(
    p(
      "What normally moves in a standard single-currency interest-rate swap?",
      "Trong hoán đổi lãi suất một đồng tiền chuẩn, thường trao đổi khoản nào?",
    ),
    p(
      "Interest flows computed from notional",
      "Dòng tiền lãi tính từ số danh nghĩa",
    ),
    p("The entire principal every payment day", "Toàn bộ gốc vào mỗi ngày trả"),
    p("Shares in a borrower", "Cổ phiếu của bên vay"),
    p(
      "Two currencies' principals by design",
      "Hai số gốc khác đồng tiền theo thiết kế",
    ),
  ),
  one(
    p(
      "Which cash does a fixed payer receive in a plain fixed-for-floating swap?",
      "Bên trả cố định nhận khoản nào trong hoán đổi cố định lấy thả nổi?",
    ),
    p("Floating interest", "Lãi thả nổi"),
    p("Its own fixed payment", "Chính tiền lãi cố định phải chi"),
    p("The loan principal automatically", "Tự động nhận gốc khoản vay"),
    p("A fixed insurance premium", "Phí bảo hiểm cố định"),
  ),
  one(
    p(
      "When is a plain compounded overnight rate observed in arrears fully known?",
      "Khi nào biết đủ lãi ghép qua đêm quan sát trong kỳ?",
    ),
    p(
      "When all required observations are available",
      "Khi có đủ các số quan sát theo hợp đồng",
    ),
    p("Before the contract is signed", "Trước khi ký hợp đồng"),
    p(
      "At the previous coupon date in every contract",
      "Luôn biết vào ngày trả lãi kỳ trước",
    ),
    p(
      "As soon as one forward quote is visible",
      "Ngay khi có một báo giá kỳ hạn",
    ),
  ),
  one(
    p(
      "What rate is used for a term coupon whose reset is already observed and still unpaid?",
      "Khoản lãi kỳ hạn đã chốt nhưng chưa trả dùng lãi suất nào?",
    ),
    p("The binding observed fixing", "Mức đã chốt theo hợp đồng"),
    p("The newest forecast for that tenor", "Dự báo mới nhất của kỳ hạn đó"),
    p(
      "The old swap's fixed rate on both legs",
      "Lãi cố định hợp đồng cũ cho cả hai vế",
    ),
    p("A new dealer par quote", "Báo giá ngang giá mới"),
  ),
  one(
    p(
      "What distinguishes an FX swap from a fixed-for-fixed currency swap with coupons?",
      "Điểm phân biệt hoán đổi ngoại hối với hoán đổi tiền tệ cố định hai vế có coupon là gì?",
    ),
    p(
      "The FX swap generally reverses a near exchange on a far date without separate interim interest coupons",
      "Hoán đổi ngoại hối thường đổi ở ngày gần rồi đảo chiều ở ngày xa, không trả lãi riêng giữa kỳ",
    ),
    p(
      "The FX swap has no exchange at all",
      "Hoán đổi ngoại hối không có lượt đổi tiền",
    ),
    p(
      "Only the FX swap ever uses two currencies",
      "Chỉ hoán đổi ngoại hối mới dùng hai đồng tiền",
    ),
    p(
      "They are identical whenever their notionals match",
      "Hai hợp đồng giống nhau nếu số danh nghĩa khớp",
    ),
  ),
  one(
    p(
      "A swap's model value is positive. Which conclusion follows about a cash payment due this morning?",
      "Giá trị mô hình của hoán đổi dương. Có thể kết luận gì về khoản phải trả sáng nay?",
    ),
    p(
      "Check available, timely cash independently",
      "Phải kiểm tra riêng tiền có sẵn và về đúng hạn",
    ),
    p(
      "The mark will credit to the bank automatically",
      "Giá trị sẽ tự vào tài khoản ngân hàng",
    ),
    p("The payment is automatically waived", "Khoản trả tự được miễn"),
    p(
      "All future receipts are available now",
      "Mọi khoản thu sau này đều dùng được ngay",
    ),
  ),
  one(
    p(
      "What does a discount factor apply to in a swap valuation?",
      "Trong định giá hoán đổi, hệ số chiết khấu áp vào đại lượng nào?",
    ),
    p(
      "An unpaid cash flow at its payment date",
      "Dòng tiền chưa trả theo đúng ngày thanh toán",
    ),
    p(
      "Only the fixing observation, regardless of payment",
      "Chỉ ngày quan sát lãi, bất kể ngày trả",
    ),
    p(
      "Every flow at the initial inception date",
      "Mọi dòng tiền theo ngày ký ban đầu",
    ),
    p("Only the already settled coupons", "Chỉ các khoản lãi đã trả"),
  ),
  one(
    p(
      "For a loan and a perfectly matched receive-floating swap, what remains of the original interest terms?",
      "Khoản vay và vế nhận thả nổi khớp hoàn toàn. Phần nào của lãi vay gốc còn lại?",
    ),
    p("The loan spread over the index", "Biên độ lãi vay trên chỉ số"),
    p("Only the floating index", "Chỉ còn chỉ số thả nổi"),
    p("No loan interest or spread at all", "Không còn tiền lãi hay biên độ"),
    p(
      "The swap's notional replaces the actual debt",
      "Số danh nghĩa hoán đổi thay thế luôn khoản nợ",
    ),
  ),
  one(
    p(
      "How do you show the obligations of a USD/VND swap in the settlement ledger?",
      "Ghi nghĩa vụ hoán đổi USD/VND trong sổ thanh toán ra sao?",
    ),
    p("Separate currencies and deadlines", "Tách theo đồng tiền và giờ chót"),
    p(
      "Convert both at spot and assume net settlement",
      "Quy cả hai theo giao ngay rồi mặc định trả ròng",
    ),
    p(
      "Remove final principals because they use notional labels",
      "Bỏ gốc cuối vì được gọi là số danh nghĩa",
    ),
    p("Record only a risk-neutral forecast", "Chỉ ghi dự báo trung lập rủi ro"),
  ),
  one(
    p(
      "What is the fair par rate for a swap schedule?",
      "Lãi suất cố định ngang giá của một lịch hoán đổi là gì?",
    ),
    p(
      "The fixed rate that equals the two leg PVs under the specified assumptions",
      "Lãi cố định làm hai vế có hiện giá bằng nhau theo giả định đã nêu",
    ),
    p(
      "Whatever fixed rate an existing borrower signed",
      "Bất kỳ mức cố định nào người vay cũ đã ký",
    ),
    p(
      "The floating rate for the nearest coupon",
      "Lãi thả nổi của kỳ gần nhất",
    ),
    p(
      "The mean of all observed coupon percentages regardless of dates",
      "Trung bình các lãi đã thấy, bỏ qua ngày trả",
    ),
  ),
];

const periods = series((i) => {
  const m = 80 + 4 * i,
    k = 5 + i / 10,
    l = 4 + i / 5;
  const [ke, kv] = f(k, 1),
    [le, lv] = f(l, 1);
  const net = (m * 0.25 * (l - k)) / 100;
  return one(
    p(
      "A fixed payer has notional " +
        m +
        " billion VND, accrual 0.25, fixed " +
        ke +
        "% and floating " +
        le +
        "%. What is the net receipt in million VND?",
      "Bên trả cố định có danh nghĩa " +
        m +
        " tỷ đồng, phần năm 0,25, lãi cố định " +
        kv +
        "% và lãi thả nổi " +
        lv +
        "%. Thu ròng bao nhiêu triệu đồng?",
    ),
    f(1000 * net),
    f(-1000 * net),
    f(2000 * net),
    f(4000 * net),
  );
});

const fees = series((i) => {
  const k = 50 + 3 * i,
    margin = 20 + i,
    l = 41 + i;
  const fixed = k / 10,
    spread = margin / 10,
    floating = l / 10;
  const [ke, kv] = f(fixed, 1),
    [se, sv] = f(spread, 1),
    [le, lv] = f(floating, 1);
  const total = p("Combined outflow (million VND)", "Tổng chi (triệu đồng)");
  const annual = p("Annualized cost (%)", "Lãi năm (%)");
  return both(
    p(
      "A matched 100bn VND loan pays index " +
        le +
        "% plus " +
        se +
        " percentage points; the swap receives the same index and pays " +
        ke +
        "% fixed. Accrual 0.25. Select the combined quarterly outflow and the annualized borrowing rate.",
      "Khoản vay 100 tỷ đồng trả chỉ số " +
        lv +
        "% cộng " +
        sv +
        " điểm phần trăm. Hoán đổi nhận đúng chỉ số và trả " +
        kv +
        "% cố định. Phần năm 0,25. Chọn tổng tiền chi trong quý và lãi vay quy năm.",
    ),
    tagged(total, 250 * (fixed + spread)),
    tagged(annual, fixed + spread),
    tagged(total, 250 * (floating + spread)),
    tagged(annual, fixed),
  );
});

const mark = series((i) => {
  const k = 55 + i / 2,
    first = 50 + (3 * i) / 10,
    second = 65 + i / 2;
  const [ke, kv] = f(k / 10),
    [ae, av] = f(first / 10),
    [be, bv] = f(second / 10);
  const par = p("Matching par rate (%)", "Lãi ngang giá cùng lịch (%)");
  const value = p(
    "Old payer value (million VND)",
    "Giá trị bên trả cố định cũ (triệu đồng)",
  );
  const weighted = (0.99 * first + 0.95 * second) / 1.94 / 10;
  const pv = 50 * (0.99 * (first - k) + 0.95 * (second - k));
  return both(
    p(
      "A 100bn VND fixed payer at " +
        ke +
        "% has two semiannual coupons (α=0.50). Floating " +
        ae +
        "% is locked for the first date, " +
        be +
        "% projected for the second. Discount factors are 0.99 and 0.95. Select the par rate for that exact schedule and the old payer value.",
      "Hoán đổi 100 tỷ đồng trả cố định " +
        kv +
        "%, còn hai kỳ nửa năm (α=0,50). Lãi thả nổi kỳ đầu đã chốt " +
        av +
        "%, kỳ sau dự tính " +
        bv +
        "%. Hệ số 0,99 và 0,95. Chọn lãi ngang giá cho đúng lịch và giá trị bên trả cố định cũ.",
    ),
    tagged(par, weighted, 4),
    tagged(value, pv),
    tagged(par, (first + second) / 20, 4),
    tagged(value, -pv),
  );
});

const shock = series((i) => {
  const k = 60 + i / 2,
    l = 51 + i / 3,
    after = 77 + i / 2,
    first = Number((l / 10).toFixed(2));
  const [ke, kv] = f(k / 10),
    [le, lv] = f(first),
    [ge, gv] = f(after / 10);
  const next = p(
    "Next swap cash (million VND)",
    "Tiền hoán đổi kỳ tới (triệu đồng)",
  );
  const now = p(
    "Old payer mark (million VND)",
    "Giá trị bên trả cố định cũ (triệu đồng)",
  );
  const cash = 125 * (first - k / 10);
  const future = (125 * (after - k)) / 10;
  return both(
    p(
      "A 50bn VND fixed payer at " +
        ke +
        "% has two unpaid quarterly coupons, α=0.25 each. The first rate is contractually locked at " +
        le +
        "%. After a shock the second projected rate is " +
        ge +
        "% and the discount factors are 0.98 and 0.95. Select the next signed swap cash and the current mark.",
      "Bên trả cố định " +
        kv +
        "% trên 50 tỷ đồng còn hai kỳ quý chưa trả, α=0,25 mỗi kỳ. Lãi kỳ đầu đã chốt " +
        lv +
        "%. Sau cú sốc, lãi kỳ sau dự tính " +
        gv +
        "%, hệ số chiết khấu 0,98 và 0,95. Chọn tiền ròng có dấu kỳ đầu và giá trị hôm nay.",
    ),
    tagged(next, cash),
    tagged(now, 0.98 * cash + 0.95 * future),
    tagged(next, future),
    tagged(now, cash + future),
  );
});

const currency = series((i) => {
  const u = 200 + 30 * i,
    d = u * 25,
    spot = 25_400 + 80 * i;
  const incoming = u * 1.02;
  const outgoing = d * 1.035;
  const usd = p(
    "Final USD receipt (thousand USD)",
    "Thu USD kỳ cuối (nghìn USD)",
  );
  const vnd = p("Mark (million VND)", "Giá trị ròng (triệu đồng)");
  return both(
    p(
      "One half-year remains in a fixed-for-fixed swap. Receive " +
        u +
        " thousand USD principal plus 4% annual interest and pay " +
        d +
        " million VND principal plus 7% annual interest. Each fraction is 0.50. USD factor 0.98, VND factor 0.96; spot " +
        spot +
        " VND/USD. Select final USD cash and value today to the USD receiver.",
      "Hoán đổi cố định hai vế còn nửa năm. Nhận gốc " +
        u +
        " nghìn USD và lãi năm 4%, trả gốc " +
        d +
        " triệu đồng và lãi năm 7%. Mỗi vế dùng phần năm 0,50. Hệ số USD 0,98, VND 0,96; giao ngay " +
        spot +
        " đồng/USD. Chọn USD thu kỳ cuối và giá trị hôm nay cho bên nhận USD.",
    ),
    tagged(usd, incoming),
    tagged(vnd, (incoming * 0.98 * spot) / 1000 - outgoing * 0.96),
    tagged(usd, incoming - u),
    tagged(vnd, (incoming * spot) / 1000 - outgoing),
  );
});

const match: Pair[] = [
  [
    p(
      "Notional on a standard one-currency swap",
      "Số danh nghĩa hoán đổi lãi suất một đồng",
    ),
    p(
      "Scales interest; not itself a principal cash transfer",
      "Dùng tính lãi, không tự phát sinh lệnh chuyển gốc",
    ),
  ],
  [
    p("Accrual fraction for a coupon", "Phần năm áp cho một khoản lãi"),
    p(
      "Maps the annual rate into interest for the contract period",
      "Quy lãi suất năm thành tiền lãi kỳ hợp đồng",
    ),
  ],
  [
    p("Observed and unpaid reset", "Lãi đã chốt nhưng chưa trả"),
    p(
      "Retain its cash amount as a liability or receipt in PV",
      "Giữ khoản tiền có dấu trong phép tính hiện giá",
    ),
  ],
  [
    p("Annuity factor A", "Hệ số hiện giá vế cố định A"),
    p(
      "Sum dates' discount factors weighted by fixed accrual fractions",
      "Cộng hệ số chiết khấu từng ngày nhân phần năm của vế cố định",
    ),
  ],
  [
    p(
      "Exchange of both principals at maturity",
      "Đổi lại hai khoản gốc vào ngày cuối",
    ),
    p(
      "Include in the future currency-specific settlement amounts",
      "Ghi trong số tiền tương lai của từng đồng",
    ),
  ],
  [
    p("Collateral call", "Yêu cầu nộp tài sản bảo đảm"),
    p(
      "Test separate timely funding even if expected hedge P&L is favorable",
      "Kiểm tra nguồn nộp đúng hạn dù lãi lỗ phòng hộ dự tính thuận lợi",
    ),
  ],
];
const diagnose: Pair[] = [
  [
    p(
      "A forecast overwrites a binding term reset",
      "Lấy dự tính mới thay lãi kỳ hạn đã chốt",
    ),
    p(
      "Restore the actual fixing and update only relevant remaining projections and discounting",
      "Đưa lãi đã chốt về đúng mức; chỉ cập nhật dự tính và chiết khấu liên quan",
    ),
  ],
  [
    p(
      "A loan references term SOFR but the swap compounds during the period",
      "Khoản vay dùng SOFR kỳ hạn, hoán đổi ghép SOFR trong kỳ",
    ),
    p(
      "Test observation-basis risk instead of assuming exact interest cancellation",
      "Thử rủi ro lệch cách quan sát thay vì coi lãi bù đúng",
    ),
  ],
  [
    p(
      "An old swap is valued at a screen quote with a different first date",
      "Định giá hợp đồng cũ bằng báo giá có ngày đầu khác",
    ),
    p(
      "Align remaining accruals, payment dates and reset status before comparison",
      "Khớp phần năm, ngày trả và trạng thái chốt lãi trước khi so",
    ),
  ],
  [
    p(
      "The mark includes the already settled initial currency exchange",
      "Hiện giá còn cộng lượt đổi ngoại tệ đầu đã xong",
    ),
    p(
      "Remove settled flows; retain final principal reversals still due",
      "Bỏ khoản đã thanh toán; giữ lượt đổi lại gốc cuối chưa trả",
    ),
  ],
  [
    p(
      "The USD receipt is after the VND payment cutoff",
      "USD về sau hạn trả VND",
    ),
    p(
      "Verify a separate timely source or a different settlement arrangement",
      "Xác nhận nguồn khác về kịp hoặc sửa cách thanh toán",
    ),
  ],
  [
    p(
      "A principal-amortizing loan leaves swap notional unchanged",
      "Khoản vay trả dần gốc nhưng số danh nghĩa hoán đổi giữ nguyên",
    ),
    p(
      "Compare the remaining amount on every date to find excess or missing coverage",
      "So số dư từng ngày để phát hiện phần phòng hộ thừa hoặc thiếu",
    ),
  ],
];

export function derivativeSwapsReview() {
  return composeAssessment(
    id + "-review",
    [
      analyticsPool(id, {
        easy: [
          { key: "swap-concepts", cases: concepts },
          { key: "signed-coupon", cases: periods },
        ],
        medium: [
          { key: "loan-and-swap", cases: fees },
          { key: "matching-par-and-mark", cases: mark },
        ],
        hard: [
          { key: "locked-reset-shock", cases: shock },
          { key: "currency-principal-and-mark", cases: currency },
        ],
        match,
        diagnose,
      }),
    ],
    "SECTION_REVIEW",
  );
}
