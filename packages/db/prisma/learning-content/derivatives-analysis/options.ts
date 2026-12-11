import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type TextbookSection,
} from "../textbook-path/model";
import { payoffPractice, parityWorkshop } from "./options-workshops";
import {
  derivativeOptionsId,
  derivativeOptionsReadings as r,
} from "./textbook";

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
  moduleId: derivativeOptionsId,
  introKey,
  coreKeys: [],
  bookRange: p(
    "Hull, 11th Global Edition: §§10.1–10.4 (pp. 227–233) for option rights and contract terms; §§11.1–11.7 (pp. 247–262) for price inputs, bounds, parity and early exercise; §§12.2–12.3 (pp. 270 and 272) for positions that combine options and the underlying. Page references are section starts.",
    "Hull, ấn bản quốc tế thứ 11: mục 10.1–10.4 (tr. 227–233) về quyền chọn và điều khoản; mục 11.1–11.7 (tr. 247–262) về yếu tố định giá, giới hạn giá, quan hệ ngang giá và thực hiện sớm; mục 12.2–12.3 (tr. 270 và 272) về kết hợp quyền chọn với tài sản cơ sở. Đây là các trang bắt đầu từng mục.",
  ),
  map: p(
    "Read the rights and settlement terms first. Build signed payoff and cash-flow tables before checking bounds or parity. Unit 3 discount factors and executable bid/ask sides carry over. Cases use fictional prices and all required inputs are provided; no account or programming is needed.",
    "Đọc quyền và điều khoản thanh toán trước. Dùng bảng dòng tiền và dấu lãi lỗ trước khi xét giới hạn giá hay quan hệ ngang giá. Vận dụng hệ số chiết khấu và hai cột giá mua bán ở chương 3. Các bài dùng giá giả định, có đủ dữ kiện; không cần tài khoản hay lập trình.",
  ),
  concepts: [
    concept(
      "rights-and-contract-terms",
      p(
        "Calls, puts, buyer's rights and seller's obligations",
        "Quyền chọn mua, quyền chọn bán và nghĩa vụ của bên bán quyền",
      ),
      r.terms,
      p(
        "Read the definitions of call, put, strike and assignment. The FAQ uses equity examples; the lesson also distinguishes delivery from a cash-settled payoff.",
        "Đọc định nghĩa quyền mua, quyền bán, giá thực hiện và phân bổ nghĩa vụ. Tài liệu minh họa bằng cổ phiếu; bài học còn phân biệt giao tài sản với thanh toán bằng tiền.",
      ),
      [
        [
          p("Start with who can choose", "Xác định ai có quyền quyết định"),
          p(
            "A call gives its holder the right to buy the underlying at strike K, or receive its cash equivalent when the contract uses cash settlement. A put gives its holder the corresponding right to sell, or receive the cash difference. The writer receives the premium and takes the corresponding obligation if assigned. Buying a put is not the same as writing a call: the first position has a right to sell, while the second can require delivery. Unlike a forward with obligations on both sides, the option buyer can let the right lapse.",
            "Quyền chọn mua cho người giữ quyền mua tài sản cơ sở theo giá thực hiện K, hoặc nhận phần chênh bằng tiền nếu hợp đồng thanh toán tiền. Quyền chọn bán cho người giữ quyền bán tương ứng hoặc nhận phần chênh. Bên bán quyền nhận phí và phải thực hiện nghĩa vụ nếu được phân bổ yêu cầu. Mua quyền chọn bán không giống bán quyền chọn mua: vị thế thứ nhất có quyền bán, vị thế thứ hai có thể phải giao tài sản. Khác với hợp đồng kỳ hạn ràng buộc cả hai bên, người mua quyền có thể để quyền hết hiệu lực.",
          ),
        ],
        [
          p(
            "Write down the terms before comparing quotes",
            "Ghi điều khoản trước khi so báo giá",
          ),
          p(
            "Confirm underlying, strike, last trading time, expiry, exercise style, settlement price, final settlement timing and units per contract. A per-share premium is not the cash invoice: multiply by the deliverable units per contract and the contract count; include quoted fees separately. Do not assume an equity option always represents 100 shares, especially after a contract adjustment. A cash-settled contract has settlement cash instead of share delivery, but the settlement reference still matters.",
            "Kiểm tra tài sản cơ sở, giá thực hiện, giờ giao dịch cuối, ngày hết hạn, kiểu thực hiện, giá tham chiếu thanh toán, thời điểm thanh toán và số đơn vị mỗi hợp đồng. Phí yết theo mỗi cổ phiếu không phải tổng tiền: nhân với số cổ phiếu mỗi hợp đồng và số hợp đồng, tính phí giao dịch riêng. Không mặc định quyền chọn cổ phiếu luôn ứng với 100 cổ phiếu, nhất là sau khi điều khoản được điều chỉnh. Thanh toán tiền không giao cổ phiếu nhưng vẫn cần đúng giá tham chiếu.",
          ),
        ],
      ],
    ),
    concept(
      "payoff-profit-and-moneyness",
      p(
        "Four signed payoff profiles, profit and moneyness",
        "Bốn dạng dòng tiền đáo hạn, lãi lỗ và trạng thái có lợi khi thực hiện",
      ),
      r.payoff,
      p(
        "Use the call and put intrinsic-value descriptions to classify positions. The lesson distinguishes spot intrinsic, an expiry cash payoff and profit after premium.",
        "Đọc cách xác định giá trị nội tại của quyền mua và quyền bán. Bài này phân biệt giá trị nội tại theo giá hiện tại, dòng tiền khi hết hạn và lãi lỗ sau phí quyền.",
      ),
      [
        [
          p(
            "Build the four profiles from two functions",
            "Lập bốn dạng dòng tiền từ hai công thức",
          ),
          p(
            "Let S_T be the settlement reference at expiry. A long call pays max(S_T−K,0); a long put pays max(K−S_T,0). A short position has the negative payoff of its corresponding long. For moneyness at a specified date, compare the relevant underlying price with K: a call is in the money above K and a put below K; at K both are at the money. The buyer's premium is already paid, so it does not move the strike or the moneyness threshold.",
            "Gọi S_T là giá tham chiếu khi hết hạn. Vị thế mua quyền chọn mua nhận max(S_T−K,0); mua quyền chọn bán nhận max(K−S_T,0). Vị thế bán quyền mang dòng tiền ngược dấu vị thế mua tương ứng. Muốn xác định trạng thái tại một ngày, so giá tài sản với K: quyền chọn mua có lợi khi thực hiện nếu giá trên K, quyền chọn bán nếu giá dưới K; đúng K thì ngang giá. Phí đã chi không làm đổi giá thực hiện hay mốc xác định trạng thái.",
          ),
        ],
        [
          p(
            "Subtract or add premium only when calculating profit",
            "Chỉ trừ hoặc cộng phí khi tính lãi lỗ",
          ),
          p(
            "For a simple nominal expiry comparison, buyer profit is payoff minus paid premium; writer profit is signed payoff plus received premium. Ignoring financing and fees, long-call break-even is K+C₀ and long-put break-even is K−P₀ if that price is reachable. If comparing cash at maturity after carrying the premium, subtract C₀/D or P₀/D from the gross long payoff; do not mix a future payoff with a present cash amount and call it a financed result. An exercised call can still lose money overall. The premium is the most a standalone long can lose in the nominal model; an uncovered written call has no finite loss bound if spot can rise without bound.",
            "Nếu chỉ so theo số tiền danh nghĩa đến hết hạn, lãi lỗ bên mua bằng dòng tiền đáo hạn trừ phí đã trả; bên bán lấy dòng tiền có dấu cộng phí đã thu. Bỏ qua lãi vốn và phí giao dịch, điểm hòa vốn quyền mua là K+C₀, quyền bán là K−P₀ nếu giá đó có thể xảy ra. Nếu quy mọi khoản về ngày hết hạn, dùng chi phí phí quyền C₀/D hoặc P₀/D; không trộn tiền ngày tương lai với tiền hôm nay rồi coi là đã tính lãi vốn. Thực hiện quyền mua vẫn có thể lỗ tổng thể. Trong mô hình danh nghĩa, mua quyền riêng lẻ lỗ tối đa bằng phí đã trả; bán quyền mua không có cổ phiếu bảo đảm có thể lỗ không giới hạn nếu giá tăng không giới hạn.",
          ),
        ],
      ],
    ),
    concept(
      "exercise-and-assignment",
      p(
        "Exercise, assignment and European versus American rights",
        "Thực hiện quyền, phân bổ nghĩa vụ và quyền chọn kiểu châu Âu, kiểu Mỹ",
      ),
      r.exercise,
      p(
        "Read the questions on exercise funds and assignment. Product cutoffs and rules are contract-specific; the FAQ's examples refer to the markets it covers.",
        "Đọc câu về tiền để thực hiện quyền và phân bổ nghĩa vụ. Giờ chót và quy tắc phụ thuộc sản phẩm; ví dụ trong FAQ chỉ nói về các thị trường tài liệu xét.",
      ),
      [
        [
          p(
            "Separate the exercise decision from the resulting delivery",
            "Tách quyết định thực hiện quyền khỏi nghĩa vụ giao nhận",
          ),
          p(
            "European exercise generally occurs only at its specified expiry exercise date. American exercise is allowed on eligible days up to expiry. The terms describe exercise rights, not a region. A writer can be assigned on an American option before expiry; an assigned covered call may consume held shares, while an assigned short put can require purchase funds. Understand the contract and broker cutoffs, any automatic exercise terms, exercise costs and availability of shares or cash.",
            "Quyền chọn kiểu châu Âu thường chỉ thực hiện vào ngày hết hạn đã quy định. Kiểu Mỹ cho thực hiện vào những ngày hợp lệ đến hết hạn. Hai tên nói về quyền thực hiện, không nói về địa lý. Bên bán quyền kiểu Mỹ có thể bị yêu cầu thực hiện nghĩa vụ trước hạn. Nếu đã bán quyền mua có cổ phiếu bảo đảm, có thể phải giao cổ phiếu đang giữ; nếu bán quyền bán, có thể phải có tiền mua tài sản. Kiểm tra giờ chót của hợp đồng và bên môi giới, điều kiện thực hiện tự động, chi phí và khả năng có đủ cổ phiếu hoặc tiền.",
          ),
        ],
        [
          p(
            "Do not infer optimal exercise from positive intrinsic value",
            "Không kết luận nên thực hiện sớm chỉ vì giá trị nội tại dương",
          ),
          p(
            "With a non-dividend-paying stock, positive funding rates and frictionless trading, it is not optimal to exercise an American call early: retaining the right keeps downside protection and delays the strike payment. If the stock pays a dividend, receiving it after taking ownership can change the comparison. Early exercise of a deep in-the-money American put can make sense because it brings forward receipt of K, but only after comparing the alternatives. Selling an option still worth more than immediate exercise can be preferable when executable; compare cash values and required funding rather than assuming exercise.",
            "Với cổ phiếu không cổ tức, lãi suất dương và giao dịch không có ma sát, không tối ưu khi thực hiện sớm quyền mua kiểu Mỹ: giữ quyền vẫn tránh phải mua nếu giá giảm và hoãn trả K. Nếu cổ phiếu trả cổ tức, việc nhận cổ tức sau khi trở thành cổ đông có thể đổi kết luận. Thực hiện sớm quyền bán kiểu Mỹ khi chênh lệch có lợi lớn có thể hợp lý vì nhận K sớm hơn, nhưng phải so phương án. Nếu bán lại được quyền với giá cao hơn giá trị khi thực hiện ngay, bán lại có thể tốt hơn; hãy so số tiền và nguồn vốn cần có.",
          ),
        ],
      ],
    ),
    concept(
      "bounds-and-price-inputs",
      p(
        "No-arbitrage bounds and why premiums differ",
        "Giới hạn giá theo nguyên tắc không chênh lệch giá và các yếu tố ảnh hưởng phí quyền",
      ),
      r.bounds,
      p(
        "Read the upper and lower price bounds for European calls and puts in section 5. Use our notation D for the discount factor, and do not confuse the bounds with an estimated fair price.",
        "Đọc mục 5 về cận trên và cận dưới cho quyền mua và quyền bán kiểu châu Âu. Bài này ký hiệu hệ số chiết khấu là D; đừng nhầm giới hạn giá với một giá hợp lý ước tính.",
      ),
      [
        [
          p(
            "Compare terminal cash claims under stated assumptions",
            "So dòng tiền cuối kỳ với giả định rõ ràng",
          ),
          p(
            "For a tradable non-dividend-paying stock with nonnegative prices, matched European exercise, positive discount factor D and frictionless trading, call price C lies between max(0,S−KD) and S. Put price P lies between max(0,KD−S) and KD. The call payoff never exceeds one share's final value; the put never pays more than K. For the lower bounds, compare with a forward-style payoff S_T−K or K−S_T: capping losses at zero cannot make a claim cheaper. A European put need not be worth K−S today because it cannot require immediate payment. An otherwise matched American option cannot be worth less than its European counterpart in this model, since it can choose to wait.",
            "Với cổ phiếu giao dịch được, không cổ tức, giá không âm, quyền thực hiện kiểu châu Âu, hệ số D dương và không có ma sát, giá quyền mua C nằm từ max(0,S−KD) đến S. Giá quyền bán P nằm từ max(0,KD−S) đến KD. Tiền quyền mua lúc đáo hạn không vượt giá trị một cổ phiếu, còn quyền bán không thể trả hơn K. Để tìm cận dưới, so với dòng tiền dạng kỳ hạn S_T−K hoặc K−S_T: quyền được tránh phần âm không thể làm giá thấp hơn. Quyền bán kiểu châu Âu không nhất thiết đáng giá ít nhất K−S hôm nay, vì không thể đòi thanh toán ngay. Quyền kiểu Mỹ cùng điều khoản khác không thể rẻ hơn kiểu châu Âu trong mô hình này vì có thể chọn chờ đến hạn.",
          ),
        ],
        [
          p(
            "A range is not a volatility estimate",
            "Biết khoảng giá không có nghĩa là biết độ biến động",
          ),
          p(
            "Price, strike, time remaining, financing, dividends, volatility assumptions and exercise constraints influence premium. Holding other inputs fixed in standard models, greater dispersion can raise a vanilla option's value because its terminal payoff is convex. At a fixed volatility, changing strike changes the payoff itself; higher strike lowers or leaves unchanged the value of a comparable call and raises or leaves unchanged that of a comparable put. Do not universally extrapolate a maturity rule across European options with different dividend dates. A quote inside a bound is not proof that it is fair or executable.",
            "Giá tài sản, giá thực hiện, thời gian còn lại, chi phí tài trợ, cổ tức, độ biến động và giới hạn thực hiện quyền đều ảnh hưởng phí. Trong mô hình chuẩn, giữ các yếu tố khác như cũ, mức phân tán lớn hơn có thể làm quyền chọn cơ bản có giá hơn vì hàm dòng tiền đáo hạn có dạng lồi. Nếu độ biến động giữ nguyên, đổi giá thực hiện làm đổi dòng tiền: K cao hơn làm giá quyền mua tương đương giảm hoặc không đổi, làm giá quyền bán tăng hoặc không đổi. Không suy rộng quy tắc về kỳ hạn cho quyền kiểu châu Âu khi lịch cổ tức khác nhau. Giá nằm trong giới hạn chưa chứng minh hợp lý hoặc giao dịch được.",
          ),
        ],
      ],
    ),
    concept(
      "put-call-parity",
      p(
        "Put-call parity, dividends and executable pricing",
        "Ngang giá quyền chọn mua và bán, cổ tức và giá giao dịch được",
      ),
      r.parity,
      p(
        "Read the formula for a non-dividend-paying security and the discussion of trading costs. Identify which legs are bought at ask and sold at bid in the workshop.",
        "Đọc công thức cho chứng khoán không cổ tức và phần nói về chi phí giao dịch. Trong bài thực hành, chỉ rõ vế mua dùng giá bán của bên báo giá, vế bán dùng giá mua.",
      ),
      [
        [
          p(
            "Prove equality from the two terminal states",
            "Chứng minh bằng hai trường hợp giá đáo hạn",
          ),
          p(
            "For matched European call and put with strike K, a call plus a bond paying K and a put plus one non-dividend-paying share each pay max(S_T,K). When S_T exceeds K the call plus bond pays S_T; the put expires and the share is worth S_T. Below K, the call expires and the bond pays K; the put plus share realizes K. At equality both pay K. Under the unit's frictionless assumptions this gives C+KD=P+S, so C−P=S−KD. With known cash dividends before expiry, replace S by S−I where I is the PV of dividends, under the same funding and tradability assumptions. American early exercise can change the timing of the obligations, so the same equality is not generally valid.",
            "Với quyền mua và quyền bán kiểu châu Âu cùng K, mỗi danh mục sau cho max(S_T,K): quyền mua cộng trái phiếu trả K, hoặc quyền bán cộng một cổ phiếu không cổ tức. Nếu S_T trên K, quyền mua cộng trái phiếu cho S_T; quyền bán hết hạn không nhận gì, cổ phiếu đáng S_T. Nếu S_T dưới K, quyền mua không có dòng tiền, trái phiếu trả K; quyền bán cộng cổ phiếu thu K. Đúng K thì cả hai đều bằng K. Theo giả định không ma sát, C+KD=P+S, hay C−P=S−KD. Nếu cổ tức bằng tiền trước hạn đã biết, thay S bằng S−I với I là hiện giá cổ tức, giữ giả định khả năng giao dịch và tài trợ. Thực hiện sớm ở kiểu Mỹ có thể đổi lịch nghĩa vụ, nên không áp đẳng thức này một cách máy móc.",
          ),
        ],
        [
          p(
            "Audit the actual trades, not only the difference in mids",
            "Kiểm tra các lệnh thực tế, không chỉ lấy chênh giá giữa",
          ),
          p(
            "Buy the cheaper terminal claim at its executable ask and sell the more expensive claim at its bid. Use the term funding cost or deposit price, market availability for short selling, matched quantities and a consistent settlement method. In a physical contract verify delivery can be completed before cutoffs; a terminal equality alone does not provide cash, collateral or permission to short. A midpoint discrepancy can vanish after spreads, borrow charges and fees.",
            "Mua danh mục rẻ hơn theo giá thực mua và bán danh mục đắt hơn theo giá thực bán. Tính giá vốn vay hoặc tiền gửi đúng kỳ, khả năng bán khống, quy mô khớp và cách thanh toán nhất quán. Nếu giao tài sản thật, kiểm tra có thể giao đúng hạn; hai danh mục bằng nhau cuối kỳ không tự cấp tiền, tài sản bảo đảm hay quyền bán khống. Chênh lệch tính từ giá giữa có thể mất khi dùng giá thực, phí mượn và phí giao dịch.",
          ),
        ],
      ],
    ),
    concept(
      "portfolio-payoff-shapes",
      p(
        "Protective puts, covered calls and collars",
        "Quyền bán bảo vệ, bán quyền mua có cổ phiếu và chiến lược giới hạn hai phía",
      ),
      r.positions,
      p(
        "Use the collar diagram to identify which option establishes the floor and which caps upside. Our practice first calculates the two simpler components separately.",
        "Dùng sơ đồ collar để xác định quyền nào đặt sàn và quyền nào giới hạn mức tăng. Bài tự luyện tính riêng hai cấu phần đơn giản trước.",
      ),
      [
        [
          p(
            "Distinguish a floor from premium income",
            "Phân biệt giá sàn với tiền phí thu được",
          ),
          p(
            "A protective put combines one share and a matching long put. Its terminal asset-plus-option value is max(S_T,K); profit subtracts the stock cost and put premium. A covered call combines the owned share and a matching written call; its terminal value is min(S_T,K), and the received premium offsets only part of the downside. Coverage supplies a delivery asset; it does not insure the share against a fall. Check position counts, product deliverables and when protection expires.",
            "Mua quyền bán bảo vệ là giữ một cổ phiếu và mua quyền bán tương ứng. Giá trị gộp khi hết hạn là max(S_T,K); lãi lỗ còn phải trừ giá mua cổ phiếu và phí quyền bán. Bán quyền mua có cổ phiếu bảo đảm là giữ cổ phiếu và bán quyền mua tương ứng; giá trị cuối kỳ là min(S_T,K), phí thu chỉ bù được một phần khi giá giảm. Có sẵn cổ phiếu để giao không đồng nghĩa đã bảo hiểm phần giảm giá. Kiểm tra số lượng, tài sản phải giao và ngày bảo vệ chấm dứt.",
          ),
        ],
        [
          p(
            "A lower upfront bill can give up future gains",
            "Chi phí ban đầu thấp hơn có thể đổi bằng phần lời về sau",
          ),
          p(
            "A collar adds a long put at lower strike K_L and a short call at higher strike K_H to a stock position, all matched in quantity and date. Terminal value per share is bounded between K_L and K_H; net premium can be positive, zero or negative. Even when premiums offset exactly, the upside above K_H is still given away and the loss from the starting spot to the floor can remain. Discuss risk in terms of the loss being protected, the premium, the cutoffs and possible assignment rather than calling any structure free.",
            "Collar ghép cổ phiếu với quyền bán mua vào ở K_L thấp hơn và quyền mua bán ra ở K_H cao hơn, khớp số lượng và ngày. Giá trị cuối kỳ mỗi cổ phiếu nằm từ K_L đến K_H; phí ròng có thể là khoản chi, khoản thu hoặc bằng không. Dù hai phí triệt tiêu, vẫn nhường phần tăng trên K_H và vẫn có thể lỗ từ giá mua xuống mức sàn. Hãy nêu phần lỗ được bảo vệ, phí, hạn thanh toán và khả năng phải thực hiện nghĩa vụ, không gọi cấu trúc đó là miễn phí.",
          ),
        ],
      ],
    ),
  ],
  review: [
    [
      p(
        "Who chooses whether to exercise a long call?",
        "Ai quyết định có thực hiện quyền chọn mua đã mua không?",
      ),
      p(
        "The holder, within the contract's rules; the writer must perform if assigned.",
        "Người giữ quyền chọn, trong giới hạn điều khoản; bên bán phải thực hiện nếu được phân bổ nghĩa vụ.",
      ),
    ],
    [
      p(
        "A call with K=100 ends at 103 and cost 6. Is it in the money, and did the buyer profit?",
        "Quyền mua K=100 hết hạn khi giá 103, phí 6. Quyền có lợi khi thực hiện không và người mua có lãi không?",
      ),
      p(
        "In the money with a payoff of 3, but nominal profit is −3.",
        "Có lợi khi thực hiện, nhận 3, nhưng lãi lỗ danh nghĩa là −3.",
      ),
    ],
    [
      p(
        "Does a European put always have a present value of at least K−S?",
        "Quyền bán kiểu châu Âu có phải luôn đáng ít nhất K−S hôm nay không?",
      ),
      p(
        "No. It cannot be exercised today; compare to max(0,KD−S) under the lesson assumptions.",
        "Không. Không thể thực hiện hôm nay; theo giả định trong bài so với max(0,KD−S).",
      ),
    ],
    [
      p(
        "Why might taking a non-dividend-paying share early through a call be inferior to waiting?",
        "Vì sao nhận sớm cổ phiếu không cổ tức qua quyền mua có thể kém hơn chờ?",
      ),
      p(
        "It gives up remaining optionality and pays K early. Assume positive rates and no frictions.",
        "Mất quyền lựa chọn về sau và phải trả K sớm. Giả sử lãi suất dương và không có ma sát.",
      ),
    ],
    [
      p(
        "A matched pair has S=100, K=100, D=0.96 and C=9. What P satisfies parity?",
        "Cặp quyền cùng điều khoản có S=100, K=100, D=0,96, C=9. Giá P nào thỏa ngang giá?",
      ),
      p("5, because C−P=100−96=4.", "5, vì C−P=100−96=4."),
    ],
    [
      p(
        "What changes if the share pays a known dividend of present value I?",
        "Nếu cổ phiếu trả cổ tức đã biết có hiện giá I thì công thức đổi thế nào?",
      ),
      p(
        "For the matched European pair under the stated assumptions, C−P=S−I−KD.",
        "Với cặp quyền châu Âu khớp nhau theo giả định đã nêu, C−P=S−I−KD.",
      ),
    ],
    [
      p(
        "Do prices above and below a dealer midpoint prove that a pair can be traded for a gain?",
        "Chênh lệch theo các mức giá giữa có chứng minh giao dịch cặp quyền chắc lãi không?",
      ),
      p(
        "No; check both executable sides, fees, funding and settlement.",
        "Không; kiểm tra hai chiều giao dịch thực sự, phí, vốn và thanh toán.",
      ),
    ],
    [
      p(
        "Which part of a collar creates the floor and which limits the upside?",
        "Trong collar, chân nào đặt sàn và chân nào giới hạn phần tăng?",
      ),
      p(
        "The long put creates the floor; the short call caps upside.",
        "Mua quyền bán tạo sàn; bán quyền mua chặn phần tăng.",
      ),
    ],
  ],
  reviewLinks: [],
  practiceSource: p(
    "Hull's Chapter 10 problems practice position signs; Chapter 11 covers price bounds and parity, and Chapter 12 builds combined positions. The two original exercises here give all necessary quotes and assumptions.",
    "Bài cuối Chương 10 của Hull luyện dấu từng vị thế; Chương 11 ôn giới hạn giá và ngang giá, Chương 12 ghép nhiều vị thế. Hai bài tại đây đã cho đủ báo giá và giả định.",
  ),
};

const { texts, review } = lessonRows(section);
const title = p(
  "Option rights, payoffs and no-arbitrage",
  "Quyền chọn, dòng tiền đáo hạn và định giá không chênh lệch giá",
);
export const derivativeOptions = {
  id: derivativeOptionsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: introKey,
      title: title[0],
      titleVi: title[1],
      content: textbookMap(section, 0),
      contentVi: textbookMap(section, 1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "parity-quotes-workshop",
      title: "Workshop: Check parity with executable quotes",
      titleVi:
        "Ví dụ có hướng dẫn: Kiểm tra ngang giá bằng báo giá giao dịch được",
      content: parityWorkshop[0],
      contentVi: parityWorkshop[1],
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "expiry-and-profit-practice",
      title: "Independent practice: Reconcile expiry payoff and profit",
      titleVi: "Tự luyện: Đối chiếu dòng tiền đáo hạn và lãi lỗ sau phí",
      content: payoffPractice[0],
      contentVi: payoffPractice[1],
      estimatedMinutes: 33,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
