import { check } from "../r-returns-examples";
import { stats, work as w, type AppliedSection } from "./model";

const contract = (id: number) => `case_id <- "D0${id}"`;
const hedge = (id: number, count: number, physical: number) =>
  `${contract(id)}\ncontracts <- ${count}\nphysical <- ${physical}`;
const option = (id: number, kind: string, position: number) =>
  `${contract(id)}\nkind <- "${kind}"\nposition <- ${position}`;
const bs = (id: number, step: number) => `${contract(id)}\nstep <- ${step}`;
const sim = (id: number, n: number, seed: number) =>
  `${contract(id)}\npaths <- ${n}\nseed <- ${seed}`;
const row = `z <- d[d$case_id == case_id, ]
stopifnot(nrow(z) == 1)`;
const inputs = `${row}
S <- z$spot
K <- z$strike
r <- z$rate_pct / 100
sigma <- z$vol_pct / 100
T <- z$tenor_years
stopifnot(S > 0, K > 0, sigma > 0, T > 0)
call <- function(s, v) {
  d1 <- (log(s / K) + (r + v^2 / 2) * T) / (v * sqrt(T))
  d2 <- d1 - v * sqrt(T)
  s * pnorm(d1) - K * exp(-r * T) * pnorm(d2)
}`;
const blackScholes = [
  "Black & Scholes (1973): The Pricing of Options and Corporate Liabilities",
  "https://doi.org/10.1086/260062",
] as const;

