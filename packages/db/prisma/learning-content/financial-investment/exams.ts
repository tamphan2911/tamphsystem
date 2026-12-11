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
  financialInvestmentId,
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentGovernanceId,
  investmentPerformanceId,
  investmentPolicyId,
  investmentRebalancingId,
  investmentReturnsId,
} from "./textbook";

export type InvestmentExamKind = "MIDTERM" | "FINAL";
export const investmentExamId = (kind: InvestmentExamKind) =>
  `${financialInvestmentId}-${kind.toLowerCase()}`;
export const investmentFinalScope = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentBondCurrencyId,
  investmentRebalancingId,
  investmentPerformanceId,
  investmentGovernanceId,
];
export const investmentMidtermScope = investmentFinalScope.slice(0, 6);

const value = (n: number) => p(n.toFixed(2), n.toFixed(2).replace(".", ","));
const result = (name: Text, n: number): Text => {
  const [en, vi] = value(n);
  return p(`${name[0]}: ${en}`, `${name[1]}: ${vi}`);
};
const pair = (prompt: Text, answer: Text): Pair => [prompt, answer];
const amount = p("Amount (million VND)", "Số tiền (triệu đồng)");

export function investmentExam(kind: InvestmentExamKind) {
  const series = <T>(size: number, make: (n: number) => T) =>
    Array.from({ length: size }, (_, i) =>
      make(1 + i + (kind === "FINAL" ? 12 : 0)),
    );
  const pool = (
    id: string,
    single: (n: number) => Choice,
    match: (n: number) => Pair,
    applied: (n: number) => Choice,
    check: (n: number) => Pair,
  ) =>
    analyticsPool(id, {
      easy: [{ key: "interpret", cases: series(10, single) }],
      medium: [],
      hard: [{ key: "apply", cases: series(10, applied) }],
      match: series(5, match),
      diagnose: series(5, check),
    });
  const policy = pool(
    investmentPolicyId,
    (n) =>
      one(
        p(
          `Mandate: retain ${n + 20} million VND of free cash after paying 120. Only 130 is available before the deadline. What does a high forecast return change?`,
          `Nhiệm vụ yêu cầu giữ ${n + 20} triệu đồng tiền dùng được sau khi trả 120. Chỉ có 130 trước hạn. Dự báo tỷ suất cao làm thay đổi điều gì?`,
        ),
        p(
          "Nothing about the cash constraint; the proposal fails it",
          "Không thay đổi ràng buộc tiền; phương án không đạt",
        ),
        p("The reserve no longer matters", "Không còn cần dự phòng"),
        p(
          "The expected return counts as cash today",
          "Tỷ suất dự kiến được tính là tiền hôm nay",
        ),
        p("The benchmark pays the bill", "Danh mục chuẩn trả thay"),
      ),
    (n) =>
      pair(
        p(
          `At a starting NAV of 500, reserve ${n + 30} in cash. Find the minimum cash weight (%).`,
          `NAV đầu kỳ 500, giữ ${n + 30} tiền mặt. Tìm tỷ trọng tiền tối thiểu (%).`,
        ),
        value((n + 30) / 5),
      ),
    (n) => {
      const available = 176 + 2 * n;
      return both(
        p(
          `The portfolio has ${available} million VND usable before a 180 payout. It must keep 30 after payment. A separate 65 arrives later. Select the balance at cutoff and cash needed to satisfy both conditions.`,
          `Danh mục có ${available} triệu đồng dùng được trước khoản chi 180 và phải còn 30 sau khi chi. Khoản 65 chỉ về sau hạn. Chọn số dư lúc đến hạn và số tiền cần thêm để đáp ứng cả hai yêu cầu.`,
        ),
        result(p("Cash after payment", "Tiền sau khi trả"), available - 180),
        result(
          p("Further funding", "Nguồn cần thêm"),
          Math.max(0, 210 - available),
        ),
        result(
          p("Cash after payment", "Tiền sau khi trả"),
          available + 65 - 180,
        ),
        result(
          p("Further funding", "Nguồn cần thêm"),
          Math.max(0, 210 - available) + 65,
        ),
      );
    },
    (n) =>
      pair(
        p(
          `Cash ${150 + n}; payment 160 and reserve 20. Additional cash needed before cutoff.`,
          `Tiền ${150 + n}; trả 160, dự phòng 20. Số tiền cần thêm trước hạn.`,
        ),
        value(30 - n),
      ),
  );
  const returns = pool(
    investmentReturnsId,
    (n) =>
      one(
        p(
          `An account starts at 200, ends at ${220 + n}, and pays out an investment distribution of 10 at the end. No other flows. Which expression measures total holding-period return?`,
          `Tài khoản đầu kỳ 200, cuối kỳ ${220 + n}, trả khoản thu nhập đầu tư 10 ra ngoài ngay cuối kỳ. Không có dòng tiền khác. Công thức nào tính tỷ suất toàn phần?`,
        ),
        p(`(${230 + n} / 200) − 1`, `(${230 + n} / 200) − 1`),
        p(`(${220 + n} / 200) − 1`, `(${220 + n} / 200) − 1`),
        p(`(${210 + n} / 200) − 1`, `(${210 + n} / 200) − 1`),
        p(`200 / ${230 + n}`, `200 / ${230 + n}`),
      ),
    (n) =>
      pair(
        p(
          `Two years earn +${n + 4}% and 0%. Find the two-year cumulative return (%).`,
          `Hai năm lần lượt đạt +${n + 4}% và 0%. Tính tỷ suất lũy kế hai năm (%).`,
        ),
        value(n + 4),
      ),
    (n) => {
      const a = n + 7;
      const cum = (1 + a / 100) * 0.94 - 1;
      return both(
        p(
          `A no-flow account earns ${a}% in year one and −6% in year two. Cumulative inflation is 4%. Choose nominal and real cumulative returns in percentage points.`,
          `Tài khoản không có dòng tiền, năm đầu sinh lời ${a}%, năm sau −6%. Lạm phát lũy kế 4%. Chọn tỷ suất danh nghĩa và thực cho cả kỳ, biểu thị bằng điểm phần trăm.`,
        ),
        result(p("Nominal", "Danh nghĩa"), 100 * cum),
        result(p("Real", "Thực"), 100 * ((1 + cum) / 1.04 - 1)),
        result(p("Nominal", "Danh nghĩa"), a - 6),
        result(p("Real", "Thực"), a - 6 - 4),
      );
    },
    (n) =>
      pair(
        p(
          `Starting NAV 100; quoted ending NAV ${105 + n} excludes a payout of 2. Find total return (%).`,
          `NAV đầu kỳ 100; NAV cuối ${105 + n} chưa gồm khoản đã trả ra là 2. Tính tỷ suất toàn phần (%).`,
        ),
        value(n + 7),
      ),
  );
  const diversification = pool(
    investmentDiversificationId,
    (n) =>
      one(
        p(
          `Two sleeves each have ${n + 9}% volatility. If weights and individual volatilities stay fixed, which correlation offers the most diversification?`,
          `Hai nhóm đều có độ lệch chuẩn ${n + 9}%. Giữ tỷ trọng và độ lệch chuẩn riêng, hệ số tương quan nào giảm rủi ro nhờ đa dạng hóa nhiều nhất?`,
        ),
        p("−0.60", "−0,60"),
        p("0", "0"),
        p("+0.55", "+0,55"),
        p("+1", "+1"),
      ),
    (n) =>
      pair(
        p(
          `At 50/50, risky returns are ${n + 7}% and 3%. Find mean portfolio return (%).`,
          `Danh mục chia đều, tỷ suất kỳ vọng hai nhóm là ${n + 7}% và 3%. Tìm tỷ suất kỳ vọng danh mục (%).`,
        ),
        value((n + 10) / 2),
      ),
    (n) => {
      const vol = n + 10;
      return both(
        p(
          `Equal weights, both sleeves have ${vol}% volatility, initially zero correlation. Select initial portfolio volatility and volatility at correlation +1.`,
          `Hai nhóm có tỷ trọng bằng nhau, độ lệch chuẩn ${vol}%, ban đầu tương quan bằng 0. Chọn độ lệch chuẩn danh mục ban đầu và khi tương quan bằng +1.`,
        ),
        result(p("Initially", "Ban đầu"), vol / Math.sqrt(2)),
        result(p("At +1", "Khi bằng +1"), vol),
        result(p("Initially", "Ban đầu"), vol),
        result(p("At +1", "Khi bằng +1"), vol / 2),
      );
    },
    (n) => {
      const vol = n + 11;
      return pair(
        p(
          `Both sleeves have volatility ${vol}%, equal weights, correlation 0. Their weighted average volatility is not portfolio volatility. Find the latter (%).`,
          `Hai nhóm có độ lệch chuẩn ${vol}%, chia đều, tương quan bằng 0. Bình quân độ lệch chuẩn không phải độ lệch chuẩn danh mục. Tính độ lệch chuẩn danh mục (%).`,
        ),
        value(vol / Math.sqrt(2)),
      );
    },
  );
  const factors = pool(
    investmentFactorsId,
    (n) =>
      one(
        p(
          `A portfolio diversifies from ${n + 20} to ${n + 60} names but keeps its market beta at 1.2. Which risk has not been removed?`,
          `Danh mục tăng từ ${n + 20} lên ${n + 60} mã nhưng beta thị trường vẫn 1,2. Rủi ro nào chưa bị loại bỏ?`,
        ),
        p("Sensitivity to the market factor", "Độ nhạy với nhân tố thị trường"),
        p("The count of held names", "Số mã nắm giữ"),
        p("Only the price of the last named stock", "Chỉ giá của mã cuối"),
        p("All cash holdings", "Toàn bộ tiền mặt"),
      ),
    (n) =>
      pair(
        p(
          `Portfolio earns ${n + 5}%; matched benchmark earns 4%. Find active return (points).`,
          `Danh mục đạt ${n + 5}%; chuẩn cùng cơ sở đạt 4%. Tính chênh lệch so với chuẩn (điểm).`,
        ),
        value(n + 1),
      ),
    (n) => {
      const market = n + 3;
      return both(
        p(
          `Actual beta is 1.10 and policy beta 0.80. The market factor falls ${market}%; all other effects are held at zero. Choose the actual shock and the active shock from market exposure.`,
          `Beta thực tế 1,10, beta chuẩn 0,80. Nhân tố thị trường giảm ${market}%; các tác động khác bằng 0. Chọn tác động thị trường lên danh mục và chênh lệch so với chuẩn.`,
        ),
        result(p("Actual (points)", "Thực tế (điểm)"), -1.1 * market),
        result(p("Active (points)", "Chênh lệch (điểm)"), -0.3 * market),
        result(p("Actual (points)", "Thực tế (điểm)"), -0.8 * market),
        result(p("Active (points)", "Chênh lệch (điểm)"), 0.3 * market),
      );
    },
    (n) =>
      pair(
        p(
          `Active currency sensitivity is 0.40 and the FX factor falls ${n + 5}%. Find the modeled relative effect (points).`,
          `Độ nhạy tỷ giá lệch chuẩn là 0,40 và nhân tố tỷ giá giảm ${n + 5}%. Tính tác động chênh lệch theo mô hình (điểm).`,
        ),
        value(-0.4 * (n + 5)),
      ),
  );
  const bond = pool(
    investmentBondCurrencyId,
    (n) =>
      one(
        p(
          `A bond sleeve has duration ${n + 2}, with no default or spread change. In the first-order approximation, what does a small parallel yield increase do to price?`,
          `Nhóm trái phiếu có duration ${n + 2}, không vỡ nợ hay đổi chênh lệch tín dụng. Theo xấp xỉ bậc nhất, lãi suất cùng tăng nhẹ tác động đến giá thế nào?`,
        ),
        p("Reduces modeled price", "Giá ước tính giảm"),
        p("Raises modeled price", "Giá ước tính tăng"),
        p(
          "Automatically reduces contractual principal",
          "Tự làm giảm gốc hợp đồng",
        ),
        p("Only changes the currency quote", "Chỉ đổi tỷ giá"),
      ),
    (n) =>
      pair(
        p(
          `A ${500 + 100 * n} million VND sleeve has duration 4. Find DV01 in million VND per bp (magnitude).`,
          `Nhóm trị giá ${500 + 100 * n} triệu đồng, duration 4. Tìm độ lớn DV01, triệu đồng trên mỗi điểm cơ bản.`,
        ),
        value(((500 + 100 * n) * 4) / 10000),
      ),
    (n) => {
      const local = n + 3;
      const translated = (1 + local / 100) * 0.93 - 1;
      const fx = p(
        "Unhedged VND return (points)",
        "Tỷ suất theo đồng, không phòng hộ (điểm)",
      );
      const usd = p("USD still exposed", "Số USD vẫn chịu tỷ giá");
      return both(
        p(
          `An investment starts at USD 10,000, earns ${local}% in USD and pays only at end. One USD buys 7% fewer VND at end. A potential separate hedge would sell the starting USD amount forward. Choose unhedged VND return and USD still exposed if hedged.`,
          `Tài sản ban đầu 10.000 USD, sinh lời ${local}% theo USD và chỉ thu tiền cuối kỳ. Cuối kỳ mỗi USD đổi ít hơn 7% số đồng. Nếu phòng hộ, chỉ bán kỳ hạn số USD ban đầu. Chọn tỷ suất theo đồng khi không phòng hộ và số USD còn chịu tỷ giá nếu phòng hộ.`,
        ),
        result(fx, translated * 100),
        result(usd, 100 * local),
        result(fx, local - 7),
        result(usd, 0),
      );
    },
    (n) =>
      pair(
        p(
          `For ${500 + 100 * n} million VND in duration 4 bonds, a 50 bp parallel rise occurs. Find the approximate price loss in million VND.`,
          `Nhóm trái phiếu ${500 + 100 * n} triệu đồng có duration 4. Lãi suất tăng song song 50 điểm cơ bản. Tính mức lỗ giá xấp xỉ theo triệu đồng.`,
        ),
        value((500 + 100 * n) * 0.02),
      ),
  );
  const rebalance = pool(
    investmentRebalancingId,
    (n) =>
      one(
        p(
          `Policy's cure deadline is 12:00. A promised ${50 + n} million VND settles at 14:00. The portfolio is above its upper band. What is appropriate before noon?`,
          `Hạn xử lý vượt biên là 12 giờ. Khoản ${50 + n} triệu đồng được hứa nhưng 14 giờ mới về. Danh mục đang vượt trần. Trước 12 giờ nên làm gì?`,
        ),
        p(
          "Use available means under policy or escalate to authorized decision-makers",
          "Xử lý bằng nguồn dùng được theo chính sách hoặc báo người có thẩm quyền",
        ),
        p("Book the money as already settled", "Ghi như tiền đã về"),
        p("Raise the ceiling automatically", "Tự nâng trần"),
        p(
          "Round the observed weight down to the ceiling",
          "Làm tròn giảm về đúng trần",
        ),
      ),
    (n) =>
      pair(
        p(
          `Sell ${40 + n} million and buy 35 on NAV 1,000. Compute gross two-way turnover (%).`,
          `Bán ${40 + n} triệu, mua 35 trên NAV 1.000. Tính tỷ lệ giao dịch hai chiều (%).`,
        ),
        value((75 + n) / 10),
      ),
    (n) => {
      const sold = 100 + 5 * n;
      return both(
        p(
          `A sale of ${sold} million VND pays a 1% fee and an earmarked purchase pays 1%. There is no starting cash. Select net sale receipts and gross purchase value if all receipts fund the buy.`,
          `Bán ${sold} triệu đồng, phí 1%; lệnh mua cũng chịu phí 1%. Ban đầu không có tiền. Chọn tiền bán ròng và giá trị gộp mua khi dùng toàn bộ tiền bán.`,
        ),
        result(amount, sold * 0.99),
        result(p("Gross purchase", "Giá trị gộp mua"), (sold * 0.99) / 1.01),
        result(amount, sold),
        result(p("Gross purchase", "Giá trị gộp mua"), sold * 0.99),
      );
    },
    (n) =>
      pair(
        p(
          `Net sale cash before purchase fee is ${(101 + 1.01 * n).toFixed(2)} million VND. At a 1% buy fee, find the fully funded gross purchase (million VND).`,
          `Tiền bán thu ròng trước khi trả phí mua là ${(101 + 1.01 * n).toFixed(2).replace(".", ",")} triệu đồng. Phí mua 1%. Tính giá trị gộp mua bằng hết tiền này (triệu đồng).`,
        ),
        value(100 + n),
      ),
  );
  const performance = pool(
    investmentPerformanceId,
    (n) =>
      one(
        p(
          `A client contributes ${n + 100} million VND just before a losing interval. Which measure reflects the timing and size of that contribution?`,
          `Khách hàng nộp ${n + 100} triệu đồng ngay trước một khoảng giảm giá. Chỉ tiêu nào phản ánh thời điểm và quy mô vốn nộp?`,
        ),
        p(
          "Investor money-weighted return",
          "Tỷ suất theo dòng tiền của nhà đầu tư",
        ),
        p("Portfolio benchmark's published TWR", "TWR của chuẩn công bố"),
        p("Quarter-end index level", "Mức chỉ số cuối quý"),
        p("Gross two-way turnover", "Tỷ lệ giao dịch hai chiều"),
      ),
    (n) =>
      pair(
        p(
          `Gross total return is ${n + 5}%, and management fee is one percentage point of opening NAV. Find net return (%).`,
          `Tỷ suất toàn phần trước phí là ${n + 5}%; phí quản lý bằng một điểm phần trăm trên NAV đầu kỳ. Tính tỷ suất sau phí (%).`,
        ),
        value(n + 4),
      ),
    (n) => {
      const s = n + 2;
      return both(
        p(
          `Opening stock weights are 60% actual and 50% benchmark. Stock returns are ${s}% actual and 8% benchmark; total benchmark return is 5%. Under one-period Brinson–Fachler, choose stock allocation and pure selection (points).`,
          `Tỷ trọng cổ phiếu đầu kỳ là 60% thực tế và 50% trong chuẩn. Cổ phiếu thực tế sinh lời ${s}%, chuẩn cổ phiếu 8%; tỷ suất toàn chuẩn 5%. Theo Brinson–Fachler một kỳ, chọn hiệu ứng phân bổ và hiệu ứng lựa chọn riêng của cổ phiếu (điểm).`,
        ),
        result(p("Allocation", "Phân bổ"), 0.3),
        result(p("Pure selection", "Lựa chọn riêng"), 0.5 * (s - 8)),
        result(p("Allocation", "Phân bổ"), 0.8),
        result(p("Pure selection", "Lựa chọn riêng"), 0.6 * (s - 8)),
      );
    },
    (n) =>
      pair(
        p(
          `Benchmark 5%, actual gross ${n + 6}%; fee is one point. What is net active return (points)?`,
          `Chuẩn 5%, thực tế trước phí ${n + 6}%; phí một điểm. Chênh lệch ròng là bao nhiêu điểm?`,
        ),
        value(n),
      ),
  );
  const governance = pool(
    investmentGovernanceId,
    (n) =>
      one(
        p(
          `Risk flags a stale mark affecting ${n + 20}% of NAV. Estimated weights straddle a hard limit. Which report is defensible?`,
          `Bộ phận rủi ro báo giá cũ ảnh hưởng ${n + 20}% NAV. Khoảng tỷ trọng nằm cả hai phía giới hạn cứng. Báo cáo thế nào có căn cứ?`,
        ),
        p(
          "Unverified: apply fallback, get an independent price, and escalate if unresolved",
          "Chưa xác minh: áp dụng dự phòng, lấy giá độc lập và báo cấp trên nếu chưa xử lý",
        ),
        p(
          "Confirmed compliant because one estimate is below the limit",
          "Xác nhận đạt vì có một ước tính thấp hơn trần",
        ),
        p(
          "Confirmed breach regardless of the new mark",
          "Xác nhận vượt bất kể giá mới",
        ),
        p("Erase the observations", "Xóa các quan sát"),
      ),
    (n) =>
      pair(
        p(
          `A payment of ${120 + n} is due at noon, with 110 available. What immediate payment gap must Treasury escalate?`,
          `Khoản ${120 + n} đến hạn 12 giờ, có 110. Ngân quỹ phải báo thiếu bao nhiêu để trả đúng hạn?`,
        ),
        value(n + 10),
      ),
    (n) =>
      both(
        p(
          `A committee must pay ${140 + n} before 12:00 with cash 135. Required reserve is 20; a fund proposed by a compensated member pays proceeds the next day. Choose required timely funding and a defensible decision.`,
          `Ủy ban phải trả ${140 + n} trước 12 giờ với tiền 135; dự phòng cần 20. Quỹ do thành viên hưởng phí đề xuất trả tiền vào ngày sau. Chọn nguồn cần thêm đúng hạn và cách xử lý.`,
        ),
        result(amount, 25 + n),
        p(
          "Exclude late cash, disclose the fee and seek independent approval of feasible funding",
          "Không tính tiền về muộn, công bố khoản phí và xin phê duyệt độc lập phương án dùng được",
        ),
        result(amount, 5 + n),
        p(
          "Count tomorrow's redemption and do not report the incentive",
          "Tính tiền mua lại ngày mai và không báo khoản lợi",
        ),
      ),
    (n) =>
      pair(
        p(
          `Before noon cash 140, payout ${140 + n}, and reserve 20. An offer settles the next morning and cannot be counted. Find the timely cash needed to both pay and retain reserve.`,
          `Trước 12 giờ có 140, phải chi ${140 + n} và giữ dự phòng 20. Nguồn đề nghị chỉ về sáng hôm sau. Tìm số tiền phải về kịp để trả đủ và giữ dự phòng.`,
        ),
        value(20 + n),
      ),
  );
  const pools = [
    policy,
    returns,
    diversification,
    factors,
    bond,
    rebalance,
    performance,
    governance,
  ];
  return composeAssessment(
    investmentExamId(kind),
    kind === "MIDTERM" ? pools.slice(0, investmentMidtermScope.length) : pools,
    kind,
  );
}
