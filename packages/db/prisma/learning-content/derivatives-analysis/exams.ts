import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  both,
  one,
  type Pair,
  type Text,
} from "../large-scale-data-analytics/review-builder";
import { p } from "../textbook-path/model";
import {
  derivativeBinomialId,
  derivativeBsmId,
  derivativeControlsId,
  derivativeForwardId,
  derivativeHedgingId,
  derivativeMechanicsId,
  derivativeOptionsId,
  derivativeSwapsId,
  derivativesAnalysisId,
} from "./textbook";

export type DerivativesExamKind = "MIDTERM" | "FINAL";
export const derivativesExamId = (kind: DerivativesExamKind) =>
  derivativesAnalysisId + "-" + kind.toLowerCase();
export const derivativesFinalScope = [
  derivativeMechanicsId,
  derivativeHedgingId,
  derivativeForwardId,
  derivativeSwapsId,
  derivativeOptionsId,
  derivativeBinomialId,
  derivativeBsmId,
  derivativeControlsId,
];
export const derivativesMidtermScope = derivativesFinalScope.slice(0, 6);

const amount = (n: number, prec = 2): Text =>
  p(n.toFixed(prec), n.toFixed(prec).replace(".", ","));
const labeled = (label: Text, n: number, prec = 2): Text =>
  p(label[0] + ": " + amount(n, prec)[0], label[1] + ": " + amount(n, prec)[1]);
const cards = (
  rows: readonly (readonly [string, string, string, string])[],
): Pair[] => rows.map(([en, vi, a, b]) => [p(en, vi), p(a, b)]);

