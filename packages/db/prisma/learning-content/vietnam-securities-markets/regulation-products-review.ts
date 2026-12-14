import { p } from "../textbook-path/model";
import { securitiesAmendment } from "./reference";
import {
  lawReading,
  lesson,
  oecdReading,
  sources,
  type MarketAddition,
} from "./review-lesson";

export const regulationProductsReview = {
  "regulation-hierarchy": lesson({
    title: p(
      "Check authority, date and scope in that order",
      "Kiểm tra thẩm quyền, thời điểm và phạm vi",
    ),
    theory: p(
      "Use the law to identify powers, definitions and duties. A decree or circular may detail how the duty applies. A venue or depository procedure translates rules into an operation for a specific product. An official consolidation helps locate amended text; it is not a new effective date for every article. Record the transaction date and read both the relevant provision and the implementing or transitional rule before applying it.",
      "Dùng luật để xác định thẩm quyền, định nghĩa và nghĩa vụ. Nghị định hoặc thông tư có thể quy định chi tiết cách áp dụng. Quy chế của sở hoặc tổng công ty lưu ký chuyển quy định thành thao tác cho sản phẩm cụ thể. Văn bản hợp nhất giúp tìm nội dung đã sửa, không tạo ngày hiệu lực mới cho từng điều. Ghi ngày giao dịch, đọc cả điều khoản liên quan và nội dung thực hiện hoặc chuyển tiếp trước khi áp dụng.",
    ),
    table: [
      [p("Source", "Nguồn"), p("What it answers", "Trả lời điều gì")],
      [
        p("Law and amending act", "Luật và luật sửa đổi"),
        p(
          "Authority, substantive requirements and changes",
          "Thẩm quyền, yêu cầu và nội dung sửa",
        ),
      ],
      [
        p(
          "Decree, circular and transition",
          "Nghị định, thông tư và chuyển tiếp",
        ),
        p(
          "Implementation, scope and timing",
          "Cách thực hiện, phạm vi và thời điểm",
        ),
      ],
      [
        p("Operator notice", "Thông báo của đơn vị vận hành"),
        p(
          "Actual activation or handling for a security",
          "Việc triển khai hoặc xử lý nghiệp vụ với mã cụ thể",
        ),
      ],
    ],
    example: p(
      "On 15 December 2026, the government announcement already identifies Law 26/2026/QH16, but gives 1 March 2027 as its effective date. Cite the April 2026 consolidation and applicable amendments for the December case. For a case on or after 1 March 2027, check the new act and its transitional provisions as well as the operator notice. Publication in December is not permission to use the new rule immediately.",
      "Đến 15/12/2026, thông tin của Chính phủ đã nêu Luật 26/2026/QH16 nhưng ghi hiệu lực từ 01/03/2027. Với tình huống tháng 12, đối chiếu bản hợp nhất tháng 4/2026 và các nội dung sửa đổi đã có hiệu lực. Với tình huống từ 01/03/2027, kiểm tra thêm luật mới, điều khoản chuyển tiếp và thông báo của đơn vị vận hành. Công bố tháng 12 không có nghĩa áp dụng ngay quy định mới.",
    ),
    task: p(
      "A training slide labels a published provision effective immediately but gives no effective date and no implementing notice. What would you record before deciding if a February 2027 order is covered?",
      "Slide nói quy định đã công bố áp dụng ngay nhưng không nêu ngày hiệu lực hay thông báo triển khai. Cần ghi gì trước khi kết luận lệnh tháng 2/2027 có thuộc quy định đó?",
    ),
    answer: p(
      "Record the provision and its instrument, effective and transitional dates, the security and investor class, and the operator's implementation notice. If the provision is one that takes effect on 1 March 2027, do not apply it to February on the strength of publication alone.",
      "Ghi điều khoản và văn bản, ngày hiệu lực và chuyển tiếp, loại chứng khoán, nhóm nhà đầu tư và thông báo triển khai. Nếu điều đó có hiệu lực từ 01/03/2027, không áp cho tháng 2 chỉ vì luật đã công bố.",
    ),
    references: [
      lawReading("consolidated text", "văn bản hợp nhất"),
      [
        p(
          "Government announcement: Law 26/2026/QH16 and its effective date",
          "Thông tin Chính phủ: Luật 26/2026/QH16 và ngày hiệu lực",
        ),
        securitiesAmendment,
      ],
    ],
  }),
  "regulation-conduct": lesson({
    title: p(
      "Separate a warning sign from evidence of misconduct",
      "Tách dấu hiệu cảnh báo khỏi bằng chứng vi phạm",
    ),
    theory: p(
      "Article 12 distinguishes categories of prohibited conduct. A selective claim about an issuer, suspected use of material non-public information, and evidence of market manipulation require different facts. Strong price movement is an observation; proving what happened requires records and the relevant legal elements. A report should protect credentials, record what can be verified, and avoid making accusations that the evidence cannot support.",
      "Điều 12 phân biệt các nhóm hành vi bị cấm. Một lời nói thiếu thông tin về doanh nghiệp, nghi vấn sử dụng thông tin nội bộ và nghi vấn thao túng đòi hỏi bằng chứng khác nhau. Giá biến động mạnh là quan sát, không phải kết luận; cần hồ sơ và tiêu chí pháp lý phù hợp. Khi phản ánh, bảo vệ thông tin đăng nhập, ghi điều có thể kiểm chứng và không quy kết quá mức bằng chứng.",
    ),
    table: [
      [
        p("Observation", "Điều quan sát được"),
        p("First verification", "Việc kiểm tra trước"),
      ],
      [
        p(
          "Unverified claim about a corporate event",
          "Tin chưa kiểm chứng về sự kiện doanh nghiệp",
        ),
        p(
          "Check the dated issuer filing and versions",
          "Tra công bố có ngày và các phiên bản",
        ),
      ],
      [
        p("Order the client does not recognize", "Lệnh khách không nhận ra"),
        p(
          "Obtain the official order and account record",
          "Xin hồ sơ lệnh và tài khoản qua kênh chính thức",
        ),
      ],
      [
        p(
          "Guaranteed return claimed by a promoter",
          "Người quảng cáo hứa bảo đảm lợi nhuận",
        ),
        p(
          "Verify the intermediary and written terms independently",
          "Xác minh trung gian và điều khoản bằng nguồn độc lập",
        ),
      ],
    ],
    example: p(
      "A messaging account claims a dividend is guaranteed and asks for a one-time password. Save the message and timestamps without responding or sharing codes. Find the issuer's notice independently and use the securities firm's published contact channel to verify the account and report the request. A screenshot is evidence a message existed, not evidence of the announced dividend.",
      "Một tài khoản nhắn tin hứa chắc chắn có cổ tức và đòi mã dùng một lần. Lưu tin và thời điểm, không phản hồi hay cung cấp mã. Tự tìm thông báo của doanh nghiệp và liên hệ công ty chứng khoán qua kênh công bố để xác minh và phản ánh. Ảnh chụp chứng minh đã có lời nhắn, không chứng minh có cổ tức.",
    ),
    task: p(
      "You can verify a sudden price increase and a public announcement two days later, but nothing else. Explain what you can report and what you cannot conclude.",
      "Bạn kiểm chứng được giá tăng đột ngột và có công bố hai ngày sau, nhưng chưa có hồ sơ khác. Nêu điều có thể báo cáo và điều chưa thể kết luận.",
    ),
    answer: p(
      "Report the price change, times, symbol and later publication. You cannot infer who knew what when, or conclude insider trading or manipulation without relevant evidence and assessment by the competent body.",
      "Ghi mức tăng, thời gian, mã và công bố đến sau. Chưa suy được ai biết gì lúc nào, càng chưa kết luận giao dịch nội gián hoặc thao túng nếu thiếu chứng cứ và đánh giá của cơ quan có thẩm quyền.",
    ),
    references: [lawReading("Art. 12", "Điều 12"), oecdReading("regulation")],
  }),
  "regulation-access": lesson({
    title: p(
      "Run three independent eligibility checks",
      "Tách ba bước kiểm tra điều kiện tham gia",
    ),
    theory: p(
      "An account confirms an access relationship, not every legal or operational permission. Professional status may be relevant to particular instruments. Margin eligibility concerns whether a client and security qualify for financing under the relevant rules. Foreign ownership room concerns the available foreign ownership for a specific security; it is not a professional-investor designation. These checks can all use different records and dates.",
      "Tài khoản xác lập quan hệ giao dịch, không xác nhận đủ mọi điều kiện pháp lý và nghiệp vụ. Tư cách chuyên nghiệp có thể cần cho một số công cụ. Điều kiện ký quỹ nói về khách hàng và mã có được cấp tài trợ theo quy định không. Room nước ngoài nói về lượng sở hữu nước ngoài còn được phép với mã cụ thể, không phải chứng nhận chuyên nghiệp. Ba phép kiểm có thể dùng hồ sơ và ngày khác nhau.",
    ),
    table: [
      [p("Gate", "Điều kiện"), p("Evidence needed", "Hồ sơ cần xem")],
      [
        p(
          "Investor category for a private bond",
          "Nhóm nhà đầu tư với trái phiếu riêng lẻ",
        ),
        p(
          "Dated confirmation and terms for the issue and transfer",
          "Xác nhận còn giá trị và điều khoản đợt phát hành, chuyển nhượng",
        ),
      ],
      [
        p("Margin purchase of a share", "Mua ký quỹ một mã cổ phiếu"),
        p(
          "Product eligibility plus the firm's account and risk limits",
          "Điều kiện của mã và giới hạn tài khoản, rủi ro của công ty",
        ),
      ],
      [
        p(
          "Foreign purchase within ownership room",
          "Mua trong room nước ngoài",
        ),
        p(
          "Applicable issuer cap and dated remaining room",
          "Giới hạn của doanh nghiệp và room còn lại tại thời điểm xét",
        ),
      ],
    ],
    example: p(
      "A user can see a quoted price for a private corporate bond. First read the issue and proposed transfer date, then check the applicable provisions of Decree 200/2026 and Circular 138/2026. Confirm the particular buyer's category separately. Do not infer authorization, liquidity or a permissible order from the quote.",
      "Người dùng nhìn thấy báo giá một trái phiếu riêng lẻ. Trước hết đọc hồ sơ đợt phát hành và ngày định chuyển nhượng, rồi đối chiếu quy định áp dụng của Nghị định 200/2026 và Thông tư 138/2026. Xác nhận riêng nhóm nhà đầu tư của người mua cụ thể. Báo giá không chứng minh được quyền tham gia, thanh khoản hoặc lệnh hợp lệ.",
    ),
    task: p(
      "A foreign investor is told a listed share is eligible for margin. Does that establish they can buy the intended number of shares? Name the additional checks.",
      "Nhà đầu tư nước ngoài được báo một cổ phiếu niêm yết đủ điều kiện ký quỹ. Điều đó có chứng minh họ mua được số lượng dự kiến không? Cần kiểm tra thêm gì?",
    ),
    answer: p(
      "No. Check the investor's account permissions, the security's active trading status, applicable foreign ownership limit and available room at the time of the trade. Also verify order and available financing constraints. Margin eligibility alone establishes none of those facts for the intended order.",
      "Không. Xem quyền trên tài khoản, trạng thái hiện tại của mã, giới hạn sở hữu và room nước ngoài tại lúc giao dịch. Kiểm tra thêm quy tắc lệnh và số tài trợ thực có. Riêng việc một mã đủ điều kiện ký quỹ không xác nhận các điều đó cho lệnh dự kiến.",
    ),
    references: [
      oecdReading("access"),
      lawReading("Art. 11", "Điều 11"),
      sources.access,
      sources.accessGuide,
    ],
  }),
  "products-bonds": lesson({
    title: p(
      "Read coupon, price and issuer risk separately",
      "Đọc riêng tiền lãi, giá và rủi ro người trả",
    ),
    theory: p(
      "A bond is a claim on promised cash flows. Face value is the principal reference used in the contract; coupon is the scheduled interest; a market price is what someone pays to acquire the claim. Whether the cash flows arrive depends on the issuer and terms. Government issuance, public corporate offerings and private corporate issues have different document and access routes. These labels do not tell you the market yield without a price, dates and cash flow assumptions.",
      "Trái phiếu là quyền nhận dòng tiền theo cam kết. Mệnh giá là số gốc làm căn cứ trong hợp đồng; coupon là tiền lãi theo lịch; thị giá là số tiền người mua trả để có quyền đó. Dòng tiền có đến đúng hạn còn tùy tổ chức phát hành và điều khoản. Trái phiếu Chính phủ, trái phiếu doanh nghiệp ra công chúng và trái phiếu doanh nghiệp riêng lẻ có hồ sơ và đường tiếp cận khác nhau. Những tên gọi đó không cho biết lợi suất nếu thiếu giá, ngày và giả định dòng tiền.",
    ),
    table: [
      [
        p("Quantity", "Đại lượng"),
        p("Units", "Đơn vị"),
        p("What supplies it?", "Lấy từ đâu?"),
      ],
      [
        p("Face value", "Mệnh giá"),
        p("VND per bond", "Đồng/trái phiếu"),
        p("Issue terms", "Điều khoản phát hành"),
      ],
      [
        p("Coupon cash", "Tiền lãi coupon"),
        p("VND per bond for a period", "Đồng/trái phiếu trong kỳ"),
        p(
          "Coupon terms and entitlement notice",
          "Điều khoản lãi và thông báo quyền",
        ),
      ],
      [
        p("Market price", "Thị giá"),
        p("VND or percent of face value", "Đồng hoặc % mệnh giá"),
        p(
          "Dated quote or trade, with accrual convention",
          "Báo giá hay giao dịch có ngày và quy ước lãi dồn tích",
        ),
      ],
    ],
    example: p(
      "The ACB12501 notice lists VND 1bn denomination and VND 56m interest for the first period. The ratio 56m/1bn is 5.6% of face for that period. It is not a market yield: the notice does not provide a purchase price or a yield calculation. Use the product documents for the rest of the cash flows.",
      "Thông báo ACB12501 ghi mệnh giá 1 tỷ đồng và lãi kỳ đầu 56 triệu đồng. Tỷ lệ 56 triệu/1 tỷ là 5,6% mệnh giá trong kỳ đó. Đây không phải lợi suất thị trường vì thông báo không cho giá mua hay phép tính lợi suất. Cần hồ sơ sản phẩm để biết các dòng tiền còn lại.",
    ),
    task: p(
      "Two hypothetical bonds promise the same coupon and face value; one trades lower. What must you check before calling the cheaper bond the better investment?",
      "Hai trái phiếu giả định cùng tiền lãi và mệnh giá, một mã giao dịch giá thấp hơn. Trước khi nói mã rẻ tốt hơn cần kiểm tra gì?",
    ),
    answer: p(
      "Compare maturity, remaining cash flows, quoted convention, issuer credit and any security, liquidity and access constraints. A price discount can reflect risk, timing or trading frictions; coupon equality does not make the claims equivalent.",
      "So kỳ hạn, dòng tiền còn lại, quy ước báo giá, tín dụng và tài sản bảo đảm nếu có, thanh khoản và điều kiện tham gia. Giá thấp có thể phản ánh rủi ro, thời điểm hoặc khó giao dịch; coupon bằng nhau không làm hai quyền giống nhau.",
    ),
    references: [oecdReading("products"), sources.acb],
  }),
  "products-funds-and-futures": lesson({
    title: p(
      "Compare what is owned, paid and exposed to risk",
      "So quyền nắm giữ, khoản tiền và rủi ro",
    ),
    theory: p(
      "An ETF unit represents an interest in a fund. NAV per unit values that interest from the fund's assets and liabilities; a trade price comes from the market. A covered warrant has obligations and rights specified by its issuer documents, so payoff depends on the type and terms. For a listed future, notional exposure uses the index level and contract multiplier; margin is collateral rather than the price of the full exposure. These quantities can all be shown on one account screen but are not interchangeable.",
      "Chứng chỉ ETF thể hiện quyền đối với quỹ; NAV mỗi chứng chỉ tính từ tài sản và nợ của quỹ, còn thị giá do giao dịch hình thành. Chứng quyền có bảo đảm có quyền và nghĩa vụ ghi trong hồ sơ phát hành, nên dòng tiền phụ thuộc loại và điều khoản. Với hợp đồng tương lai niêm yết, giá trị danh nghĩa dùng mức chỉ số và hệ số nhân; ký quỹ là tài sản bảo đảm, không phải giá mua toàn bộ vị thế. Các số có thể cùng hiện trên ứng dụng nhưng không thể dùng thay nhau.",
    ),
    table: [
      [
        p("Product", "Công cụ"),
        p("What the investor holds", "Nhà đầu tư nắm gì"),
        p("Do not confuse", "Không nhầm"),
      ],
      [
        p("ETF", "ETF"),
        p("Fund units", "Chứng chỉ quỹ"),
        p("Traded price and NAV per unit", "Thị giá và NAV mỗi chứng chỉ"),
      ],
      [
        p("Covered warrant", "Chứng quyền có bảo đảm"),
        p("Issued right under terms", "Quyền theo điều khoản phát hành"),
        p(
          "Expiry payoff and original premium",
          "Khoản nhận khi đáo hạn và giá đã trả",
        ),
      ],
      [
        p("Listed future", "Hợp đồng tương lai niêm yết"),
        p("Position with obligations", "Vị thế kèm nghĩa vụ"),
        p(
          "Collateral, exposure and daily profit/loss",
          "Ký quỹ, giá trị vị thế và lãi/lỗ ngày",
        ),
      ],
    ],
    example: p(
      "An illustrative ETF has NAV of VND 20,000 and trades at VND 20,300; its price premium is 1.5%. A separate hypothetical future with a VND 100,000 per-point multiplier moves down four points; a one-contract long loses VND 400,000 for that change, ignoring fees. Neither number says what an account's margin requirement is.",
      "Một ETF giả định có NAV 20.000 đồng và thị giá 20.300 đồng; giá cao hơn NAV 1,5%. Hợp đồng tương lai giả định khác có hệ số 100.000 đồng mỗi điểm và giảm bốn điểm; vị thế mua một hợp đồng lỗ 400.000 đồng do biến động đó, bỏ qua phí. Không số nào cho biết tài khoản phải ký quỹ bao nhiêu.",
    ),
    task: p(
      "A fund unit trades at VND 19,800 with NAV of VND 20,000. A separate one-contract short future gains three points in its favor at VND 100,000 per point. Find the ETF price difference as a percentage of NAV and the futures cash effect before fees.",
      "Chứng chỉ quỹ giao dịch 19.800 đồng trong khi NAV 20.000 đồng. Một vị thế bán một hợp đồng tương lai riêng có biến động ba điểm theo hướng có lợi, hệ số 100.000 đồng/điểm. Tính chênh lệch giá ETF theo % NAV và lãi/lỗ phái sinh trước phí.",
    ),
    answer: p(
      "The fund trades at a 1% discount: (19,800 − 20,000)/20,000. The short gains VND 300,000 from the favorable three-point move. The discount is relative valuation, not a cash transfer; the gain is the contract price effect, not a distribution.",
      "Giá ETF thấp hơn NAV 1%: (19.800 − 20.000)/20.000. Vị thế bán lãi 300.000 đồng do biến động ba điểm có lợi. Chênh lệch với NAV không phải tiền chuyển vào tài khoản; lãi hợp đồng không phải khoản phân phối.",
    ),
    references: [
      sources.futures,
      lawReading("Art. 4, definitions", "Điều 4, giải thích từ ngữ"),
    ],
  }),
  "products-interpret-market": lesson({
    title: p(
      "Use a decision checklist with a stopping condition",
      "Dùng bảng kiểm có bước dừng",
    ),
    theory: p(
      "Treat product identity, eligibility, execution and risk as separate questions. The order matters: a good-looking quote is not useful until you know which claim it refers to and whether the product can be traded under the applicable rules. Qualitative judgments about market accessibility and breadth are not forecasts. End a review with missing evidence and the next source to check, not an allocation recommendation based on incomplete inputs.",
      "Tách nhận diện công cụ, điều kiện tham gia, khả năng khớp và rủi ro thành từng câu hỏi. Cần xét đúng thứ tự: giá hấp dẫn chưa có ý nghĩa nếu chưa biết quyền gì đi kèm và có được giao dịch theo quy định không. Đánh giá độ dễ tham gia hay độ rộng không phải dự báo. Kết thúc rà soát bằng dữ liệu còn thiếu và nguồn cần tra, không khuyến nghị phân bổ từ thông tin chưa đủ.",
    ),
    table: [
      [p("Gate", "Bước kiểm"), p("Write down", "Ghi lại")],
      [
        p("Identify", "Nhận diện"),
        p(
          "Issuer, instrument, code and claim",
          "Tổ chức phát hành, công cụ, mã và quyền",
        ),
      ],
      [
        p("Verify access and execution", "Kiểm tra tham gia và khớp"),
        p(
          "Applicable notice, eligibility, quote time and depth",
          "Thông báo, tư cách, thời điểm báo giá và độ sâu",
        ),
      ],
      [
        p("Interpret cash flow and risk", "Hiểu dòng tiền và rủi ro"),
        p(
          "Timing, obligations, evidence and unresolved questions",
          "Thời điểm, nghĩa vụ, chứng cứ và câu hỏi còn bỏ ngỏ",
        ),
      ],
    ],
    example: p(
      "A quoted bond price and an ETF price can both be expressed in VND, but the bond is a claim on an issuer and the ETF price represents a traded fund unit. Compare the bond to cash flows and credit evidence and the ETF to dated NAV and portfolio exposure. Do not rank them by the absolute VND number.",
      "Giá trái phiếu và ETF có thể đều biểu thị bằng đồng, nhưng một bên là quyền đòi nợ, bên kia là giá giao dịch chứng chỉ quỹ. Đối chiếu trái phiếu với dòng tiền và tín dụng, ETF với NAV có ngày và danh mục. Không xếp chúng theo giá tuyệt đối.",
    ),
    task: p(
      "A platform shows a price and a one-day return but no product identifier or date for the quote. List the information you would require before evaluating it.",
      "Ứng dụng hiện giá và lợi suất một ngày nhưng thiếu mã sản phẩm và thời điểm báo giá. Liệt kê thông tin phải có trước khi đánh giá.",
    ),
    answer: p(
      "Obtain the identifier and product type, the source and timestamp for the quote, the return measurement convention, and the rules for eligibility and execution. Then check the appropriate cash flows and risks; do not compare the displayed number with another investment yet.",
      "Lấy mã và loại công cụ, nguồn và thời điểm báo giá, quy ước tính lợi suất, điều kiện tham gia và khớp lệnh. Sau đó rà soát dòng tiền và rủi ro; chưa vội dùng số hiển thị để so với khoản đầu tư khác.",
    ),
    references: [oecdReading("products"), oecdReading("access")],
  }),
} satisfies Record<string, MarketAddition>;
