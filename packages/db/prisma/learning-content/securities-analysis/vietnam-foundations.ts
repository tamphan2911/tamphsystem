import { derivativesAnalysisId } from "../derivatives-analysis/textbook";
import { p } from "../textbook-path/model";
import {
  securityBondPricingId,
  securityBondRiskId,
  securityClaimsId,
  securityComparativesId,
  securityIssuerId,
} from "./textbook";
import {
  couponPrice,
  fptValuation,
  vietnamSecuritiesSources as src,
} from "./vietnam-data";

type Text = ReturnType<typeof p>;

export function vietnamLesson(
  module: string,
  key: string,
  position: "opening" | "review",
  title: Text,
  minutes: number,
  blocks: Text[],
  check: Text,
  answers: readonly [Text, Text, Text],
  explanation: Text,
) {
  return {
    module,
    position,
    id: module + "-" + key,
    title: title[0],
    titleVi: title[1],
    type: "LESSON_TEXT" as const,
    estimatedMinutes: minutes,
    content: blocks.map((block) => block[0]).join("\n\n"),
    contentVi: blocks.map((block) => block[1]).join("\n\n"),
    completionCheck: {
      prompt: check[0],
      promptVi: check[1],
      options: answers.map((answer) => answer[0]),
      optionsVi: answers.map((answer) => answer[1]),
      correct: 0,
      explanation: explanation[0],
      explanationVi: explanation[1],
    },
  };
}
const figure = (key: string) =>
  p("::reading-figure " + key, "::reading-figure " + key);
const compare = p(
  "| Instrument | What you hold | Cash flow | Main documents |\n| --- | --- | --- | --- |\n| Common stock | An ownership interest | Dividends if declared; proceeds if you sell; residual claim in liquidation | Charter, share-class terms and issuer disclosures |\n| Straight bond | A claim on the issuer as a creditor | Scheduled coupon and principal, subject to payment risk | Offering documents, indenture or terms, guarantees |\n| Derivative | Contract rights or obligations tied to an underlying | Depends on the contract and the underlying; can be positive or negative | Exchange or contract specifications |",
  "| Công cụ | Bạn nắm giữ gì? | Dòng tiền | Đọc văn bản nào? |\n| --- | --- | --- | --- |\n| Cổ phiếu phổ thông | Một phần quyền sở hữu | Cổ tức nếu được quyết định chi trả; tiền khi bán; phần còn lại khi thanh lý | Điều lệ, điều khoản loại cổ phần và công bố của doanh nghiệp |\n| Trái phiếu thông thường | Quyền đòi nợ với tư cách chủ nợ | Lãi và gốc theo lịch, nhưng có rủi ro không được trả đủ hoặc đúng hạn | Hồ sơ chào bán, điều khoản trái phiếu, bảo lãnh nếu có |\n| Chứng khoán phái sinh | Quyền hoặc nghĩa vụ theo hợp đồng gắn với tài sản cơ sở | Phụ thuộc vào điều khoản và tài sản cơ sở; có thể lãi hoặc lỗ | Đặc tả sản phẩm hoặc điều khoản hợp đồng |",
);

const scope = vietnamLesson(
  securityClaimsId,
  "instruments-and-boundary",
  "opening",
  p(
    "What is a security? Stocks, bonds and derivatives",
    "Chứng khoán là gì? Cổ phiếu, trái phiếu và phái sinh",
  ),
  24,
  [
    p(
      "## Define the claim before looking at price\n\nA security is an asset that embodies legally recognized rights. Buying a share means acquiring a portion of the issuer's share capital; buying its bond means acquiring a debt claim, not a vote. A derivative is a contract whose value or settlement depends on an underlying asset, index, or other permitted reference. The same underlying can appear in different instruments without giving the holder the same rights.",
      "## Xác định quyền của người nắm giữ trước khi xem giá\n\nChứng khoán là tài sản ghi nhận những quyền được pháp luật công nhận. Mua cổ phiếu là nắm một phần vốn cổ phần của tổ chức phát hành; mua trái phiếu là có quyền đòi nợ, không mặc nhiên có quyền biểu quyết. Giá trị hoặc khoản thanh toán của chứng khoán phái sinh phụ thuộc vào tài sản cơ sở, chẳng hạn một chỉ số. Hai công cụ cùng liên quan đến một tài sản không nhất thiết cho người nắm giữ cùng quyền.",
    ),
    figure("securities-claim-map"),
    compare,
    p(
      "## Three examples, one question\n\nAn FPT common shareholder may vote under the applicable terms and receives a distribution only when entitled to it. A Vietnamese government bondholder instead looks to the scheduled coupon and maturity payment. A VN30 index futures holder has exposure to the index through a contract but does not directly own the 30 underlying shares. Fund certificates and other instruments also fall within the legal definition; the three examples are not an exhaustive list.",
      "## Ba ví dụ để phân biệt\n\nCổ đông phổ thông FPT có quyền biểu quyết theo điều khoản áp dụng và nhận cổ tức khi đủ điều kiện hưởng. Người nắm trái phiếu Chính phủ Việt Nam xem lịch trả lãi và trả gốc. Người nắm hợp đồng tương lai chỉ số VN30 có quyền và nghĩa vụ theo hợp đồng, chứ không trực tiếp sở hữu 30 cổ phiếu trong rổ. Luật còn liệt kê chứng chỉ quỹ và các loại khác; ba ví dụ trên không phải toàn bộ chứng khoán.",
    ),
    p(
      "## Course boundary\n\nPart 1 compares rights, categories and priority. Part 2 studies stocks, beginning with the difference between fundamental and technical analysis. Part 3 studies bonds and their cash flows. Derivative pricing, margin, hedging and strategies are outside this course. Continue in [Derivatives Analysis](/courses/" +
        derivativesAnalysisId +
        ").\n\nRead [Article 4 of the consolidated Law on Securities (English reference translation)](" +
        src.lawEn +
        ").",
      "## Phạm vi khóa học\n\nPhần 1 so sánh quyền, loại công cụ và thứ tự ưu tiên. Phần 2 phân tích cổ phiếu, bắt đầu bằng cách phân biệt phân tích cơ bản và kỹ thuật. Phần 3 phân tích dòng tiền và định giá trái phiếu. Khóa này không dạy định giá phái sinh, ký quỹ, phòng hộ hay chiến lược phái sinh. Các nội dung đó thuộc khóa [Phân tích chứng khoán phái sinh](/courses/" +
        derivativesAnalysisId +
        ").\n\nĐọc [Điều 4, Văn bản hợp nhất Luật Chứng khoán](" +
        src.lawVi +
        ").",
    ),
  ],
  p(
    "Which item gives an ownership claim on the issuer?",
    "Công cụ nào ghi nhận quyền sở hữu một phần vốn của tổ chức phát hành?",
  ),
  [
    p("A common share", "Cổ phiếu phổ thông"),
    p("A straight bond", "Trái phiếu thông thường"),
    p("An index future", "Hợp đồng tương lai chỉ số"),
  ],
  p(
    "A share represents ownership; a bond represents debt, and an index future is a contract.",
    "Cổ phiếu ghi nhận quyền sở hữu; trái phiếu ghi nhận quyền đòi nợ; hợp đồng tương lai chỉ số là một hợp đồng.",
  ),
);

