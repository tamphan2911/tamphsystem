import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  corporateFinanceId,
  financeValuationReadings as open,
} from "./textbook";
import { hurdleWorkshop, operatingValueWorkshop } from "./valuation-workshops";

export const financeValuationId = `${corporateFinanceId}-valuation`;
const title = p(
  "Cost of capital and valuation",
  "Chi phí vốn và định giá doanh nghiệp",
);

const section: TextbookSection = {
  moduleId: financeValuationId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapter 14, with the relevant bond and stock valuation foundations from Chapters 7–8.",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 14; ôn thêm phần định giá trái phiếu và cổ phiếu ở Chương 7–8.",
  ),
  map: p(
    "Review discounting, NPV and beta first. Estimate the return each source of capital requires, then combine those rates for a specified risk and financing mix. Finally decide what the cash flows represent before computing value. All numbers in the workshops are hypothetical; no market quotes or code are required.",
    "Ôn cách chiết khấu, NPV và beta. Trước hết, ước tính tỷ suất mà từng bên cấp vốn yêu cầu. Sau đó, kết hợp các tỷ suất theo mức rủi ro và cơ cấu vốn đã xác định. Cuối cùng, làm rõ dòng tiền thuộc về ai trước khi định giá. Số liệu thực hành là giả định; không cần tra giá thị trường hay viết mã.",
  ),
  concepts: [
    {
      key: "debt",
      after: "introduction",
      title: p(
        "Estimate the current cost of debt",
        "Ước tính chi phí nợ theo điều kiện hiện tại",
      ),
      passage: open.debt,
      focus: p(
        "Follow the payment timeline and explain why the coupon is fixed while price and yield change.",
        "Theo dõi lịch thanh toán và giải thích vì sao tiền lãi định kỳ không đổi dù giá và lợi suất thay đổi.",
      ),
      theory: [
        [
          p(
            "Coupon, price and yield answer different questions",
            "Lãi suất coupon, giá và lợi suất trả lời ba câu hỏi khác nhau",
          ),
          p(
            "A bond promises dated coupons and repayment of principal. Its coupon rate is annual coupon divided by face value. The yield to maturity (YTM) is the discount rate that equates the current price with the present value of promised payments. For an ordinary fixed-rate bond priced below face value on a coupon date, YTM is above the coupon rate. At positive yields, a higher required yield reduces the price of those same promised cash flows. Yield uses market price and the full timeline; coupon does neither.",
            "Trái phiếu cam kết trả lãi định kỳ và hoàn trả gốc vào ngày quy định. Lãi suất coupon bằng tiền lãi cả năm chia mệnh giá. Lợi suất đến đáo hạn (YTM) là tỷ lệ chiết khấu làm giá trị hiện tại của các khoản cam kết trả bằng giá trái phiếu hôm nay. Với trái phiếu lãi cố định thông thường, nếu giá tại ngày trả lãi thấp hơn mệnh giá thì YTM cao hơn lãi suất coupon. Khi lợi suất yêu cầu tăng, giá của cùng lịch thanh toán giảm. YTM dùng giá thị trường và xét cả lịch thanh toán; lãi suất coupon thì không.",
          ),
        ],
        [
          p(
            "Use a rate relevant to financing now",
            "Dùng lãi suất phù hợp với việc huy động vốn hiện nay",
          ),
          p(
            "For a firm with reasonably comparable traded debt, its current yield or a current borrowing quote can be a practical starting point for marginal debt cost, rather than the interest rate on borrowing years ago. Check maturity, currency, credit and any options before using the quote. YTM uses promised payments; for distressed debt it need not represent an investor's expected return. Where incremental interest is deductible and the tax benefit can be realized, a simple WACC calculation uses the pre-tax cost multiplied by (1 − tax rate). If the tax benefit is unavailable, do not assume that reduction.",
            "Với khoản nợ đang giao dịch có điều kiện đủ giống khoản vay dự kiến, có thể bắt đầu từ lợi suất hiện tại hoặc báo giá vay mới để ước tính chi phí nợ biên, thay vì lấy lãi suất của khoản vay cũ. Kiểm tra kỳ hạn, đồng tiền, rủi ro tín dụng và các quyền ghi trong hợp đồng. YTM dựa vào tiền cam kết trả; khi bên vay có nguy cơ vỡ nợ cao, YTM có thể khác tỷ suất mà nhà đầu tư thực sự kỳ vọng. Nếu lãi vay tăng thêm được khấu trừ và doanh nghiệp sử dụng được khoản giảm thuế đó, WACC đơn giản dùng chi phí nợ trước thuế nhân (1 − thuế suất). Nếu không có lợi ích thuế, không tự giảm chi phí nợ.",
          ),
        ],
      ],
    },
    {
      key: "equity",
      after: "introduction",
      title: p(
        "Estimate the cost of common and preferred equity",
        "Ước tính chi phí vốn cổ phần thường và ưu đãi",
      ),
      passage: open.costs,
      focus: p(
        "Compare the assumptions behind CAPM, dividend growth and a fixed preferred dividend.",
        "So sánh giả định của CAPM, mô hình tăng trưởng cổ tức và cách tính khi cổ tức ưu đãi cố định.",
      ),
      companion: {
        passage: open.dividends,
        focus: p(
          "Check why the constant-growth price formula starts with the next dividend.",
          "Xem vì sao công thức giá khi tăng trưởng đều dùng cổ tức kỳ tới.",
        ),
      },
      theory: [
        [
          p(
            "Equity is not free when no shares are issued",
            "Không phát hành cổ phiếu mới vẫn có chi phí vốn chủ sở hữu",
          ),
          p(
            "Cost of common equity is the return shareholders require for bearing equity risk. Retained earnings have an opportunity cost because shareholders could instead receive those funds and invest them elsewhere. CAPM estimates this cost as risk-free rate plus equity beta times market risk premium. If a firm pays dividends and the constant-growth model is credible, the price equation P₀ = D₁/(rₑ − g) implies rₑ = D₁/P₀ + g. Use next year's expected dividend D₁, not last year's actual dividend, and use the same period for growth and required return.",
            "Chi phí vốn cổ phần thường là tỷ suất cổ đông yêu cầu để chấp nhận rủi ro khi góp vốn. Lợi nhuận giữ lại có chi phí cơ hội vì cổ đông có thể nhận khoản đó và đầu tư nơi khác. CAPM ước tính chi phí bằng lãi suất phi rủi ro cộng beta cổ phiếu nhân phần bù rủi ro thị trường. Nếu công ty trả cổ tức và giả định tăng trưởng đều có cơ sở, phương trình P₀ = D₁/(rₑ − g) cho rₑ = D₁/P₀ + g. Dùng cổ tức kỳ vọng năm tới D₁, không lấy cổ tức đã trả năm qua; tốc độ tăng trưởng và tỷ suất yêu cầu phải cùng kỳ hạn.",
          ),
        ],
        [
          p(
            "Know when the equity methods do not apply",
            "Nhận ra khi nào không dùng được từng phương pháp",
          ),
          p(
            "A high near-term dividend increase need not last forever. If the company does not pay regular dividends or payout changes substantially, the simple dividend-growth estimate is not reliable. CAPM also depends on an uncertain beta and market premium. Explain the assumptions instead of mechanically averaging disagreeing estimates. For a perpetual preferred share with a fixed cash dividend and no redemption, its expected yield is annual preferred dividend divided by market price. In the simple model there is no corporate interest tax adjustment on preferred dividends.",
            "Cổ tức có thể tăng mạnh trong vài năm mà không duy trì mãi. Nếu công ty không trả cổ tức đều hoặc thay đổi lớn chính sách chi trả, cách ước tính đơn giản theo tăng trưởng cổ tức không đáng tin. CAPM cũng phụ thuộc vào beta và phần bù thị trường khó ước tính chính xác. Hãy giải thích giả định, không máy móc lấy trung bình khi hai kết quả khác nhau. Với cổ phiếu ưu đãi không đáo hạn, cổ tức cố định và không có khoản mua lại, tỷ suất bằng cổ tức ưu đãi năm chia giá thị trường. Trong mô hình đơn giản, không điều chỉnh cổ tức ưu đãi như lãi vay được khấu trừ thuế.",
          ),
        ],
      ],
    },
    {
      key: "wacc",
      after: "introduction",
      title: p(
        "Build WACC from market weights and matching rates",
        "Tính WACC từ tỷ trọng thị trường và chi phí từng nguồn vốn",
      ),
      passage: open.wacc,
      focus: p(
        "Check which rates are after tax and how the weights reflect shares of financing value.",
        "Kiểm tra tỷ suất nào tính sau thuế và tỷ trọng từng nguồn được xác định từ giá trị vốn ra sao.",
      ),
      theory: [
        [
          p(
            "Weight required returns by value, not accounting balances",
            "Dùng tỷ trọng theo giá trị, không lấy số ghi sổ làm mặc định",
          ),
          p(
            "Weighted average cost of capital (WACC) combines the required returns of the financing sources used to support the assets. With debt and common equity only, WACC = wᴅ × rᴅ × (1 − T) + wₑ × rₑ under the stated interest-deduction assumption. If there is preferred equity, add its cost times its share and include all three sources in the denominators. Market-value weights are current financing-value shares; if a credible long-run target is specified, use consistent target weights. The weights add to one. A stated debt-to-equity ratio is not the fraction of total funding that debt represents.",
            "Chi phí sử dụng vốn bình quân gia quyền (WACC) kết hợp tỷ suất yêu cầu của các nguồn tài trợ cho tài sản. Nếu chỉ có nợ và cổ phần thường, WACC = wᴅ × rᴅ × (1 − T) + wₑ × rₑ theo giả định lãi vay được khấu trừ. Nếu có cổ phần ưu đãi, cộng chi phí nguồn này nhân tỷ trọng tương ứng; mẫu số khi tính tỷ trọng phải gồm đủ ba nguồn. Tỷ trọng thị trường phản ánh giá trị vốn hiện tại; nếu đã có cơ cấu vốn mục tiêu dài hạn có cơ sở, dùng tỷ trọng mục tiêu nhất quán. Tổng tỷ trọng bằng 1. Tỷ lệ nợ trên vốn chủ sở hữu không phải tỷ trọng nợ trên tổng nguồn vốn.",
          ),
        ],
        [
          p(
            "Do not use WACC as a universal company number",
            "Không dùng một WACC cho mọi quyết định",
          ),
          p(
            "A constant WACC is an approximation for cash flows with comparable operating risk and a reasonably stable target financing mix. Rates must match the cash-flow currency and time unit; nominal rates pair with nominal flows, real rates with real flows. A different project or a material change in leverage can require different inputs. A larger debt share does not mechanically guarantee lower WACC: lenders and shareholders may demand higher returns as financial risk changes.",
            "Dùng WACC không đổi là một cách xấp xỉ khi dòng tiền có rủi ro hoạt động tương đương và cơ cấu vốn mục tiêu tương đối ổn định. Tỷ suất phải cùng đồng tiền và đơn vị thời gian với dòng tiền; dùng tỷ suất danh nghĩa cho dòng tiền danh nghĩa, tỷ suất thực cho dòng tiền thực. Dự án khác hoặc mức vay nợ thay đổi đáng kể có thể cần đầu vào khác. Tỷ trọng nợ cao hơn không đương nhiên làm WACC thấp hơn: cả chủ nợ và cổ đông có thể yêu cầu tỷ suất cao hơn khi rủi ro tài chính thay đổi.",
          ),
        ],
      ],
    },
    {
      key: "project-rate",
      after: "introduction",
      title: p(
        "Choose a project hurdle and date any issue costs",
        "Chọn tỷ suất yêu cầu của dự án và ghi chi phí phát hành đúng kỳ",
      ),
      passage: open.hurdle,
      passageHeading: p(
        "Read the project-rate checks",
        "Đọc thêm các câu hỏi về tỷ suất của dự án",
      ),
      focus: p(
        "Use checks 8.2–8.6 to explain which decisions a single company rate can distort and how risk can be counted twice.",
        "Dùng các câu 8.2–8.6 để giải thích quyết định nào bị lệch khi chỉ dùng một tỷ suất công ty, và khi nào rủi ro bị tính hai lần.",
      ),
      theory: [
        [
          p(
            "Estimate from comparable activities",
            "Ước tính dựa trên hoạt động tương đồng",
          ),
          p(
            "If a project's business risk is unlike the firm's existing operations, look for businesses with similar operations, customer exposure and operating leverage. A quoted comparable equity beta reflects its financial leverage too. Analysts can strip financing effects from comparable betas and reintroduce financing consistent with a project target; blindly averaging levered betas of companies with very different debt mixes can be misleading. Check the resulting rate against an explicit range, since the proxy and financing assumptions are uncertain.",
            "Nếu rủi ro kinh doanh của dự án khác hoạt động hiện tại, tìm doanh nghiệp có mô hình vận hành, nhóm khách hàng và đòn bẩy hoạt động tương đồng. Beta cổ phiếu của doanh nghiệp so sánh còn phản ánh mức vay nợ của họ. Có thể loại ảnh hưởng của đòn bẩy tài chính khỏi beta so sánh rồi tính lại theo cơ cấu vốn mục tiêu của dự án. Lấy trung bình beta của các công ty có mức nợ rất khác nhau dễ dẫn đến kết luận sai. Nên thử một khoảng tỷ suất phù hợp vì cả doanh nghiệp dùng để so sánh lẫn giả định vốn đều có sai số.",
          ),
        ],
        [
          p(
            "Keep funding fees separate from a permanent rate change",
            "Tách phí huy động vốn khỏi thay đổi lãi suất dài hạn",
          ),
          p(
            "An incremental up-front issuance fee reduces the funds delivered by a new issue. If a single source must raise net funds I and the fee is fraction f of gross proceeds, required gross proceeds are I/(1 − f), for 0 ≤ f < 1. Include the dated economic cost once if it is not already in another financing adjustment. Do not automatically increase WACC forever to represent a one-time fee. Separately, a downside scenario can inform a risk decision without replacing the expected cash forecast and adding another premium for the same risk.",
            "Phí phát hành phát sinh ngay làm số vốn thực thu thấp hơn tổng tiền huy động. Nếu huy động từ một nguồn để nhận ròng I và phí bằng tỷ lệ f trên số huy động, số cần huy động là I/(1 − f), với 0 ≤ f < 1. Chỉ tính chi phí tại đúng thời điểm, một lần, nếu chưa phản ánh trong điều chỉnh tài trợ khác. Không tự tăng WACC mãi mãi chỉ vì một khoản phí trả một lần. Kịch bản bất lợi giúp đánh giá rủi ro, nhưng không nên vừa thay dự báo kỳ vọng bằng kịch bản xấu vừa cộng thêm phần bù cho chính rủi ro đó.",
          ),
        ],
      ],
    },
    {
      key: "value-bridge",
      after: "introduction",
      title: p(
        "Match the claim, the cash flow and the discount rate",
        "Ghép đúng bên nhận tiền, dòng tiền và tỷ lệ chiết khấu",
      ),
      passage: open.bridge,
      passageHeading: p(
        "Read about firm and equity valuation",
        "Đọc thêm về định giá doanh nghiệp và vốn chủ sở hữu",
      ),
      focus: p(
        "Trace the separate firm and equity methods. Identify where debt enters each method.",
        "Theo dõi riêng hai cách định giá doanh nghiệp và vốn chủ sở hữu. Xác định nợ được tính ở bước nào trong mỗi cách.",
      ),
      theory: [
        [
          p(
            "Define the cash flows before selecting the rate",
            "Xác định dòng tiền trước khi chọn tỷ lệ chiết khấu",
          ),
          p(
            "Free cash flow to the firm (FCFF) is operating cash after operating taxes and reinvestment, before debt service or new debt flows. Use WACC consistent with those operating flows. Free cash flow to equity (FCFE) is the cash left for common equity after reinvestment and debt cash flows, assuming no preferred claims in this simplified bridge. A common bridge is FCFE = FCFF − after-tax interest + new debt − principal repaid, with consistent tax assumptions. Discount FCFE at the cost of common equity, not WACC. A dividend model also discounts equity cash flows but forecasts actual distributions rather than all funds available for distribution.",
            "Dòng tiền tự do cho doanh nghiệp (FCFF) là tiền từ hoạt động sau thuế và sau tái đầu tư, trước trả nợ hay vay mới. Chiết khấu bằng WACC phù hợp với dòng tiền hoạt động đó. Dòng tiền tự do cho cổ đông (FCFE) là số tiền còn cho cổ đông thường sau tái đầu tư và các khoản thu, chi liên quan đến nợ; cách đối chiếu đơn giản này giả định không có cổ phần ưu đãi. Có thể tính FCFE = FCFF − lãi vay sau thuế + vay mới − tiền trả gốc, với giả định thuế nhất quán. Chiết khấu FCFE bằng chi phí vốn cổ phần thường, không dùng WACC. Mô hình cổ tức cũng định giá phần của cổ đông, nhưng dự báo số thực trả thay vì toàn bộ số có thể chi trả.",
          ),
        ],
        [
          p(
            "Bridge from operating value to common equity",
            "Từ giá trị hoạt động đến phần của cổ đông thường",
          ),
          p(
            "If the FCFF forecast excludes returns on excess cash and other nonoperating assets, its PV is operating value. To reach common equity, add those assets at value and subtract debt and other senior claims not already accounted for. In a simplified firm with just excess cash C and market debt D, equity value equals operating value + C − D. Do not add cash required for operations a second time or subtract debt after a direct FCFE valuation. Use the same valuation date for the operating forecast and the bridge.",
            "Nếu dự báo FCFF không tính lợi ích từ tiền dư và tài sản ngoài hoạt động, giá trị hiện tại của FCFF là giá trị hoạt động. Để ra giá trị vốn cổ phần thường, cộng giá trị các tài sản ngoài hoạt động rồi trừ nợ và các quyền đòi ưu tiên chưa tính ở nơi khác. Với doanh nghiệp đơn giản chỉ có tiền dư C và nợ theo giá trị thị trường D, vốn cổ phần bằng giá trị hoạt động + C − D. Không cộng lần nữa số tiền cần cho vận hành; nếu định giá trực tiếp từ FCFE thì không trừ nợ lần nữa. Dùng cùng ngày định giá cho giá trị hoạt động và các khoản điều chỉnh.",
          ),
        ],
      ],
    },
    {
      key: "terminal",
      after: "introduction",
      title: p(
        "Estimate terminal value without hiding its assumptions",
        "Ước tính giá trị cuối kỳ và nói rõ giả định",
      ),
      passage: open.terminal,
      passageHeading: p(
        "Read about terminal value under stable growth",
        "Đọc thêm về giá trị cuối kỳ khi tăng trưởng ổn định",
      ),
      focus: p(
        "Explain why stable growth and liquidation describe different post-forecast paths.",
        "Giải thích vì sao tăng trưởng ổn định và thanh lý mô tả hai hướng khác nhau sau kỳ dự báo.",
      ),
      theory: [
        [
          p(
            "Locate the value at the end of the forecast",
            "Đặt giá trị cuối kỳ đúng mốc kết thúc dự báo",
          ),
          p(
            "If the last explicit year is n and operating cash grows perpetually at g from the following year, stable-growth value at time n is FCFFₙ₊₁/(WACC − g), with WACC > g and defensible long-run inputs. Use the first cash flow after the explicit forecast in the numerator. Keep year n's operating cash in the explicit timeline and discount terminal value for n periods; it does not arrive today. If the asset will be liquidated instead, use expected net liquidation proceeds instead of a growing perpetuity.",
            "Nếu dự báo chi tiết đến hết năm n rồi dòng tiền hoạt động tăng đều vĩnh viễn với tốc độ g, giá trị tại cuối năm n là FCFFₙ₊₁/(WACC − g), với WACC > g và giả định dài hạn có cơ sở. Tử số là dòng tiền đầu tiên sau giai đoạn dự báo chi tiết. Vẫn giữ dòng tiền năm n trong phần dự báo và chiết khấu giá trị cuối kỳ qua n kỳ; không coi đó là tiền hôm nay. Nếu tài sản sẽ thanh lý, dùng tiền thanh lý ròng kỳ vọng thay vì dòng tiền vĩnh viễn tăng đều.",
          ),
        ],
        [
          p(
            "Check what drives most of the estimate",
            "Kiểm tra phần nào chi phối kết quả định giá",
          ),
          p(
            "Growth requires a consistent plan for reinvestment, margins and returns on invested capital. A small gap between discount rate and permanent growth can make the result very sensitive. Report the share of operating value coming from discounted terminal value, and recalculate at plausible changes in rate and growth. Do not treat the point estimate as an observed sale price or predict persistent growth from a good recent year alone.",
            "Giả định tăng trưởng phải phù hợp với tái đầu tư, biên lợi nhuận và hiệu quả sử dụng vốn. Khi tỷ lệ chiết khấu chỉ cao hơn tốc độ tăng trưởng dài hạn một chút, kết quả rất nhạy. Hãy báo tỷ lệ giá trị hoạt động đến từ giá trị cuối kỳ đã chiết khấu, rồi tính lại với các mức tỷ suất và tăng trưởng hợp lý. Không coi một con số ước tính là giá bán đã quan sát, cũng không suy ra tăng trưởng bền vững chỉ từ một năm kinh doanh tốt.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "A fixed-rate bond trades below face value at a coupon date. Which rate is usually higher: coupon or yield?",
        "Trái phiếu lãi cố định giao dịch dưới mệnh giá tại ngày trả lãi. Lãi suất coupon hay lợi suất thường cao hơn?",
      ),
      p(
        "For an ordinary bond with promised redemption at face value, yield is higher: the buyer pays less than par and still receives coupons and par at maturity.",
        "Với trái phiếu thông thường được hoàn gốc theo mệnh giá, lợi suất cao hơn: người mua trả dưới mệnh giá nhưng vẫn được nhận lãi và mệnh giá khi đáo hạn.",
      ),
    ],
    [
      p(
        "A firm reports debt/equity of 0.50 by market value. What are the WACC weights?",
        "Giá trị thị trường của nợ bằng 0,50 lần vốn chủ sở hữu. Tỷ trọng dùng trong WACC là bao nhiêu?",
      ),
      p(
        "Per 1 unit of equity there are 0.5 units of debt and 1.5 combined. Debt weight is 1/3 and equity weight is 2/3, not 50% each.",
        "Cứ 1 đơn vị vốn chủ sở hữu có 0,5 đơn vị nợ, tổng 1,5. Tỷ trọng nợ là 1/3, vốn chủ sở hữu là 2/3, không phải mỗi bên 50%.",
      ),
    ],
    [
      p(
        "Why is company WACC not automatically suitable for a new business with very different cyclical exposure?",
        "Vì sao không mặc nhiên dùng WACC công ty cho ngành mới chịu chu kỳ kinh tế rất khác?",
      ),
      p(
        "The required return should reflect the risk of that business. Estimate from comparable operations and an appropriate financing mix; check the choice against plausible rates.",
        "Tỷ suất yêu cầu phải phù hợp với rủi ro ngành mới. Ước tính từ hoạt động tương đồng và cơ cấu vốn phù hợp, rồi thử lại với một khoảng tỷ suất có cơ sở.",
      ),
    ],
    [
      p(
        "Can you deduct market debt after discounting FCFE at the cost of equity?",
        "Sau khi chiết khấu FCFE bằng chi phí vốn chủ sở hữu, có trừ thêm nợ theo giá trị thị trường không?",
      ),
      p(
        "No. FCFE already reflects borrowing and debt service; its value is directly for equity. The debt deduction belongs in the bridge from operating value, not also in the direct method.",
        "Không. FCFE đã phản ánh vay nợ và trả nợ, nên kết quả là giá trị vốn chủ sở hữu. Chỉ trừ nợ ở bước chuyển từ giá trị hoạt động sang vốn chủ sở hữu, không trừ lần nữa khi định giá trực tiếp.",
      ),
    ],
    [
      p(
        "A valuation forecasts through year 4. At what date is FCFF₅/(WACC − g), and which year's cash is in the numerator?",
        "Dự báo chi tiết đến hết năm 4. FCFF₅/(WACC − g) là giá trị tại mốc nào và tử số là dòng tiền năm mấy?",
      ),
      p(
        "It is at the end of year 4 and uses year 5 cash. Add year 4's explicit cash flow separately and discount the year-4 terminal value by four periods, under the stable-growth assumptions.",
        "Đó là giá trị cuối năm 4, dùng dòng tiền năm 5. Vẫn tính riêng dòng tiền dự báo năm 4 và chiết khấu giá trị cuối kỳ qua bốn kỳ, nếu các giả định tăng trưởng ổn định phù hợp.",
      ),
    ],
  ],
  reviewLinks: [open.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Estimate marginal costs of debt and equity, then build WACC with consistent weights.\n- Explain why project and company discount rates can differ.\n- Reconcile operating and equity value and test the dependence on terminal assumptions.",
        "- Ước tính chi phí huy động thêm nợ và vốn chủ sở hữu, rồi tính WACC với tỷ trọng nhất quán.\n- Giải thích vì sao tỷ lệ chiết khấu của dự án có thể khác của công ty.\n- Đối chiếu giá trị hoạt động với giá trị vốn chủ sở hữu và thử độ nhạy theo giả định cuối kỳ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceValuation = {
  id: financeValuationId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: intro(0),
      contentVi: intro(1),
      estimatedMinutes: 7,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...row }) => ({
      ...row,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "hurdle-workshop",
      title: "Workshop: Choose the hurdle for a new project",
      titleVi: "Thực hành: Chọn tỷ suất yêu cầu cho dự án mới",
      content: hurdleWorkshop(0),
      contentVi: hurdleWorkshop(1),
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "operating-value-workshop",
      title: "Workshop: Bridge operating value to equity value",
      titleVi: "Thực hành: Từ giá trị hoạt động đến giá trị vốn chủ sở hữu",
      content: operatingValueWorkshop(0),
      contentVi: operatingValueWorkshop(1),
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
