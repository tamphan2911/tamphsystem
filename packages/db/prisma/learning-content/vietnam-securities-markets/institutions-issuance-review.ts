import { p } from "../textbook-path/model";
import {
  lawReading,
  lesson,
  oecdReading,
  sources,
  type MarketAddition,
} from "./review-lesson";

export const institutionsIssuanceReview = {
  "foundations-financing": lesson({
    title: p(
      "Who bears loss, and how can the claim change hands?",
      "Ai chịu lỗ và quyền được chuyển nhượng thế nào?",
    ),
    theory: p(
      "Bank credit, bonds and shares are different ways to finance the same investment. A bank loan and a bond both create repayment obligations; a share is a residual claim after amounts owed to creditors. A share does not promise a fixed principal repayment. Transferability says whether a holder can sell a claim to someone else; it does not tell you how soon or at what price. Ordinary trading after an issue gives the seller an exit without rewriting the issuer's original financing contract.",
      "Tín dụng ngân hàng, trái phiếu và cổ phiếu là ba cách tài trợ cùng một khoản đầu tư. Vay ngân hàng và phát hành trái phiếu đều tạo nghĩa vụ trả nợ; cổ đông chỉ có quyền đối với phần còn lại sau nghĩa vụ với chủ nợ. Cổ phiếu không hứa hoàn vốn vào ngày cố định. Khả năng chuyển nhượng cho biết có thể bán quyền cho người khác hay không, chưa nói bán được khi nào và ở mức giá nào. Giao dịch sau phát hành cho người nắm giữ một cách thoái vốn mà không viết lại hợp đồng huy động vốn ban đầu.",
    ),
    table: [
      [
        p("Source", "Nguồn vốn"),
        p("Claim", "Quyền"),
        p("What to verify", "Điều cần kiểm tra"),
      ],
      [
        p("Bank loan", "Vay ngân hàng"),
        p("Contractual debt owed to lender", "Nghĩa vụ nợ với bên cho vay"),
        p(
          "Loan terms, collateral and repayment",
          "Điều khoản vay, bảo đảm và trả nợ",
        ),
      ],
      [
        p("Bond", "Trái phiếu"),
        p(
          "Debt owed to bondholder under terms",
          "Nghĩa vụ nợ với trái chủ theo điều khoản",
        ),
        p(
          "Credit, terms and actual liquidity",
          "Tín dụng, điều khoản và thanh khoản thực tế",
        ),
      ],
      [
        p("Share issue", "Phát hành cổ phiếu"),
        p(
          "Residual ownership, not fixed repayment",
          "Quyền sở hữu phần còn lại, không hoàn vốn cố định",
        ),
        p(
          "Dilution and rights of the share class",
          "Pha loãng và quyền theo loại cổ phần",
        ),
      ],
    ],
    example: p(
      "A company with 8 million shares issues 2 million new shares to other investors. An owner with 800,000 shares falls from 10% ownership to 8% if all shares have identical rights. A bond instead leaves that percentage unchanged but adds debt service. That is why comparing finance sources involves both cash obligations and control.",
      "Công ty có 8 triệu cổ phiếu phát hành thêm 2 triệu cho nhà đầu tư khác. Cổ đông đang có 800.000 cổ phiếu giảm tỷ lệ sở hữu từ 10% xuống 8%, giả định mọi cổ phiếu cùng quyền. Phát hành trái phiếu không làm đổi tỷ lệ đó nhưng tạo nghĩa vụ trả nợ. So sánh nguồn vốn vì vậy phải xét cả dòng tiền lẫn quyền kiểm soát.",
    ),
    task: p(
      "A bondholder sells an existing bond to another investor below face value. Who receives cash, and does the amount of principal promised by the issuer automatically fall?",
      "Trái chủ bán trái phiếu đang nắm với giá thấp hơn mệnh giá. Ai nhận tiền và số gốc tổ chức phát hành cam kết có tự giảm không?",
    ),
    answer: p(
      "The seller receives the transaction proceeds. The buyer acquires the existing claim. A lower resale price does not amend the issuer's principal promise; a restructuring or different contract would need separate evidence.",
      "Người bán nhận tiền, người mua nhận quyền đòi nợ đang tồn tại. Giá bán lại thấp hơn không sửa nghĩa vụ trả gốc; muốn khẳng định tái cơ cấu hoặc đổi hợp đồng phải có chứng cứ khác.",
    ),
    references: [oecdReading("foundations")],
  }),
  "foundations-history": lesson({
    title: p(
      "Read each milestone as a change in market function",
      "Đọc mỗi mốc theo chức năng thị trường thay đổi",
    ),
    theory: p(
      "A market can develop by broadening the issuers it serves, introducing a new product, or changing the technology and institutions used for trading. These are different changes. A timeline helps establish order, but a later increase in activity cannot by itself be attributed to the preceding reform. To test a causal claim, identify a measure, a comparison and other changes in the same period. Keep milestones, regulatory permission and measured market effects separate.",
      "Thị trường có thể phát triển bằng cách mở rộng nhóm tổ chức phát hành, bổ sung sản phẩm hoặc đổi công nghệ và tổ chức vận hành. Đây là các thay đổi khác nhau. Dòng thời gian giúp biết thứ tự, nhưng giao dịch tăng sau cải cách chưa đủ để quy nguyên nhân cho cải cách đó. Muốn kiểm tra tác động, cần có chỉ tiêu, đối chứng và xem các thay đổi khác trong cùng kỳ. Tách riêng sự kiện, quyền được phép thực hiện và tác động đo được.",
    ),
    table: [
      [
        p("Change", "Thay đổi"),
        p("What it demonstrates", "Điều có thể khẳng định"),
        p("What it does not demonstrate", "Điều chưa thể khẳng định"),
      ],
      [
        p("UPCoM opens", "Khai trương UPCoM"),
        p(
          "A registration segment is organized",
          "Có phân khúc đăng ký giao dịch",
        ),
        p("Those shares became listed", "Các cổ phiếu đó đã niêm yết"),
      ],
      [
        p("Listed derivatives begin", "Mở thị trường phái sinh niêm yết"),
        p(
          "The organized product range expands",
          "Có thêm nhóm sản phẩm có tổ chức",
        ),
        p(
          "Cash shares became derivatives",
          "Cổ phiếu cơ sở trở thành phái sinh",
        ),
      ],
      [
        p("KRX goes live", "KRX đi vào vận hành"),
        p("New system infrastructure is in use", "Hạ tầng mới được sử dụng"),
        p(
          "Every technically possible order is permitted",
          "Mọi loại lệnh khả thi về kỹ thuật đều được phép",
        ),
      ],
    ],
    example: p(
      "An analyst sees higher trading value after a system launch. They first compare consistent trading days and coverage, then check price levels, market news and changes in available securities. A larger VND total could reflect higher prices even when the same number of shares changed hands.",
      "Nhà phân tích thấy giá trị giao dịch tăng sau khi hệ thống mới chạy. Trước hết họ so các phiên và phạm vi tương đương, rồi kiểm tra mặt bằng giá, tin thị trường và số mã được giao dịch. Tổng giá trị bằng đồng có thể tăng chỉ vì giá cao hơn dù số cổ phiếu trao tay không đổi.",
    ),
    task: p(
      "A slide says a product was legally tradable on the date the technology went live. What two records would you require before accepting the date?",
      "Một slide nói sản phẩm được phép giao dịch đúng ngày hệ thống mới đi vào vận hành. Cần hai hồ sơ nào trước khi chấp nhận mốc đó?",
    ),
    answer: p(
      "Locate the effective rule authorizing that product with its date and scope. Separately find an operator notice confirming that the specified product was actually introduced or accepted for trading. A general system announcement is neither record.",
      "Tìm quy định có hiệu lực cho đúng sản phẩm, ghi ngày và phạm vi. Sau đó tìm thông báo của đơn vị vận hành xác nhận sản phẩm cụ thể đã được triển khai hoặc nhận giao dịch. Thông báo hệ thống chung không thay được hai hồ sơ đó.",
    ),
    references: [sources.vnx, oecdReading("exchanges")],
  }),
  "exchanges-vietnam-institutions": lesson({
    title: p(
      "Separate rulemaking, execution and ownership records",
      "Phân biệt quy định, khớp lệnh và sổ ghi quyền",
    ),
    theory: p(
      "A supervision question asks who oversees conduct and can investigate a breach. An execution question asks how an order moved from the customer's broker to the trading venue. A post-trade question asks how cash and securities obligations and entitlements were recorded. One transaction crosses these boundaries, but no one screen contains all the evidence. Start with the most specific record and use the public rule or notice to establish what it means.",
      "Câu hỏi giám sát là ai giám sát hành vi và có thẩm quyền xử lý. Câu hỏi khớp lệnh là lệnh đã đi từ tài khoản khách qua công ty chứng khoán tới hệ thống giao dịch ra sao. Câu hỏi sau giao dịch là nghĩa vụ tiền, chứng khoán và quyền đã được ghi nhận thế nào. Một giao dịch đi qua nhiều khâu nhưng không màn hình nào chứa đủ bằng chứng. Bắt đầu từ hồ sơ cụ thể nhất rồi dùng quy chế hoặc thông báo để hiểu hồ sơ đó.",
    ),
    table: [
      [p("Question", "Câu hỏi"), p("First evidence", "Hồ sơ xem trước")],
      [
        p(
          "Was my order accepted or cancelled?",
          "Lệnh của tôi được nhận hay đã hủy?",
        ),
        p(
          "Broker order history and acknowledgement",
          "Lịch sử lệnh và xác nhận của công ty chứng khoán",
        ),
      ],
      [
        p(
          "Was the symbol suspended for everyone?",
          "Mã bị ngừng giao dịch với tất cả nhà đầu tư?",
        ),
        p(
          "Operator notice for that symbol and date",
          "Thông báo của đơn vị vận hành cho đúng mã và ngày",
        ),
      ],
      [
        p(
          "Who was on the entitlement record?",
          "Ai có tên trong danh sách hưởng quyền?",
        ),
        p(
          "VSDC event notice and the member's account records",
          "Thông báo sự kiện của VSDC và hồ sơ tài khoản tại thành viên",
        ),
      ],
    ],
    example: p(
      "A broker marks a single order rejected at 10:04 while the symbol still has trades. The account acknowledgement is the evidence for that rejection. The venue notice, rather than the rejection alone, would establish any general suspension. Record both timestamps before drawing a conclusion.",
      "Công ty chứng khoán báo một lệnh bị từ chối lúc 10:04 trong khi mã vẫn có giao dịch. Xác nhận tài khoản là bằng chứng cho lệnh đó. Muốn kết luận ngừng giao dịch chung phải xem thông báo của đơn vị vận hành, không suy từ một lệnh bị từ chối. Ghi cả hai mốc giờ khi đối chiếu.",
    ),
    task: p(
      "An investor says a confirmed execution proves they were on a dividend record. What additional evidence is needed?",
      "Nhà đầu tư cho rằng có xác nhận khớp lệnh là chắc chắn có tên trong danh sách nhận cổ tức. Cần thêm chứng cứ nào?",
    ),
    answer: p(
      "Check the specific entitlement notice and whether the position was recorded for that event in the member's records. A match proves price and quantity, not entitlement on a different date.",
      "Xem thông báo thực hiện quyền cụ thể và đối chiếu tài khoản tại thành viên có được ghi vào danh sách theo sự kiện đó không. Khớp lệnh chỉ xác nhận giá và số lượng chứ không chứng minh quyền ở ngày khác.",
    ),
    references: [oecdReading("exchanges"), sources.postTrade],
  }),
  "exchanges-listing-registering": lesson({
    title: p(
      "A trading segment is not a legal status",
      "Nơi giao dịch không đồng nghĩa tư cách niêm yết",
    ),
    theory: p(
      "Public-company status, listing and registration for trading describe different things. The first concerns the issuer. The other two describe how a security is admitted to a particular market or segment. A change of venue may affect which procedures apply without changing the instrument. For market statistics, check whether the population includes registered unlisted shares, or only listed stocks.",
      "Tư cách công ty đại chúng, niêm yết và đăng ký giao dịch không phải một. Tư cách công ty nói về tổ chức phát hành; hai khái niệm còn lại nói về phương thức đưa chứng khoán vào một thị trường hay phân khúc. Chuyển nơi giao dịch có thể làm đổi thủ tục áp dụng, không tự làm đổi chứng khoán. Khi đọc số liệu thị trường, kiểm tra phạm vi có gồm cổ phiếu đăng ký giao dịch chưa niêm yết hay chỉ gồm cổ phiếu niêm yết.",
    ),
    table: [
      [p("Record", "Hồ sơ"), p("Use it to verify", "Dùng để kiểm tra")],
      [
        p("Listing decision", "Quyết định niêm yết"),
        p(
          "Which security was approved and under which venue",
          "Chứng khoán nào được chấp thuận và ở đâu",
        ),
      ],
      [
        p("UPCoM admission notice", "Thông báo đưa vào UPCoM"),
        p(
          "Registration for trading of the stated shares",
          "Đăng ký giao dịch của cổ phiếu ghi trong thông báo",
        ),
      ],
      [
        p(
          "Transfer or first trading notice",
          "Thông báo chuyển hoặc ngày giao dịch đầu",
        ),
        p(
          "Where and when the instrument actually enters the new segment",
          "Nơi và ngày thực tế đưa mã vào phân khúc mới",
        ),
      ],
    ],
    example: p(
      "Use the dated December 2026 transfer notice as a document-reading exercise: its subject is HNX-listed shares. A separately identified UPCoM company cannot be included just because HNX operates its segment. A snapshot of the previous venue remains historical even after an eventual transfer.",
      "Dùng thông báo chuyển tháng 12/2026 để luyện đọc phạm vi: đối tượng là cổ phiếu niêm yết HNX. Một công ty riêng trên UPCoM không thuộc phạm vi chỉ vì HNX vận hành thị trường đó. Số liệu của nơi giao dịch cũ vẫn là số liệu lịch sử sau khi việc chuyển được thực hiện.",
    ),
    task: p(
      "A notice confirms that shares begin trading on UPCoM. A headline says the issuer has listed on HNX. Rewrite the headline to match the evidence.",
      "Thông báo xác nhận cổ phiếu bắt đầu giao dịch trên UPCoM. Tiêu đề tin nói doanh nghiệp đã niêm yết HNX. Hãy sửa theo bằng chứng.",
    ),
    answer: p(
      "Say that the shares have been admitted for trading on UPCoM, a market operated by HNX. Do not describe it as formal listing without a separate listing decision.",
      "Viết cổ phiếu được đưa vào giao dịch trên UPCoM, thị trường do HNX vận hành. Không gọi là niêm yết nếu không có quyết định niêm yết riêng.",
    ),
    references: [oecdReading("scale"), sources.transfer],
  }),
  "exchanges-intermediaries": lesson({
    title: p(
      "Trace the roles without confusing the owner",
      "Lần theo vai trò nhưng không nhầm chủ sở hữu",
    ),
    theory: p(
      "An intermediary's role follows the activity, not just its corporate name. Routing a client order, accounting for that client's holdings and choosing securities for a fund are different functions. One institution can perform more than one licensed role; read whose account is affected and which duty is being performed. The ETF holder owns units. The portfolio assets belong to the fund structure, not to the investor as separate holdings on their account.",
      "Vai trò trung gian phụ thuộc nghiệp vụ, không chỉ tên doanh nghiệp. Chuyển lệnh của khách, ghi nhận chứng khoán của khách và chọn chứng khoán cho quỹ là ba việc khác nhau. Một tổ chức có thể làm nhiều nghiệp vụ được cấp phép; cần xác định tài khoản nào bị tác động và tổ chức đang thực hiện trách nhiệm gì. Nhà đầu tư ETF nắm chứng chỉ; tài sản danh mục thuộc cơ cấu của quỹ, không ghi thành từng cổ phiếu riêng trong tài khoản người mua chứng chỉ.",
    ),
    table: [
      [p("Action", "Nghiệp vụ"), p("Relevant record", "Hồ sơ đối chiếu")],
      [
        p("Route a buy order", "Chuyển lệnh mua"),
        p("Order confirmation and fills", "Xác nhận lệnh và các lần khớp"),
      ],
      [
        p("Record units in an account", "Ghi nhận chứng chỉ vào tài khoản"),
        p("Account and custody records", "Hồ sơ tài khoản và lưu ký"),
      ],
      [
        p("Change the fund's portfolio", "Thay đổi danh mục quỹ"),
        p(
          "Fund mandate and portfolio disclosure",
          "Điều lệ và công bố danh mục của quỹ",
        ),
      ],
    ],
    example: p(
      "An investor buys 100 ETF units. Their transaction record shows those units and the price paid. The fund's published portfolio tells them about economic exposure. The two records are compatible and do not imply the broker must credit individual portfolio shares to the investor.",
      "Nhà đầu tư mua 100 chứng chỉ ETF. Sao kê ghi số chứng chỉ và giá đã trả. Danh mục công bố của quỹ mô tả nhà đầu tư gián tiếp chịu biến động từ các tài sản nào. Hai hồ sơ không mâu thuẫn; công ty chứng khoán không phải ghi từng cổ phiếu của quỹ vào tài khoản khách.",
    ),
    task: p(
      "An ETF does not match its benchmark today. Which evidence would help determine whether the difference is the investor's purchase price or a difference in portfolio returns?",
      "ETF hôm nay không biến động giống chỉ số tham chiếu. Xem bằng chứng nào để phân biệt chênh lệch do giá mua trên sàn hay do lợi suất danh mục?",
    ),
    answer: p(
      "Compare dated trade prices with NAV per unit at a comparable time, then compare NAV returns with the benchmark under the same period and distribution convention. The first concerns traded price versus fund value; the second concerns tracking.",
      "So giá khớp và NAV mỗi chứng chỉ ở thời điểm tương thích, rồi so lợi suất NAV với chỉ số cùng kỳ và cùng cách xử lý phân phối. Phép so thứ nhất xét thị giá với giá trị quỹ; phép thứ hai xét mức bám chỉ số.",
    ),
    references: [oecdReading("exchanges"), sources.postTrade],
  }),
  "issuance-ipo": lesson({
    title: p(
      "Build the evidence trail from offering to first trade",
      "Lập chuỗi hồ sơ từ chào bán đến phiên đầu",
    ),
    theory: p(
      "An offering concerns selling securities to investors; admission concerns permission for an instrument to trade in a venue. Distinguish a public offering from a private placement using the applicable legal definition and offer documents, not simply the size of the issue. For an initial public share offering, Articles 14–16 are a starting point for forms, conditions and registration. A certificate for the offering does not prove the sale closed or specify the price of a later exchange trade.",
      "Chào bán nói về việc bán chứng khoán cho nhà đầu tư; chấp thuận giao dịch nói về việc một mã được giao dịch tại một thị trường. Phân biệt ra công chúng và riêng lẻ bằng định nghĩa áp dụng và hồ sơ chào bán, không chỉ nhìn quy mô. Với chào bán cổ phiếu lần đầu ra công chúng, bắt đầu từ Điều 14–16 để xem hình thức, điều kiện và đăng ký. Giấy chứng nhận đăng ký chào bán không chứng minh đợt bán đã kết thúc hay quy định giá khớp sau đó.",
    ),
    table: [
      [p("Stage", "Giai đoạn"), p("Question answered", "Câu hỏi được trả lời")],
      [
        p(
          "Offer registration and prospectus",
          "Đăng ký chào bán và bản cáo bạch",
        ),
        p(
          "What is offered and under what terms?",
          "Chào bán gì, theo điều kiện nào?",
        ),
      ],
      [
        p("Offering result", "Kết quả chào bán"),
        p(
          "How many securities were actually sold?",
          "Thực tế bán được bao nhiêu?",
        ),
      ],
      [
        p("Admission and trading notices", "Chấp thuận và thông báo giao dịch"),
        p(
          "When and where may trading begin?",
          "Bao giờ và ở đâu bắt đầu giao dịch?",
        ),
      ],
    ],
    example: p(
      "A hypothetical prospectus offers up to 5 million shares at VND 20,000. The result reports 4 million sold. A later venue notice sets a first trading date; a trade occurs at VND 21,000. Sale proceeds were VND 80bn before costs if all sold shares were newly issued, not VND 100bn offered or VND 84bn based on the later price.",
      "Bản cáo bạch giả định chào tối đa 5 triệu cổ phiếu giá 20.000 đồng. Báo cáo kết quả ghi bán 4 triệu. Sở thông báo ngày giao dịch đầu, giá một lần khớp là 21.000 đồng. Nếu cả 4 triệu đều là cổ phiếu mới thì công ty thu gộp 80 tỷ, không phải 100 tỷ theo lượng chào hay 84 tỷ theo giá khớp sau đó.",
    ),
    task: p(
      "You have a prospectus and a listing approval, but no result report or first-trading notice. Which two claims should you leave unverified?",
      "Bạn có bản cáo bạch và quyết định niêm yết nhưng thiếu báo cáo kết quả và thông báo ngày giao dịch đầu. Chưa được khẳng định hai điều nào?",
    ),
    answer: p(
      "Do not give the actual quantity sold or funds raised from an offer ceiling. Do not give a first execution date or price from listing approval alone; check the first trading notice and execution data.",
      "Không suy số bán thực tế hay vốn thực thu từ mức chào tối đa. Không lấy quyết định niêm yết để kết luận ngày hoặc giá khớp đầu tiên; cần thông báo ngày giao dịch và dữ liệu khớp.",
    ),
    references: [
      oecdReading("issuance"),
      lawReading("Arts. 14–16", "Điều 14–16"),
    ],
  }),
  "issuance-disclosure": lesson({
    title: p(
      "Construct a point-in-time evidence table",
      "Lập bảng bằng chứng theo thời điểm biết tin",
    ),
    theory: p(
      "A statement date tells you which condition was measured. Publication tells you when a market participant could reasonably access that filing. A correction replaces or clarifies what is available after its publication but does not travel backward in time. This distinction matters when reconstructing a decision or research dataset. Use the latest available version as of the decision cutoff, not the version you happen to download today.",
      "Ngày trên báo cáo cho biết kỳ được đo. Ngày công bố cho biết từ lúc nào người tham gia có thể tiếp cận bản đó. Bản đính chính thay hoặc giải thích thông tin từ ngày công bố, không quay ngược về quá khứ. Khác biệt này quan trọng khi dựng lại quyết định đầu tư hay bộ dữ liệu nghiên cứu. Dùng bản mới nhất có sẵn tại mốc ra quyết định, không dùng bản tình cờ tải được hôm nay.",
    ),
    table: [
      [
        p("Hypothetical event", "Sự kiện giả định"),
        p("Public availability", "Thời điểm công chúng tiếp cận"),
      ],
      [
        p("Accounts for year ended 31 December", "Báo cáo kỳ kết thúc 31/12"),
        p("Original filed on 25 March", "Bản đầu công bố 25/3"),
      ],
      [
        p("Correction to the same year", "Đính chính cùng kỳ"),
        p("Filed on 10 April", "Công bố 10/4"),
      ],
      [
        p(
          "Board announces a distribution",
          "Hội đồng quản trị thông báo phân phối",
        ),
        p("Separate event filing on 2 May", "Công bố sự kiện riêng ngày 2/5"),
      ],
    ],
    example: p(
      "A report dated 1 April can use the 25 March filing, but not the 10 April correction. A current audit may compare them, with a separate label for each version. Record whether the figures are consolidated or separate accounts so another reader can recreate the comparison.",
      "Báo cáo lập ngày 1/4 có thể dùng bản công bố 25/3, không dùng bản sửa 10/4. Khi rà soát ở hiện tại, có thể so hai bản nếu ghi rõ từng phiên bản. Ghi thêm số liệu lấy từ báo cáo hợp nhất hay riêng để người khác dựng lại phép so.",
    ),
    task: p(
      "For a decision dated 20 March, can you use the year-end revenue in the 25 March filing? What should the research file show?",
      "Với quyết định ngày 20/3, có dùng doanh thu cuối năm trong bản công bố 25/3 không? Hồ sơ nghiên cứu nên ghi thế nào?",
    ),
    answer: p(
      "Not from that filing: it was not available at the cutoff. Record the publication date and leave the value unavailable unless an earlier legitimate public source supplies it. Do not replace a missing observation with a later revision.",
      "Không lấy từ bản đó vì chưa công bố vào ngày quyết định. Ghi ngày công bố và để thiếu nếu không có nguồn công khai hợp lệ sớm hơn. Không lấy bản sửa công bố sau để điền vào quan sát còn thiếu.",
    ),
    references: [
      oecdReading("regulation"),
      lawReading("Chapter VIII, disclosure", "Chương VIII, công bố thông tin"),
    ],
  }),
  "issuance-corporate-actions": lesson({
    title: p(
      "Trace entitlement without confusing it with price",
      "Theo dõi quyền nhận mà không nhầm với thị giá",
    ),
    theory: p(
      "A corporate action changes rights or cash flows for the specified security. Start with the event type, identifier, relevant dates, payment unit and assumptions. A record date determines the list for the event; it is not a payment confirmation. Some notices do not give every date you might expect for a different product. Do not fill a missing ex-rights or settlement date by guessing.",
      "Sự kiện doanh nghiệp làm thay đổi quyền hoặc dòng tiền của một chứng khoán cụ thể. Trước hết ghi loại sự kiện, mã, các mốc, đơn vị chi trả và giả định. Ngày đăng ký cuối cùng dùng để lập danh sách hưởng quyền; không phải xác nhận đã trả tiền. Có thông báo không ghi đủ các ngày thường gặp ở sản phẩm khác. Không đoán ngày không hưởng quyền hay ngày thanh toán giao dịch nếu tài liệu chưa nêu.",
    ),
    table: [
      [
        p("ACB12501 field", "Mục trong thông báo ACB12501"),
        p("What it tells you", "Ý nghĩa"),
      ],
      [
        p("Record date: 18 March 2026", "Đăng ký cuối cùng: 18/3/2026"),
        p(
          "Which entitlement list is used",
          "Danh sách nào được dùng để xác định quyền",
        ),
      ],
      [
        p("Scheduled payment: 26 March 2026", "Dự kiến thanh toán: 26/3/2026"),
        p("When the issuer schedules the coupon", "Mốc dự kiến trả lãi"),
      ],
      [
        p("VND 56m per bond", "56 triệu đồng mỗi trái phiếu"),
        p(
          "Gross coupon amount, not a trade price",
          "Tiền lãi gộp, không phải giá giao dịch",
        ),
      ],
    ],
    example: p(
      "If an account is confirmed eligible for two bonds, the advertised gross amount is 2 × VND 56m = VND 112m. To verify what the account received, compare its statement with the entitlement and any relevant deductions; the public notice alone cannot verify payment to that account.",
      "Nếu tài khoản xác nhận có quyền với hai trái phiếu, tiền lãi gộp theo thông báo là 2 × 56 = 112 triệu đồng. Muốn biết thực nhận, đối chiếu sao kê với quyền đã xác lập và các khoản khấu trừ nếu có; thông báo công khai chưa xác nhận tiền về tài khoản.",
    ),
    task: p(
      "An account holds three eligible bonds. Report the scheduled gross amount and explain why dividing that amount by an unverified purchase price would not establish a yield to maturity.",
      "Tài khoản có ba trái phiếu đủ điều kiện. Tính lãi gộp theo lịch và giải thích vì sao chia số ấy cho giá mua chưa kiểm chứng không cho ra lợi suất đến đáo hạn.",
    ),
    answer: p(
      "Scheduled gross cash is VND 168m. Yield to maturity depends on the verified price, all remaining scheduled payments, time to maturity and timing assumptions, not just one coupon.",
      "Tiền lãi gộp theo lịch là 168 triệu đồng. Lợi suất đến đáo hạn còn cần giá mua đã kiểm tra, toàn bộ dòng tiền còn lại, thời gian đến đáo hạn và giả định về lịch trả, không thể suy từ một kỳ lãi.",
    ),
    references: [sources.acb],
  }),
} satisfies Record<string, MarketAddition>;