const stockKinds = vietnamLesson(
  securityClaimsId,
  "stock-and-bond-categories",
  "opening",
  p(
    "Types of shares and bonds: compare the terms",
    "Các loại cổ phiếu và trái phiếu: đọc điều khoản để so sánh",
  ),
  26,
  [
    p(
      "## Classify a stock in two ways\n\nA legal share class determines rights. Common stock typically participates in residual value and may carry voting rights. Preferred classes can alter dividend priority, voting or redemption under their terms. A cumulative dividend preference carries unpaid amounts forward under the contract; it is not the same as bond interest. Listed versus unlisted describes where and how a share can trade, not its payment priority.",
      "## Phân loại cổ phiếu theo hai cách\n\nLoại cổ phần theo điều lệ quyết định quyền của cổ đông. Cổ đông phổ thông hưởng phần còn lại và thường có quyền biểu quyết. Cổ phần ưu đãi có thể khác về cổ tức, biểu quyết hoặc hoàn lại vốn. Nếu điều khoản quy định cổ tức ưu đãi được cộng dồn, phần chưa trả được chuyển sang kỳ sau; đó không phải lãi trái phiếu. Niêm yết hay chưa niêm yết nói về cách giao dịch, không nói về thứ tự nhận tiền.",
    ),
    p(
      "Analysts also use labels such as growth, value, income, cyclical and defensive. These describe market expectations or business exposure, not legal rights. A cyclical common stock can also be a value stock after expectations change. A high dividend yield can reflect a falling price or an unsustainable payout rather than safety.",
      "Nhà phân tích còn dùng các nhóm như tăng trưởng, giá trị, thu nhập cổ tức, theo chu kỳ hoặc phòng thủ. Đây là cách mô tả kỳ vọng hoặc độ nhạy của hoạt động kinh doanh, không phải các loại quyền theo điều lệ. Cổ phiếu phổ thông của một doanh nghiệp theo chu kỳ cũng có thể trở thành cổ phiếu giá trị khi kỳ vọng thay đổi. Tỷ suất cổ tức cao có thể do giá giảm hoặc cổ tức khó duy trì, không đồng nghĩa an toàn.",
    ),
    p(
      "## Classify bonds along several axes\n\n| Dimension | Main kinds | What changes in analysis |\n| --- | --- | --- |\n| Issuer | Government, municipal, corporate | Who owes the money and what resources back repayment |\n| Coupon | Fixed, floating, zero coupon | Known cash flows, coupon reset dates or payment only at maturity |\n| Principal | Bullet, amortizing | Whether principal comes back all at once or over time |\n| Credit protection | Secured or unsecured; senior or subordinated; with or without a guarantee | Collateral, priority and additional obligors are separate features |\n| Embedded terms | Callable, putable, convertible | Redemption or conversion can change the cash flows; this course does not price the embedded option |",
      "## Phân loại trái phiếu theo nhiều tiêu chí\n\n| Tiêu chí | Các loại chính | Tác động khi phân tích |\n| --- | --- | --- |\n| Bên phát hành | Chính phủ, chính quyền địa phương, doanh nghiệp | Ai có nghĩa vụ trả nợ và lấy nguồn nào để trả |\n| Lãi trái phiếu | Cố định, thả nổi, không trả lãi định kỳ | Dòng tiền đã biết, ngày điều chỉnh lãi hoặc chỉ nhận tiền khi đáo hạn |\n| Hoàn trả gốc | Trả một lần, trả dần | Nhận toàn bộ gốc lúc đáo hạn hay nhận từng phần trước đó |\n| Bảo vệ chủ nợ | Có hoặc không có tài sản bảo đảm; ưu tiên hoặc thứ cấp; có hoặc không có bảo lãnh | Tài sản bảo đảm, thứ tự ưu tiên và bên bảo lãnh là ba đặc điểm riêng |\n| Điều khoản thêm | Mua lại trước hạn, quyền yêu cầu mua lại, chuyển đổi | Điều khoản làm đổi dòng tiền; khóa này không định giá quyền chọn đi kèm |",
    ),
    p(
      "## Compare two hypothetical VND claims\n\nA 1,000,000 VND fixed-rate bond with a 6% annual coupon schedules 60,000 VND a year; equity purchased for 1,000,000 VND promises no fixed cash amount. If that bond is floating at a reference rate plus 2 percentage points, the next payment may change. A secured claim is not a guarantee of full recovery: check enforceability, collateral value and other claims.",
      "## So sánh hai quyền lợi giả định bằng VND\n\nTrái phiếu mệnh giá 1.000.000 đồng, trả lãi cố định 6% mỗi năm, có lịch trả lãi 60.000 đồng/năm. Bỏ 1.000.000 đồng mua cổ phiếu không tạo ra khoản thu cố định. Nếu trái phiếu trả lãi thả nổi bằng lãi suất tham chiếu cộng 2 điểm phần trăm, số tiền ở kỳ tiếp theo có thể đổi. Có tài sản bảo đảm không đồng nghĩa thu hồi đủ: phải xem quyền xử lý tài sản, giá trị tài sản và các quyền đòi nợ khác.",
    ),
  ],
  p(
    "What does secured describe?",
    "Cụm từ “có tài sản bảo đảm” nói lên điều gì?",
  ),
  [
    p(
      "A claim on specified collateral under the terms",
      "Quyền đối với tài sản bảo đảm theo điều khoản",
    ),
    p("A guaranteed trading price", "Giá giao dịch được bảo đảm"),
    p("A coupon that never changes", "Mức lãi không bao giờ thay đổi"),
  ],
  p(
    "Security over collateral and the coupon formula answer different questions.",
    "Tài sản bảo đảm và công thức tính lãi trả lời hai câu hỏi khác nhau.",
  ),
);