const mechanicsCards = cards([
  [
    "Cash-settled contract",
    "Hợp đồng thanh toán tiền",
    "Reconcile the amount against the prescribed settlement index",
    "Đối chiếu số tiền theo đúng chỉ số thanh toán quy định",
  ],
  [
    "Physical delivery",
    "Giao tài sản thật",
    "Verify grade, location and deadline before the delivery window",
    "Kiểm tra phẩm cấp, địa điểm và hạn trước kỳ giao nhận",
  ],
  [
    "Initial margin posting",
    "Nộp ký quỹ ban đầu",
    "Reduce available funds without treating the deposit as a trading loss",
    "Giảm tiền dùng được, không coi khoản nộp là lỗ giao dịch",
  ],
  [
    "Variation margin",
    "Thanh toán biến đổi",
    "Track the signed mark-to-market cash at each cutoff",
    "Ghi tiền theo giá thị trường có dấu tại từng hạn",
  ],
  [
    "Quoted tick",
    "Bước giá yết",
    "Multiply the price increment by the number of units covered",
    "Nhân bước giá với số đơn vị thuộc hợp đồng",
  ],
  [
    "Novation to a clearing house",
    "Chuyển nghĩa vụ sang trung tâm bù trừ",
    "Record the new counterparties and collateral terms",
    "Ghi đối tác mới và điều khoản tài sản bảo đảm",
  ],
]);
const hedgeCards = cards([
  [
    "Expected floating-price sale",
    "Dự kiến bán theo giá chưa cố định",
    "A short hedge can gain when the matched futures price falls",
    "Vị thế bán có thể lãi khi giá tương lai liên quan giảm",
  ],
  [
    "Future floating-price purchase",
    "Sắp mua theo giá chưa biết",
    "A long hedge can gain when the matched futures price rises",
    "Vị thế mua có thể lãi khi giá tương lai liên quan tăng",
  ],
  [
    "Local spot less futures",
    "Giá địa phương trừ giá tương lai",
    "Compute basis using matched units and timestamps",
    "Tính chênh lệch cơ sở cùng đơn vị và thời điểm",
  ],
  [
    "Roll the short position",
    "Chuyển kỳ hạn của vị thế bán",
    "Buy back the near contract and sell the deferred contract",
    "Mua lại kỳ gần rồi bán kỳ xa",
  ],
  [
    "Positive cash/futures comovement",
    "Hai giá tiền mặt và tương lai thường cùng chiều",
    "Supports the usual hedge direction but not a guaranteed offset",
    "Ủng hộ chiều phòng hộ thông thường nhưng không bảo đảm bù đúng",
  ],
  [
    "Unexpected quantity reduction",
    "Lượng bán giảm ngoài dự kiến",
    "Recalculate coverage and check for overhedging",
    "Tính lại lượng bù và kiểm tra phòng hộ vượt mức",
  ],
]);
const forwardCards = cards([
  [
    "Discount factor to the dividend date",
    "Hệ số chiết khấu đến ngày cổ tức",
    "Values that income at the valuation date",
    "Quy khoản thu về ngày định giá",
  ],
  [
    "Long forward versus same-date new short",
    "Vị thế mua kỳ hạn cũ và bán mới cùng ngày",
    "Lock the difference of new delivery price and old strike",
    "Khóa chênh giữa giá giao mới và giá đã ký",
  ],
  [
    "Domestic currency per foreign unit",
    "Nội tệ trên mỗi đơn vị ngoại tệ",
    "Use the foreign discount factor in the forward numerator",
    "Đưa hệ số chiết khấu ngoại tệ lên tử số giá kỳ hạn",
  ],
  [
    "Short asset in reverse cash-and-carry",
    "Bán khống tài sản trong chiều giao dịch ngược",
    "Verify borrow availability and reimburse income when required",
    "Xác nhận mượn được và trả bù thu nhập nếu cần",
  ],
  [
    "Known storage payment",
    "Chi phí lưu kho đã biết",
    "Adds to the funded cost of carrying the underlying",
    "Tăng chi phí tài trợ để giữ tài sản cơ sở",
  ],
  [
    "Quote from a daily settled future",
    "Giá tương lai thanh toán hằng ngày",
    "Do not equate to a forward without a funding assumption",
    "Không coi bằng giá kỳ hạn nếu chưa nêu giả định lãi vốn",
  ],
]);
const forwardDiagnose = cards([
  [
    "A sale price is compared with an ask on the wrong side",
    "Dùng giá mua được khi tính khoản bán",
    "Re-run with proceeds at the bid",
    "Tính lại tiền bán theo giá thực bán được",
  ],
  [
    "Income recorded after forward delivery is deducted as if earned earlier",
    "Trừ khoản thu sau ngày giao như thể thu được trước",
    "Check the entitlement date relative to delivery",
    "Kiểm tra ngày được hưởng khoản thu so với ngày giao",
  ],
  [
    "An offsetting short is assumed to erase both counterparties",
    "Coi vị thế bán đối ứng xóa nghĩa vụ với cả hai đối tác",
    "Verify the legal close-out and credit terms separately",
    "Xác minh riêng việc tất toán và điều khoản tín dụng",
  ],
  [
    "A foreign annual interest rate is applied for the wrong horizon",
    "Dùng lãi ngoại tệ năm cho sai kỳ hạn",
    "Match dates and convert both currency factors",
    "Khớp ngày và quy đổi cả hai hệ số theo đồng tiền",
  ],
  [
    "A forward price of 105 is treated as contract value",
    "Coi giá giao kỳ hạn 105 là giá trị hợp đồng",
    "Discount only the spread to the old strike",
    "Chỉ chiết khấu chênh lệch với giá đã khóa",
  ],
  [
    "A nontradable inventory benefit is booked as cash income",
    "Ghi lợi ích giữ hàng không giao dịch được như tiền thu",
    "Do not put convenience yield into the cash ledger",
    "Không đưa lợi ích có sẵn hàng vào bảng tiền",
  ],
]);
const swapsCards = cards([
  [
    "Observed fixing, still unpaid",
    "Lãi đã chốt nhưng chưa thanh toán",
    "Use the known rate in the unpaid coupon",
    "Dùng lãi đã chốt cho khoản chưa trả",
  ],
  [
    "Projection curve",
    "Đường dự phóng",
    "Use it for remaining floating coupons that have not fixed",
    "Dùng cho lãi thả nổi còn lại chưa chốt",
  ],
  [
    "Payment date",
    "Ngày trả tiền",
    "Select the discount factor corresponding to the actual cash date",
    "Chọn hệ số hiện giá theo ngày tiền chuyển thật",
  ],
  [
    "Pay-fixed, receive-floating",
    "Trả cố định, nhận thả nổi",
    "Use floating receipts minus fixed payments for signed net",
    "Lấy tiền thả nổi thu trừ tiền cố định trả",
  ],
  [
    "Currency swap principal reversal",
    "Đổi lại hai khoản gốc trong hoán đổi tiền tệ",
    "Keep remaining principal payments in their own currencies",
    "Giữ các khoản gốc còn phải giao theo đúng đồng tiền",
  ],
  [
    "Fixed-leg annuity weight",
    "Hệ số hiện giá vế cố định",
    "Sum each discount factor times its accrual fraction",
    "Cộng hệ số chiết khấu nhân phần năm từng kỳ",
  ],
]);
const optionsCards = cards([
  [
    "A long put with positive intrinsic value",
    "Quyền bán mua vào có giá trị nội tại dương",
    "May still lose after premium is included",
    "Vẫn có thể lỗ khi tính phí quyền",
  ],
  [
    "Written call held against owned shares",
    "Bán quyền mua trên cổ phiếu đang giữ",
    "Caps gains but does not make a floor against a decline",
    "Chặn phần tăng nhưng không bảo đảm sàn khi giá giảm",
  ],
  [
    "Protective put on owned stock",
    "Mua quyền bán bảo vệ cổ phiếu",
    "Creates a terminal floor on combined payoff before its cost",
    "Tạo sàn dòng tiền gộp cuối kỳ trước khi tính phí",
  ],
  [
    "Matched European rights with a known dividend",
    "Cặp quyền châu Âu cùng điều khoản có cổ tức biết trước",
    "Compare parity using spot less present value of included dividends",
    "Kiểm tra ngang giá với giao ngay trừ hiện giá cổ tức áp dụng",
  ],
  [
    "American exercise feature",
    "Điều kiện thực hiện kiểu Mỹ",
    "Allows a different timing of assignment from the European case",
    "Có thể phát sinh nghĩa vụ vào thời điểm khác với kiểu châu Âu",
  ],
  [
    "Contract multiplier",
    "Số đơn vị mỗi hợp đồng",
    "Scales payoff and premium after obtaining the per-unit result",
    "Nhân dòng tiền và phí sau khi tính trên mỗi đơn vị",
  ],
]);
const binomialCards = cards([
  [
    "Negative bank balance at the root",
    "Vế tiền âm ở gốc cây",
    "Borrow that amount and repay its accrued amount next step",
    "Vay số đó và trả cả phần tăng ở kỳ sau",
  ],
  [
    "Up and down leaves for a given node",
    "Hai nút tăng giảm từ một nút đang xét",
    "Use the pair to solve for the local replicating stock position",
    "Dùng hai nút để tìm lượng cổ phiếu tái tạo tại đó",
  ],
  [
    "Continuation value",
    "Giá trị chờ",
    "Discount the weighted values at the two child nodes",
    "Chiết khấu trung bình có trọng số của hai nút tiếp theo",
  ],
  [
    "History-sensitive barrier",
    "Quyền phụ thuộc đường đi qua ngưỡng",
    "Keep the already-hit indicator even at the same spot",
    "Giữ trạng thái từng chạm ngưỡng dù giá hiện tại trùng",
  ],
  [
    "Finer equal-step grid",
    "Lưới nhiều bước đều hơn",
    "Keep maturity fixed and calculate new factors for each step",
    "Giữ kỳ hạn rồi tính lại hệ số cho bước mới",
  ],
  [
    "Risk-neutral weight",
    "Trọng số trung lập rủi ro",
    "Calculate from stock and funding rather than historical up days",
    "Suy từ giá cổ phiếu và vốn thay vì số ngày từng tăng",
  ],
]);
const binomialDiagnose = cards([
  [
    "Risk-neutral up weight is 1.04",
    "Trọng số tăng trung lập rủi ro bằng 1,04",
    "Reject the given growth factors rather than clipping the result",
    "Kiểm tra lại hệ số tăng, không ép kết quả về một",
  ],
  [
    "The down child of an American put has already exercised optimally",
    "Ở nút giảm, quyền bán kiểu Mỹ nên thực hiện ngay",
    "Use its immediate settlement value when rolling the parent",
    "Dùng giá trị thực hiện ngay của nút đó khi tính lùi lên trên",
  ],
  [
    "Hedge holdings from the up node are used after a down move",
    "Giá giảm nhưng dùng danh mục của nút tăng",
    "Solve the replication for the actual node reached",
    "Tính lại danh mục theo nút thực sự tới",
  ],
  [
    "A monthly valuation uses the annual gross factor at every step",
    "Cây tháng dùng nguyên hệ số tăng cả năm cho từng bước",
    "Convert the rate to a one-month factor",
    "Quy đổi lãi suất ra hệ số tăng một tháng",
  ],
  [
    "An early put exercise is evaluated with hindsight",
    "Bài thực hiện sớm quyền bán dựa vào kết quả sau đó",
    "Compare continuation and payoff at the decision node only",
    "So giá trị chờ và dòng tiền ngay tại nút quyết định",
  ],
  [
    "A single stock node merges paths with different historical averages",
    "Gộp hai đường đi cùng giá nhưng khác giá bình quân trước đó",
    "Retain the state variable needed for the path-dependent payoff",
    "Giữ biến trạng thái cần cho dòng tiền phụ thuộc đường đi",
  ],
]);
const bsmCards = cards([
  [
    "Normal cumulative N(d)",
    "Hàm chuẩn tích lũy N(d)",
    "Use it for the two transformed inputs in the pricing formula",
    "Dùng với hai đầu vào chuẩn hóa trong công thức giá",
  ],
  [
    "Raw vega per unit decimal volatility",
    "Vega gốc trên một đơn vị biến động thập phân",
    "Multiply by a change of 0.03 for three volatility points",
    "Nhân 0,03 nếu biến động tăng ba điểm phần trăm",
  ],
  [
    "Calendar theta per year",
    "Theta theo năm lịch",
    "Multiply by elapsed years with positive elapsed time",
    "Nhân với số năm dương đã trôi qua",
  ],
  [
    "Gamma in a delta-neutral position",
    "Gamma trong vị thế đã bù delta",
    "Can still create curvature exposure as spot changes",
    "Vẫn tạo rủi ro độ cong khi giá biến động",
  ],
  [
    "Volatility inferred from an ask",
    "Biến động suy từ giá mua được",
    "A model inversion of that side, not reported realized volatility",
    "Giá trị giải theo mô hình ở phía đó, không phải biến động thực tế",
  ],
  [
    "Delta-gamma approximation residual",
    "Phần dư của ước lượng delta-gamma",
    "Compare the local estimate with a new full model value",
    "So ước lượng cục bộ với giá mới khi tính lại đầy đủ",
  ],
]);
const controlsCards = cards([
  [
    "Unhedged benchmark on the same price path",
    "Mốc không phòng hộ cùng đường giá",
    "Keep the same physical volume and timing",
    "Giữ nguyên lượng và thời điểm bán hàng thật",
  ],
  [
    "Daily settlement total",
    "Tổng thanh toán biến đổi hằng ngày",
    "Use it once instead of additionally counting full futures gain",
    "Chỉ ghi một lần, không cộng thêm toàn bộ lãi hợp đồng",
  ],
  [
    "Rebalancing shares after a move",
    "Lượng điều chỉnh sau khi giá đổi",
    "Use on the next interval, not the one already elapsed",
    "Dùng cho khoảng sau, không áp ngược khoảng vừa qua",
  ],
  [
    "Collateral returned after close",
    "Tài sản bảo đảm hoàn sau khi đóng",
    "Count it at its release time, not at the earlier call",
    "Chỉ cộng khi được hoàn, không tính vào khoản nộp sớm",
  ],
  [
    "Haircut on noncash collateral",
    "Khấu trừ tài sản bảo đảm không phải tiền",
    "Test eligible value and confirm it can be transferred on time",
    "Tính giá trị đủ chuẩn và xác nhận chuyển kịp",
  ],
  [
    "A no-trade recommendation with residual risk",
    "Đề xuất không giao dịch, còn rủi ro",
    "State who may approve a change and what evidence is needed",
    "Ghi người được duyệt thay đổi và bằng chứng cần có",
  ],
]);
const controlsDiagnose = cards([
  [
    "Both paths have the same terminal P&L but calls at different times",
    "Hai đường có cùng lãi lỗ cuối nhưng khác giờ gọi ký quỹ",
    "Test the minimum cash separately at every cutoff",
    "Thử mức tiền thấp nhất tại từng giờ chót",
  ],
  [
    "A fee-adjusted revenue target is satisfied by an unfunded position",
    "Đạt mục tiêu thu sau phí nếu dùng vị thế thiếu tiền",
    "Treat the result as counterfactual until credit is verified",
    "Chỉ coi là giả định tới khi xác minh được nguồn vay",
  ],
  [
    "The option's positive mark is counted as spendable cash",
    "Đưa giá quyền dương vào tiền có thể chi",
    "Distinguish market value from verified receipts",
    "Tách giá trị thị trường khỏi khoản thu đã xác nhận",
  ],
  [
    "Rebalance calculations ignore the cost of closing stock",
    "Bảng điều chỉnh bỏ phí bán hết cổ phiếu",
    "Count every trade including liquidation in turnover costs",
    "Tính phí mọi lượt giao dịch kể cả thanh lý",
  ],
  [
    "Volume falls but a full hedge is retained",
    "Lượng chịu rủi ro giảm nhưng giữ nguyên phòng hộ toàn bộ",
    "Recheck authorization and excess short size",
    "Kiểm tra lại quyền giao dịch và lượng bán vượt mức",
  ],
  [
    "A memo says a policy breach needs no approval when P&L is positive",
    "Bản đề xuất nói vượt giới hạn không cần duyệt khi lãi",
    "Identify the limit owner and seek the required approval",
    "Xác định người quản lý hạn mức và xin duyệt đúng thẩm quyền",
  ],
]);

