import { p } from "../textbook-path/model";
import {
  vietnamMarketCourseId,
  vietnamMarketSources as s,
} from "../vietnam-securities-markets/reference";
import {
  derivativesAnalysisId,
  derivativeMechanicsId,
  derivativeHedgingId,
  derivativeForwardId,
  derivativeSwapsId,
  derivativeOptionsId,
  derivativeBinomialId,
  derivativeBsmId,
  derivativeControlsId,
} from "./textbook";

type Text = ReturnType<typeof p>;
const hnxMonthlyReport =
  "https://www.gov.hnx.vn/vi-vn/m-phai-sinh/tin-tuc-hdtl-tpcp/TTCK%20phai%20sinh%20thang%2092026%20giao%20dich%20hop%20dong%20tuong%20lai%20VN30%20giam%20427%20VN100%20tang%2039%20lan%20so%20voi%20thang%20truoc-60023564-0.html";
const lesson = (
  moduleId: string,
  key: string,
  title: Text,
  theory: Text[],
  task: Text,
  answer: Text,
) => {
  const content = (lang: 0 | 1) =>
    [
      ...theory.map((paragraph) => paragraph[lang]),
      lang ? "## Tự kiểm tra" : "## Try it yourself",
      task[lang],
      "::reading-answer",
      answer[lang],
      "::end-reading-answer",
    ].join("\n\n");
  return {
    moduleId,
    id: moduleId + "-" + key,
    title: title[0],
    titleVi: title[1],
    content: content(0),
    contentVi: content(1),
    estimatedMinutes: 19,
    type: "LESSON_TEXT" as const,
  };
};
const f = (key: string) =>
  p("::reading-figure " + key, "::reading-figure " + key);