const methods = vietnamLesson(
  securityIssuerId,
  "fundamental-and-technical",
  "opening",
  p(
    "Two approaches to analyzing stocks",
    "Hai cách phân tích cổ phiếu: cơ bản và kỹ thuật",
  ),
  23,
  [
    p(
      "## Start with the question\n\nFundamental analysis studies the business, its environment and its finances to explain what could drive future earnings and cash flows. It may lead to a valuation range. Technical analysis studies the history of prices and trading activity to describe trends, momentum, volatility and levels where traders previously reacted. It does not estimate the firm's intrinsic value.",
      "## Bắt đầu từ câu hỏi cần trả lời\n\nPhân tích cơ bản tìm hiểu doanh nghiệp, môi trường kinh doanh và tình hình tài chính để giải thích điều gì có thể làm thay đổi lợi nhuận và dòng tiền tương lai. Kết quả có thể là một khoảng định giá. Phân tích kỹ thuật dùng lịch sử giá và giao dịch để mô tả xu hướng, động lượng, biến động và các vùng giá từng có phản ứng. Cách này không ước tính giá trị nội tại của doanh nghiệp.",
    ),
    figure("securities-stock-methods"),
    p(
      "| | Fundamental analysis | Technical analysis |\n| --- | --- | --- |\n| Evidence | Disclosures, industry data and economic drivers | Time-stamped price, volume and corporate actions |\n| Useful for | Testing a business thesis or valuation assumptions | Describing price behavior and specifying a rule to test |\n| Main limitations | Forecasts, discount rates and peer choices can dominate | Patterns may be subjective; costs and out-of-sample behavior matter |",
      "| | Phân tích cơ bản | Phân tích kỹ thuật |\n| --- | --- | --- |\n| Bằng chứng | Công bố doanh nghiệp, dữ liệu ngành và yếu tố kinh tế | Giá, khối lượng theo phiên và sự kiện doanh nghiệp |\n| Dùng khi | Kiểm tra luận điểm về doanh nghiệp hoặc giả định định giá | Mô tả diễn biến giá và đặt quy tắc có thể kiểm tra |\n| Hạn chế chính | Kết quả nhạy với dự báo, tỷ suất chiết khấu và nhóm so sánh | Mẫu hình có thể chủ quan; cần tính chi phí và kiểm tra ngoài mẫu |",
    ),
    p(
      "## If the two views disagree\n\nSuppose a conservative earnings forecast supports a value above the quote while the adjusted price has been falling. The first is a conditional valuation; the second is an observed trend. Check whether a recent disclosure changes the valuation assumptions, then assess execution risk separately. An RSI threshold or one moving-average crossover cannot reconcile a cash-flow forecast.",
      "## Khi hai cách nhìn không giống nhau\n\nGiả sử dự báo lợi nhuận thận trọng cho kết quả định giá cao hơn thị giá, nhưng giá điều chỉnh vẫn đi xuống. Kết quả đầu phụ thuộc vào giả định, kết quả sau là diễn biến đã quan sát. Hãy kiểm tra công bố mới có làm đổi giả định định giá không, rồi xem riêng rủi ro khi thực hiện giao dịch. Một ngưỡng RSI hoặc một lần hai đường trung bình cắt nhau không kiểm chứng được dự báo dòng tiền.",
    ),
  ],
  p(
    "What can a moving-average crossover establish by itself?",
    "Chỉ dựa vào việc hai đường trung bình cắt nhau, có thể xác định điều gì?",
  ),
  [
    p(
      "A stated relationship between two historical price averages",
      "Quan hệ xác định giữa hai đường trung bình tính từ giá quá khứ",
    ),
    p("The stock's intrinsic value", "Giá trị nội tại của cổ phiếu"),
    p("Next quarter's audited revenue", "Doanh thu kiểm toán quý sau"),
  ],
  p(
    "It describes past price behavior; it is not a valuation or earnings report.",
    "Đây là mô tả diễn biến giá quá khứ, không phải định giá hay báo cáo lợi nhuận.",
  ),
);

