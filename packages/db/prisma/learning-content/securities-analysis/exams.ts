import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Choice,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import {
  securitiesAnalysisId,
  securityBondPricingId,
  securityBondRiskId,
  securityCashFlowsId,
  securityClaimsId,
  securityComparativesId,
  securityDividendsId,
  securityIssuerId,
  securityValuationId,
} from "./textbook";

export type SecuritiesExamKind = "MIDTERM" | "FINAL";
export const securitiesExamId = (kind: SecuritiesExamKind) =>
  `${securitiesAnalysisId}-${kind.toLowerCase()}`;
export const securitiesFinalScope = [
  securityClaimsId,
  securityIssuerId,
  securityValuationId,
  securityDividendsId,
  securityCashFlowsId,
  securityComparativesId,
  securityBondPricingId,
  securityBondRiskId,
];
export const securitiesMidtermScope = securitiesFinalScope.slice(0, 6);

const num = (value: number, digits = 2) =>
  p(value.toFixed(digits), value.toFixed(digits).replace(".", ","));
const pct = (value: number): Text => {
  const [en, vi] = num(100 * value);
  return p(`${en}%`, `${vi}%`);
};
const data = (en: string, vi: string, result: Text): Pair => [
  p(en, vi),
  result,
];
const times = (value: number): Text => [
  num(value)[0] + "×",
  num(value)[1] + " lần",
];
const label = (what: Text, value: Text) =>
  p(`${what[0]}: ${value[0]}`, `${what[1]}: ${value[1]}`);
const pv = (amount: number, rate: number, date = 1) =>
  amount / (1 + rate) ** date;