export const derivatives: AppliedSection = {
  key: "r-derivatives",
  file: "riverbank-derivatives.csv",
  fields: [
    "Eight independent synthetic contract cases. spot, strike, premium, expiry_spot, fut_open and fut_close are quoted in currency units per underlying unit; multiplier converts one price-point move to cash per contract. rate_pct and vol_pct are annual percentage inputs; tenor_years is time to option expiry. The futures marks and option valuation columns in a row are separate teaching inputs, not a single market snapshot.",
    "Tám hợp đồng giả lập độc lập. spot, strike, premium, expiry_spot, fut_open và fut_close tính theo đơn vị tiền mỗi đơn vị cơ sở; multiplier đổi một điểm giá sang tiền mỗi hợp đồng. rate_pct, vol_pct là đầu vào phần trăm theo năm; tenor_years là thời gian đến đáo hạn theo năm. Giá đánh dấu tương lai và đầu vào quyền chọn trong một dòng là tình huống giảng dạy riêng, không phải một ảnh chụp thị trường.",
  ],
  brief: [
    "Build three separate quantities: futures settlement cash flow, option payoff net of a premium, and expected discounted European option value. Use consistent contract units before comparing amounts and compare Monte Carlo prices to the closed form under the same model.",
    "Tách ba đại lượng: dòng tiền thanh toán hợp đồng tương lai, dòng tiền quyền chọn ròng phí và giá trị kỳ vọng chiết khấu của quyền chọn châu Âu. Thống nhất đơn vị hợp đồng trước khi so và đối chiếu Monte Carlo với công thức đóng dưới cùng mô hình.",
  ],
  recipes: {
    futures: {
      concept: [
        "A futures contract is a binding standardized position, not the right to walk away. Daily marking to market credits or debits changes in settlement value. For a linear quotation, cash P&L equals signed contracts × multiplier × (new settlement minus old settlement). Positive contracts mean long; negative mean short.",
        "Hợp đồng tương lai là vị thế chuẩn hóa có nghĩa vụ, không phải quyền được bỏ. Đánh dấu theo giá thị trường ghi có hoặc nợ thay đổi giá thanh toán. Với báo giá tuyến tính, lãi lỗ tiền bằng số hợp đồng có dấu × hệ số nhân × (giá thanh toán mới trừ cũ). Số dương là mua, số âm là bán.",
      ],
      method: [
        "1. Identify both futures settlements and contract multiplier for the same contract. Compute the signed change and the resulting settlement cash flow.\n2. For a stylized physical hedge, pair the hypothetical spot move from spot to expiry_spot with the two selected futures marks. Compute physical P&L = held units × spot move, then add futures P&L.\n3. Use consistent signs and distinguish cash P&L from a return on posted margin, which is not computed here.",
        "1. Xác định hai giá thanh toán tương lai và hệ số nhân của cùng hợp đồng. Tính thay đổi có dấu và dòng tiền thanh toán.\n2. Trong phòng hộ minh họa, ghép thay đổi giá giao ngay giả định từ spot đến expiry_spot với hai giá đánh dấu tương lai đã chọn. Lãi lỗ cơ sở là số đơn vị nắm giữ × thay đổi giá; cộng lãi lỗ tương lai.\n3. Giữ dấu nhất quán và phân biệt lãi lỗ tiền với lợi suất trên ký quỹ, không tính ở đây.",
      ],
      read: [
        "The line with mark-to-market is cash for the whole futures position. Net cash combines hypothetical physical and futures moves, not contract values or margin balances.",
        "Dòng đánh dấu là tiền toàn vị thế tương lai. Tiền ròng gộp biến động giả định cơ sở và tương lai, không phải giá trị hợp đồng hay số dư ký quỹ.",
      ],
      limits: [
        "The hedge can be imperfect because spot and futures do not move one-for-one, multipliers are discrete, and margin cash flows can precede physical delivery. Initial margin is not the maximum possible loss.",
        "Phòng hộ có thể không hoàn hảo vì giao ngay và tương lai không đổi giống hệt, số hợp đồng rời rạc và dòng tiền ký quỹ có thể đến trước giao hàng. Ký quỹ ban đầu không phải mức lỗ tối đa.",
      ],
      source: [
        "CME Group: Daily mark-to-market",
        "https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market",
      ],
      code: `${row}
dF <- z$fut_close - z$fut_open
dS <- z$expiry_spot - z$spot
future <- contracts * z$multiplier * dF
cash <- physical * dS
show("Futures / spot price change", c(dF, dS))
show("Futures mark-to-market / physical / net cash", c(future, cash, future + cash))
show("Change in spot-minus-futures basis", dS - dF)`,
    },
    payoff: {
      concept: [
        "A European call pays max(S_T−K,0) per unit at expiry; a European put pays max(K−S_T,0). S_T is the terminal underlying price and K is the strike. The long holder's profit subtracts the premium paid. An option can finish in the money and still make a loss after the premium. Here profit is nominal, ignoring financing of the premium.",
        "Quyền mua châu Âu trả max(S_T−K,0) mỗi đơn vị khi đáo hạn; quyền bán trả max(K−S_T,0). S_T là giá cuối và K là giá thực hiện. Lợi nhuận bên mua trừ phí đã trả. Quyền có giá trị thực hiện nhưng vẫn có thể lỗ sau phí. Ở đây tính lợi nhuận danh nghĩa, bỏ qua chi phí tài trợ phí.",
      ],
      method: [
        "1. Use the quoted strike and expiry price from one contract case. Choose call or put and compute the nonnegative long payoff.\n2. Multiply both payoff and premium by signed position units. For negative position the premium has been received, so profit becomes premium less payoff for one written unit.\n3. Solve long profit = 0. The call break-even is K+premium; the put break-even is K−premium if it is nonnegative. Separate a payoff chart from a profit chart.",
        "1. Lấy giá thực hiện và giá đáo hạn từ một hợp đồng. Chọn quyền mua hoặc bán và tính dòng tiền bên mua không âm.\n2. Nhân cả dòng tiền và phí với số đơn vị có dấu. Với vị thế âm, phí đã thu nên lợi nhuận của một đơn vị bán là phí trừ dòng tiền phải trả.\n3. Giải lợi nhuận bên mua bằng 0. Hòa vốn quyền mua K+phí; quyền bán K−phí nếu không âm. Tách hình dòng tiền quyền khỏi hình lợi nhuận.",
      ],
      read: [
        "The break-even is an underlying price, while payoff/profit are cash for the chosen number of underlying units. Reversing position flips cash values, not the strike.",
        "Điểm hòa vốn là giá cơ sở, còn dòng tiền và lợi nhuận là tiền của số đơn vị chọn. Đảo vị thế đổi dấu tiền, không đổi giá thực hiện.",
      ],
      limits: [
        "Today's option fair value is not its one realized payoff, and today's premium is not the strike. Payoff diagrams ignore interim liquidity and exercise/settlement details; this example does not model early exercise.",
        "Giá hợp lý hiện tại không phải một dòng tiền thực tế, và phí hôm nay không phải giá thực hiện. Sơ đồ dòng tiền bỏ qua thanh khoản trong kỳ và chi tiết thực hiện/thanh toán; ví dụ không mô hình hóa thực hiện sớm.",
      ],
      source: blackScholes,
      code: `${row}
stopifnot(kind %in% c("call", "put"))
pay <- function(s) if (kind == "call") pmax(s - z$strike, 0) else pmax(z$strike - s, 0)
cash <- position * pay(z$expiry_spot)
profit <- cash - position * z$premium
show("Strike / expiry underlying price", c(z$strike, z$expiry_spot))
show("Position payoff / initial premium paid / nominal profit", c(cash, position * z$premium, profit))
show("Long break-even underlying price", z$strike + if (kind == "call") z$premium else -z$premium)`,
    },
    valuation: {
      concept: [
        "Black–Scholes values a European option under lognormal risk-neutral dynamics with constant volatility, continuous compounding, and here no dividends. It discounts expected payoff under that model, not the sample's realized terminal price. Greeks are local sensitivities: delta is price change per spot unit, gamma is change in delta per spot unit, and vega measures change per volatility unit.",
        "Black–Scholes định giá quyền châu Âu theo động lực log chuẩn trung lập rủi ro, biến động không đổi, ghép liên tục và ở đây không cổ tức. Mô hình chiết khấu kỳ vọng dòng tiền, không dùng giá cuối thực tế mẫu. Các hệ số Hy Lạp đo độ nhạy cục bộ: delta là đổi giá quyền mỗi đơn vị giá cơ sở, gamma là đổi delta mỗi đơn vị cơ sở, vega đo đổi giá khi biến động đổi.",
      ],
      method: [
        "1. Convert r and σ from annual percent to decimals and keep T in years. Compute d1 and d2 from log moneyness log(S/K), then use the normal cumulative function.\n2. Use European put–call parity P = C − S + Kexp(−rT) in this no-dividend setup. Reconcile C−P with S−present-value(strike).\n3. Estimate call delta and gamma with symmetric spot bumps. Estimate call vega per +1 volatility percentage point with centered bumps of ±0.005 in decimal volatility, a total width of one point.",
        "1. Đổi r và σ từ phần trăm năm sang thập phân, giữ T theo năm. Tính d1, d2 từ log(S/K), rồi dùng hàm tích lũy chuẩn.\n2. Dùng ngang bằng quyền bán–mua châu Âu P = C − S + Kexp(−rT) khi không cổ tức. Đối chiếu C−P với S−giá trị hiện tại của giá thực hiện.\n3. Xấp xỉ delta, gamma quyền mua bằng thay đổi giá cơ sở đối xứng. Ước vega trên +1 điểm phần trăm biến động bằng hai bước ±0,005 theo thập phân, tổng khoảng một điểm.",
      ],
      read: [
        "Call and put are currency per underlying unit. The parity difference compares two sides of the same identity. Delta and gamma depend on the spot bump used; large bumps report an average, not an exact local derivative.",
        "Giá quyền mua và bán tính theo tiền mỗi đơn vị cơ sở. Hai vế ngang bằng phải khớp. Delta, gamma phụ thuộc bước thay giá; bước lớn báo trung bình, không phải đạo hàm cục bộ chính xác.",
      ],
      limits: [
        "An American option and a dividend-paying underlying need different assumptions. Pricing inputs here are invented; a well-reconciled formula is not evidence of actual tradable price or hedge performance.",
        "Quyền chọn Mỹ và tài sản trả cổ tức cần giả định khác. Đầu vào ở đây giả lập; công thức khớp không chứng minh giá giao dịch hay hiệu quả phòng hộ thật.",
      ],
      source: blackScholes,
      code: `${inputs}
stopifnot(S > step, sigma > .005)
C <- call(S, sigma)
P <- C - S + K * exp(-r * T)
above <- call(S + step, sigma)
below <- call(S - step, sigma)
show("Call / put per unit", c(C, P))
show("Parity C minus P / spot minus discounted strike", c(C - P, S - K * exp(-r * T)))
show("Delta / gamma / vega per volatility point",
     c((above - below) / (2 * step), (above - 2 * C + below) / step^2,
       call(S, sigma + .005) - call(S, sigma - .005)))`,
    },
    monte: {
      concept: [
        "Monte Carlo pricing estimates an expectation by averaging sampled outcomes. In a no-dividend Black–Scholes model, log terminal price is log(S)+(r−σ²/2)T+σ√T·Z with standard normal Z. The r drift is for the pricing measure, not an expected market return. Each draw yields a discounted European call payoff.",
        "Monte Carlo ước kỳ vọng bằng trung bình các kết quả lấy mẫu. Trong Black–Scholes không cổ tức, log giá cuối là log(S)+(r−σ²/2)T+σ√T·Z với Z chuẩn tắc. Độ trôi r thuộc độ đo định giá, không phải lợi suất thị trường kỳ vọng. Mỗi mẫu cho một dòng tiền quyền mua châu Âu được chiết khấu.",
      ],
      method: [
        "1. Set the random seed, draw independent normals and simulate terminal prices. Do not average terminal prices before applying the nonlinear payoff.\n2. Discount each payoff and take the average. Its estimated Monte Carlo standard error is sample SD of discounted payoffs divided by √paths.\n3. Compare with the closed-form value under the same inputs. A rough 95% simulation interval is estimate ±1.96 SE; it covers numerical sampling uncertainty, not calibration or model uncertainty.",
        "1. Đặt hạt giống, lấy nhiễu chuẩn độc lập và mô phỏng giá cuối. Không lấy trung bình giá cuối trước khi áp dòng tiền phi tuyến.\n2. Chiết khấu từng dòng tiền rồi lấy trung bình. Sai số chuẩn Monte Carlo là độ lệch chuẩn mẫu của dòng tiền chiết khấu chia √số mẫu.\n3. So với công thức đóng cùng đầu vào. Khoảng mô phỏng 95% gần đúng là ước lượng ±1,96 SE; nó phản ánh nhiễu tính toán, không phản ánh sai mô hình hay sai hiệu chỉnh.",
      ],
      read: [
        "Measured price minus closed form can have either sign. Compare the gap to estimated SE. Doubling the draws does not cut SE in half; about four times as many draws are needed if payoff variance is comparable.",
        "Giá ước lượng trừ công thức đóng có thể mang hai dấu. So chênh với SE. Gấp đôi số mẫu không giảm một nửa SE; cần khoảng gấp bốn nếu phương sai dòng tiền tương đương.",
      ],
      limits: [
        "Choosing only a seed that matches the closed form makes reproducibility misleading. Terminal-only draws are not sufficient for path-dependent payoffs or early exercise. More draws do not correct assumptions.",
        "Chỉ chọn hạt giống cho số gần công thức đóng làm sai lệch khả năng tái lập. Chỉ lấy giá cuối không đủ cho quyền phụ thuộc đường đi hay thực hiện sớm. Tăng mẫu không sửa giả định.",
      ],
      source: stats(
        "Normal",
        "R stats: Normal draws and cumulative probabilities",
      ),
      code: `${inputs}
stopifnot(paths >= 2)
RNGkind("Mersenne-Twister", "Inversion")
set.seed(seed)
ST <- S * exp((r - sigma^2 / 2) * T + sigma * sqrt(T) * rnorm(paths))
discounted <- exp(-r * T) * pmax(ST - K, 0)
est <- mean(discounted)
se <- sd(discounted) / sqrt(paths)
exact <- call(S, sigma)
show("MC price / closed form / SE", c(est, exact, se))
show("Price minus closed form", est - exact)
show("Approx. simulation interval", est + c(-1, 1) * 1.96 * se)`,
    },
  },
  lessons: {
    brief: w(
      "payoff",
      ["Derivatives desk brief", "Yêu cầu bàn phái sinh"],
      option(1, "call", 1),
      option(2, "call", 1),
      [
        "First separate the right at expiry from the premium paid to acquire it.",
        "Trước hết tách quyền lúc đáo hạn khỏi phí mua quyền.",
      ],
      [
        "For an out-of-the-money call the payoff is zero but profit is negative by the paid premium.",
        "Quyền mua ngoài tiền có dòng tiền 0 nhưng lợi nhuận âm bằng phí đã trả.",
      ],
    ),
    "futures-concept": w(
      "futures",
      [
        "Compute signed futures marking to market",
        "Tính đánh dấu hợp đồng tương lai có dấu",
      ],
      hedge(1, 2, 0),
      hedge(1, -2, 0),
      [
        "Both traders use the same contract and settlement move but opposite positions.",
        "Hai người dùng cùng hợp đồng và thay đổi giá nhưng vị thế ngược.",
      ],
      [
        "The mark-to-market amount reverses sign. The multiplier and basis move are unchanged.",
        "Tiền đánh dấu đảo dấu. Hệ số nhân và thay đổi chênh giao ngay–tương lai không đổi.",
      ],
    ),
    "futures-worked": w(
      "futures",
      [
        "Reconcile contract size and hedge cash flows",
        "Đối chiếu quy mô hợp đồng và dòng tiền phòng hộ",
      ],
      hedge(2, -3, 150),
      hedge(2, -2, 150),
      [
        "The desk holds a long physical position and chooses an integer number of short contracts.",
        "Bộ phận nắm hàng cơ sở và chọn số nguyên hợp đồng bán.",
      ],
      [
        "The physical P&L is unchanged. One fewer short contract changes the cash hedge by a single signed settlement amount.",
        "Lãi lỗ cơ sở giữ nguyên. Bán ít hơn một hợp đồng làm đổi phòng hộ đúng một dòng tiền thanh toán có dấu.",
      ],
    ),
    "futures-practice": w(
      "futures",
      [
        "Explain why matching units does not eliminate basis risk",
        "Giải thích vì sao khớp số đơn vị vẫn còn rủi ro cơ sở",
      ],
      hedge(4, -4, 100),
      hedge(4, 0, 100),
      [
        "Even equal physical and futures quantities can have different per-unit changes.",
        "Dù hai lượng đơn vị bằng nhau, thay đổi mỗi đơn vị có thể khác.",
      ],
      [
        "Removing the futures leg leaves the full physical move. The difference from the hedge is futures cash, not a new quote.",
        "Bỏ vế tương lai còn toàn bộ biến động cơ sở. Hiệu với phòng hộ là tiền tương lai, không phải báo giá mới.",
      ],
    ),
    reading: w(
      "payoff",
      [
        "Distinguish payoff, premium and profit",
        "Phân biệt dòng tiền quyền, phí và lợi nhuận",
      ],
      option(5, "call", 1),
      option(5, "put", 1),
      [
        "With the same strike and terminal price, the party who holds the call has a different right from the put holder.",
        "Cùng giá thực hiện và giá cuối, bên mua quyền mua có quyền khác bên mua quyền bán.",
      ],
      [
        "Compare zero or positive payoff with net results. In-the-money need not mean profitable after the premium.",
        "So dòng tiền 0 hay dương với kết quả ròng. Có giá trị thực hiện không nhất thiết có lãi sau phí.",
      ],
    ),
    lab: w(
      "payoff",
      [
        "Lab: Walk a call through strike and break-even",
        "Thực hành: Đi qua giá thực hiện và điểm hòa vốn",
      ],
      option(1, "call", 1),
      option(6, "call", 1),
      [
        "The calculator shows payoff relative to inputs; compare two realistic terminal-case rows from the file.",
        "Công cụ cho dòng tiền theo đầu vào; so hai tình huống giá cuối trong tệp.",
      ],
      [
        "Read payoff first and premium next. Changing contracts changes the strike and premium together, so the profit signs require both.",
        "Đọc dòng tiền trước rồi phí. Đổi hợp đồng đổi cả giá thực hiện và phí, nên phải dùng cả hai để xét dấu.",
      ],
    ),
    "payoff-concept": w(
      "payoff",
      [
        "Draw payoff and profit on separate lines",
        "Vẽ dòng tiền và lợi nhuận thành hai đường",
      ],
      option(1, "call", 1),
      option(1, "put", 1),
      [
        "Locate the strike kink and the point where net profit crosses zero.",
        "Tìm điểm gãy ở giá thực hiện và chỗ lợi nhuận ròng qua 0.",
      ],
      [
        "Put and call slope on opposite sides of the strike. Flipping option type does not refund the same premium assumed in the teaching case.",
        "Quyền mua và bán có dốc ở hai bên giá thực hiện đối nhau. Đổi loại quyền không hoàn lại phí giả định của bài.",
      ],
    ),
    "payoff-worked": w(
      "payoff",
      [
        "Reconcile long and written option profits",
        "Đối chiếu lợi nhuận bên mua và bên bán quyền",
      ],
      option(7, "put", 2),
      option(7, "put", -2),
      [
        "Switch direction on the same two option units.",
        "Đảo chiều với cùng hai đơn vị quyền chọn.",
      ],
      [
        "Cash signs reverse including the premium flow. The put's long break-even underlying price remains a contract-level number.",
        "Dấu dòng tiền đảo cả phí. Giá cơ sở hòa vốn của bên mua quyền bán vẫn là mức theo hợp đồng.",
      ],
    ),
    "payoff-practice": w(
      "payoff",
      [
        "Evaluate expiry scenarios without assigning probabilities",
        "Đánh giá kịch bản đáo hạn không gán xác suất",
      ],
      option(3, "call", 4),
      option(8, "call", 4),
      [
        "Compare two cases with different strikes and terminal levels.",
        "So hai hợp đồng có giá thực hiện và giá cuối khác.",
      ],
      [
        "Four units multiply cash payoffs and premium but do not multiply the underlying break-even. These cases give outcomes, not expected values.",
        "Bốn đơn vị nhân dòng tiền và phí, không nhân giá cơ sở hòa vốn. Đây là kết quả kịch bản, không phải giá trị kỳ vọng.",
      ],
    ),
    "valuation-concept": w(
      "valuation",
      [
        "Price a European option with consistent annual inputs",
        "Định giá quyền châu Âu với đầu vào năm nhất quán",
      ],
      bs(3, 0.2),
      bs(8, 0.2),
      [
        "Contrast a positive-rate case and a zero-rate case without claiming that rate is the only changed input.",
        "So trường hợp lãi dương và lãi 0 mà không cho rằng chỉ lãi suất đổi.",
      ],
      [
        "Parity reconciles inside both contracts. Differences across rows also reflect spot, strike, volatility or tenor.",
        "Ngang bằng khớp trong cả hai. Khác giữa dòng còn có thể do giá, giá thực hiện, biến động hay kỳ hạn.",
      ],
    ),
    "valuation-worked": w(
      "valuation",
      [
        "Estimate Greeks with spot and volatility bumps",
        "Ước lượng hệ số Hy Lạp bằng dịch giá và biến động",
      ],
      bs(1, 0.1),
      bs(1, 2),
      [
        "Hold the option valuation inputs fixed while changing only the spot finite-difference step.",
        "Giữ đầu vào định giá cố định, chỉ đổi bước sai phân giá.",
      ],
      [
        "Call and put values are unchanged. Delta and gamma may differ because wider bumps average more curvature, while the vega calculation keeps its own bump.",
        "Giá quyền mua và bán không đổi. Delta và gamma có thể khác do bước rộng tính trung bình độ cong; vega vẫn dùng bước riêng.",
      ],
    ),
    "valuation-practice": w(
      "valuation",
      [
        "Use parity to audit a European valuation",
        "Dùng ngang bằng kiểm giá quyền châu Âu",
      ],
      bs(2, 0.2),
      bs(5, 0.2),
      [
        "For each row compare both sides of call-minus-put on the same strike and expiry.",
        "Mỗi dòng so hai vế quyền mua trừ bán cùng giá thực hiện và đáo hạn.",
      ],
      [
        "Equal sides are an arithmetic sanity check, not evidence this simplified model accounts for dividends or early exercise.",
        "Hai vế bằng là đối chiếu tính toán, không chứng minh mô hình xử lý cổ tức hoặc thực hiện sớm.",
      ],
    ),
    practice: w(
      "futures",
      [
        "Audit the residual move from a futures hedge",
        "Đối soát biến động còn lại sau phòng hộ tương lai",
      ],
      hedge(7, -2, 100),
      hedge(7, -1, 100),
      [
        "Compare the basis and actual cash amounts on the same settlement move.",
        "So chênh cơ sở và số tiền thật của phép tính trên cùng biến động thanh toán.",
      ],
      [
        "The basis is a per-unit price difference and does not change when the number of contracts changes.",
        "Chênh cơ sở là hiệu giá mỗi đơn vị và không đổi khi đổi số hợp đồng.",
      ],
    ),
    "r-trace": w(
      "payoff",
      [
        "Trace the payoff floor and signed premium",
        "Theo vết sàn dòng tiền và phí có dấu",
      ],
      option(2, "put", 1),
      option(2, "put", -1),
      [
        "Read the max() floor before assigning the sign and subtracting premium.",
        "Đọc ngưỡng max() trước khi gán dấu và trừ phí.",
      ],
      [
        "For a short put the payoff liability is negative; subtracting a negative premium paid correctly records receipt.",
        "Bên bán quyền bán gánh dòng tiền âm; trừ phí đã trả âm chính là ghi tiền thu.",
      ],
    ),
    "r-code": w(
      "payoff",
      [
        "Write a terminal profit calculation that handles zeros",
        "Viết phép tính lợi nhuận cuối kỳ xử lý dòng tiền 0",
      ],
      option(6, "call", 3),
      option(6, "put", 3),
      [
        "When one payoff is zero, keep the premium in profit.",
        "Khi dòng tiền bằng 0, vẫn giữ phí trong phép tính lợi nhuận.",
      ],
      [
        "The put is out of the money at this terminal price, so the premium is the entire nominal loss of the long put.",
        "Quyền bán ngoài tiền tại giá cuối này, nên phí là toàn bộ lỗ danh nghĩa của vị thế mua quyền bán.",
      ],
    ),
    notebook: w(
      "monte",
      [
        "Reproduce an option valuation in a local R notebook",
        "Tái lập định giá quyền chọn trong sổ tay R cục bộ",
      ],
      sim(3, 3000, 21),
      sim(3, 12000, 21),
      [
        "Create one executable notebook chunk using the complete script below. Save the seed, parameters and results next to the chunk.",
        "Tạo một khối chạy được trong sổ tay bằng mã đầy đủ dưới. Lưu hạt giống, tham số và kết quả bên cạnh.",
      ],
      [
        "With four times as many paths, SE should be roughly half, not exactly half. Preserve the closed-form comparison and do not round payoffs before averaging.",
        "Gấp bốn số mẫu thì SE xấp xỉ một nửa, không đúng tuyệt đối. Giữ so sánh công thức đóng và không làm tròn dòng tiền trước trung bình.",
      ],
    ),
    "monte-concept": w(
      "monte",
      [
        "Discount the expectation of payoff, not the average underlying",
        "Chiết khấu kỳ vọng dòng tiền, không lấy trung bình giá cơ sở",
      ],
      sim(1, 2000, 44),
      sim(1, 8000, 44),
      [
        "The payoff floor is applied to every path before the averaging step.",
        "Áp ngưỡng dòng tiền cho từng mẫu trước khi lấy trung bình.",
      ],
      [
        "SE tends to fall as the sample grows, though the estimate can still move in either direction. The exact benchmark is unchanged.",
        "SE thường giảm khi tăng mẫu dù ước lượng có thể dịch theo hai chiều. Chuẩn đúng không đổi.",
      ],
    ),
    "monte-worked": w(
      "monte",
      [
        "Compare seeded runs to a common analytical target",
        "So các lượt đổi hạt giống với chuẩn giải tích chung",
      ],
      sim(4, 6000, 31),
      sim(4, 6000, 93),
      [
        "Changing only the seed generates a different draw sequence under the same contract.",
        "Chỉ đổi hạt giống cho chuỗi lấy mẫu khác của cùng hợp đồng.",
      ],
      [
        "Compare both differences from the same exact value in units of their SEs. Do not choose a seed as a model parameter.",
        "So hai hiệu với cùng giá đúng theo đơn vị SE. Không chọn hạt giống làm tham số mô hình.",
      ],
    ),
    "monte-practice": w(
      "monte",
      [
        "Check the uncertainty of a rare-payoff simulation",
        "Kiểm bất định mô phỏng khi dòng tiền hiếm",
      ],
      sim(2, 3000, 78),
      sim(2, 15000, 78),
      [
        "A higher strike can leave many sampled calls with zero payoff.",
        "Giá thực hiện cao có thể làm nhiều mẫu quyền mua dòng tiền 0.",
      ],
      [
        "With skewed payoffs, report the simulation spread and recognize the interval is approximate. A finite sample can miss rare larger outcomes.",
        "Với dòng tiền lệch, báo phân tán mô phỏng và nhận khoảng xấp xỉ. Mẫu hữu hạn có thể bỏ lỡ kết quả lớn hiếm.",
      ],
    ),
    "decision-memo": w(
      "valuation",
      [
        "Explain the difference between valuation and settlement cash",
        "Giải thích khác biệt giữa định giá và tiền thanh toán",
      ],
      bs(6, 0.2),
      bs(7, 0.2),
      [
        "Write a reconciliation stating which quantity is per unit, which date it describes, and what assumptions are missing for a real quote.",
        "Viết đối chiếu nêu đại lượng nào theo đơn vị, mô tả ngày nào và còn thiếu giả định nào với giá thật.",
      ],
      [
        "Neither valuation number replaces the futures cash flow or option's observed expiry profit. State no dividends, European exercise, inputs and uncertainty.",
        "Không số định giá nào thay tiền tương lai hay lợi nhuận quyền đáo hạn. Nêu không cổ tức, thực hiện châu Âu, đầu vào và bất định.",
      ],
    ),
  },
  check: check(
    [
      "Print the profit of a long call after paying the per-unit premium.",
      "In lợi nhuận vị thế mua quyền mua sau phí mỗi đơn vị.",
    ],
    "S_T <- 107\nK <- 102\npremium <- 3.5\nunits <- 4",
    'cat(answer, "\\n")',
    "6",
    "units * (max(S_T - K, 0) - premium)",
  ),
  figure: {
    lesson: "payoff-concept",
    description: [
      "At an expiry price of 113, the call pays 113 − 100 = 13 per unit. After the 6.1 premium, nominal profit is 6.9. Break-even is 106.1.",
      "Với giá đáo hạn 113, quyền mua trả 113 − 100 = 13 mỗi đơn vị. Trừ phí 6,1, lợi nhuận danh nghĩa là 6,9. Điểm hòa vốn là 106,1.",
    ],
    code: `s <- seq(.75 * z$strike, 1.35 * z$strike, length.out = 160)
payoff <- position * pay(s)
net <- payoff - position * z$premium
matplot(s, cbind(payoff, net), type = "l", lwd = 2, lty = c(1, 2),
        col = c("#306582", "#a6462c"), xlab = "Underlying price at expiry",
        ylab = "Position cash", main = "Payoff and profit are distinct")
abline(h = 0, col = "gray65")
legend("topleft", c("Payoff", "Profit after premium"), col = c("#306582", "#a6462c"),
       lty = c(1, 2), lwd = 2, bty = "n")`,
  },
};