const reports = vietnamLesson(
  securityIssuerId,
  "vietnam-equity-research",
  "opening",
  p(
    "From market and industry to an FPT research report",
    "Từ thị trường và ngành đến báo cáo phân tích FPT",
  ),
  32,
  [
    p(
      "## Top-down and bottom-up are starting points\n\nTop-down: start with the economy and market, link changes in growth, interest rates or exchange rates to a sector, then test which issuers are exposed. Bottom-up: begin with product economics, customers, recurring revenue, margins, reinvestment and management; then check market conditions and whether the firm can beat industry assumptions. In either direction, write the link from observation to forecast rather than treating a macro headline as a company forecast.",
      "## Từ trên xuống và từ dưới lên khác nhau ở điểm xuất phát\n\nTừ trên xuống: bắt đầu với kinh tế và thị trường, xác định tăng trưởng, lãi suất hay tỷ giá tác động thế nào đến ngành rồi xem doanh nghiệp nào thực sự chịu ảnh hưởng. Từ dưới lên: bắt đầu với sản phẩm, khách hàng, doanh thu lặp lại, biên lợi nhuận, nhu cầu tái đầu tư và ban điều hành; sau đó kiểm tra giả định trong bối cảnh ngành và thị trường. Cách nào cũng phải chỉ ra bằng chứng tác động đến dự báo qua kênh nào; không lấy một tin vĩ mô làm dự báo cho doanh nghiệp.",
    ),
    figure("securities-report-flow"),
    p(
      "## Vietnam case: make each link testable\n\nVietnam reported 2024 GDP growth of 7.09%. That does not establish foreign IT spending growth. For FPT, distinguish global IT contracts, domestic IT, telecom subscriptions and education enrollment. Ask which customer budgets, delivery locations, currencies, staff utilization and wage costs affect each part. Cross-check firm revenue and margins against segment notes. A larger pipeline is not realized revenue; consider contract timing and currency translation.\n\n[Official 2024 economic report](" +
        src.gdp +
        ") · [FPT audited FY2024 file](" +
        src.fpt +
        ")",
      "## Tình huống Việt Nam: kiểm tra từng mắt xích\n\nGDP Việt Nam năm 2024 tăng 7,09%, nhưng số đó không cho biết ngân sách CNTT ở nước ngoài tăng bao nhiêu. Với FPT, hãy tách hợp đồng CNTT nước ngoài, CNTT trong nước, thuê bao viễn thông và tuyển sinh. Xem từng mảng phụ thuộc vào ngân sách khách hàng, địa điểm triển khai, đồng tiền, mức sử dụng nhân lực và chi phí nhân sự ra sao. Đối chiếu doanh thu và biên lợi nhuận với thuyết minh từng bộ phận. Giá trị hợp đồng tiềm năng lớn hơn không phải doanh thu đã ghi nhận; cần xét lịch thực hiện và tỷ giá quy đổi.\n\n[Báo cáo kinh tế - xã hội năm 2024](" +
        src.gdp +
        ") · [BCTC hợp nhất FPT 2024 đã kiểm toán](" +
        src.fpt +
        ")",
    ),
    p(
      "## Follow a broker's report, not its recommendation\n\n1. State the valuation date, the price reference and the thesis in one paragraph.\n2. Describe the market, industry boundaries, competitive position and operational drivers.\n3. Reconcile historical results; separate audited actuals, management guidance and analyst forecasts. Project revenue, margins, investment and cash conversion by driver.\n4. State the model, source of each input, target horizon, base/downside/upside and what would invalidate the thesis.\n5. Close with catalysts, risks, disclosure and dated sources.\n\nRead [SSI Research's November 2024 FPT report](" +
        src.ssi +
        ") for its earnings and multiples table, then [Vietcap's 2025 FPT update](" +
        src.vietcapEn +
        ") for the revised earnings assumptions, business-line multiples and change in method for GPU services. These are historical analyst opinions, not course recommendations.",
      "## Đọc cấu trúc báo cáo công ty chứng khoán, không sao chép khuyến nghị\n\n1. Ghi ngày định giá, giá tham chiếu và luận điểm trong một đoạn.\n2. Mô tả thị trường, phạm vi ngành, vị thế cạnh tranh và yếu tố chi phối hoạt động.\n3. Đối chiếu kết quả đã công bố; tách số kiểm toán, kế hoạch của ban lãnh đạo và dự báo của chuyên viên. Dự báo doanh thu, biên lợi nhuận, đầu tư và khả năng chuyển lợi nhuận thành tiền theo từng yếu tố.\n4. Nêu mô hình, nguồn từng đầu vào, kỳ hạn định giá, kịch bản cơ sở/xấu/tốt và điều gì làm luận điểm không còn đúng.\n5. Kết thúc bằng yếu tố có thể làm thay đổi kỳ vọng, rủi ro, công bố liên quan và nguồn có ngày.\n\nXem bảng lợi nhuận và hệ số định giá trong [báo cáo FPT tháng 11/2024 của SSI Research](" +
        src.ssi +
        "). Đối chiếu với [bản cập nhật năm 2025 của Vietcap](" +
        src.vietcap +
        ") để thấy thay đổi về dự báo, P/E theo mảng và phương pháp cho dịch vụ GPU. Đây là quan điểm tại thời điểm công bố, không phải khuyến nghị của khóa học.",
    ),
  ],
  p(
    "Which evidence directly challenges a forecast of FPT's overseas IT revenue?",
    "Bằng chứng nào kiểm tra trực tiếp dự báo doanh thu CNTT nước ngoài của FPT?",
  ),
  [
    p(
      "Dated segment bookings, contract starts and customer spending",
      "Đơn hàng theo mảng, lịch bắt đầu hợp đồng và chi tiêu khách hàng có ngày",
    ),
    p("Vietnam GDP alone", "Chỉ riêng GDP Việt Nam"),
    p("The firm's ticker symbol", "Mã cổ phiếu của doanh nghiệp"),
  ],
  p(
    "Use the forecast's own business drivers; the domestic aggregate can only supply context.",
    "Hãy kiểm tra yếu tố thực sự chi phối dự báo; số vĩ mô trong nước chỉ cho biết bối cảnh.",
  ),
);

