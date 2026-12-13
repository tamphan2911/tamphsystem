import { p } from "../textbook-path/model";
import { figure, type MarketChapter } from "./model";
import { vietnamMarketSources as s } from "./reference";

export const marketFoundations = [
  {
    key: "foundations",
    title: p(
      "What the market does and how it grew",
      "Thị trường làm gì và đã phát triển ra sao",
    ),
    reading: "foundations",
    focus: p(
      "Find the difference between bank credit and financing through marketable claims.",
      "Phân biệt tín dụng ngân hàng với huy động vốn bằng chứng khoán có thể giao dịch.",
    ),
    objective: p(
      "Explain how saving becomes funding, identify a primary or secondary transaction, and place the main milestones in order.",
      "Giải thích tiền tiết kiệm trở thành nguồn vốn thế nào, phân biệt giao dịch sơ cấp và thứ cấp, sắp được các mốc chính theo thời gian.",
    ),
    concepts: [
      [
        "financing",
        p("From savers to issuers", "Từ người có vốn đến bên cần vốn"),
        p(
          "A securities market brings together entities that need funding and investors willing to hold a transferable claim. Raising money through shares gives investors ownership rights; a bond instead sets out a debt claim. An equity investor is not promised repayment at a fixed date, while a bondholder still faces the risk that the promise is not kept.",
          "Thị trường chứng khoán nối bên cần huy động vốn với người chấp nhận nắm giữ một quyền có thể chuyển nhượng. Phát hành cổ phiếu trao quyền sở hữu; trái phiếu ghi nhận quyền đòi nợ. Cổ đông không được hứa hoàn vốn vào một ngày cố định, còn trái chủ vẫn có rủi ro bên phát hành không trả đúng cam kết.",
        ),
        p(
          "A bank loan and a bond can both fund a factory. The distinction is who supplies the funds, who holds the claim, and how the holder exits. A lender may keep a negotiated loan; investors can trade some bonds through an organized venue. Tradability is a possibility, not a promise of a buyer at a fair price.",
          "Khoản vay ngân hàng và trái phiếu đều có thể tài trợ xây nhà máy. Khác nhau ở ai cấp vốn, ai nắm quyền đòi nợ và cách chuyển nhượng. Ngân hàng có thể giữ khoản vay đã thỏa thuận; nhà đầu tư có thể mua bán một số trái phiếu trên hệ thống tổ chức. Được giao dịch không có nghĩa luôn tìm được người mua ở mức giá hợp lý.",
        ),
      ],
      [
        "primary-secondary",
        p(
          "Issuance, resale and price discovery",
          "Phát hành, mua bán lại và hình thành giá",
        ),
        p(
          "In a primary issuance of new securities, the new claim comes from the issuer and the issuer receives the proceeds before expenses. In a secondary trade, ownership of an existing security moves between investors. An offering can combine both legs: identify whether the seller is the company issuing new shares or an existing shareholder selling their own shares.",
          "Khi phát hành sơ cấp chứng khoán mới, tổ chức phát hành tạo quyền mới và nhận tiền trước chi phí. Trên thị trường thứ cấp, chứng khoán đã phát hành chuyển từ nhà đầu tư này sang nhà đầu tư khác. Một đợt chào bán có thể có cả hai phần: xem công ty phát hành thêm hay cổ đông cũ bán cổ phần của mình.",
        ),
        p(
          "Resale supports price discovery because bids and offers reveal willingness to trade. It can make initial funding easier, but a high last price neither means the issuer receives that money nor tells you how far a large order would move the price. Liquidity depends on the available quantity and not just on a quoted price.",
          "Mua bán lại giúp hình thành giá vì lệnh mua và bán thể hiện mức sẵn lòng giao dịch. Thị trường thứ cấp có thể giúp phát hành thuận lợi hơn, nhưng giá khớp cao không phải tiền công ty nhận, cũng không nói lệnh lớn sẽ làm giá dịch chuyển bao xa. Thanh khoản phụ thuộc lượng có thể giao dịch chứ không chỉ giá đang hiển thị.",
        ),
      ],
      [
        "history",
        p(
          "Milestones from the first session to electronic markets",
          "Các mốc từ phiên đầu đến hạ tầng điện tử",
        ),
        p(
          "The first organized trading session took place in 2000 with two listed stocks. Hanoi’s trading centre opened in 2005. UPCoM began in 2009 to organize trading in registered unlisted public-company shares. Exchange-traded derivatives launched in 2017. The Vietnam Exchange parent structure came into operation in 2021, and the KRX system went live in 2025.",
          "Phiên giao dịch có tổ chức đầu tiên diễn ra năm 2000 với hai cổ phiếu niêm yết. Trung tâm Giao dịch Chứng khoán Hà Nội khai trương năm 2005. Năm 2009, UPCoM ra đời để tổ chức giao dịch cổ phiếu công ty đại chúng chưa niêm yết đã đăng ký giao dịch. Thị trường phái sinh khai trương năm 2017. Mô hình công ty mẹ VNX đi vào hoạt động năm 2021; hệ thống KRX vận hành năm 2025.",
        ),
        figure("vn-market-history"),
        p(
          "Each milestone changed a different dimension: who could trade, which products existed, or which institutions and systems handled the trade. A technology launch creates capabilities, but it does not by itself establish permission for short selling, same-day resale, or any new product. Check the effective rule and operational notice separately.",
          "Mỗi mốc thay đổi một khía cạnh: ai có thể giao dịch, có sản phẩm nào, hoặc cơ quan và hệ thống nào xử lý. Hệ thống mới mở ra khả năng kỹ thuật nhưng không tự cho phép bán khống, bán lại trong ngày hay triển khai sản phẩm mới. Hãy xem riêng quy định có hiệu lực và thông báo vận hành.",
        ),
      ],
    ],
    application: [
      p("Trace who receives the cash", "Theo dõi ai nhận tiền"),
      p(
        "A company issues 1,000 new shares at 20,000 VND each. A month later a subscriber sells 100 of those existing shares at 22,000 VND. Ignore fees and taxes.",
        "Công ty phát hành 1.000 cổ phiếu mới giá 20.000 đồng/cổ phiếu. Một tháng sau, người đã đăng ký mua bán lại 100 cổ phiếu với giá 22.000 đồng. Không tính phí và thuế.",
      ),
      p(
        "Classify each transaction, show the amount and recipient of the cash, and explain one reason the resale facility matters.",
        "Phân loại từng giao dịch, ghi số tiền và người nhận, rồi giải thích một lý do khả năng bán lại có ích.",
      ),
      p(
        "Primary: the issuer receives 20 million VND. Secondary: the selling investor receives 2.2 million VND. The resale makes ownership transferable; it does not put a second 2.2 million into company funding.",
        "Sơ cấp: tổ chức phát hành nhận 20 triệu đồng. Thứ cấp: người bán nhận 2,2 triệu đồng. Mua bán lại cho phép chuyển quyền sở hữu, không cấp thêm 2,2 triệu đồng cho công ty.",
      ),
    ],
    sources: [
      ["VNX: market milestones", s.vnx],
      ["HNX: milestones", s.hnx],
      ["HNX: derivatives launch", s.launch],
    ],
  },
  {
    key: "exchanges",
    title: p(
      "Exchanges, trading venues and market institutions",
      "Sở giao dịch, thị trường và các tổ chức vận hành",
    ),
    reading: "exchanges",
    focus: p(
      "Read the institutional reforms as changes to roles, not as investment signals.",
      "Đọc phần cải cách để hiểu vai trò các tổ chức thay đổi, không coi đó là tín hiệu đầu tư.",
    ),
    objective: p(
      "Identify the venue from the instrument and distinguish supervision, execution, and post-trade handling.",
      "Nhận diện nơi giao dịch theo loại công cụ và phân biệt giám sát, khớp lệnh, xử lý sau giao dịch.",
    ),
    concepts: [
      [
        "vietnam-institutions",
        p("SSC, VNX, HOSE, HNX and VSDC", "UBCKNN, VNX, HOSE, HNX và VSDC"),
        p(
          "The State Securities Commission (SSC) supervises the securities market. Vietnam Exchange (VNX) is the parent of HOSE and HNX. The operating venue applies trading rules and organizes matching. A licensed securities company receives the investor’s instructions and sends eligible orders to the venue. Vietnam Securities Depository and Clearing Corporation (VSDC) handles central registration, depository, clearing and settlement functions through its members and the relevant settlement arrangements.",
          "Ủy ban Chứng khoán Nhà nước (UBCKNN) giám sát thị trường. Sở Giao dịch Chứng khoán Việt Nam (VNX) là công ty mẹ của HOSE và HNX. Đơn vị vận hành áp dụng quy chế và tổ chức khớp lệnh. Công ty chứng khoán được cấp phép nhận lệnh của nhà đầu tư và gửi lệnh hợp lệ vào hệ thống. VSDC đảm nhiệm đăng ký, lưu ký, bù trừ và thanh toán tập trung qua các thành viên và cơ chế thanh toán tương ứng.",
        ),
        figure("vn-market-institutions"),
        p(
          "Ask the right institution the right question. A broker confirms your order and account; a venue posts trading notices; the issuer announces its own results; an exchange or VSDC notice can record a trading date or corporate-action entitlement. A broker’s screen is not the legal source of every rule.",
          "Đặt câu hỏi đúng nơi. Công ty chứng khoán xác nhận lệnh và tài khoản của bạn; sở đăng thông báo giao dịch; doanh nghiệp công bố kết quả của mình; sở hoặc VSDC có thể thông báo ngày giao dịch hay quyền nhận. Màn hình của công ty chứng khoán không phải nguồn pháp lý của mọi quy định.",
        ),
      ],
      [
        "listing-registering",
        p(
          "HOSE, HNX and the UPCoM registration market",
          "HOSE, HNX và thị trường đăng ký giao dịch UPCoM",
        ),
        p(
          "HOSE organizes trading in listed equities, listed fund units and eligible covered warrants. HNX operates UPCoM and product segments for government bonds, privately placed corporate bonds and listed derivatives. UPCoM is for registered shares of unlisted public companies. It is not an independent third exchange or a formal listing.",
          "HOSE tổ chức giao dịch cổ phiếu niêm yết, chứng chỉ quỹ niêm yết và chứng quyền có bảo đảm đủ điều kiện. HNX vận hành UPCoM và các phân khúc trái phiếu Chính phủ, trái phiếu doanh nghiệp riêng lẻ, phái sinh niêm yết. UPCoM dành cho cổ phiếu công ty đại chúng chưa niêm yết đã đăng ký giao dịch, không phải sở độc lập thứ ba hay hình thức niêm yết.",
        ),
        p(
          "Dated example, 13 December 2026: VNX announced 23 December as the last planned trading day for HNX-listed shares, a technical pause on 24–25 December, and 28 December as the first planned HOSE session for transferred shares. This concerns listed equities, not a move of UPCoM to HOSE. If you are reading after those dates, verify the implementation status and current venue of the particular security. [Source](" +
            s.equityTransfer +
            ")",
          "Ví dụ có mốc thời gian, ngày 13/12/2026: VNX công bố dự kiến phiên cuối của cổ phiếu niêm yết HNX vào 23/12, tạm ngừng giao dịch để chuyển đổi kỹ thuật ngày 24–25/12, rồi giao dịch tại HOSE từ 28/12. Kế hoạch áp dụng cho cổ phiếu niêm yết, không phải chuyển UPCoM về HOSE. Nếu đọc sau các mốc này, hãy kiểm tra kết quả triển khai và nơi đang giao dịch mã cụ thể. [Source](" +
            s.equityTransfer +
            ")",
        ),
        p(
          "A symbol is not proof of the issuer’s status. Check the venue’s product record, trade status and disclosure. A move between markets can alter the applicable rulebook without changing which issuer owes a debt or whose shares are owned. Distinguish an exchange operator, a market segment and a market index.",
          "Có mã giao dịch chưa cho biết tư cách của tổ chức phát hành. Xem hồ sơ sản phẩm, trạng thái giao dịch và công bố tại đơn vị vận hành. Chuyển thị trường có thể làm đổi quy chế áp dụng, nhưng không làm đổi bên có nghĩa vụ nợ hoặc doanh nghiệp mà bạn sở hữu cổ phần. Phân biệt đơn vị vận hành, phân khúc giao dịch và chỉ số.",
        ),
      ],
      [
        "intermediaries",
        p(
          "Brokers, custodians and investment funds",
          "Công ty chứng khoán, lưu ký và quỹ đầu tư",
        ),
        p(
          "A broker executes approved client instructions; a custody participant safeguards and records holdings within the depository chain; and a fund manager chooses the fund’s investments under its mandate. A securities company can also trade for its own account; the account and the nature of a trade matter when considering a conflict.",
          "Môi giới thực hiện lệnh của khách hàng; thành viên lưu ký bảo quản, ghi nhận tài sản trong hệ thống lưu ký; công ty quản lý quỹ chọn khoản đầu tư theo điều lệ quỹ. Công ty chứng khoán cũng có thể tự doanh; khi xem xung đột lợi ích, phải biết giao dịch thuộc tài khoản nào và với mục đích gì.",
        ),
        p(
          "An ETF investor typically buys a fund unit on the exchange. Their legal claim is on the fund unit, not a separate registered interest in every stock in its portfolio. ETF price and net asset value can differ. Access, ownership and price formation refer to different levels of the structure.",
          "Nhà đầu tư ETF thường mua chứng chỉ quỹ trên sở. Họ nắm chứng chỉ quỹ, không đứng tên sở hữu từng cổ phiếu trong danh mục. Giá chứng chỉ quỹ và giá trị tài sản ròng có thể khác. Cách tiếp cận, quyền sở hữu và cách hình thành giá nằm ở các tầng khác nhau.",
        ),
      ],
    ],
    application: [
      p("Route three market questions", "Gửi ba câu hỏi đúng nơi"),
      p(
        "An investor sees a canceled order, a company’s dividend announcement, and a government bond identifier. The order is from the investor’s own account.",
        "Nhà đầu tư thấy một lệnh bị hủy, một thông báo cổ tức của doanh nghiệp và một mã trái phiếu Chính phủ. Lệnh thuộc tài khoản của chính nhà đầu tư.",
      ),
      p(
        "For each, name the first source to check and distinguish the exchange from the investor’s broker.",
        "Với mỗi việc, nêu nơi kiểm tra đầu tiên và phân biệt việc của sở với việc của công ty chứng khoán.",
      ),
      p(
        "Check the broker’s order log for the individual order and the venue notice for a market-wide issue. Verify the issuer notice and relevant VSDC entitlement announcement for the dividend. Check the HNX government-bond record for the identifier and terms.",
        "Xem lịch sử lệnh ở công ty chứng khoán; nếu sự việc chung, đọc thông báo sở. Đối chiếu thông báo của doanh nghiệp và thông báo quyền tương ứng của VSDC đối với cổ tức. Tra mã trái phiếu và điều khoản trên hệ thống trái phiếu Chính phủ của HNX.",
      ),
    ],
    sources: [
      ["VNX: history and parent structure", s.vnx],
      ["VNX: listed-equity transfer schedule", s.equityTransfer],
      ["HNX: market milestones", s.hnx],
      ["VSDC: post-trade services", s.vsdc],
    ],
  },
] as const satisfies readonly MarketChapter[];