export function securitiesExamPools(kind: SecuritiesExamKind) {
  const offset = kind === "FINAL" ? 20 : 0;
  const series = <T>(count: number, fn: (n: number) => T) =>
    Array.from({ length: count }, (_, i) => fn(1 + i + offset));
  const pool = (
    id: string,
    easy: (n: number) => Choice,
    match: (n: number) => Pair,
    hard: (n: number) => Choice,
    diagnose: (n: number) => Pair,
  ) =>
    analyticsPool(id, {
      easy: [{ key: "interpret", cases: series(10, easy) }],
      medium: [],
      hard: [{ key: "apply", cases: series(10, hard) }],
      match: series(5, match),
      diagnose: series(5, diagnose),
    });

  const claims = pool(
    securityClaimsId,
    (n) =>
      one(
        p(
          `A company sells ${100 + n} newly issued shares directly to subscribers. No existing investor sells. Who receives the subscription proceeds?`,
          `Công ty phát hành ${100 + n} cổ phiếu mới và bán trực tiếp cho người đăng ký mua. Không cổ đông cũ nào bán. Ai nhận tiền bán số cổ phiếu mới?`,
        ),
        p(
          "The company, in a primary-market transaction",
          "Công ty, trên thị trường sơ cấp",
        ),
        p(
          "Existing shareholders, in a secondary trade",
          "Cổ đông hiện tại, qua giao dịch thứ cấp",
        ),
        p(
          "The last shareholder registered before the issue",
          "Cổ đông đứng tên gần nhất trước đợt phát hành",
        ),
        p(
          "All creditors in proportion to their claims",
          "Các chủ nợ, theo tỷ lệ dư nợ",
        ),
      ),
    (n) =>
      data(
        `Liquidation proceeds ${100 + n}; senior debt 90; preferred preference 40; common ranks last`,
        `Tiền thanh lý ${100 + n}; nợ ưu tiên 90; cổ phần ưu đãi được nhận tối đa 40 trước cổ phần thường`,
        label(
          p("Preferred recovery", "Phần cổ phần ưu đãi nhận"),
          num(10 + n, 0),
        ),
      ),
    (n) => {
      const left = 10 + n;
      return both(
        p(
          `An investor submits a buy limit order for ${100 + n} shares at 25 thousand VND. Only 90 shares are offered there; all others are offered above 25. Which two facts apply?`,
          `Nhà đầu tư đặt lệnh giới hạn mua ${100 + n} cổ phiếu ở mức 25 nghìn đồng. Chỉ có 90 cổ phiếu chào bán tại mức này, các lệnh còn lại đều giá cao hơn. Hai nhận định nào đúng?`,
        ),
        p(
          `At least ${left} shares cannot be filled immediately at the limit or better`,
          `Ít nhất ${left} cổ phiếu chưa thể khớp ngay ở giá giới hạn hoặc thấp hơn`,
        ),
        p(
          "The instruction sets a maximum, not a promise of a full fill",
          "Lệnh đặt mức giá mua tối đa, không bảo đảm khớp đủ",
        ),
        p(
          "The order automatically pays any higher ask",
          "Lệnh tự động chấp nhận giá chào bán cao hơn",
        ),
        p(
          "The quoted ask guarantees enough listed shares to fill the order",
          "Giá chào bán bảo đảm có đủ số cổ phiếu để khớp lệnh",
        ),
      );
    },
    (n) =>
      data(
        `Class B has ${1 + n} votes per share versus one vote for each Class A share. Both have the same dividend per share.`,
        `Mỗi cổ phiếu loại B có ${1 + n} phiếu biểu quyết, loại A có một phiếu. Cổ tức mỗi cổ phiếu bằng nhau.`,
        label(
          p("Class B votes from 10 shares", "Số phiếu từ 10 cổ phiếu loại B"),
          num(10 * (1 + n), 0),
        ),
      ),
  );

  const issuer = pool(
    securityIssuerId,
    (n) =>
      one(
        p(
          `An investment memo must use only information public by ${n} April. A year-end report is first published on ${n + 1} April. Which treatment is valid?`,
          `Báo cáo phân tích chỉ được dùng thông tin đã công bố đến hết ngày ${n}/4. Báo cáo năm được công bố lần đầu ngày ${n + 1}/4. Nên xử lý thế nào?`,
        ),
        p(
          "Exclude it from the original analysis; note it as a later update",
          "Không dùng trong phân tích tại ngày chốt; ghi riêng như thông tin cập nhật",
        ),
        p(
          "Include it because the fiscal year ended earlier",
          "Dùng vì năm tài chính đã kết thúc từ trước",
        ),
        p(
          "Use it if the revised estimate is closer to the next price",
          "Dùng nếu ước tính sửa lại gần giá giao dịch sau đó hơn",
        ),
        p(
          "Move its publication date back to year-end",
          "Xem như tài liệu được công bố vào ngày kết thúc năm",
        ),
      ),
    (n) =>
      data(
        `Recognized sales 200; reported operating profit ${25 + n}; included a verified nonrecurring gain of 5`,
        `Doanh thu ghi nhận 200; lợi nhuận hoạt động báo cáo ${25 + n}; có khoản lãi 5 đã xác minh là không lặp lại`,
        label(
          p(
            "Adjusted operating margin",
            "Biên lợi nhuận hoạt động sau điều chỉnh",
          ),
          pct((20 + n) / 200),
        ),
      ),
    (n) =>
      both(
        p(
          `Reported operating profit is ${46 + n} million; a 6 million gain came from a one-off sale of idle land. Recurring rent rose 4 million. Which two choices fit a recurring earnings estimate?`,
          `Lợi nhuận hoạt động báo cáo ${46 + n} triệu đồng, gồm lãi 6 triệu do bán một khu đất không sử dụng. Chi phí thuê thường xuyên tăng 4 triệu. Hai cách xử lý nào phù hợp khi ước tính lợi nhuận có thể lặp lại?`,
        ),
        label(
          p(
            "Profit excluding the one-off gain, million VND",
            "Lợi nhuận sau khi loại khoản lãi một lần, triệu đồng",
          ),
          num(40 + n, 0),
        ),
        p(
          "Keep the rent increase unless there is evidence it will stop",
          "Giữ phần chi phí thuê tăng thêm nếu chưa có căn cứ cho thấy sẽ chấm dứt",
        ),
        p(
          "Add the disposal gain back a second time",
          "Cộng thêm khoản lãi bán đất một lần nữa",
        ),
        p(
          "Remove all higher costs even without support",
          "Loại mọi chi phí tăng thêm dù không có căn cứ",
        ),
      ),
    (n) =>
      data(
        `Prior sales ${520 + n * 52} over 52 weeks; current sales ${795 + n * 53} over 53 weeks`,
        `Doanh thu kỳ trước ${520 + n * 52} trong 52 tuần; kỳ này ${795 + n * 53} trong 53 tuần`,
        label(
          p(
            "Increase in average weekly sales",
            "Mức tăng doanh thu bình quân tuần",
          ),
          pct(5 / (10 + n)),
        ),
      ),
  );

  const value = pool(
    securityValuationId,
    (n) =>
      one(
        p(
          `A closing quote is ${40 + n} thousand VND per share. An analyst's cash-flow model gives ${48 + n}. What is the first number?`,
          `Giá đóng cửa là ${40 + n} nghìn đồng/cổ phiếu. Mô hình dòng tiền của chuyên viên cho kết quả ${48 + n}. Số thứ nhất là gì?`,
        ),
        p("An observed market price", "Giá quan sát được trên thị trường"),
        p(
          "The model's estimated intrinsic value",
          "Giá trị nội tại ước tính từ mô hình",
        ),
        p(
          "The firm's book value per share",
          "Giá trị sổ sách trên mỗi cổ phiếu",
        ),
        p(
          "The amount shareholders would receive in liquidation",
          "Số tiền cổ đông sẽ nhận khi thanh lý",
        ),
      ),
    (n) =>
      data(
        `Start at 100, sell at ${100 + n}, receive dividend 3; ignore costs`,
        `Mua giá 100, bán giá ${100 + n}, nhận cổ tức 3; bỏ qua chi phí`,
        label(
          p(
            "Realized holding-period return",
            "Tỷ suất sinh lời thực tế trong thời gian nắm giữ",
          ),
          pct((n + 3) / 100),
        ),
      ),
    (n) =>
      both(
        p(
          `A stock returns ${5 + n}% in year 1 and loses 10% in year 2. No withdrawals. Which two statements correctly describe the two-year result?`,
          `Cổ phiếu sinh lời ${5 + n}% năm thứ nhất và lỗ 10% năm thứ hai. Không rút tiền. Hai nhận định nào đúng về kết quả sau hai năm?`,
        ),
        label(
          p("Cumulative return", "Tỷ suất sinh lời tích lũy"),
          pct((1 + (5 + n) / 100) * 0.9 - 1),
        ),
        p(
          "The second-year return applies to the end-of-year-1 value",
          "Tỷ suất năm hai tính trên giá trị cuối năm một",
        ),
        label(
          p("Cumulative return", "Tỷ suất sinh lời tích lũy"),
          pct((n - 5) / 100),
        ),
        p(
          "The initial estimate of required return is the realized return",
          "Mức sinh lời yêu cầu ban đầu chính là mức thực tế",
        ),
      ),
    (n) =>
      data(
        `Risk-free return 4%; market premium 5%; beta ${num(0.6 + n / 20)[0]}`,
        `Lãi suất phi rủi ro 4%; phần bù rủi ro thị trường 5%; beta ${num(0.6 + n / 20)[1]}`,
        label(
          p("CAPM required return", "Tỷ suất sinh lời yêu cầu theo CAPM"),
          pct(0.04 + (0.6 + n / 20) * 0.05),
        ),
      ),
  );

  const dividends = pool(
    securityDividendsId,
    (n) =>
      one(
        p(
          `A regular dividend of ${200 + n} dong was just paid. A separate special dividend will not recur. With constant growth, what goes in the Gordon numerator?`,
          `Công ty vừa trả cổ tức thường kỳ ${200 + n} đồng. Một khoản cổ tức đặc biệt riêng sẽ không lặp lại. Nếu cổ tức tăng đều, tử số của mô hình Gordon dùng khoản nào?`,
        ),
        p(
          "Next period's expected regular dividend",
          "Cổ tức thường kỳ dự kiến của kỳ tới",
        ),
        p(
          "The last regular dividend without growth",
          "Cổ tức thường kỳ vừa trả, chưa nhân tăng trưởng",
        ),
        p(
          "The last regular plus special dividend, held fixed forever",
          "Tổng cổ tức thường và đặc biệt vừa trả, giữ nguyên mãi",
        ),
        p(
          "The quoted price minus the last dividend",
          "Giá đang giao dịch trừ cổ tức vừa trả",
        ),
      ),
    (n) =>
      data(
        `Next dividend ${100 + n}; required return 12%; constant growth 4%`,
        `Cổ tức kỳ tới ${100 + n}; tỷ suất yêu cầu 12%; tăng trưởng đều 4%`,
        label(
          p("Gordon value today", "Giá trị hiện tại theo Gordon"),
          num((100 + n) / 0.08),
        ),
      ),
    (n) =>
      both(
        p(
          `Expected dividends at the ends of years 1 and 2 are 5 and ${6 + n}; the value immediately after payment in year 2 is 80. Required return is 10%. Which two statements fit?`,
          `Cổ tức dự kiến cuối năm 1 và 2 là 5 và ${6 + n}; giá trị cổ phiếu ngay sau khi trả cổ tức năm 2 là 80. Tỷ suất yêu cầu 10%. Hai nhận định nào đúng?`,
        ),
        label(
          p("Value today", "Giá trị hiện tại"),
          num(pv(5, 0.1) + pv(86 + n, 0.1, 2)),
        ),
        p(
          "Both the second dividend and the sale amount are dated year 2",
          "Cổ tức thứ hai và giá bán đều thuộc cuối năm 2",
        ),
        label(
          p("Value today", "Giá trị hiện tại"),
          num(pv(5, 0.1) + pv(86 + n, 0.1)),
        ),
        p(
          "The second dividend must be dropped because the terminal quote is ex-dividend",
          "Phải bỏ cổ tức thứ hai vì giá bán không còn quyền nhận cổ tức",
        ),
      ),
    (n) =>
      data(
        `Price 100; fixed next dividend ${3 + n / 10}; required return 11%; use the constant-growth model`,
        `Giá 100; cố định cổ tức kỳ tới ở ${String(3 + n / 10).replace(".", ",")}; tỷ suất yêu cầu 11%; dùng mô hình tăng trưởng đều`,
        label(
          p("Implied perpetual growth", "Tốc độ tăng trưởng dài hạn hàm ý"),
          pct(0.11 - (3 + n / 10) / 100),
        ),
      ),
  );

  const cash = pool(
    securityCashFlowsId,
    (n) =>
      one(
        p(
          `An analyst forecasts ${150 + n} million VND of FCFF before any payments to debt or shareholders. Which rate is consistent with that cash flow?`,
          `Chuyên viên dự báo FCFF là ${150 + n} triệu đồng trước khi chi trả cho chủ nợ và cổ đông. Suất chiết khấu nào phù hợp?`,
        ),
        p(
          "WACC estimated using relevant financing weights",
          "WACC tính theo tỷ trọng vốn phù hợp",
        ),
        p(
          "The required return of common equity alone",
          "Chỉ dùng tỷ suất sinh lời yêu cầu của cổ phiếu thường",
        ),
        p("Last year's revenue growth", "Tốc độ tăng doanh thu năm trước"),
        p(
          "The coupon of a single bond regardless of funding mix",
          "Lãi suất coupon của một trái phiếu, không xét cơ cấu vốn",
        ),
      ),
    (n) =>
      data(
        `Operating value ${500 + n}; excluded cash 40; debt 160; no other claims`,
        `Giá trị hoạt động ${500 + n}; tiền ngoài mô hình 40; nợ 160; không có quyền đòi nào khác`,
        label(
          p("Common equity value", "Giá trị vốn cổ phần thường"),
          num(380 + n, 0),
        ),
      ),
    (n) =>
      both(
        p(
          `FCFF is ${115 + n}, after-tax interest 19, debt issued 27 and principal repaid 12; all in millions of VND. Which two statements are correct?`,
          `FCFF là ${115 + n}, lãi vay sau thuế 19, vay mới 27, trả gốc 12; tất cả tính bằng triệu đồng. Hai nhận định nào đúng?`,
        ),
        label(p("FCFE", "FCFE"), num(111 + n, 0)),
        p(
          "Add only net borrowing after deducting after-tax interest",
          "Sau khi trừ lãi vay sau thuế, chỉ cộng số vay ròng",
        ),
        label(p("FCFE", "FCFE"), num(123 + n, 0)),
        p(
          "Principal repayment increases the cash available to shareholders",
          "Trả nợ gốc làm tăng dòng tiền dành cho cổ đông",
        ),
      ),
    (n) =>
      data(
        `Stable growth ${num(3 + n / 10)[0]}%; incremental return is 10%; derive the operating reinvestment rate`,
        `Tăng trưởng ổn định ${num(3 + n / 10)[1]}%; tỷ suất sinh lời trên vốn đầu tư thêm 10%; tìm tỷ lệ tái đầu tư`,
        label(
          p(
            "Reinvestment as a share of after-tax operating profit",
            "Tỷ lệ tái đầu tư trên lợi nhuận hoạt động sau thuế",
          ),
          pct((0.03 + n / 1000) / 0.1),
        ),
      ),
  );

  const peer = pool(
    securityComparativesId,
    (n) =>
      one(
        p(
          `Reported EPS is ${9 + n}. A one-time gain inflated EPS by 3. Which denominator should be compared with peers' normalized P/E ratios, assuming the gain is the only adjustment?`,
          `EPS báo cáo là ${9 + n}. Một khoản lãi một lần làm EPS tăng thêm 3. So với P/E đã chuẩn hóa của các doanh nghiệp tương đồng, nên dùng mẫu số nào nếu chỉ có khoản cần điều chỉnh này?`,
        ),
        num(6 + n, 0),
        num(9 + n, 0),
        num(12 + n, 0),
        num(3, 0),
      ),
    (n) =>
      data(
        `Normalized EBITDA ${40 + n}; EV/EBITDA 8×; subtract net debt 100; no other adjustments`,
        `EBITDA chuẩn hóa ${40 + n}; EV/EBITDA 8 lần; trừ nợ ròng 100; không điều chỉnh thêm`,
        label(
          p("Implied common equity value", "Giá trị vốn cổ phần thường hàm ý"),
          num(8 * (40 + n) - 100, 0),
        ),
      ),
    (n) =>
      both(
        p(
          `Opening book equity is ${200 + 10 * n} million, closing equity ${230 + 10 * n}, net income 60, required equity return 10%. Which two statements fit a residual income estimate for this year?`,
          `Giá trị sổ sách vốn cổ phần đầu năm ${200 + 10 * n} triệu đồng, cuối năm ${230 + 10 * n}, lợi nhuận ròng 60, tỷ suất yêu cầu 10%. Hai nhận định nào đúng khi tính thu nhập thặng dư năm nay?`,
        ),
        label(
          p("Residual income, million VND", "Thu nhập thặng dư, triệu đồng"),
          num(40 - n, 0),
        ),
        p(
          "Apply the required return to opening book equity",
          "Tính chi phí vốn cổ phần trên giá trị sổ sách đầu năm",
        ),
        label(
          p("Residual income, million VND", "Thu nhập thặng dư, triệu đồng"),
          num(37 - n, 0),
        ),
        p(
          "Charge the return on closing equity after this year's profit",
          "Tính chi phí vốn theo vốn cuối năm, sau khi đã ghi nhận lợi nhuận năm nay",
        ),
      ),
    (n) =>
      data(
        `A private claim pays only ${110 + 11 * n} in exactly one year; the given required return is 10%`,
        `Khoản đầu tư tư nhân chỉ thu ${110 + 11 * n} sau đúng một năm; tỷ suất yêu cầu 10%`,
        label(
          p(
            "Present value using the given timing; no separate haircut",
            "Giá trị hiện tại theo thời điểm nhận tiền, không giảm thêm",
          ),
          num(100 + 10 * n, 0),
        ),
      ),
  );

  const bond = pool(
    securityBondPricingId,
    (n) =>
      one(
        p(
          `A bond trades at a clean price of ${76 + n} per 100. Accrued interest is 1.25 per 100. What is the price paid before fees?`,
          `Trái phiếu có giá sạch ${76 + n} trên mệnh giá 100. Lãi dồn tích là 1,25 trên mệnh giá 100. Giá thanh toán trước phí là bao nhiêu?`,
        ),
        num(77.25 + n),
        num(74.75 + n),
        num(76 + n),
        num(1.25),
      ),
    (n) =>
      data(
        `Coupon ${4 + n / 10} annually per 100 face; full settlement price 100`,
        `Coupon hằng năm ${String(4 + n / 10).replace(".", ",")} trên mệnh giá 100; giá thanh toán 100`,
        label(
          p("Current yield", "Lợi suất hiện hành"),
          pct((4 + n / 10) / 100),
        ),
      ),
    (n) =>
      both(
        p(
          `Buy on a coupon date. A two-year bond pays ${n - 16} per 100 after year 1 and ${n + 84} after year 2. Annual spot rates are 4% and 6%. Which two statements fit?`,
          `Mua đúng ngày trả lãi. Trái phiếu hai năm trả ${n - 16} trên mệnh giá 100 cuối năm 1 và ${n + 84} cuối năm 2. Lãi suất giao ngay của kỳ hạn một và hai năm lần lượt là 4% và 6%. Hai nhận định nào đúng?`,
        ),
        label(
          p("Price per 100", "Giá trên mệnh giá 100"),
          num(pv(n - 16, 0.04) + pv(n + 84, 0.06, 2)),
        ),
        p(
          "Match each cash flow to its own maturity's spot rate",
          "Chiết khấu từng khoản tiền theo lãi suất giao ngay đúng kỳ hạn",
        ),
        label(
          p("Price per 100", "Giá trên mệnh giá 100"),
          num(pv(n - 16, 0.06) + pv(n + 84, 0.06, 2)),
        ),
        p(
          "Discount all payments using the one-year spot rate",
          "Dùng lãi suất giao ngay một năm cho mọi khoản tiền",
        ),
      ),
    (n) =>
      data(
        `Two-year spot 6%; one-year spot ${num(3 + n / 10)[0]}%; effective annual rates`,
        `Lãi suất giao ngay hai năm 6%; một năm ${num(3 + n / 10)[1]}%; đều là lãi suất hiệu dụng năm`,
        label(
          p(
            "Implied forward from year 1 to year 2",
            "Lãi suất kỳ hạn hàm ý từ năm 1 đến năm 2",
          ),
          pct(1.06 ** 2 / (1.03 + n / 1000) - 1),
        ),
      ),
  );

  const credit = pool(
    securityBondRiskId,
    (n) =>
      one(
        p(
          `A bond is priced at 100 with modified duration ${num(2 + n / 20)[0]}. Its yield rises by 50 basis points. What is the duration-only approximate percentage change?`,
          `Trái phiếu có giá 100 và duration điều chỉnh ${num(2 + n / 20)[1]}. Lợi suất tăng 50 điểm cơ bản. Nếu chỉ dùng duration, giá thay đổi xấp xỉ bao nhiêu phần trăm?`,
        ),
        pct(-0.005 * (2 + n / 20)),
        pct(0.005 * (2 + n / 20)),
        pct(-0.05 * (2 + n / 20)),
        pct(-0.005),
      ),
    (n) =>
      data(
        `One-year default probability 4%; unsecured recovery 25% conditional on default; exposure ${100 + n * 10}`,
        `Xác suất vỡ nợ trong một năm 4%; thu hồi 25% nếu vỡ nợ; giá trị khoản phải thu ${100 + n * 10}`,
        label(
          p(
            "Simplified expected loss",
            "Tổn thất kỳ vọng theo công thức đơn giản",
          ),
          num(0.04 * 0.75 * (100 + n * 10)),
        ),
      ),
    (n) =>
      both(
        p(
          `Modified duration 4 and convexity 24. Yield rises by ${n * 5} basis points. First estimate holding cash flows fixed. Which two statements are correct?`,
          `Duration điều chỉnh là 4, độ lồi là 24. Lợi suất tăng ${n * 5} điểm cơ bản. Khi ước tính, giữ nguyên dòng tiền. Hai nhận định nào đúng?`,
        ),
        label(
          p(
            "Estimated price change with convexity",
            "Giá thay đổi ước tính khi tính cả độ lồi",
          ),
          pct(-4 * n * 0.0005 + 12 * (n * 0.0005) ** 2),
        ),
        p(
          "The positive convexity term offsets some of the linear price loss",
          "Số hạng độ lồi dương bù một phần mức giảm giá theo duration",
        ),
        label(
          p(
            "Estimated price change with convexity",
            "Giá thay đổi ước tính khi tính cả độ lồi",
          ),
          pct(-4 * n * 0.0005 - 12 * (n * 0.0005) ** 2),
        ),
        p(
          "The curvature adjustment is negative for every rise in yield",
          "Số hạng độ lồi luôn âm mỗi khi lợi suất tăng",
        ),
      ),
    (n) =>
      data(
        `Cash before debt service ${30 + n}; interest 12; principal 20; required minimum cash after payments ${10 + n * 2}`,
        `Tiền trước trả nợ ${30 + n}; lãi 12; gốc 20; số dư tối thiểu sau trả nợ ${10 + n * 2}`,
        label(
          p(
            "Extra funding to pay debt and meet the reserve",
            "Số tiền cần bổ sung để trả nợ và giữ dự trữ",
          ),
          num(12 + n, 0),
        ),
      ),
  );

  const pools = [claims, issuer, value, dividends, cash, peer, bond, credit];
  return kind === "MIDTERM" ? pools.slice(0, securitiesMidtermScope.length) : pools;
}

export function securitiesExam(kind: SecuritiesExamKind) {
  return composeAssessment(securitiesExamId(kind), securitiesExamPools(kind), kind);
}