export function derivativesExamPools(kind: DerivativesExamKind) {
  const final = kind === "FINAL";
  const series = <T>(make: (n: number) => T) =>
    Array.from({ length: 10 }, (_, i) => make(i + (final ? 14 : 2)));
  const byExam = (list: Pair[], alternative: Pair[]) =>
    final ? [...list.slice(3, 6), ...alternative] : list.slice(0, 5);
  const alternatives: Record<string, Pair[]> = {
    [derivativeMechanicsId]: cards([
      [
        "A marked futures position is closed",
        "Đóng vị thế tương lai đã thanh toán từng ngày",
        "Only subsequent price changes stop affecting the position",
        "Chỉ các biến động từ sau lúc đóng mới không còn tác động",
      ],
      [
        "Daily cash is credited but initial margin remains held",
        "Tiền hằng ngày được ghi có nhưng ký quỹ đầu còn bị giữ",
        "Separate the transferable balance from the tied-up amount",
        "Tách số tiền rút được khỏi khoản còn bị giữ",
      ],
    ]),
    [derivativeHedgingId]: cards([
      [
        "A cross hedge with a lower covariance estimate",
        "Phòng hộ chéo khi ước lượng hiệp phương sai giảm",
        "Recheck the model hedge ratio with the latest paired observations",
        "Tính lại tỷ lệ theo các quan sát ghép mới",
      ],
      [
        "Spot and futures both fall but local basis strengthens",
        "Hai giá cùng giảm nhưng giá cơ sở địa phương tăng",
        "A matched selling hedge receives a higher effective price than otherwise",
        "Phòng hộ bán đúng lượng cho giá thực nhận cao hơn so với khi giá cơ sở thấp hơn",
      ],
    ]),
    [derivativeForwardId]: cards([
      [
        "A one-year effective 5% rate",
        "Lãi suất hiệu dụng một năm 5%",
        "Use 1/1.05 for a matching one-year cash receipt",
        "Dùng 1/1,05 cho khoản đến sau đúng một năm",
      ],
      [
        "New delivery price 104, old long 100 and D=0.95",
        "Giá giao mới 104, vị thế mua cũ 100 và D=0,95",
        "The matched long mark is 3.8 today",
        "Hiện giá vị thế mua khớp điều khoản là 3,8",
      ],
    ]),
    [derivativeSwapsId]: cards([
      [
        "Floating loan at index plus a margin",
        "Khoản vay theo chỉ số cộng biên độ",
        "A matched pay-fixed swap leaves the loan spread in borrowing cost",
        "Hoán đổi trả cố định khớp vẫn để lại biên độ lãi vay",
      ],
      [
        "Contract specifies in-arrears observations",
        "Hợp đồng lấy quan sát trong kỳ",
        "Wait for the final required observations before fixing the exact coupon",
        "Chờ đủ các quan sát cuối trước khi chốt tiền lãi chính xác",
      ],
    ]),
    [derivativeOptionsId]: cards([
      [
        "Physically settled short put assigned",
        "Bán quyền bán giao tài sản và đã bị phân bổ nghĩa vụ",
        "Prepare to buy underlying units at the strike",
        "Chuẩn bị mua lượng tài sản cơ sở theo giá thực hiện",
      ],
      [
        "Call premium 8; strike 100; terminal stock 105",
        "Phí quyền mua 8; giá thực hiện 100; cổ phiếu cuối kỳ 105",
        "The buyer exercises economically but loses 3 per unit after premium",
        "Thực hiện quyền có lợi nhưng người mua lỗ 3 mỗi đơn vị sau phí",
      ],
    ]),
    [derivativeBinomialId]: cards([
      [
        "Bank growth exceeds both stock factors",
        "Hệ số tiền lớn hơn cả hai hệ số cổ phiếu",
        "The modeled stock and bank inputs imply an arbitrage",
        "Đầu vào cổ phiếu và tiền hàm ý cơ hội kinh doanh chênh lệch",
      ],
      [
        "A vanilla European claim's final node",
        "Nút cuối của quyền châu Âu thông thường",
        "Start the backward calculation at its contractual payoff",
        "Bắt đầu tính lùi từ dòng tiền theo hợp đồng",
      ],
    ]),
    [derivativeBsmId]: cards([
      [
        "European call premium below its zero-volatility bound",
        "Giá quyền mua châu Âu dưới cận khi biến động bằng không",
        "Verify terms before attempting any implied-volatility solve",
        "Kiểm tra điều khoản trước khi giải biến động hàm ý",
      ],
      [
        "Short 200 call units with delta 0.55",
        "Bán 200 đơn vị quyền mua có delta 0,55",
        "Buy 110 shares to offset the initial signed delta",
        "Mua 110 cổ phiếu để bù delta có dấu ban đầu",
      ],
    ]),
    [derivativeControlsId]: cards([
      [
        "Terminal cash and option settlement are on different clocks",
        "Tiền bán và tiền quyền về khác giờ",
        "Verify the gap at the earlier payment rather than promising to use the later receipt",
        "Kiểm tra thiếu tiền tại mốc sớm thay vì hứa sẽ dùng khoản về sau",
      ],
      [
        "Haircut of 20% on eligible collateral worth 100",
        "Tài sản đủ chuẩn trị giá 100 bị khấu trừ 20%",
        "Only 80 can be counted if it is deliverable by the cutoff",
        "Chỉ tính 80 nếu chuyển được trước hạn",
      ],
    ]),
  };
  const finalDiagnostics: Record<string, Pair[]> = {
    [derivativeForwardId]: cards([
      [
        "Long at strike 102 and replacement short at 100",
        "Mua cũ giá 102 và bán mới giá 100",
        "A matched long value is negative even if the spot rose since inception",
        "Giá trị vị thế mua âm dù giao ngay có thể tăng từ khi ký",
      ],
      [
        "Reverse-carry calculation ignores the stock-lending fee",
        "Chiều bán khống bỏ phí mượn cổ phiếu",
        "Reduce the resulting executable edge by that fee",
        "Trừ phí đó khỏi mức chênh thực sự giao dịch được",
      ],
    ]),
    [derivativeBinomialId]: cards([
      [
        "At a permitted put node, exercise pays 24 and continuation is 22",
        "Tại nút được thực hiện quyền bán, nhận ngay 24 và chờ đáng 22",
        "Exercise and use 24 at this node",
        "Thực hiện và dùng giá trị 24 tại nút này",
      ],
      [
        "One option's hedge delta is negative but the writer buys shares for replication",
        "Delta quyền âm nhưng người bán quyền mua cổ phiếu để tái tạo",
        "Use negative shares for the replicating stock leg",
        "Dùng lượng cổ phiếu âm cho vế tái tạo",
      ],
    ]),
    [derivativeControlsId]: cards([
      [
        "Liquidity is below the reserve but the gross payment can be sent",
        "Có thể trả đủ nhưng tiền còn lại dưới dự trữ",
        "Report a reserve breach separately from a payment default",
        "Báo vi phạm dự trữ riêng với tình trạng không trả được",
      ],
      [
        "Futures coverage meets the base sales target, not the stressed basis target",
        "Phòng hộ đạt mục tiêu thu ở cơ sở nhưng không đạt khi chênh lệch xấu đi",
        "Record the stressed revenue shortfall and who owns the limit",
        "Ghi phần hụt doanh thu khi căng thẳng và người quản lý hạn mức",
      ],
    ]),
  };
  type Choice = ReturnType<typeof one>;
  const pool = (
    id: string,
    baseline: (n: number) => Choice,
    apply: (n: number) => Choice,
    journey: Pair[],
    diagnose = journey,
  ) => {
    // Scope is resolved by composeAssessment. Keep each full grouping distinct between exams.
    const bank = analyticsPool(id, {
      easy: [{ key: "interpret", cases: series(baseline) }],
      medium: [],
      hard: [{ key: "apply", cases: series(apply) }],
      match: byExam(journey, alternatives[id]!),
      diagnose: byExam(diagnose, finalDiagnostics[id] ?? alternatives[id]!),
    });
    return bank;
  };
  const mechanics = pool(
    derivativeMechanicsId,
    (n) => {
      const count = n + 2,
        units = 25,
        tick = 0.2;
      return one(
        p(
          "Tick invoice: " +
            count +
            " futures lots each cover 25 units. One adverse tick moves the quote by 0.20 VND per unit. What is the signed movement P&L?",
          "Tính theo bước giá: " +
            count +
            " hợp đồng tương lai, mỗi hợp đồng 25 đơn vị. Một bước bất lợi làm giá đổi 0,20 đồng mỗi đơn vị. Lãi lỗ do giá có dấu là bao nhiêu?",
        ),
        amount(-count * units * tick),
        amount(count * units * tick),
        amount(-count * tick),
        amount(-count * units),
      );
    },
    (n) => {
      const units = n * 15,
        fee = 3 + n,
        open = 76 + n,
        mid = open + 2,
        close = open - 3;
      return both(
        p(
          "Daily marks: short " +
            units +
            " units at " +
            open +
            ", first settlement " +
            mid +
            ", final settlement " +
            close +
            ". Total fee " +
            fee +
            " in the same currency. Select first variation cash and cumulative result net of fee.",
          "Thanh toán hằng ngày: bán " +
            units +
            " đơn vị ở " +
            open +
            ", giá thanh toán đầu " +
            mid +
            ", cuối " +
            close +
            ". Tổng phí " +
            fee +
            " cùng đồng tiền. Chọn tiền biến đổi đầu kỳ và tổng kết quả sau phí.",
        ),
        labeled(
          p("First variation", "Tiền biến đổi lần đầu"),
          units * (open - mid),
        ),
        labeled(p("Net result", "Kết quả ròng"), units * (open - close) - fee),
        labeled(
          p("First variation", "Tiền biến đổi lần đầu"),
          units * (mid - open),
        ),
        labeled(p("Net result", "Kết quả ròng"), units * (mid - close) - fee),
      );
    },
    mechanicsCards,
  );
  const hedge = pool(
    derivativeHedgingId,
    (n) => {
      const spot = 77 + n,
        futures = spot + 6 + n;
      return one(
        p(
          "Basis convention: local spot " +
            spot +
            ", matched futures " +
            futures +
            ". Using spot minus futures, what is basis?",
          "Quy ước giá cơ sở: giao ngay địa phương " +
            spot +
            ", tương lai khớp " +
            futures +
            ". Lấy giao ngay trừ tương lai, chênh lệch cơ sở bằng bao nhiêu?",
        ),
        amount(spot - futures),
        amount(futures - spot),
        amount(spot + futures),
        amount(0),
      );
    },
    (n) => {
      const tons = 100 + 10 * n,
        hedged = (3 + n) * 10,
        spot = 74 + n,
        open = 88 + n,
        close = 79 + n,
        fees = (n + 3) * 0.25;
      return both(
        p(
          "Partial sale hedge: sell " +
            tons +
            " tonnes at " +
            spot +
            " per tonne; hedge " +
            hedged +
            " tonnes short from " +
            open +
            " to " +
            close +
            ". Total fee " +
            amount(fees)[0] +
            ". Select the cash-only receipts and the net hedged receipts.",
          "Phòng hộ một phần: bán " +
            tons +
            " tấn giá " +
            spot +
            " mỗi tấn; bán tương lai cho " +
            hedged +
            " tấn từ " +
            open +
            " đến " +
            close +
            ". Tổng phí " +
            amount(fees)[1] +
            ". Chọn tiền bán hàng thật và thu ròng sau phòng hộ.",
        ),
        labeled(p("Cash-only receipts", "Chỉ thu hàng thật"), tons * spot),
        labeled(
          p("Hedged net", "Thu ròng sau phòng hộ"),
          tons * spot + hedged * (open - close) - fees,
        ),
        labeled(p("Cash-only receipts", "Chỉ thu hàng thật"), hedged * spot),
        labeled(
          p("Hedged net", "Thu ròng sau phòng hộ"),
          tons * spot + tons * (open - close) - fees,
        ),
      );
    },
    hedgeCards,
  );
  const forward = pool(
    derivativeForwardId,
    (n) => {
      const s = 149 + 3 * n,
        d = 0.95,
        income = n;
      return one(
        p(
          "Known income: spot " +
            s +
            ", income present value " +
            income +
            ", maturity discount factor 0.95. Under frictionless replication, find the delivery price.",
          "Thu nhập đã biết: giao ngay " +
            s +
            ", hiện giá thu nhập " +
            income +
            ", hệ số đáo hạn 0,95. Tìm giá giao theo mô hình tái tạo không ma sát.",
        ),
        amount((s - income) / d),
        amount((s + income) / d),
        amount((s - income) * d),
        amount(s / d),
      );
    },
    (n) => {
      const old = 85 + n,
        current = old + 4 + n,
        d = 0.97;
      return both(
        p(
          "Same-date forward offset: old long pays " +
            old +
            ", a new short receives " +
            current +
            ". With D=0.97, select terminal net and mark today.",
          "Bù kỳ hạn cùng ngày: vị thế mua cũ trả " +
            old +
            ", vị thế bán mới nhận " +
            current +
            ". Với D=0,97, chọn tiền ròng cuối kỳ và giá trị hôm nay.",
        ),
        labeled(p("Terminal net", "Ròng đáo hạn"), current - old),
        labeled(p("Current mark", "Hiện giá"), d * (current - old)),
        labeled(p("Terminal net", "Ròng đáo hạn"), old - current),
        labeled(p("Current mark", "Hiện giá"), (current - old) / d),
      );
    },
    forwardCards,
    forwardDiagnose,
  );
  const swaps = pool(
    derivativeSwapsId,
    (n) => {
      const notional = 40 + 2 * n,
        fixed = 6.2,
        float = 5 + (n % 4) / 10;
      return one(
        p(
          "Swap cutoff: fixed payer on " +
            notional +
            " billion VND pays 6.20% and receives " +
            amount(float)[0] +
            "%, accrual 0.25. Select signed net receipt in million VND.",
          "Hạn trả hoán đổi: bên trả cố định trên " +
            notional +
            " tỷ đồng trả 6,20%, nhận " +
            amount(float)[1] +
            "%, phần năm 0,25. Chọn thu ròng có dấu, theo triệu đồng.",
        ),
        amount(2.5 * notional * (float - fixed)),
        amount(2.5 * notional * (fixed - float)),
        amount(10 * notional * (float - fixed)),
        amount(2.5 * notional * float),
      );
    },
    (n) => {
      const S = 25_400 + 25 * n,
        u = 100 + n * 10,
        v = u * 25;
      const usd = u * 1.02,
        vnd = v * 1.035;
      return both(
        p(
          "Cross-currency at final date: receive " +
            u +
            " thousand USD principal plus 4% annual interest; pay " +
            v +
            " million VND principal plus 7% annual interest. Half-year accrual, USD factor 0.98, VND factor 0.95, spot " +
            S +
            " VND/USD. Select USD cash in thousands and current VND value in millions.",
          "Ngày cuối hoán đổi: nhận gốc " +
            u +
            " nghìn USD cộng lãi năm 4%; trả gốc " +
            v +
            " triệu đồng cộng lãi năm 7%. Phần năm 0,50, hệ số USD 0,98, VND 0,95 và giao ngay " +
            S +
            " đồng/USD. Chọn tiền thu theo nghìn USD và giá trị hiện tại theo triệu đồng.",
        ),
        labeled(p("USD cash", "Tiền USD"), usd),
        labeled(
          p("VND value", "Giá trị VND"),
          (usd * 0.98 * S) / 1000 - vnd * 0.95,
        ),
        labeled(p("USD cash", "Tiền USD"), usd - u),
        labeled(p("VND value", "Giá trị VND"), (usd * S) / 1000 - vnd),
      );
    },
    swapsCards,
  );
  const options = pool(
    derivativeOptionsId,
    (n) => {
      const k = 110 + n,
        premium = 5 + n / 4,
        st = k + 3 + (n % 3);
      return one(
        p(
          "Call profit: K=" +
            k +
            ", premium " +
            amount(premium)[0] +
            ", terminal stock " +
            st +
            ". No fees or financing. Select nominal profit of one long call per share.",
          "Lãi lỗ quyền mua: K=" +
            k +
            ", phí quyền " +
            amount(premium)[1] +
            ", cổ phiếu cuối kỳ " +
            st +
            ". Không phí giao dịch hay lãi vốn. Chọn lãi lỗ danh nghĩa của một quyền mua trên mỗi cổ phiếu.",
        ),
        amount(st - k - premium),
        amount(st - k),
        amount(st - k + premium),
        amount(-premium - 2),
      );
    },
    (n) => {
      const s = 84 + 2 * n,
        k = s + 2,
        d = 0.945,
        div = 1.2 + n * 0.04,
        c = 10 + n / 4;
      return both(
        p(
          "European parity with dividends: spot " +
            s +
            ", strike " +
            k +
            ", D=0.945, dividend PV " +
            amount(div)[0] +
            ", and call " +
            amount(c)[0] +
            ". Select call minus put and the implied put price.",
          "Ngang giá quyền châu Âu có cổ tức: giao ngay " +
            s +
            ", giá thực hiện " +
            k +
            ", D=0,945, hiện giá cổ tức " +
            amount(div)[1] +
            ", giá quyền mua " +
            amount(c)[1] +
            ". Chọn giá quyền mua trừ quyền bán và giá quyền bán suy ra.",
        ),
        labeled(
          p("Call minus put", "Quyền mua trừ quyền bán"),
          s - div - k * d,
        ),
        labeled(p("Put price", "Giá quyền bán"), c - s + div + k * d),
        labeled(p("Call minus put", "Quyền mua trừ quyền bán"), s - k * d),
        labeled(p("Put price", "Giá quyền bán"), c - s - div + k * d),
      );
    },
    optionsCards,
  );
  const binomial = pool(
    derivativeBinomialId,
    (n) => {
      const R = (103 + n / 2) / 100,
        u = 1.22,
        d = 0.82,
        q = (R - d) / (u - d);
      return one(
        p(
          "Tree weight: u=1.22, d=0.82, one-step bank factor " +
            amount(R, 3)[0] +
            ". Which up weight satisfies risk-neutral stock pricing?",
          "Trọng số cây: u=1,22, d=0,82, hệ số tiền một bước " +
            amount(R, 3)[1] +
            ". Trọng số tăng nào thỏa định giá cổ phiếu trung lập rủi ro?",
        ),
        amount(q, 4),
        amount(1 - q, 4),
        amount((R - d) / u, 4),
        amount(q / R, 4),
      );
    },
    (n) => {
      const immediate = n + 5,
        up = n + 4,
        down = n + 12,
        c = (up * 0.6 + down * 0.4) / 1.04;
      return both(
        p(
          "An exercisable American node has immediate payoff " +
            immediate +
            ". Child values are " +
            up +
            " up and " +
            down +
            " down. Risk-neutral up weight 0.60, R=1.04. Choose continuation and the American node value.",
          "Ở nút được thực hiện kiểu Mỹ, nhận ngay " +
            immediate +
            ". Giá trị kế tiếp " +
            up +
            " khi tăng và " +
            down +
            " khi giảm. Trọng số tăng 0,60, R=1,04. Chọn giá trị chờ và giá trị nút kiểu Mỹ.",
        ),
        labeled(p("Continuation", "Giá trị chờ"), c, 4),
        labeled(
          p("American value", "Giá trị kiểu Mỹ"),
          Math.max(c, immediate),
          4,
        ),
        labeled(p("Continuation", "Giá trị chờ"), up * 0.6 + down * 0.4, 4),
        labeled(
          p("American value", "Giá trị kiểu Mỹ"),
          Math.min(c, immediate),
          4,
        ),
      );
    },
    binomialCards,
    binomialDiagnose,
  );
  const bsm = pool(
    derivativeBsmId,
    (n) => {
      const raw = 20 + n,
        change = 2 + (n % 3);
      return one(
        p(
          "Vega unit check: raw vega " +
            raw +
            " per 1.00 of annual decimal volatility. Volatility falls " +
            change +
            " percentage points. What is the local change, holding other inputs fixed?",
          "Đổi đơn vị vega: vega gốc " +
            raw +
            " cho 1,00 biến động năm dạng thập phân. Biến động giảm " +
            change +
            " điểm phần trăm. Giữ các đầu vào khác, giá quyền đổi gần đúng bao nhiêu?",
        ),
        amount((-raw * change) / 100),
        amount((raw * change) / 100),
        amount(-raw * change),
        amount((-raw * change) / 10000, 4),
      );
    },
    (n) => {
      const ds = n - 10,
        delta = 0.58,
        gamma = 0.024,
        v = 25,
        shock = 0.03,
        elapsed = 7,
        theta = -7.3,
        full = 4 + n * 0.29;
      const est =
        delta * ds +
        0.5 * gamma * ds ** 2 +
        v * shock +
        (theta * elapsed) / 365;
      return both(
        p(
          "BSM shock: spot rises " +
            ds +
            ", volatility rises three points, and seven Actual/365 days pass. Delta 0.58, gamma 0.024, raw vega 25, annual calendar theta -7.30, full repricing change " +
            amount(full)[0] +
            ". Select the four-term estimate and full change less estimate.",
          "Cú sốc BSM: giá tăng " +
            ds +
            ", biến động tăng ba điểm, qua bảy ngày Actual/365. Delta 0,58, gamma 0,024, vega gốc 25, theta năm theo lịch -7,30, tính lại giá cho mức đổi " +
            amount(full)[1] +
            ". Chọn ước lượng bốn phần và phần tính lại trừ ước lượng.",
        ),
        labeled(p("Local estimate", "Ước lượng cục bộ"), est, 4),
        labeled(p("Residual", "Phần dư"), full - est, 4),
        labeled(
          p("Local estimate", "Ước lượng cục bộ"),
          est - 0.5 * gamma * ds ** 2,
          4,
        ),
        labeled(p("Residual", "Phần dư"), est - full, 4),
      );
    },
    bsmCards,
  );
  const controls = pool(
    derivativeControlsId,
    (n) => {
      const cash = 130 + n * 7,
        reserve = 18 + (n % 4),
        im = 7,
        vm = 10 + (n % 4);
      return one(
        p(
          "Cutoff size: free cash " +
            cash +
            ", operating reserve " +
            reserve +
            ", initial posting " +
            im +
            " and separate adverse VM " +
            vm +
            " per contract. What is the largest funded integer?",
          "Quy mô theo hạn: tiền tự do " +
            cash +
            ", dự trữ " +
            reserve +
            ", ký quỹ đầu " +
            im +
            " và nộp riêng tiền biến đổi bất lợi " +
            vm +
            " mỗi hợp đồng. Tối đa đủ tiền bao nhiêu hợp đồng nguyên?",
        ),
        amount(Math.floor((cash - reserve) / (im + vm)), 0),
        amount(Math.ceil((cash - reserve) / (im + vm)) + 1, 0),
        amount(cash - reserve, 0),
        amount(Math.floor((cash - reserve) / (im + vm)) - 1, 0),
      );
    },
    (n) => {
      const cash = 100 + n,
        target = 2100 + n * 4,
        b = target - 100,
        con = 14;
      return both(
        p(
          "Funded decision: a cutoff leaves " +
            cash +
            " cash and costs 17 per short, with a 20 reserve. The physical sale earns " +
            b +
            " and the target is " +
            target +
            ". Each surviving short adds 14. Select funded capacity and minimum size for revenue.",
          "Quyết định có vốn: trước hạn có " +
            cash +
            " tiền, mỗi hợp đồng cần 17 và phải dự trữ 20. Tiền bán " +
            b +
            ", mục tiêu " +
            target +
            ". Mỗi hợp đồng giữ được góp 14. Chọn trần đủ tiền và số tối thiểu đạt mục tiêu.",
        ),
        labeled(
          p("Funded size", "Số đủ tiền"),
          Math.floor((cash - 20) / 17),
          0,
        ),
        labeled(
          p("Revenue size", "Số đạt mục tiêu"),
          Math.ceil((target - b) / con),
          0,
        ),
        labeled(
          p("Funded size", "Số đủ tiền"),
          Math.floor((cash - 20) / 17) + 1,
          0,
        ),
        labeled(
          p("Revenue size", "Số đạt mục tiêu"),
          Math.floor((target - b) / con),
          0,
        ),
      );
    },
    controlsCards,
    controlsDiagnose,
  );
  return [
      mechanics,
      hedge,
      forward,
      swaps,
      options,
      binomial,
      ...(final ? [bsm, controls] : []),
    ];
}

export function derivativesExam(kind: DerivativesExamKind) {
  return composeAssessment(derivativesExamId(kind), derivativesExamPools(kind), kind);
}