const bondCase = vietnamLesson(
  securityBondPricingId,
  "vietnam-bond-market",
  "opening",
  p(
    "Read a Vietnamese bond before valuing it",
    "Đọc điều khoản trái phiếu Việt Nam trước khi định giá",
  ),
  28,
  [
    p(
      "## Turn terms into a timeline\n\nWrite the settlement date, face value, coupon formula, frequency, maturity and principal schedule. Then identify currency, collateral, ranking, guarantees and covenants. Government yields can be a starting benchmark for VND discounting but a corporate evaluation must add term-consistent credit and liquidity assumptions. Coupon is a contractual input; a market yield is a discount-rate input. Neither guarantees realized return.",
      "## Chuyển điều khoản thành lịch dòng tiền\n\nGhi ngày thanh toán giao dịch, mệnh giá, cách tính lãi, số kỳ trả lãi, ngày đáo hạn và lịch trả gốc. Sau đó kiểm tra đồng tiền, tài sản bảo đảm, thứ tự ưu tiên, bảo lãnh và các cam kết. Lợi suất Chính phủ có thể làm mốc tham chiếu khi chiết khấu dòng tiền VND; với trái phiếu doanh nghiệp, cần xét thêm tín dụng và thanh khoản ở kỳ hạn phù hợp. Lãi coupon là điều khoản hợp đồng; lợi suất thị trường dùng để chiết khấu. Không đại lượng nào bảo đảm tỷ suất thực nhận.",
    ),
    figure("securities-bond-timeline-vn"),
    p(
      "## HNX evidence and a clearly hypothetical bond\n\nHNX reported January 2025 government auction yields of 2.10%, 2.83%, 2.98%, 3.05% and 3.25% for 5, 10, 15, 20 and 30 years respectively. These are dated auction observations, not today's rates and not zero-coupon spot rates. In the exercise, assume a new 10-year bullet bond, annual coupon 2.83 per 100 face, and use one yield for every payment. The terms are illustrative, not an observed security or trade quote.",
      "## Số liệu HNX và một trái phiếu giả định\n\nHNX công bố lãi suất huy động trái phiếu Chính phủ tháng 1/2025 ở các kỳ hạn 5, 10, 15, 20 và 30 năm lần lượt là 2,10%, 2,83%, 2,98%, 3,05% và 3,25%. Đây là số liệu đấu thầu tại thời điểm đó, không phải lãi suất hiện nay hay lãi suất giao ngay cho dòng tiền đơn. Bài tập giả định phát hành một trái phiếu 10 năm, lãi mỗi năm 2,83 trên mệnh giá 100, trả gốc một lần và dùng một lợi suất để chiết khấu tất cả các khoản. Đây không phải điều khoản của một mã trái phiếu giao dịch thật.",
    ),
    p("::securities-market-lab bond", "::securities-market-lab bond"),
    p(
      "At a 2.83% yield the model price is 100; at 3.83% it falls to " +
        couponPrice(0.0383, 10).toFixed(2) +
        " per 100. Each fixed payment is worth less at the higher discount rate. The bond lessons that follow distinguish this constant-yield calculation from discounting each payment at a maturity-specific spot rate, quote conversions and accrued interest. The risk lessons add duration, convexity, liquidity, credit and recovery.\n\n[HNX monthly report](" +
        src.hnx +
        ")",
      "Với lợi suất 2,83%, giá mô hình bằng 100. Khi lợi suất lên 3,83%, giá giảm còn " +
        couponPrice(0.0383, 10).toFixed(2).replace(".", ",") +
        " trên mệnh giá 100. Tỷ suất chiết khấu cao hơn làm giá trị hiện tại của từng khoản cố định giảm. Các bài tiếp theo phân biệt cách dùng một lợi suất với chiết khấu từng dòng tiền bằng lãi suất giao ngay, cách đọc báo giá và lãi tích lũy. Phần rủi ro nói thêm về duration, độ lồi, thanh khoản, tín dụng và thu hồi.\n\n[Báo cáo thị trường trái phiếu HNX](" +
        src.hnx +
        ")",
    ),
  ],
  p(
    "Why is 2.83% not a ten-year zero-coupon spot rate in this lesson?",
    "Vì sao không dùng 2,83% như lãi suất giao ngay 10 năm cho dòng tiền đơn?",
  ),
  [
    p(
      "It is an observed auction yield, not a bootstrapped discount rate",
      "Đó là lãi suất đấu thầu công bố, không phải lãi suất giao ngay đã suy ra từ đường cong",
    ),
    p(
      "Government bonds have no maturity",
      "Trái phiếu Chính phủ không có kỳ hạn",
    ),
    p(
      "The rate is the corporate recovery rate",
      "Đó là tỷ lệ thu hồi của trái phiếu doanh nghiệp",
    ),
  ],
  p(
    "An auction yield describes a particular market observation; valuing dated payments on a curve requires specified discount factors.",
    "Lãi suất đấu thầu phản ánh một quan sát thị trường. Muốn định giá từng khoản theo đường cong, phải xác định hệ số chiết khấu tương ứng.",
  ),
);

