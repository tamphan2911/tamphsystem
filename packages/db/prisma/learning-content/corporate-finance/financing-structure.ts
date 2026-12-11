import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import {
  corporateFinanceId,
  financeStructureReadings as open,
} from "./textbook";
import {
  financingWorkshop,
  payoutWorkshop,
} from "./financing-structure-workshops";

export const financeStructureId = `${corporateFinanceId}-financing-structure`;
const title = p(
  "Financing structure and payout",
  "Cơ cấu nguồn vốn và chính sách chi trả",
);

const section: TextbookSection = {
  moduleId: financeStructureId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Ross et al., tenth Canadian edition, Chapters 15–17: raising capital, leverage and capital structure, then dividend policy.",
    "Ross và cộng sự, ấn bản Canada thứ 10, Chương 15–17: huy động vốn, đòn bẩy và cơ cấu vốn, sau đó là chính sách cổ tức.",
  ),
  map: p(
    "Use the previous unit's financing costs, but ask a different question: what does each financing choice commit the firm to do? Compare funding sources and owner claims, then check when debt changes risk and value. Only then decide whether and how to distribute cash. Legal, tax and contractual details in the workshops are hypothetical.",
    "Vận dụng chi phí vốn đã học, nhưng đổi câu hỏi: mỗi nguồn tài trợ buộc doanh nghiệp phải làm gì? So các nguồn tài trợ và quyền lợi của nhà đầu tư, rồi xem khi nào nợ làm thay đổi rủi ro và giá trị. Sau đó mới quyết định có nên chi trả tiền cho cổ đông, và bằng cách nào. Quy định, thuế và điều khoản trong các bài thực hành đều là giả định.",
  ),
  concepts: [
    {
      key: "raising",
      after: "introduction",
      title: p(
        "Compare retained funds, borrowing and equity issuance",
        "So sánh vốn giữ lại, vay nợ và phát hành cổ phiếu",
      ),
      passage: open.raising,
      focus: p(
        "Identify what each funding source costs and who has a claim on future cash. Distinguish retained funds from a new financing inflow.",
        "Xác định chi phí của từng nguồn và bên nào có quyền nhận dòng tiền tương lai. Phân biệt tiền giữ lại với khoản vốn mới chuyển vào doanh nghiệp.",
      ),
      theory: [
        [
          p(
            "Separate the source of funds from the obligation it creates",
            "Tách nguồn tiền nhận được khỏi nghĩa vụ đi kèm",
          ),
          p(
            "Retained earnings are cumulative accounting profit not distributed to owners; they are not a bank balance. Retaining available cash avoids an external issue but owners still give up the chance to use it elsewhere. Debt creates contractual payment dates, often with security or restrictions. Common equity gives investors a residual claim and may affect voting rights. It usually has no scheduled return of principal; that flexibility does not make it costless.",
            "Lợi nhuận giữ lại là phần lợi nhuận kế toán lũy kế chưa chia cho chủ sở hữu, không phải số dư ngân hàng. Giữ lại lượng tiền đang có giúp tránh một đợt huy động bên ngoài, nhưng cổ đông vẫn mất cơ hội dùng tiền vào việc khác. Nợ tạo nghĩa vụ trả vào các ngày đã định, thường kèm tài sản bảo đảm hoặc điều kiện hạn chế. Vốn cổ phần thường cho nhà đầu tư quyền hưởng phần giá trị còn lại và có thể làm đổi quyền biểu quyết. Nguồn này thường không phải hoàn gốc theo lịch, nhưng không vì thế mà miễn phí.",
          ),
        ],
        [
          p(
            "Match the instrument to the business and its timing",
            "Chọn nguồn vốn phù hợp với doanh nghiệp và kỳ hạn",
          ),
          p(
            "Early-stage investors can bring capital and expertise when there is too little predictable cash for large fixed payments. New shares can be privately placed or publicly issued, with different costs, disclosure requirements and investor access. Banks or bond investors may lend for longer-lived assets if repayment is supportable. Compare net proceeds after issue costs, repayment and refinancing dates, restrictions, and decision rights. A cheap quote for funds that expire before the asset starts producing cash is not automatically the cheapest usable choice.",
            "Nhà đầu tư giai đoạn đầu có thể góp vốn và kinh nghiệm khi dòng tiền chưa đủ ổn định để cam kết trả nợ lớn. Doanh nghiệp có thể phát hành riêng lẻ hoặc ra công chúng, với phí, yêu cầu công bố thông tin và khả năng tiếp cận nhà đầu tư khác nhau. Ngân hàng hoặc nhà đầu tư trái phiếu có thể cấp vốn cho tài sản dài hạn nếu doanh nghiệp có khả năng trả nợ. Hãy so tiền thực thu sau phí, ngày trả nợ hoặc huy động lại, điều kiện hạn chế và quyền ra quyết định. Nguồn tiền có lãi suất thấp nhưng đáo hạn trước khi tài sản tạo tiền chưa chắc là lựa chọn rẻ nhất có thể dùng.",
          ),
        ],
      ],
    },
    {
      key: "shares",
      after: "introduction",
      title: p(
        "Separate issuing shares, trading shares and dilution",
        "Phân biệt phát hành, giao dịch cổ phiếu và pha loãng",
      ),
      passage: open.rights,
      focus: p(
        "Identify when the firm receives proceeds and how preemptive rights can protect an existing ownership share. Treat the legal examples as jurisdiction-specific.",
        "Xác định khi nào doanh nghiệp nhận vốn và quyền ưu tiên mua có thể giúp giữ tỷ lệ sở hữu ra sao. Quy định pháp lý trong tài liệu chỉ áp dụng trong bối cảnh được nêu.",
      ),
      theory: [
        [
          p(
            "Follow the proceeds and the ownership denominator",
            "Theo dõi tiền đi đâu và mẫu số của tỷ lệ sở hữu",
          ),
          p(
            "In a primary issue, the firm sells new shares and receives the proceeds less fees. In an ordinary secondary trade, existing shares change hands and the seller receives the money. A holder who does not buy new shares owns a smaller percentage after a primary issue, but a lower ownership percentage does not by itself prove a loss of wealth. In a simplified fair-price issue, the new shares bring in value equal to what the buyers receive. Underpricing, issue costs and control changes can alter that conclusion.",
            "Khi phát hành sơ cấp, doanh nghiệp bán cổ phiếu mới và nhận tiền sau khi trừ phí. Trong giao dịch thứ cấp thông thường, cổ phiếu đã tồn tại đổi chủ và người bán nhận tiền. Cổ đông không mua thêm sẽ có tỷ lệ sở hữu thấp hơn sau đợt phát hành, nhưng giảm tỷ lệ không tự chứng minh họ bị thiệt về tài sản. Trong mô hình đơn giản, nếu phát hành đúng giá trị, cổ phiếu mới đem về lượng vốn bằng giá trị giao cho người mua. Phát hành dưới giá trị, phí phát hành và thay đổi quyền kiểm soát có thể làm đổi kết luận.",
          ),
        ],
        [
          p(
            "A rights issue gives owners a choice",
            "Phát hành quyền mua cho cổ đông quyền lựa chọn",
          ),
          p(
            "Pro rata rights give existing holders an opportunity to subscribe in proportion to their current holdings. Exercising enough rights can preserve an ownership percentage but requires more cash. When rights are transferable, an owner who does not want to buy may be able to sell them. An unused right with value can expire. In a no-fee model, theoretical ex-rights price equals the original equity value plus subscription proceeds divided by the total post-issue share count, assuming no other change in value.",
            "Quyền mua theo tỷ lệ cho cổ đông hiện hữu cơ hội mua thêm tương ứng với phần đang nắm. Thực hiện đủ quyền giúp giữ tỷ lệ sở hữu nhưng phải bỏ thêm tiền. Nếu được chuyển nhượng quyền, cổ đông không muốn mua có thể bán quyền. Nếu bỏ qua một quyền có giá trị, quyền đó có thể hết hạn. Trong mô hình không phí và không có thay đổi nào khác, giá lý thuyết sau ngày không hưởng quyền bằng giá trị vốn cổ phần trước phát hành cộng tiền thu từ đợt phát hành, rồi chia tổng số cổ phiếu sau phát hành.",
          ),
        ],
      ],
    },
    {
      key: "leverage",
      after: "introduction",
      title: p(
        "Explain how debt changes equity returns and risk",
        "Giải thích nợ làm thay đổi sinh lời và rủi ro của cổ đông",
      ),
      passage: open.leverage,
      focus: p(
        "Trace why the required equity return rises with leverage in the no-tax benchmark. Do not read the model as a recommendation to borrow.",
        "Tìm lý do tỷ suất cổ đông yêu cầu tăng theo đòn bẩy trong mô hình không thuế. Không xem mô hình này là khuyến nghị đi vay.",
      ),
      theory: [
        [
          p(
            "Debt changes the residual, not operating profit by assumption",
            "Với cùng hoạt động, nợ làm đổi phần còn lại chứ không làm đổi EBIT",
          ),
          p(
            "Financial leverage means committing some of the firm's financing to debt. Hold operating performance fixed to see its effect: EBIT is unchanged; interest changes the profit available to equity and debt can reduce the number of shares needed. With constant taxes and no preferred shares, modeled earnings per share (EPS) equals (EBIT − interest) × (1 − tax rate) divided by shares. Debt can raise EPS in a strong state and lower it in a weak state. An EPS comparison omits the timing of cash, principal repayments and the required return on riskier equity.",
            "Đòn bẩy tài chính là sử dụng nợ cho một phần nguồn vốn. Để thấy riêng tác động của nợ, giữ hoạt động không đổi: EBIT giữ nguyên; lãi vay làm đổi lợi nhuận còn lại cho cổ đông và dùng nợ có thể giảm số cổ phiếu phải phát hành. Với thuế suất không đổi, không có cổ phần ưu đãi, EPS bằng (EBIT − lãi vay) × (1 − thuế suất) chia số cổ phiếu. Nợ có thể làm EPS cao hơn trong năm thuận lợi và thấp hơn trong năm khó khăn. So EPS không cho biết khi nào tiền về, bao nhiêu gốc phải trả hay cổ đông cần tỷ suất nào để chấp nhận rủi ro cao hơn.",
          ),
        ],
        [
          p(
            "Start with the Modigliani–Miller benchmark",
            "Bắt đầu từ mô hình chuẩn Modigliani–Miller",
          ),
          p(
            "Without taxes, transaction costs, distress or information frictions, and holding the assets and investment policy fixed, Proposition I says slicing the same operating cash between debt and equity does not change total firm value. Comparable investors can adjust leverage themselves in the idealized market. Proposition II says the required equity return increases with debt/equity when operating capital costs exceed debt costs. In the simple no-tax model, rₑ = rₐ + (D/E)(rₐ − rᴅ), using market values. The benefit of cheaper debt is offset by more expensive equity under these assumptions.",
            "Nếu không có thuế, phí giao dịch, kiệt quệ tài chính hay bất cân xứng thông tin, đồng thời giữ nguyên tài sản và chính sách đầu tư, Mệnh đề I nói việc chia cùng dòng tiền hoạt động cho chủ nợ và cổ đông không làm đổi tổng giá trị doanh nghiệp. Trong thị trường lý tưởng đó, nhà đầu tư có thể tự điều chỉnh mức vay của mình. Mệnh đề II cho biết tỷ suất cổ đông yêu cầu tăng theo nợ trên vốn cổ phần khi tỷ suất yêu cầu của tài sản cao hơn chi phí nợ. Trong mô hình đơn giản không thuế, rₑ = rₐ + (D/E)(rₐ − rᴅ), dùng giá trị thị trường. Lợi ích của nợ rẻ hơn bị bù bởi chi phí vốn cổ phần cao hơn trong các giả định này.",
          ),
        ],
      ],
    },
    {
      key: "distress",
      after: "introduction",
      title: p(
        "Balance tax benefits, distress costs and financing flexibility",
        "Cân nhắc giảm thuế, chi phí kiệt quệ và dư địa vay vốn",
      ),
      passage: open.distress,
      focus: p(
        "Distinguish legal and advisory costs from operating losses caused by customer or supplier reactions. Explain why a tax shield cannot be counted unconditionally.",
        "Phân biệt phí pháp lý, tư vấn với tổn thất hoạt động do khách hàng hoặc nhà cung cấp thay đổi hành vi. Giải thích vì sao không thể mặc nhiên tính lợi ích thuế.",
      ),
      theory: [
        [
          p(
            "Tax shields become cash benefits only when usable",
            "Lãi vay chỉ giúp giảm tiền thuế khi dùng được khoản khấu trừ",
          ),
          p(
            "If interest is deductible and the firm can use the deduction when modeled, the period's tax saving is the deductible interest times the relevant tax rate. In a special model with permanent fixed debt, a constant usable tax rate and the tax shield discounted at the debt rate, the PV of the shield is tax rate times debt. That shortcut is not appropriate for short maturity, changing debt or delayed use of tax losses. The trade-off theory balances incremental tax benefits against expected costs of distress and lost flexibility.",
            "Nếu lãi vay được khấu trừ và doanh nghiệp dùng được khoản khấu trừ đúng kỳ, tiền thuế giảm trong kỳ bằng lãi được khấu trừ nhân thuế suất phù hợp. Trong mô hình đặc biệt có số nợ cố định vĩnh viễn, thuế suất không đổi và dùng được khoản khấu trừ, nếu chiết khấu lợi ích thuế bằng chi phí nợ thì PV của lợi ích thuế bằng thuế suất nhân dư nợ. Không dùng công thức tắt này nếu nợ sớm đáo hạn, dư nợ thay đổi hoặc phải hoãn bù trừ thuế. Lý thuyết đánh đổi cân nhắc lợi ích thuế tăng thêm với chi phí kiệt quệ và phần dư địa tài chính bị mất.",
          ),
        ],
        [
          p(
            "Test ability to pay, not only the ratio",
            "Kiểm tra khả năng trả đúng hạn, không chỉ nhìn tỷ số",
          ),
          p(
            "Financial distress means difficulty meeting obligations; it can start before default or formal bankruptcy. Direct costs include advisers and legal processes; indirect costs include lost orders, tighter supplier terms and deferred investment. EBIT divided by interest is an interest-coverage indicator, not a dated cash budget: principal, timing and restricted cash matter. The pecking-order explanation predicts a preference for internal funds, then debt, then new common equity under information frictions. It describes a possible financing pattern; it is not permission to borrow past safe capacity.",
            "Kiệt quệ tài chính là tình trạng khó đáp ứng nghĩa vụ, có thể bắt đầu trước khi vi phạm cam kết hoặc phá sản chính thức. Chi phí trực tiếp gồm phí tư vấn và thủ tục pháp lý. Chi phí gián tiếp gồm mất đơn hàng, nhà cung cấp siết điều khoản và phải hoãn đầu tư. EBIT chia lãi vay là chỉ tiêu khả năng trang trải lãi, không phải ngân sách tiền theo ngày: phải xét tiền gốc, thời điểm thu chi và số dư bị hạn chế sử dụng. Lý thuyết trật tự phân hạng giải thích vì sao khi thông tin không cân xứng, doanh nghiệp có thể ưu tiên vốn nội bộ, rồi đến nợ, sau cùng là cổ phần thường mới. Đây là cách giải thích hành vi, không phải lý do để vay vượt khả năng trả.",
          ),
        ],
      ],
    },
    {
      key: "dividends",
      after: "introduction",
      title: p(
        "Set a dividend policy around cash needs",
        "Đặt chính sách cổ tức theo nhu cầu tiền thực tế",
      ),
      passage: open.dividend,
      focus: p(
        "Read the cash-dividend example. Separate declaring the payout, determining eligible shareholders and making payment.",
        "Đọc ví dụ cổ tức bằng tiền. Phân biệt ngày công bố, ngày xác định cổ đông được nhận và ngày thanh toán.",
      ),
      theory: [
        [
          p(
            "Identify the amount and the dates",
            "Xác định số tiền và các mốc chi trả",
          ),
          p(
            "A cash dividend distributes money to eligible shareholders. Declaration, record, ex-dividend and payment dates answer different questions: authorization, eligibility records, trading without the entitlement, and settlement. Follow the market's actual schedule rather than assuming a universal gap. The earnings payout ratio equals dividends divided by net income when the denominator is meaningful. It does not show whether the firm has the cash to pay or can meet contractual coverage and liquidity limits afterward.",
            "Cổ tức bằng tiền chuyển tiền cho cổ đông đủ điều kiện. Ngày công bố, ngày chốt danh sách, ngày giao dịch không hưởng quyền và ngày thanh toán lần lượt liên quan đến quyết định chi trả, danh sách người có quyền, giao dịch không kèm quyền nhận và thời điểm chuyển tiền. Hãy xem lịch của thị trường đang xét, không giả định mọi nơi có cùng khoảng cách giữa các ngày. Tỷ lệ chi trả cổ tức bằng cổ tức chia lợi nhuận ròng khi mẫu số có ý nghĩa. Tỷ lệ này không cho biết doanh nghiệp có đủ tiền chi hay còn đáp ứng các điều kiện tài chính sau khi chi không.",
          ),
        ],
        [
          p(
            "Compare a residual payout with a stable commitment",
            "So chính sách chia phần còn lại với mức cổ tức ổn định",
          ),
          p(
            "A residual policy distributes cash left after supporting sound investments, scheduled obligations, and necessary reserves. A stable dividend can be easier for owners to plan around but harder to sustain when cash is volatile; a special payment can separate unusually good results from a recurring commitment. With fixed investment in a frictionless benchmark, form and timing of payout do not create operating value. In practice taxes, trading costs, information and creditor restrictions can matter. Test ability to maintain the promised policy under a weak case rather than relying on one profitable year.",
            "Chính sách chia phần còn lại dùng số tiền dư sau khi đáp ứng đầu tư hợp lý, nghĩa vụ đến hạn và dự trữ cần thiết. Cổ tức ổn định giúp cổ đông dễ dự tính, nhưng khó duy trì nếu dòng tiền biến động; cổ tức đặc biệt có thể tách kết quả bất thường khỏi cam kết lặp lại. Trong mô hình lý tưởng, nếu giữ nguyên đầu tư thì cách thức và thời điểm chi trả không làm tăng giá trị hoạt động. Ngoài thực tế, thuế, phí giao dịch, thông tin và điều kiện của chủ nợ có thể ảnh hưởng. Hãy thử xem doanh nghiệp còn giữ được chính sách đã cam kết khi kết quả xấu đi, thay vì dựa vào một năm có lãi.",
          ),
        ],
      ],
    },
    {
      key: "buybacks",
      after: "introduction",
      title: p(
        "Compare dividends, repurchases and share-count changes",
        "So sánh cổ tức, mua lại và thay đổi số cổ phiếu",
      ),
      passage: open.repurchase,
      passageHeading: p(
        "Read about choosing a form of payout",
        "Đọc thêm về cách chọn hình thức chi trả",
      ),
      focus: p(
        "Focus on flexibility, signaling and shareholder preferences; do not transplant examples of tax treatment across markets.",
        "Tập trung vào tính linh hoạt, tín hiệu và nhu cầu của cổ đông; không lấy cách tính thuế ở thị trường này áp sang thị trường khác.",
      ),
      theory: [
        [
          p(
            "A repurchase pays only shareholders who sell into it",
            "Mua lại chỉ trả tiền cho cổ đông bán cổ phiếu",
          ),
          p(
            "A buyback spends company cash to acquire shares and reduces the shares outstanding if the acquired shares cease to be outstanding. A cash dividend distributes cash without shrinking that count. If a repurchase is made at fair pre-transaction value, no fees or taxes apply, and nothing else changes, remaining equity value and share count both fall in proportion, leaving intrinsic value per remaining share unchanged. Paying above fair value transfers wealth from continuing holders to sellers; paying below fair value reverses the transfer in this simplified comparison.",
            "Khi mua lại, doanh nghiệp dùng tiền để mua cổ phiếu. Số cổ phiếu lưu hành giảm nếu cổ phiếu mua lại không còn lưu hành. Cổ tức bằng tiền chia tiền mà không giảm số cổ phiếu. Nếu mua đúng giá trị mỗi cổ phiếu trước giao dịch, không có thuế, phí và yếu tố khác không đổi, tổng giá trị vốn cổ phần còn lại và số cổ phiếu cùng giảm theo tỷ lệ, nên giá trị mỗi cổ phiếu còn lại không đổi. Mua cao hơn giá trị hợp lý chuyển lợi ích từ người tiếp tục nắm giữ sang người bán; mua thấp hơn thì ngược lại trong phép so sánh đơn giản này.",
          ),
        ],
        [
          p(
            "More EPS is not proof of more value",
            "EPS tăng không chứng minh giá trị tăng",
          ),
          p(
            "A buyback can mechanically raise forward EPS if net income is held constant while the share count falls. In practice, interest earned on cash or interest paid on new debt can also change income. Test the price paid and whether the remaining cash covers investment and commitments. A stock split or proportional stock dividend, unlike a cash payout, increases units held without distributing cash. With no other changes, the larger share count divides the same firm value into smaller units.",
            "Nếu giữ lợi nhuận ròng không đổi và giảm số cổ phiếu, EPS dự kiến có thể tăng chỉ vì mẫu số nhỏ đi. Ngoài thực tế, tiền lãi bị mất khi dùng tiền dư hoặc lãi vay mới cũng có thể làm lợi nhuận đổi. Hãy kiểm tra giá mua và số tiền còn lại có đủ cho đầu tư, trả nợ hay không. Tách cổ phiếu hoặc chia cổ tức bằng cổ phiếu theo tỷ lệ làm tăng số đơn vị nắm giữ mà không chuyển tiền ra. Khi yếu tố khác không đổi, cùng một giá trị doanh nghiệp được chia thành nhiều đơn vị nhỏ hơn.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "A shareholder sells existing shares to another investor. Does the company receive financing?",
        "Một cổ đông bán lại cổ phiếu đang nắm cho nhà đầu tư khác. Công ty có nhận thêm vốn không?",
      ),
      p(
        "No in an ordinary secondary trade. The seller receives the sale proceeds. The company receives net proceeds when it issues new shares itself.",
        "Không trong giao dịch thứ cấp thông thường. Người bán nhận tiền. Công ty chỉ thu vốn ròng khi chính công ty phát hành cổ phiếu mới.",
      ),
    ],
    [
      p(
        "You hold 10 of 100 shares before an issue of 20 new shares. How many must you buy to keep 10%?",
        "Bạn nắm 10 trong tổng 100 cổ phiếu trước khi công ty phát hành thêm 20. Cần mua thêm bao nhiêu để giữ tỷ lệ 10%?",
      ),
      p(
        "Buy two: 12 out of 120 is 10%. Without subscribing, you would hold 10/120, or about 8.33%; that percentage alone does not say whether wealth fell.",
        "Mua hai: 12 trên 120 là 10%. Nếu không mua, còn 10/120, tức khoảng 8,33%; chỉ tỷ lệ này chưa cho biết bạn có bị thiệt về tài sản không.",
      ),
    ],
    [
      p(
        "EBIT covers interest three times. Could the company still miss a payment?",
        "EBIT gấp ba lần lãi vay. Doanh nghiệp vẫn có thể không trả đúng hạn không?",
      ),
      p(
        "Yes. Sales may not yet be collected, principal may also be due, or cash may not be usable. Compare unrestricted cash by date with all obligations.",
        "Có. Có thể chưa thu tiền bán hàng, phải trả thêm tiền gốc hoặc không dùng được một phần số dư. Hãy đối chiếu tiền có thể sử dụng tại từng mốc với toàn bộ nghĩa vụ.",
      ),
    ],
    [
      p(
        "A firm with positive earnings has no cash left after obligations and reserves. Is a residual dividend positive?",
        "Doanh nghiệp có lãi nhưng không còn tiền sau nghĩa vụ và dự trữ. Theo chính sách chia phần còn lại, có chia cổ tức bằng tiền không?",
      ),
      p(
        "No under those inputs. Earnings are not the amount available for distribution. A new borrowing to pay owners would be a distinct financing and risk decision.",
        "Không theo các đầu vào này. Lợi nhuận không phải số tiền còn có thể chia. Vay thêm để trả cổ đông là một quyết định tài trợ và rủi ro riêng.",
      ),
    ],
    [
      p(
        "Why can a buyback above fair value harm remaining owners even when reported EPS rises?",
        "Vì sao mua lại trên giá trị hợp lý có thể làm thiệt người còn nắm cổ phiếu dù EPS tăng?",
      ),
      p(
        "Paying too much leaves less value per remaining share. EPS can rise solely because the number of shares falls.",
        "Trả quá cao làm phần giá trị trên mỗi cổ phiếu còn lại giảm. EPS vẫn có thể tăng chỉ vì số cổ phiếu giảm.",
      ),
    ],
  ],
  practiceSource: p(
    "After the original checks above, use the open course diagram to explain how a distribution decision follows investment and financing.",
    "Sau khi tự kiểm tra bằng các câu trên, dùng sơ đồ trong tài liệu mở để giải thích vì sao quyết định chi trả đến sau quyết định đầu tư và tài trợ.",
  ),
  reviewLinks: [open.practice],
};

const { texts, review } = lessonRows(section);
function intro(lang: Locale) {
  return [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Compare net funding, repayment and ownership effects across sources.\n- Separate leverage's effects on EPS, required equity returns and cash obligations.\n- Check how much the firm can distribute and whether dividends and buybacks affect continuing owners differently.",
        "- So số vốn thực thu, nghĩa vụ thanh toán và ảnh hưởng đến sở hữu của các nguồn vốn.\n- Tách tác động của đòn bẩy lên EPS, tỷ suất cổ đông yêu cầu và các khoản tiền phải trả.\n- Kiểm tra có thể chia bao nhiêu tiền và cổ tức, mua lại ảnh hưởng ra sao đến cổ đông tiếp tục nắm giữ.",
      )[lang],
      lang,
    ),
  ].join("\n\n");
}

export const corporateFinanceStructure = {
  id: financeStructureId,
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
      key: "financing-workshop",
      title: "Workshop: Compare financing under a weak year",
      titleVi: "Thực hành: So sánh phương án tài trợ trong năm khó khăn",
      content: financingWorkshop(0),
      contentVi: financingWorkshop(1),
      estimatedMinutes: 34,
      type: "LESSON_WORKSHOP" as const,
    },
    {
      key: "payout-workshop",
      title: "Workshop: Compare a dividend and a buyback",
      titleVi: "Thực hành: So sánh cổ tức bằng tiền và mua lại cổ phiếu",
      content: payoutWorkshop(0),
      contentVi: payoutWorkshop(1),
      estimatedMinutes: 32,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