export const derivativeVietnamLessons = [
  lesson(
    derivativeMechanicsId,
    "vietnam-contract-specification",
    p(
      "Read a Vietnamese futures contract before trading",
      "Đọc đặc tả hợp đồng tương lai Việt Nam",
    ),
    [
      p(
        "## The contract, not the index, creates the obligation\n\nAn index is a numerical measure; a futures contract is an agreement under exchange rules referencing that measure. A long benefits from rises in the settlement price and a short from falls, before costs. Neither side owns the constituent shares. HNX lists VN30 and VN100 index futures. The referenced index and expiry matter, so the contracts are not substitutes merely because both reference Vietnamese equities.",
        "## Nghĩa vụ nằm ở hợp đồng, không nằm ở chỉ số\n\nChỉ số là một thước đo; hợp đồng tương lai là nghĩa vụ theo quy chế, lấy chỉ số đó làm cơ sở. Bên mua có lợi khi giá thanh toán tăng; bên bán có lợi khi giá giảm, trước chi phí. Hai bên không vì thế mà sở hữu cổ phiếu trong rổ. HNX niêm yết hợp đồng tương lai VN30 và VN100. Khác chỉ số hoặc kỳ đáo hạn thì mức chịu rủi ro khác, dù đều liên quan cổ phiếu Việt Nam.",
      ),
      f("vn-derivative-rights"),
      p(
        "## VN30: quote, multiplier and final settlement\n\nThe HNX VN30 specification uses 100,000 VND per point per contract. At 1,300 points, one contract’s notional is 130 million VND. That number measures exposure; it is neither a premium nor the amount deposited as margin. A move of 1.2 points changes the mark by 120,000 VND per contract before costs. Read the code, underlying, multiplier, last trading day, final settlement rule, and settlement method directly from the specification.",
        "## VN30: giá niêm yết, hệ số nhân và thanh toán cuối\n\nĐặc tả VN30 của HNX dùng 100.000 đồng mỗi điểm cho mỗi hợp đồng. Ở 1.300 điểm, giá trị danh nghĩa một hợp đồng là 130 triệu đồng. Đó là quy mô chịu biến động, không phải phí mua quyền hay tiền phải nộp ký quỹ. Giá đổi 1,2 điểm làm lãi lỗ thay đổi 120.000 đồng mỗi hợp đồng trước chi phí. Tra mã, chỉ số cơ sở, hệ số nhân, ngày giao dịch cuối, cách xác định giá và phương thức thanh toán cuối ngay trong đặc tả.",
      ),
      p(
        "Do not use a historical launch notice as today's final settlement rule. HNX's specification uses an average over the final 30 minutes on the last trading day, with the stated exclusion of extreme observations in continuous trading. Settlement in cash does not deliver a basket of shares. [HNX product specifications](" +
          s.futures +
          ") · [Vietnam Securities Markets](/courses/" +
          vietnamMarketCourseId +
          ")",
        "Không lấy thông báo lúc khai trương làm quy tắc thanh toán cuối hiện hành. Đặc tả HNX dùng trung bình chỉ số trong 30 phút cuối ngày giao dịch cuối, có loại các quan sát cực trị trong phiên liên tục theo quy định. Thanh toán bằng tiền không giao rổ cổ phiếu. [Đặc tả HNX](" +
          s.futures +
          ") · [Thị trường chứng khoán Việt Nam](/courses/" +
          vietnamMarketCourseId +
          ")",
      ),
      p(
        "## Read real exchange volume separately from open interest\n\nHNX reported 219,121 VN30 futures contracts traded per session on average in September 2026 and 39,543 contracts still open at the last session of the month. Trading volume counts transactions during a period; open interest counts outstanding contracts at a date. A contract can change hands more than once, so daily volume can exceed open interest. Neither number is margin cash. [Source](" +
          hnxMonthlyReport +
          ")",
        "## Phân biệt khối lượng giao dịch thực tế và khối lượng vị thế mở\n\nTheo HNX, trong tháng 9/2026, mỗi phiên giao dịch bình quân 219.121 hợp đồng tương lai VN30, còn cuối phiên cuối tháng có 39.543 hợp đồng đang mở. Khối lượng giao dịch đếm số hợp đồng được mua bán trong kỳ; khối lượng vị thế mở đếm hợp đồng còn hiệu lực tại một thời điểm. Hợp đồng có thể được giao dịch nhiều lần nên khối lượng một phiên có thể cao hơn khối lượng vị thế mở. Cả hai số đều không phải tiền ký quỹ. [Source](" +
          hnxMonthlyReport +
          ")",
      ),
      p(
        "## What changes with government bond futures?\n\nThe HNX specification also lists government bond futures. Do not import the stock index multiplier or assume cash settlement. Check the delivery method, eligible government bonds, dates and conversion rules before discussing a hedge. A deliverable bond future adds delivery and interest-rate exposure, whereas VN30 futures settle a cash amount tied to an equity index.",
        "## Hợp đồng tương lai trái phiếu Chính phủ khác ở đâu?\n\nĐặc tả HNX còn có hợp đồng tương lai trái phiếu Chính phủ. Không lấy hệ số nhân của hợp đồng chỉ số hay mặc định thanh toán bằng tiền. Trước khi xét phòng hộ, xem cách giao nhận, trái phiếu Chính phủ đủ điều kiện, các mốc thời gian và hệ số chuyển đổi. Hợp đồng tương lai có giao trái phiếu phát sinh rủi ro giao nhận và lãi suất; còn hợp đồng VN30 thanh toán bằng tiền theo chỉ số cổ phiếu.",
      ),
    ],
    p(
      "A long position has two VN30 futures at a model entry quote of 1,300. The next settlement quote is 1,294. Report signed cash variation before fees and distinguish it from notional.",
      "Mua hai hợp đồng VN30 ở giá vào minh họa 1.300. Giá thanh toán kế tiếp là 1.294. Ghi lãi lỗ có dấu trước phí và phân biệt với giá trị danh nghĩa.",
    ),
    p(
      "2 × (1,294−1,300) × 100,000 = −1.2 million VND. Initial notional is 260 million VND. Neither figure states the broker’s required deposit.",
      "2 × (1.294−1.300) × 100.000 = −1,2 triệu đồng. Giá trị danh nghĩa ban đầu là 260 triệu đồng. Cả hai không cho biết khoản ký quỹ công ty chứng khoán yêu cầu.",
    ),
  ),
  lesson(
    derivativeHedgingId,
    "vietnam-index-hedge",
    p(
      "Size a VN30 hedge and stress its cash needs",
      "Tính số hợp đồng VN30 và thử sức chịu tiền ký quỹ",
    ),
    [
      p(
        "## Hedge economic exposure before rounding contracts\n\nFor a VND equity portfolio, a simplified index futures hedge for a beta reduction uses N = (β_start−β_target)V/(F×m). V is portfolio market value, F the futures quote and m the contract multiplier. Positive N is the number to sell when reducing positive beta. Estimate beta against a relevant index and use a price observed on the same date. Beta instability and futures basis leave risk even with a correctly computed N.",
        "## Tính mức phòng hộ trước khi làm tròn hợp đồng\n\nVới danh mục cổ phiếu bằng VND, cách tính đơn giản để giảm beta là N = (β_đầu−β_mục tiêu)V/(F×m). V là thị giá danh mục, F là giá hợp đồng và m là hệ số nhân. N dương là số hợp đồng cần bán khi giảm beta dương. Ước tính beta theo chỉ số phù hợp, lấy giá cùng ngày. Beta thay đổi và chênh lệch giá cơ sở vẫn gây rủi ro dù N tính đúng.",
      ),
      f("vn-derivative-margin"),
      p(
        "## Two tests, not one\n\nRounding is a choice between nearby residual exposures, subject to authorized size and cash. A futures loss may need cash before any gain on securities is realized. Keep initial collateral, free cash, daily variation, haircut and broker thresholds as separate fields. The example uses invented prices and cash rules, not a current margin rate. [HNX contract specification](" +
          s.futures +
          ") · [VSDC clearing members](" +
          s.margin +
          ")",
        "## Hai phép kiểm, không phải một\n\nLàm tròn là chọn giữa các mức rủi ro còn lại, trong giới hạn vị thế và tiền được phép sử dụng. Lỗ phái sinh có thể phải trả trước khi hiện thực hóa lãi ở cổ phiếu. Tách tài sản ký quỹ, tiền còn dùng được, lãi lỗ hằng ngày, tỷ lệ khấu trừ và ngưỡng của công ty chứng khoán. Giá và điều kiện tiền trong ví dụ là giả định, không phải tỷ lệ ký quỹ hiện hành. [Đặc tả HNX](" +
          s.futures +
          ") · [Thành viên bù trừ VSDC](" +
          s.margin +
          ")",
      ),
    ],
    p(
      "Portfolio VND 650 million, beta 1.2, target 0.4; future 1,300 and multiplier 100,000. Compare selling four contracts with a stress rise of 15 points and only 5 million VND free cash before any security sale.",
      "Danh mục 650 triệu đồng, beta 1,2, mục tiêu 0,4; hợp đồng giá 1.300, hệ số 100.000. Xét bán bốn hợp đồng khi giá tăng 15 điểm và chỉ có 5 triệu đồng tiền tự do trước khi bán cổ phiếu.",
    ),
    p(
      "N is 4. Cash variation on the short is −6 million VND; liquidity falls short by 1 million before costs. A modeled beta target is not proof the hedge is fundable.",
      "N bằng 4. Vị thế bán lỗ 6 triệu đồng theo biến động giá; thiếu 1 triệu đồng tiền trước phí. Đạt beta mục tiêu trong mô hình không chứng minh đủ tiền duy trì phòng hộ.",
    ),
  ),
  lesson(
    derivativeForwardId,
    "vnd-forward-replication",
    p(
      "VND currency forward: pricing versus a dealer quote",
      "Kỳ hạn ngoại tệ bằng VND: định giá và báo giá",
    ),
    [
      p(
        "## Replicate one dated USD receipt\n\nLet S mean VND per USD and D_VND and D_USD denote discount factors to the same maturity. Under frictionless borrowing and lending, a fair new forward is S×D_USD/D_VND. Buying the USD present value today and financing it in VND gives the same dated USD receipt as a long forward. Invert an exchange-rate quote before substituting if its unit is USD per VND.",
        "## Tái tạo khoản thu USD theo đúng ngày\n\nGọi S là số VND trên một USD, D_VND và D_USD là hệ số chiết khấu tới cùng ngày. Khi vay và gửi không có ma sát, giá kỳ hạn mới hợp lý là S×D_USD/D_VND. Mua ngay số USD có giá trị hiện tại tương ứng và tài trợ bằng VND cho cùng một khoản thu USD đến hạn như hợp đồng mua kỳ hạn. Nếu tỷ giá đang yết USD trên VND, lấy nghịch đảo trước khi thay số.",
      ),
      f("vn-derivative-carry"),
      p(
        "With the same maturity and settlement convention, a previously contracted long with delivery K is worth D_VND(F−K) per USD under the model. The new quote F is not the value of an existing contract. For a real transaction, compare dealer bid or ask, settlement eligibility, collateral and executable funding. The exercise uses illustrative VND and USD rates, not market data.",
        "Nếu cùng ngày đáo hạn và cách thanh toán, vị thế mua cũ có giá giao K trị giá D_VND(F−K) trên mỗi USD theo mô hình. Giá kỳ hạn mới F không phải giá trị hợp đồng cũ. Khi giao dịch thật, đối chiếu giá mua hay bán của đại lý, khả năng thanh toán, tài sản bảo đảm và nguồn vốn thực sự vay/gửi được. Lãi suất trong bài là giả định, không phải số liệu thị trường.",
      ),
    ],
    p(
      "Use S = 25,000 VND per USD, effective one-year domestic and foreign rates 6% and 4%, and K = 25,300. Compute the theoretical new rate and old long mark per USD.",
      "Dùng S = 25.000 đồng/USD, lãi suất hiệu dụng một năm VND 6%, USD 4%, K = 25.300. Tính tỷ giá kỳ hạn mới và giá trị vị thế mua cũ trên mỗi USD.",
    ),
    p(
      "F = 25,000 × 1.06 / 1.04 ≈ 25,480.77; mark ≈ (25,480.77−25,300)/1.06 = 170.54 VND/USD. Compare to a quote only after matching the dates and side.",
      "F = 25.000 × 1,06 / 1,04 ≈ 25.480,77; giá trị ≈ (25.480,77−25.300)/1,06 = 170,54 đồng/USD. Chỉ so báo giá sau khi khớp ngày và chiều.",
    ),
  ),
  lesson(
    derivativeOptionsId,
    "premium-and-payoff-chart",
    p(
      "Read payoff and profit on the same axes",
      "Đọc khoản nhận và lãi lỗ trên cùng trục",
    ),
    [
      p(
        "## The strike and break-even are different\n\nA long European call at expiry pays max(S_T−K,0). Subtract the paid premium to get the simple terminal profit before financing and fees. At S_T = K the option payoff is zero, yet the buyer loses the premium. For a long put use max(K−S_T,0). At expiration the underlying may be above the strike and the call still lose money if the gain does not cover its initial cost.",
        "## Giá thực hiện và điểm hòa vốn khác nhau\n\nQuyền mua châu Âu tại đáo hạn nhận max(S_T−K,0). Trừ phí mua quyền để ra lãi lỗ đơn giản trước lãi tài trợ và phí giao dịch. Ở S_T = K, khoản nhận bằng 0 nhưng bên mua mất phí quyền. Quyền bán mua vào nhận max(K−S_T,0). Tài sản có thể cao hơn giá thực hiện mà quyền mua vẫn lỗ nếu khoản nhận chưa bù chi phí ban đầu.",
      ),
      f("vn-derivative-payoff"),
      p(
        "The figure uses an illustrative European option, not a claim that equity options with those terms trade on HNX. Covered warrants have their own terms and conversion ratios; do not copy the plotted per-unit numbers to a Vietnamese covered warrant without adjusting the contract size.",
        "Hình dùng quyền chọn châu Âu minh họa, không khẳng định HNX có quyền chọn cổ phiếu theo các điều khoản này. Chứng quyền có bảo đảm có điều khoản và tỷ lệ chuyển đổi riêng; không dùng nguyên số trên mỗi đơn vị của đồ thị cho chứng quyền Việt Nam.",
      ),
    ],
    p(
      "Strike 100 and premium 6 per unit. Compare payoff and profit at settlement 103 and 112. State break-even.",
      "Giá thực hiện 100, phí 6 trên mỗi đơn vị. So khoản nhận và lãi lỗ ở giá đáo hạn 103 và 112. Nêu mức hòa vốn.",
    ),
    p(
      "At 103 the payoff is 3 and profit −3; at 112 the payoff is 12 and profit +6. The simple break-even is 106. Before expiry market value cannot be read directly from terminal payoff.",
      "Ở 103 khoản nhận 3, lãi lỗ −3; ở 112 khoản nhận 12, lãi +6. Hòa vốn đơn giản ở 106. Trước đáo hạn, không đọc giá quyền trực tiếp từ đường khoản nhận cuối kỳ.",
    ),
  ),
  lesson(
    derivativeBinomialId,
    "replication-nodes",
    p(
      "One-step replication: holdings, two payoffs, one value",
      "Tái tạo một bước: vị thế, hai kịch bản, một giá",
    ),
    [
      p(
        "## Match both future states\n\nAt a node with current stock price 100, suppose the next prices are 120 and 80 and a strike-100 call pays 20 and 0. With a zero rate, an exact replication holds half a share and borrows 40: the two portfolios pay the same 20 and 0. Buying half a share costs 50, so the value is 10. The probability of the up move estimated from history is not required for this replication.",
        "## Khớp cả hai trạng thái\n\nỞ nút có giá cổ phiếu 100, giả sử bước sau là 120 và 80; quyền mua giá thực hiện 100 nhận 20 hoặc 0. Với lãi suất 0, tái tạo bằng mua nửa cổ phiếu và vay 40: cả hai danh mục đều cho 20 và 0. Nửa cổ phiếu giá 50 nên quyền trị giá 10. Không cần xác suất tăng ước lượng từ dữ liệu lịch sử để làm phép tái tạo này.",
      ),
      f("vn-derivative-tree"),
      p(
        "The risk-neutral up weight is (100−80)/(120−80)=0.5 in this example. It is a pricing weight derived from the stock and financing, not a prediction. At nonzero rates discount the risk-neutral expected payoff as well. In a multi-step tree, price from maturity backward and compare immediate exercise with continuation only where exercise is allowed.",
        "Trọng số trung hòa rủi ro của nhánh tăng ở đây bằng (100−80)/(120−80)=0,5. Đây là trọng số định giá từ tài sản và chi phí vốn, không phải dự báo. Khi lãi suất khác 0, còn phải chiết khấu khoản nhận kỳ vọng trung hòa rủi ro. Trong cây nhiều bước, định giá lùi từ đáo hạn và chỉ so thực hiện ngay với nắm tiếp ở nút được phép thực hiện.",
      ),
    ],
    p(
      "Change only the strike to 110. Recalculate both payoffs and today’s price in the same tree.",
      "Chỉ đổi giá thực hiện thành 110. Tính lại hai khoản nhận và giá hôm nay trong cùng cây.",
    ),
    p(
      "The payoffs become 10 and zero. Delta becomes 10/40 = 0.25, borrowing is 20, and the value is 25−20=5.",
      "Hai khoản nhận là 10 và 0. Delta bằng 10/40 = 0,25, vay 20, giá còn 25−20=5.",
    ),
  ),
  lesson(
    derivativeBsmId,
    "greek-sensitivity-reading",
    p(
      "Read option sensitivity without treating Greeks as guarantees",
      "Đọc độ nhạy của quyền chọn mà không coi Greeks là cam kết",
    ),
    [
      p(
        "## Reprice and then compare the local estimate\n\nDelta approximates the value change from a small spot move; gamma measures how delta changes. For a spot-only move, ΔV ≈ delta×ΔS + gamma×(ΔS)²/2 at the stated starting node. Vega depends on the volatility unit and theta on the time convention. The Greek approximation is not a new full price.",
        "## Định giá lại rồi so với xấp xỉ cục bộ\n\nDelta xấp xỉ thay đổi giá trị khi giá cơ sở đổi nhẹ; gamma đo delta đổi thế nào. Khi chỉ giá cơ sở đổi, ΔV ≈ delta×ΔS + gamma×(ΔS)²/2 tại điểm ban đầu. Vega phụ thuộc đơn vị độ biến động, theta phụ thuộc quy ước thời gian. Xấp xỉ bằng Greeks không thay cho định giá đầy đủ.",
      ),
      f("vn-derivative-greeks"),
      p(
        "A theoretical European option can be repriced under specified assumptions; compare exact model differences with the tangent before using the estimate to manage a position. Discrete rebalancing, volatility changes, jumps, spreads, and fees create additional differences. An implied volatility solves a pricing equation for a given quote; it need not be the next period’s realized volatility.",
        "Có thể định giá lại quyền châu Âu theo giả định đã xác định. So chênh giá trị mô hình với đường tiếp tuyến trước khi dùng xấp xỉ để quản lý vị thế. Tái cân bằng rời rạc, biến động đổi, giá nhảy, chênh lệch mua–bán và phí tạo chênh lệch thêm. Biến động hàm ý giải phương trình cho một báo giá, không nhất thiết bằng biến động thực ở kỳ sau.",
      ),
    ],
    p(
      "At one node delta is 0.55 and gamma is 0.025 per unit of spot. If spot falls 4 with other inputs fixed, find the delta-only and delta–gamma change.",
      "Tại một nút delta 0,55 và gamma 0,025 trên mỗi đơn vị giá. Nếu giá cơ sở giảm 4, giữ đầu vào khác, tính thay đổi theo delta riêng và theo delta–gamma.",
    ),
    p(
      "Delta-only is −2.20. Gamma adds 0.5×0.025×16=0.20, so the second-order estimate is −2.00. Neither is guaranteed to match a full reprice.",
      "Chỉ delta cho −2,20. Gamma cộng 0,5×0,025×16=0,20, nên xấp xỉ bậc hai là −2,00. Không kết quả nào bảo đảm trùng định giá lại đầy đủ.",
    ),
  ),
  lesson(
    derivativeSwapsId,
    "read-vnd-interest-swap-legs",
    p(
      "Read a VND interest-rate swap one payment at a time",
      "Đọc từng dòng tiền của hoán đổi lãi suất VND",
    ),
    [
      p(
        "## Keep the reset date and payment date separate\n\nIn a plain pay-fixed, receive-floating VND swap, the fixed leg applies a contract rate to the notional and accrual fraction. The floating leg applies the index fixing and the specified convention. The notional is a calculation base, not principal exchanged in this same-currency interest-rate swap. If the contract nets both VND payments on the same date, the pay-fixed party receives N × α × (L−K) when that quantity is positive.",
        "## Tách ngày xác định lãi suất và ngày trả tiền\n\nTrong hoán đổi VND trả cố định, nhận thả nổi, lấy lãi suất cố định nhân với giá trị danh nghĩa và tỷ phần năm. Nhánh thả nổi dùng lãi suất tham chiếu và quy ước đã ghi trong hợp đồng. Giá trị danh nghĩa là cơ sở tính tiền, không phải vốn gốc trao đổi trong hoán đổi lãi suất cùng đồng tiền này. Nếu được bù trừ hai khoản VND cùng ngày, bên trả cố định nhận N × α × (L−K) khi kết quả dương.",
      ),
      f("vn-derivative-swap"),
      p(
        "## Par rate versus a payment already fixed\n\nThe par rate for a new swap makes the discounted values of its future legs equal at inception. An existing swap keeps its contractual fixed rate. The next floating coupon may already be known while later coupons are still projections. Discount each future payment at its own date; do not multiply the last paid net coupon by the number of periods remaining.",
        "## Lãi suất ngang giá không phải khoản trả đã xác định\n\nLãi suất ngang giá cho hợp đồng mới làm hai nhánh có cùng giá trị hiện tại khi ký. Hợp đồng cũ vẫn giữ lãi suất cố định đã thỏa thuận. Có thể biết khoản thả nổi kỳ gần nhất, còn các kỳ xa hơn vẫn là dự phóng. Chiết khấu theo từng ngày trả, không lấy khoản đã trả gần nhất nhân số kỳ còn lại.",
      ),
    ],
    p(
      "Notional VND 10 billion, accrual 0.25, fixed 5%, floating fixed at 6%. Find the one net payment to the pay-fixed party. Does this alone value the swap?",
      "Giá trị danh nghĩa 10 tỷ đồng, tỷ phần năm 0,25, lãi cố định 5%, lãi thả nổi đã xác định 6%. Tính khoản ròng bên trả cố định nhận. Đã đủ để định giá hợp đồng chưa?",
    ),
    p(
      "Floating pays VND 150 million; fixed pays VND 125 million. Net receipt is VND 25 million. The remaining dates, projected floating coupons and discount factors still matter for the whole swap.",
      "Nhánh thả nổi trả 150 triệu đồng; nhánh cố định trả 125 triệu đồng. Bên trả cố định nhận ròng 25 triệu. Định giá cả hợp đồng vẫn cần lịch còn lại, tiền lãi thả nổi dự phóng và hệ số chiết khấu.",
    ),
  ),
  lesson(
    derivativeControlsId,
    "stress-collateral-deadlines",
    p(
      "Check collateral by deadline, not by daily closing balance",
      "Kiểm tra tài sản bảo đảm theo hạn, không theo số dư cuối ngày",
    ),
    [
      p(
        "## Three balances answer different questions\n\nMark-to-market measures the contract's value or variation. The ledger balance shows cash already recorded. Deliverable liquidity is the cash or eligible collateral that can actually reach the counterparty by a particular cutoff. A receipt that arrives later, a pledged asset, or a nontransferable balance cannot automatically fund an earlier call.",
        "## Ba số dư dùng để trả lời ba câu hỏi khác nhau\n\nĐánh giá theo giá thị trường cho biết giá trị hoặc biến động giá trị của hợp đồng. Sổ tiền cho biết số tiền đã ghi nhận. Thanh khoản đáp ứng đúng hạn là tiền hoặc tài sản đủ điều kiện có thể chuyển đến bên nhận trước giờ chốt. Khoản thu đến muộn, tài sản đang cầm cố hoặc số dư chưa chuyển được không tự động dùng để trả yêu cầu đến sớm.",
      ),
      f("vn-derivative-collateral"),
      p(
        "## Build an auditable stress test\n\nWrite each call, receipt and transfer at its actual time. Apply eligibility and haircut before counting collateral. After each event distinguish a missed payment from a cash reserve breach; a hedge can pass one test while failing the other. Compare the funding gap to an authorized line and record who acts if the gap persists.",
        "## Lập phép thử có thể kiểm tra lại\n\nGhi từng yêu cầu nộp, khoản thu và giao dịch chuyển tiền theo giờ thực tế. Kiểm tra đủ điều kiện và trừ tỷ lệ khấu trừ trước khi tính tài sản bảo đảm. Sau từng mốc, phân biệt không trả đúng hạn với thiếu mức dự phòng: một vị thế có thể đạt yêu cầu này nhưng không đạt yêu cầu kia. So khoản thiếu với hạn mức được duyệt và ghi ai xử lý nếu chưa bù được.",
      ),
    ],
    p(
      "Free cash at 09:00 is VND 8 million; a VND 12 million call is due at 10:00 and an unrelated receipt of VND 6 million arrives at 14:00. Find the funding gap at 10:00 and the minimum prearranged bridge ignoring costs and reserve requirements.",
      "Tiền tự do lúc 09:00 là 8 triệu đồng; cần nộp 12 triệu lúc 10:00; khoản thu khác 6 triệu đến lúc 14:00. Tính khoản thiếu lúc 10:00 và số tiền tài trợ ngắn hạn tối thiểu cần bố trí trước, bỏ qua phí và yêu cầu dự phòng.",
    ),
    p(
      "The gap at 10:00 is VND 4 million. A VND 4 million line drawable before the deadline covers it. A projected VND 2 million net balance later in the day does not make the earlier payment possible.",
      "Thiếu 4 triệu đồng lúc 10:00. Hạn mức 4 triệu rút trước giờ chốt có thể bù phần thiếu. Số dư ròng dự kiến 2 triệu vào cuối ngày không giúp trả đúng hạn buổi sáng.",
    ),
  ),
];
