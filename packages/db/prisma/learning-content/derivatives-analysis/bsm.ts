import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { pricingWorkshop, repricingPractice } from "./bsm-workshops";
import { derivativeBsmId, derivativeBsmReadings as r } from "./textbook";

const introKey = "introduction";
const concept = (
  key: string,
  title: Concept["title"],
  passage: Concept["passage"],
  focus: Concept["focus"],
  theory: Concept["theory"],
): Concept => ({
  key,
  title,
  passage,
  focus,
  theory,
  after: introKey,
  passageHeading: p("Assigned reading", "Tài liệu đọc"),
});

const section: TextbookSection = {
  moduleId: derivativeBsmId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§15.1, 15.4–15.5 (pp. 339, 342, 346), §§15.7–15.9 (pp. 351–355), §§15.11–15.12 (pp. 358 and 360); §§19.4–19.8 (pp. 421–434) for hedging and Greeks, and §§20.1–20.3 (pp. 451–456) for volatility smiles. These are section starts.",
    "Hull, ấn bản quốc tế thứ 11: mục 15.1, 15.4–15.5 (tr. 339, 342, 346), mục 15.7–15.9 (tr. 351–355), mục 15.11–15.12 (tr. 358 và 360); mục 19.4–19.8 (tr. 421–434) về phòng hộ và độ nhạy; mục 20.1–20.3 (tr. 451–456) về hình dạng đường biến động hàm ý. Số trang là các trang bắt đầu.",
  ),
  map: p(
    "This unit extends replication from Unit 6 to a continuous-time model. Learn the value formula before using sensitivities. Compare a quote-implied volatility interval and two full reprices with a local estimate. The worksheets in the lessons give the needed normal probabilities; no programming is required.",
    "Chương này mở rộng cách tái tạo dòng tiền ở chương 6 sang mô hình thời gian liên tục. Học công thức giá trước khi dùng các độ nhạy. Tìm khoảng biến động hàm ý từ báo giá, rồi so tính lại giá với ước lượng cục bộ trong hai kịch bản. Bài tập ngay trên trang có sẵn các xác suất chuẩn cần dùng; không cần lập trình.",
  ),
  concepts: [
    concept(
      "continuous-replication",
      p(
        "From binomial replication to the continuous model",
        "Từ danh mục tái tạo trên cây đến mô hình liên tục",
      ),
      r.rationale,
      p(
        "Read the hedge argument in the MIT lecture. Identify which risk the stock leg cancels locally and which assumptions make continuous rebalancing possible.",
        "Đọc lập luận phòng hộ trong bài MIT. Xác định vế cổ phiếu bù rủi ro nào tại chỗ và giả định nào cho phép điều chỉnh liên tục.",
      ),
      [
        [
          p(
            "The hedge removes the local stock shock",
            "Danh mục bù biến động giá tại thời điểm xét",
          ),
          p(
            "In the simplest Black–Scholes–Merton model a non-dividend-paying stock follows a continuous lognormal price process with constant volatility σ, and the risk-free rate r is constant. For a smooth European claim value V(S,t), hold one option and short Δ=∂V/∂S shares. This cancels the first-order random stock move over an infinitesimal interval; curvature still contributes through the diffusion term. In frictionless continuous trading with unrestricted financing, the locally riskless combination must earn r. The stock's real-world expected return cancels from the pricing argument.",
            "Trong mô hình Black–Scholes–Merton đơn giản, giá cổ phiếu không cổ tức biến động liên tục theo quá trình lognormal với độ biến động σ không đổi; lãi suất phi rủi ro r cũng không đổi. Với giá quyền kiểu châu Âu V(S,t) trơn, giữ một quyền và bán khống Δ=∂V/∂S cổ phiếu. Hai vế bù biến động ngẫu nhiên bậc nhất trong một khoảng thời gian rất nhỏ; độ cong vẫn góp phần qua số hạng khuếch tán. Nếu giao dịch liên tục không ma sát và được vay gửi theo giả định, danh mục vừa khử rủi ro cục bộ phải sinh lời theo r. Tỷ suất sinh lời kỳ vọng thực tế của cổ phiếu không còn trong lập luận định giá.",
          ),
        ],
        [
          p(
            "The pricing assumptions belong with the result",
            "Ghi giả định cùng với kết quả",
          ),
          p(
            "With t as calendar time and no dividends, the pricing equation is V_t+rS V_S+½σ²S² V_SS−rV=0, with the payoff at expiry as its boundary condition in time. A continuous dividend yield changes the stock carry term; discrete dividends, jumps, early exercise, trading frictions and funding limits can require different treatment. The model is a reference for matched claims, not a promise that continuous hedging is available.",
            "Với t là thời gian tiến về phía trước và không có cổ tức, phương trình giá là V_t+rS V_S+½σ²S² V_SS−rV=0. Dòng tiền khi hết hạn là điều kiện theo thời gian của bài toán. Tỷ suất cổ tức liên tục làm đổi số hạng nắm giữ cổ phiếu; cổ tức trả từng đợt, giá nhảy, thực hiện sớm, phí và hạn mức vốn có thể cần cách xử lý khác. Mô hình cho giá tham chiếu, không bảo đảm thị trường cho điều chỉnh phòng hộ liên tục.",
          ),
        ],
      ],
    ),
    concept(
      "pricing-formula",
      p(
        "European call and put prices, inputs and units",
        "Giá quyền mua và bán kiểu châu Âu, đầu vào và đơn vị",
      ),
      r.formula,
      p(
        "Use the formula page to identify the discount factor and normal CDF. The lecture writes z₁ and z₂ where this course writes d₁ and d₂.",
        "Xem trang công thức để nhận ra hệ số chiết khấu và hàm phân phối chuẩn. Bài giảng ghi z₁, z₂ tương ứng d₁, d₂ trong khóa học.",
      ),
      [
        [
          p(
            "Build the two standardized inputs",
            "Tính hai đại lượng đã chuẩn hóa",
          ),
          p(
            "For spot S, strike K, remaining years τ>0, continuous annual r, and annual decimal volatility σ>0, use d₁=[ln(S/K)+(r+σ²/2)τ]/(σ√τ) and d₂=d₁−σ√τ. Use annual decimals (20%→0.20) and a year fraction consistent with rates and volatility. Let N be the standard normal cumulative distribution, not its density φ. In an English-language spreadsheet, NORM.S.DIST(d,TRUE) gives N(d) and FALSE gives φ(d). At expiry use the contract payoff, not a formula dividing by √τ.",
            "Với giá S, giá thực hiện K, số năm còn lại τ>0, lãi suất năm ghép liên tục r và độ biến động năm dạng thập phân σ>0, tính d₁=[ln(S/K)+(r+σ²/2)τ]/(σ√τ), rồi d₂=d₁−σ√τ. Nhập theo dạng thập phân năm (20%→0,20), dùng phần năm phù hợp với lãi suất và độ biến động. N là hàm phân phối tích lũy chuẩn tắc, không phải mật độ φ. Trong bảng tính dùng tên hàm tiếng Anh, NORM.S.DIST(d,TRUE) cho N(d), còn FALSE cho φ(d). Đến hạn dùng dòng tiền hợp đồng, không lấy công thức chia cho √τ.",
          ),
        ],
        [
          p(
            "Check price, parity and interpretation",
            "Kiểm tra giá, ngang giá và cách diễn giải",
          ),
          p(
            "For a European option on a stock with no dividends, C=S N(d₁)−Ke^(−rτ)N(d₂). Obtain P=C−S+Ke^(−rτ) from put-call parity, or equivalently P=Ke^(−rτ)N(−d₂)−S N(−d₁). The discounted strike is in the same currency as S. Under these assumptions N(d₂) is the model's risk-neutral probability of finishing above K; it is not a prediction of the real-world frequency. N(d₁) is the call delta in this model, not that same probability. Check the bounds and translate per-share results using contract units only at the end.",
            "Với quyền châu Âu trên cổ phiếu không cổ tức, C=S N(d₁)−Ke^(−rτ)N(d₂). Từ ngang giá suy ra P=C−S+Ke^(−rτ), tương đương P=Ke^(−rτ)N(−d₂)−S N(−d₁). Hiện giá của K cùng đồng tiền với S. Theo mô hình này, N(d₂) là xác suất trung lập rủi ro giá cuối kỳ trên K; không phải dự báo tần suất thực tế. N(d₁) là delta quyền mua trong mô hình, không phải xác suất vừa nói. Kiểm tra cận giá và chỉ nhân số đơn vị hợp đồng sau khi đã có giá mỗi cổ phiếu.",
          ),
        ],
      ],
    ),
    concept(
      "delta-and-gamma",
      p(
        "Delta, gamma and discrete hedge exposure",
        "Delta, gamma và rủi ro khi không thể điều chỉnh liên tục",
      ),
      r.gamma,
      p(
        "Read the example that changes the underlying by one unit. Locate the change in delta, which is not the change in the option price itself.",
        "Đọc ví dụ giá tài sản tăng một đơn vị. Xác định mức đổi delta, đừng nhầm với mức đổi giá quyền chọn.",
      ),
      [
        [
          p(
            "Use signed quantities and declared spot units",
            "Dùng số lượng có dấu và ghi rõ đơn vị giá",
          ),
          p(
            "Delta is ∂V/∂S, measured in share equivalents per claim in a per-share quote. For a long call in this model Δ=N(d₁), and for the long put Δ=N(d₁)−1. Gamma is ∂²V/∂S²=φ(d₁)/(Sσ√τ) for either long option, with delta change measured per one price unit in S. Short positions reverse the signs. Multiply by the number of underlying units per contract and by signed contract count to obtain the exposure of the whole position.",
            "Delta là ∂V/∂S, tính bằng lượng cổ phiếu tương đương trên mỗi đơn vị quyền nếu yết giá theo cổ phiếu. Với người mua quyền mua, Δ=N(d₁); mua quyền bán thì Δ=N(d₁)−1. Gamma là ∂²V/∂S²=φ(d₁)/(Sσ√τ) cho cả hai quyền mua vào, đo mức đổi delta khi S đổi một đơn vị giá. Vị thế bán quyền đảo dấu. Nhân với số đơn vị cơ sở mỗi hợp đồng và số hợp đồng có dấu để ra độ nhạy toàn vị thế.",
          ),
        ],
        [
          p(
            "A stock trade offsets delta, not gamma",
            "Giao dịch cổ phiếu bù delta, không bù gamma",
          ),
          p(
            "If a desk writes 500 calls with delta 0.58 per unit, and here each 'call' is one underlying unit, its option exposure is −290 shares of delta. Buying 290 shares offsets delta at that point. Stock itself has no gamma, so the portfolio retains negative gamma and its delta changes as prices move. A first-order estimate ΔΔS misses curvature; a second-order spot term ½Γ(ΔS)² adds it locally. For large changes, gaps, or simultaneous changes in other inputs, calculate full values along with funding required to rebalance.",
            "Giả sử bàn giao dịch bán 500 đơn vị quyền mua, mỗi đơn vị có delta 0,58 và ứng với một cổ phiếu. Delta vế quyền là −290 cổ phiếu. Mua 290 cổ phiếu bù delta ngay tại mức đó. Cổ phiếu không có gamma, nên danh mục vẫn gamma âm; delta sẽ đổi khi giá dịch chuyển. Ước lượng bậc nhất ΔΔS bỏ qua độ cong; thêm ½Γ(ΔS)² để tính độ cong quanh mức ban đầu. Với cú sốc lớn, giá nhảy hoặc nhiều thông số đổi cùng lúc, cần tính lại cả giá và nguồn vốn để điều chỉnh.",
          ),
        ],
      ],
    ),
    concept(
      "vega-theta-units",
      p(
        "Vega, theta and consistency across quote units",
        "Vega, theta và cách giữ đơn vị nhất quán",
      ),
      r.units,
      p(
        "Check whether the reading quotes vega per percentage point and theta per day. Compare those conventions to the annual and decimal derivatives here.",
        "Xem tài liệu báo vega theo điểm phần trăm và theta theo ngày thế nào. So với đạo hàm theo năm và biến động dạng thập phân trong bài.",
      ),
      [
        [
          p(
            "Scale volatility changes before multiplying",
            "Quy đổi mức thay đổi độ biến động trước khi nhân",
          ),
          p(
            "Vega is ∂V/∂σ, with σ entered as an annual decimal. Long European calls and puts in this model have vega Sφ(d₁)√τ per 1.00 of σ. Dividing by 100 expresses vega per one volatility percentage point. A quote move from 20% to 23% means +0.03 in decimal or +3 points, not +0.03 points. Use either the decimal and the raw derivative or the points and the scaled derivative; never combine them.",
            "Vega là ∂V/∂σ, trong đó σ là độ biến động năm nhập dạng thập phân. Với quyền châu Âu mua vào theo mô hình, vega bằng Sφ(d₁)√τ trên mỗi 1,00 đơn vị σ. Chia 100 để ra vega cho mỗi điểm phần trăm. Từ 20% lên 23% là +0,03 dạng thập phân hoặc +3 điểm phần trăm, không phải +0,03 điểm. Hoặc nhân số thập phân với đạo hàm gốc, hoặc dùng số điểm với đạo hàm đã chia; không trộn hai cách.",
          ),
        ],
        [
          p(
            "Use elapsed time with calendar-time theta",
            "Dùng thời gian đã trôi qua với theta theo lịch",
          ),
          p(
            "Here θ=∂V/∂t with t advancing and τ falling. Multiply annual θ by positive elapsed years; under Actual/365, five days use 5/365. If the source reports theta per calendar day, multiply by days directly. Do not also subtract time to expiry when using calendar theta. A fixed-K non-dividend call with nonnegative r has negative theta under this model. Do not assume every option or portfolio must have negative theta. Rho is sensitivity to the rate and, like vega, can be expressed either per decimal or per percentage point.",
            "Ở đây θ=∂V/∂t, với t tăng còn τ giảm. Nhân θ theo năm với số năm dương đã trôi qua; theo Actual/365, năm ngày là 5/365. Nếu nguồn báo theta mỗi ngày lịch, nhân thẳng số ngày. Đừng đổi dấu thêm một lần do thời gian còn lại giảm. Quyền mua không cổ tức, K cố định và lãi suất không âm có theta âm theo mô hình. Không suy rộng mọi quyền hay danh mục đều theta âm. Rho là độ nhạy với lãi suất và cũng có thể yết theo thập phân hoặc theo điểm phần trăm.",
          ),
        ],
      ],
    ),
    concept(
      "implied-volatility",
      p(
        "Implied volatility, price bounds and smile",
        "Độ biến động hàm ý, cận giá và đường biến động theo giá thực hiện",
      ),
      r.implied,
      p(
        "Read how a model backs a volatility out of a quote and why it may vary by strike. Throughout this course, treat it as a model-implied price input, not a guaranteed forecast.",
        "Đọc cách suy độ biến động từ báo giá và vì sao kết quả có thể khác giữa các giá thực hiện. Trong khóa này, coi đó là đầu vào suy ra từ giá theo mô hình, không phải dự báo chắc chắn.",
      ),
      [
        [
          p(
            "Invert the price only after screening the quote",
            "Kiểm tra báo giá rồi mới giải ngược",
          ),
          p(
            "For this European no-dividend call, with positive maturity and fixed S,K,r, price rises with σ because vega is positive for finite σ>0. The price at the zero-volatility limit is max(0,S−Ke^(−rτ)); the upper limit as σ grows is S. An interior quote gives one positive implied volatility. Below the lower bound or at/above the upper limit there is no finite positive solution. At the lower bound it is the zero-volatility limit. For an interior quote, start from two volatilities that bracket the price and refine by bisection; check the repriced error against the quote precision.",
            "Với quyền mua châu Âu không cổ tức, kỳ hạn dương và S,K,r cố định, giá tăng theo σ vì vega dương khi σ>0 hữu hạn. Tại giới hạn biến động bằng không, giá là max(0,S−Ke^(−rτ)); khi σ tăng rất lớn, giá tiến tới S. Một báo giá ở hẳn giữa cho duy nhất một độ biến động hàm ý dương. Dưới cận dưới hay từ cận trên trở lên không có nghiệm dương hữu hạn. Đúng cận dưới ứng với giới hạn bằng không. Khi giá ở trong khoảng, chọn hai mức biến động sao cho giá nằm giữa, rồi thu hẹp bằng cách chia đôi; kiểm tra sai số giá so với độ chính xác của báo giá.",
          ),
        ],
        [
          p(
            "State the side, the timestamp and the model",
            "Ghi rõ phía báo giá, thời điểm và mô hình",
          ),
          p(
            "Invert the bid and ask separately when valid and compare the resulting IV interval, not just a mid. Mismatched snapshots, stale prices, unmodeled dividends and low vega can make a number misleading or unstable. Different strikes often imply different volatilities for the same maturity (skew or smile); adding maturities gives a surface. A single constant-σ model cannot fit all of those quotes simultaneously. Implied volatility describes prices through the chosen model; realized volatility is computed from observed returns.",
            "Khi giá mua và bán hợp lệ, giải riêng hai phía để thấy khoảng biến động hàm ý, không chỉ tính giá giữa. Báo giá lệch thời điểm, giá cũ, cổ tức chưa tính hay vega nhỏ có thể làm kết quả sai lệch hoặc rất nhạy. Nhiều giá thực hiện cùng kỳ hạn thường cho nhiều mức biến động hàm ý, tạo đường lệch hoặc dạng nụ cười. Thêm nhiều kỳ hạn thành bề mặt. Một σ cố định không thể khớp đồng thời mọi giá đó. Biến động hàm ý mô tả giá qua mô hình đã chọn; biến động thực tế tính từ chuỗi lợi suất quan sát.",
          ),
        ],
      ],
    ),
    concept(
      "repricing-and-residual",
      p(
        "Full repricing, local estimates and residual model risk",
        "Tính lại giá, ước lượng cục bộ và rủi ro mô hình còn lại",
      ),
      r.limitations,
      p(
        "Read why the Greeks are guides rather than guarantees. Use that distinction to explain why approximation errors grow in the larger workshop shock.",
        "Đọc vì sao các độ nhạy chỉ để ước lượng, không bảo đảm mức thay đổi thực tế. Dùng ý đó để giải thích sai số ở kịch bản lớn hơn.",
      ),
      [
        [
          p(
            "Reprice every scenario before explaining its change",
            "Tính lại giá theo từng kịch bản rồi mới phân tích mức đổi",
          ),
          p(
            "At fixed K and r, compare full scenario value with the original value. For elapsed years h, a practical local explanation is ΔΔS+½Γ(ΔS)²+Vega·Δσ+θh using original Greeks. The residual is actual model repricing change minus this explanation. It includes higher powers of spot and interactions such as spot with volatility, and changes in Greeks as inputs and time move. It is not a measurement of trading fees or realized desk P&L.",
            "Với K và r giữ nguyên, tính giá theo từng kịch bản rồi trừ giá gốc. Nếu thời gian trôi qua là h năm, có thể giải thích gần đúng bằng ΔΔS+½Γ(ΔS)²+Vega·Δσ+θh, dùng độ nhạy ban đầu. Phần dư là mức đổi khi tính lại giá trừ phần giải thích đó. Nó gồm các bậc cao hơn của giá, tương tác như giá với biến động, và độ nhạy tự đổi theo thời gian hay thông số. Đây không phải phí giao dịch hay lãi lỗ thực của bàn giao dịch.",
          ),
        ],
        [
          p(
            "Separate risk controls from the pricing formula",
            "Tách biện pháp kiểm soát rủi ro khỏi công thức giá",
          ),
          p(
            "A small residual in one scenario does not establish that all shocks are covered. Check large correlated shocks, real bid/ask, contract style, dividends, funding for hedge changes, and limits on stock borrowing. Model value can differ from transaction cash even at the same timestamp. Record spot units, elapsed-time convention, position signs and whether changes use the bid, ask or midpoint so another person can reproduce the calculation.",
            "Phần dư nhỏ trong một tình huống không chứng minh mọi cú sốc đều nằm trong kiểm soát. Thử cú sốc lớn xảy ra cùng nhau, giá mua bán thật, kiểu quyền, cổ tức, tiền để đổi phòng hộ và giới hạn mượn cổ phiếu. Giá mô hình có thể khác tiền giao dịch ngay cả cùng thời điểm. Ghi đơn vị giá, quy ước thời gian, dấu vị thế và cách dùng giá mua, giá bán hay giá giữa để người khác tính lại được.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Does the stock's physical expected return enter the basic BSM formula?",
        "Tỷ suất sinh lời kỳ vọng thực tế có vào công thức BSM cơ bản không?",
      ),
      p(
        "No. The local hedge removes the first-order stock risk in the model.",
        "Không. Danh mục phòng hộ bù rủi ro giá bậc nhất trong mô hình.",
      ),
    ],
    [
      p(
        "Which spreadsheet result goes in the call formula, density or cumulative probability?",
        "Công thức giá quyền mua dùng mật độ hay xác suất tích lũy trong bảng tính?",
      ),
      p(
        "Cumulative N(d), obtained with the TRUE argument in NORM.S.DIST.",
        "Hàm tích lũy N(d), dùng đối số TRUE của NORM.S.DIST.",
      ),
    ],
    [
      p(
        "What happens to gamma after adding shares to neutralize delta?",
        "Mua cổ phiếu để bù delta thì gamma thay đổi thế nào?",
      ),
      p(
        "Stock has zero gamma; the option gamma remains.",
        "Cổ phiếu có gamma bằng không; gamma của vế quyền vẫn còn.",
      ),
    ],
    [
      p(
        "What volatility increment do you multiply by raw vega for 19% to 22%?",
        "Từ 19% lên 22% thì nhân vega gốc với mức tăng nào?",
      ),
      p(
        "0.03 in decimals or three points if vega is already scaled per point.",
        "Dùng 0,03 dạng thập phân, hoặc ba điểm nếu vega đã tính trên mỗi điểm.",
      ),
    ],
    [
      p(
        "How is elapsed time entered with annual calendar theta under Actual/365?",
        "Theo Actual/365, nhân theta năm với thời gian đã qua như thế nào?",
      ),
      p(
        "Use elapsed days divided by 365 with a positive sign.",
        "Lấy số ngày đã qua chia 365 và giữ dấu dương cho thời gian.",
      ),
    ],
    [
      p(
        "Can a call below its zero-volatility bound have a positive implied volatility?",
        "Giá quyền mua dưới cận biến động bằng không có nghiệm hàm ý dương không?",
      ),
      p(
        "No under the stated inputs. Recheck the quote and terms instead of fitting a negative volatility.",
        "Không với các đầu vào đó. Kiểm tra lại báo giá và điều khoản, không gán độ biến động âm.",
      ),
    ],
    [
      p(
        "What does a smile across one expiry tell you about constant volatility?",
        "Nhiều mức biến động ở cùng một kỳ hạn nói gì về giả định biến động cố định?",
      ),
      p(
        "One constant σ generally cannot fit all the observed strikes at that maturity.",
        "Một σ cố định thường không khớp được mọi giá thực hiện quan sát cùng kỳ hạn.",
      ),
    ],
    [
      p(
        "Does a large approximation residual prove a realized loss?",
        "Phần dư ước lượng lớn có chứng minh lỗ đã phát sinh không?",
      ),
      p(
        "No. It measures disagreement with full model repricing, not cash transacted.",
        "Không. Nó đo mức khác với giá tính lại theo mô hình, không phải tiền đã giao dịch.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Use Hull's exercises on BSM pricing, implied volatility and the Greeks if you have the text. Original workshops here provide their own assumptions and normal table.",
    "Nếu có Hull, làm các bài về giá BSM, biến động hàm ý và độ nhạy. Bài trên site có sẵn giả định và bảng xác suất chuẩn.",
  ),
};
const { texts, review } = lessonRows(section);
const title = p(
  "Black–Scholes–Merton, Greeks and implied volatility",
  "Black–Scholes–Merton, độ nhạy và biến động hàm ý",
);
export const derivativeBsm = {
  id: derivativeBsmId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 9,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "pricing-and-implied-volatility-workshop",
      title: "Workshop: Price the call and invert a quote",
      titleVi:
        "Ví dụ có hướng dẫn: Tính giá quyền mua và suy biến động từ báo giá",
      content: pricingWorkshop[0],
      contentVi: pricingWorkshop[1],
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "local-versus-full-repricing-practice",
      title: "Independent practice: Compare Greeks with full repricing",
      titleVi: "Tự luyện: So ước lượng theo độ nhạy với tính lại giá",
      content: repricingPractice[0],
      contentVi: repricingPractice[1],
      estimatedMinutes: 37,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