export const vietnamValuation = vietnamLesson(
  securityComparativesId,
  "fpt-valuation-workshop",
  "review",
  p(
    "FPT valuation lab: price, dividends and cash flow",
    "Thực hành định giá FPT: thị giá, cổ tức và dòng tiền",
  ),
  34,
  [
    p(
      "## Keep all observations on the same basis\n\nFreeze the analysis after the close on 27 May 2025, before the later 15% stock dividend. FPT closed at VND 119,000 per share on the raw trading basis. The FY2024 audited filing reports VND 4,944 basic EPS on its then-current basis; the FY2024 cash dividend was VND 2,000 per share across two installments. These are reported inputs, not projections. A later restated EPS or a retrospectively adjusted quote cannot be mixed with this raw quote without aligning share and dividend bases.",
      "## Dùng số liệu trên cùng một cơ sở\n\nChốt phân tích sau phiên 27/5/2025, trước đợt cổ tức bằng cổ phiếu 15% sau đó. Giá đóng cửa FPT chưa điều chỉnh là 119.000 đồng/cổ phiếu. BCTC kiểm toán 2024 ghi EPS cơ bản là 4.944 đồng trên cơ sở cổ phiếu tại thời điểm báo cáo; cổ tức tiền mặt từ lợi nhuận 2024 là 2.000 đồng/cổ phiếu qua hai đợt. Đây là số đã công bố, không phải dự báo. Không ghép EPS điều chỉnh hồi tố hoặc thị giá đã điều chỉnh của thời điểm sau với giá gốc nếu chưa quy đổi cùng cơ sở.",
    ),
    p(
      "## Choose the method by what you can defend\n\n**P/E:** price ÷ EPS describes the multiple of past earnings. To value the stock, specify a forecast EPS and a justified comparable multiple. **Dividend discount model:** discount cash expected to reach the shareholder; a simple stable-growth model needs required return greater than stable growth. **FCFF DCF:** forecast after-tax operating income, add noncash expenses, subtract capital spending and increases in operating working capital. Discount at WACC, then bridge from operating value to common equity by treating cash, debt and non-controlling claims consistently. A cash-flow shortcut is not that bridge.",
      "## Chọn mô hình theo đầu vào mình có thể bảo vệ\n\n**P/E:** giá chia EPS cho biết thị trường đang trả bao nhiêu lần lợi nhuận của kỳ đã qua. Khi định giá, phải nêu EPS dự phóng và lý do chọn hệ số so sánh. **Chiết khấu cổ tức:** chiết khấu tiền dự kiến thực trả cho cổ đông; mô hình tăng trưởng đều đòi hỏi tỷ suất kỳ vọng lớn hơn tốc độ tăng dài hạn. **DCF theo FCFF:** dự báo lợi nhuận hoạt động sau thuế, cộng chi phí không bằng tiền, trừ đầu tư tài sản và phần tăng vốn lưu động hoạt động. Chiết khấu theo WACC rồi chuyển từ giá trị hoạt động sang vốn cổ phần phổ thông, xử lý nhất quán tiền, nợ và lợi ích cổ đông không kiểm soát. Một phép trừ hai dòng tiền không thay thế bước này.",
    ),
    p(
      "| Reported input | FY2024 | Source field |\n| --- | ---: | --- |\n| Revenue | 62,848.79 VND bn | Consolidated results |\n| Parent attributable profit | 7,856.77 VND bn | Not total group profit |\n| Operating cash flow | 11,703.78 VND bn | Cash-flow line 20 |\n| Spending on fixed and other long-term assets | 3,275.31 VND bn | Cash-flow line 21, shown as a positive outlay here |",
      "| Số liệu công bố | Năm 2024 | Khoản mục |\n| --- | ---: | --- |\n| Doanh thu | 62.848,79 tỷ đồng | Kết quả hợp nhất |\n| Lợi nhuận thuộc cổ đông công ty mẹ | 7.856,77 tỷ đồng | Không phải lợi nhuận cả tập đoàn |\n| Lưu chuyển tiền từ hoạt động kinh doanh | 11.703,78 tỷ đồng | Mã số 20, báo cáo lưu chuyển tiền |\n| Chi mua sắm, xây dựng tài sản dài hạn | 3.275,31 tỷ đồng | Mã số 21, ở đây ghi số tiền chi dưới dạng dương |",
    ),
    p(
      "## Worked checks and independent variation\n\nTrailing P/E is " +
        (fptValuation.close / fptValuation.eps).toFixed(2) +
        " times. A teaching assumption of 15% EPS growth and an illustrative 20–24× multiple gives VND 113,712–136,454; this is not a peer estimate without a peer screen. In a Gordon sensitivity check, assume D₀ = 2,000, growth 5% and required return 11%: D₁ = 2,100, so value is VND 35,000. A much lower dividend-only value may reflect low modeled distributions, not proof of overpricing.\n\nStarting a DCF: operating cash minus capex is about VND 8,428.46 bn using unrounded source figures. It includes group cash flows, including amounts not all attributable to the parent, and operating cash already reflects interest paid. Do not label it FCFF. Build three forecast years using illustrative FCFF of 7.0, 7.7 and 8.47 trillion VND, WACC 11%, stable growth 4%, and ignore any equity bridge until you have matched estimates of cash, debt and minorities. Compare operating values at WACC 11% and 12%.",
      "## Ví dụ tính và bài tự kiểm tra\n\nP/E quá khứ khoảng 24,07 lần. Nếu giả định EPS tăng 15% và dùng dải hệ số minh họa 20–24 lần thì giá trị khoảng 113.712–136.454 đồng. Chưa sàng lọc doanh nghiệp so sánh thì không gọi đây là định giá theo nhóm cùng ngành. Kiểm tra độ nhạy theo Gordon: giả định D₀ = 2.000, tăng trưởng 5% và tỷ suất yêu cầu 11%, ta có D₁ = 2.100 và giá trị 35.000 đồng. Kết quả thấp có thể do mô hình giả định tiền chia ít; không chứng minh cổ phiếu đắt.\n\nChuẩn bị DCF: lấy dòng tiền kinh doanh trừ tiền đầu tư tài sản được khoảng 8.428,46 tỷ đồng theo số gốc chưa làm tròn. Đây là dòng tiền cấp tập đoàn, không hoàn toàn thuộc cổ đông công ty mẹ, và dòng tiền kinh doanh đã phản ánh tiền lãi vay đã trả. Không gọi kết quả là FCFF. Dùng FCFF giả định ba năm là 7,0; 7,7; 8,47 nghìn tỷ đồng, WACC 11% và tăng trưởng dài hạn 4%. Chưa chuyển sang giá trị vốn cổ phần vì chưa xác định tiền, nợ và lợi ích cổ đông không kiểm soát trên cùng cơ sở. Hãy so giá trị hoạt động ở WACC 11% và 12%.",
    ),
    p("::securities-market-lab valuation", "::securities-market-lab valuation"),
    p(
      "::reading-answer\n\nBoth the explicit cash flows and terminal value fall in present value when WACC rises. Recompute the terminal amount using year-four cash flow: 8.47 × 1.04 / (WACC − 0.04), then discount it three years. This is an operating value, not a price per share. A rising target with rising WACC in this fixed-cash-flow scenario usually signals a formula or timing error.\n\n::end-reading-answer",
      "::reading-answer\n\nKhi WACC tăng, giá trị hiện tại của dòng tiền dự báo và giá trị cuối kỳ đều giảm. Tính lại giá trị cuối năm 3 bằng dòng tiền năm 4: 8,47 × 1,04 / (WACC − 0,04), rồi chiết khấu ba năm. Đây là giá trị hoạt động, không phải giá mỗi cổ phiếu. Nếu cùng dòng tiền mà WACC tăng làm kết quả tăng, hãy kiểm tra công thức hoặc mốc chiết khấu.\n\n::end-reading-answer",
    ),
    p(
      "[FPT audited statements, note 25 and cash-flow statement](" +
        src.fpt +
        ") · [FPT AGM and payout](" +
        src.agm +
        ") · [CafeF price history](" +
        src.prices +
        ")",
      "[BCTC kiểm toán FPT, thuyết minh 25 và báo cáo lưu chuyển tiền](" +
        src.fpt +
        ") · [ĐHĐCĐ và cổ tức FPT](" +
        src.agm +
        ") · [Lịch sử giá CafeF](" +
        src.prices +
        ")",
    ),
  ],
  p(
    "Which change makes the sample dividend model invalid?",
    "Thay đổi nào khiến mô hình cổ tức trong ví dụ không còn hợp lệ?",
  ),
  [
    p(
      "Making perpetual growth equal to the required return",
      "Đặt tăng trưởng dài hạn bằng tỷ suất yêu cầu",
    ),
    p(
      "Reporting both values in VND per share",
      "Ghi cả hai giá trị bằng đồng/cổ phiếu",
    ),
    p("Keeping the valuation date explicit", "Ghi rõ ngày định giá"),
  ],
  p(
    "The constant-growth perpetuity requires r > g; otherwise the stated formula does not give a finite present value.",
    "Mô hình vĩnh viễn tăng trưởng đều cần r > g; nếu không, công thức không cho giá trị hiện tại hữu hạn.",
  ),
);

const acbPrices = [0.056, 0.065, 0.075].map((yieldRate) =>
  couponPrice(yieldRate, 2, 56, 1000).toFixed(2),
);
const corporateBond = vietnamLesson(
  securityBondRiskId,
  "acb12501-disclosure",
  "opening",
  p(
    "ACB12501: from a coupon notice to a credit scenario",
    "ACB12501: từ thông báo trả lãi đến kịch bản tín dụng",
  ),
  26,
  [
    p(
      "## Verify the contract before estimating a price\n\nThe VSDC registration identifies Asia Commercial Joint Stock Bank as the issuer and lists a face value of VND 1 billion per bond. VSDC's first coupon notice specifies 5.6% a year, 365 eligible days from 26 March 2025 to (but excluding) 26 March 2026, a 365-day denominator and a payment date of 26 March 2026. The announced coupon per bond is 1,000,000,000 × 5.6% × 365 / 365 = VND 56,000,000. This is a notice of a scheduled payment, not evidence of a trade. VBMA reports a two-year tenor and a fixed rate of 5.6% for the issuance.",
      "## Kiểm tra điều khoản trước khi tính giá\n\nHồ sơ đăng ký tại VSDC ghi bên phát hành là Ngân hàng TMCP Á Châu, mệnh giá 1 tỷ đồng mỗi trái phiếu. Thông báo trả lãi kỳ đầu ghi lãi suất 5,6%/năm, thời gian tính lãi 365 ngày từ 26/3/2025 đến trước ngày 26/3/2026, mẫu số 365 ngày và ngày thanh toán 26/3/2026. Lãi kỳ đầu trên mỗi trái phiếu là 1.000.000.000 × 5,6% × 365 / 365 = 56.000.000 đồng. Thông báo cho biết khoản lãi theo lịch, không cho biết giá giao dịch. VBMA ghi nhận đợt phát hành có kỳ hạn hai năm, lãi suất cố định 5,6%.",
    ),
    p(
      "## Separate cash flows from discount rates\n\nFor a simplified issue-date model, assume no accrued interest, two annual coupons of VND 56 million, full principal at year two, and no early redemption, fees or taxes. Use cash flows of 56 and 1,056 in VND millions. The formula is P = 56/(1+y) + 1,056/(1+y)². Do not use these modeled prices as a secondary-market quote or assume the modeled second cash flow is confirmed by the first coupon notice.\n\n| Required yield (scenario) | Model price (VND million per bond) |\n| --- | --- |\n| 5.60% | " +
        acbPrices[0] +
        " |\n| 6.50% | " +
        acbPrices[1] +
        " |\n| 7.50% | " +
        acbPrices[2] +
        " |",
      "## Tách dòng tiền khỏi tỷ suất chiết khấu\n\nĐể lập mô hình đơn giản tại ngày phát hành, giả sử chưa phát sinh lãi tích lũy, trả lãi 56 triệu đồng mỗi năm trong hai năm, hoàn trả đủ gốc cuối năm thứ hai và không mua lại trước hạn, không tính thuế, phí. Hai dòng tiền là 56 và 1.056 triệu đồng. Giá P = 56/(1+y) + 1.056/(1+y)². Đây không phải giá giao dịch thứ cấp. Thông báo trả lãi kỳ đầu cũng không xác nhận khoản thu năm thứ hai trong mô hình.\n\n| Lợi suất yêu cầu (kịch bản) | Giá mô hình (triệu đồng/trái phiếu) |\n| --- | --- |\n| 5,60% | " +
        acbPrices[0]!.replace(".", ",") +
        " |\n| 6,50% | " +
        acbPrices[1]!.replace(".", ",") +
        " |\n| 7,50% | " +
        acbPrices[2]!.replace(".", ",") +
        " |",
    ),
    p(
      "## What would justify changing the yield or the cash flows?\n\nBegin with a VND government benchmark for the remaining term. Then evaluate credit and liquidity separately: inspect ACB's capital and asset quality, the bond's payment rank and covenants, and whether quotes are firm and trades comparable. A higher required yield lowers the value of the promised payments; a missed payment instead changes the cash flows themselves. For credit-loss scenarios, replace the affected payments with dated recovery assumptions; do not apply both a default haircut and a spread calibrated to the same loss without checking for double counting.\n\n[VSDC registration](" +
        src.acbRegistration +
        ") · [VSDC first coupon notice (Vietnamese)](" +
        src.acbCoupon +
        ") · [VBMA issuance table](" +
        src.vbma +
        ")",
      "## Khi nào cần đổi lợi suất hoặc dòng tiền?\n\nBắt đầu từ lãi suất trái phiếu Chính phủ bằng VND ở kỳ hạn còn lại tương ứng. Tách rủi ro tín dụng và thanh khoản: xem vốn và chất lượng tài sản của ACB, thứ tự thanh toán và các cam kết trong điều khoản; kiểm tra báo giá có thể giao dịch được không và các giao dịch so sánh có tương đồng không. Tăng lợi suất yêu cầu làm giá trị hiện tại của khoản tiền cam kết giảm. Nếu không trả đủ hoặc đúng hạn, chính dòng tiền thay đổi. Khi lập kịch bản vỡ nợ, thay các khoản bị ảnh hưởng bằng số tiền và thời điểm dự kiến thu hồi. Tránh vừa giảm dòng tiền do tổn thất vừa cộng chênh lệch lợi suất đã phản ánh cùng tổn thất mà không kiểm tra tính trùng.\n\n[Đăng ký trái phiếu tại VSDC](" +
        src.acbRegistration +
        ") · [Thông báo trả lãi kỳ đầu của VSDC](" +
        src.acbCoupon +
        ") · [Bảng phát hành của VBMA](" +
        src.vbma +
        ")",
    ),
  ],
  p(
    "Which number is directly supported by the first coupon notice?",
    "Số nào được xác nhận trực tiếp trong thông báo trả lãi kỳ đầu?",
  ),
  [
    p(
      "The scheduled VND 56 million first coupon per bond",
      "Khoản lãi kỳ đầu theo lịch: 56 triệu đồng/trái phiếu",
    ),
    p(
      "A 6.50% yield on a secondary-market trade",
      "Lợi suất 6,50% của một giao dịch thứ cấp",
    ),
    p(
      "The recovery a holder will receive after default",
      "Số tiền chủ nợ sẽ thu hồi nếu xảy ra vỡ nợ",
    ),
  ],
  p(
    "The notice supports the first coupon amount and dates, not an observed trade yield or a recovery rate.",
    "Thông báo cho biết số tiền và ngày trả lãi kỳ đầu, không cho biết lợi suất giao dịch hay tỷ lệ thu hồi.",
  ),
);

export const vietnamFoundations = [
  scope,
  stockKinds,
  methods,
  reports,
  vietnamValuation,
  bondCase,
  corporateBond,
];
