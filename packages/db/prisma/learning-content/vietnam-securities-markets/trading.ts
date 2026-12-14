import { p } from "../textbook-path/model";
import { figure, type MarketChapter } from "./model";
import { vietnamMarketSources as s } from "./reference";
import {
  hgiWorkedExample,
  stockVenueReading,
  stockVenueRules,
} from "./trading-rule-comparison";

export const marketTrading = [
  {
    key: "trading",
    title: p(
      "Orders, matching and settlement",
      "Đặt lệnh, khớp lệnh và thanh toán",
    ),
    additionalReading: "access",
    introductionNotes: [stockVenueReading],
    reading: "exchanges",
    focus: p(
      "Use the OECD excerpt for the KRX context; use the VNX rulebook and VSDC procedure for how an order is handled.",
      "Dùng trích đoạn OECD để hiểu bối cảnh KRX; dùng quy chế VNX và quy trình VSDC để xem lệnh được xử lý thế nào.",
    ),
    objective: p(
      "Read four fields of an order, reconstruct price–time priority, and explain what happens after a trade is matched.",
      "Đọc các trường chính của lệnh, dựng lại ưu tiên giá–thời gian và giải thích chuyện gì xảy ra sau khi khớp.",
    ),
    concepts: [
      [
        "order-book",
        p(
          "Order instructions and trading sessions",
          "Nội dung lệnh và các phiên giao dịch",
        ),
        p(
          "An order identifies the security, side, quantity and price instruction. An LO is a limit order: the buyer pays at most the limit and the seller accepts at least the limit. The order may not fill or may fill partially. A periodic opening or closing auction collects compatible orders to determine one execution price under the applicable rules; continuous matching acts when orders are compatible. ATO and ATC refer to auction instructions where supported, not guarantees of a fill.",
          "Lệnh xác định mã, chiều mua/bán, số lượng và điều kiện giá. LO là lệnh giới hạn: người mua không trả cao hơn mức đặt, người bán không nhận thấp hơn mức đặt. Lệnh có thể không khớp hoặc chỉ khớp một phần. Khớp định kỳ mở/đóng cửa gom lệnh để xác định một giá theo quy chế; khớp liên tục xử lý khi có lệnh tương thích. ATO và ATC là lệnh dùng trong phiên định kỳ có hỗ trợ, không bảo đảm khớp.",
        ),
        p(
          "The reference price is the starting point for the prescribed price range. A tick is the smallest permitted price step for the relevant rule; a lot specifies an order unit. These are separate constraints. The rules for updating or canceling an order can depend on the venue, phase, and order type. Use the current VNX or operator rulebook when checking a real order; never infer rules for a different board from a demonstration.",
          "Giá tham chiếu là mốc tính biên giá theo quy định. Bước giá là khoảng cách nhỏ nhất giữa các mức giá hợp lệ theo từng trường hợp; lô giao dịch quy định đơn vị đặt lệnh. Đây là các giới hạn khác nhau. Sửa/hủy lệnh còn tùy sở, phiên và loại lệnh. Khi xem lệnh thật, dùng quy chế hiện hành của VNX hoặc đơn vị vận hành; không suy quy định của bảng khác từ ví dụ.",
        ),
        stockVenueRules,
        hgiWorkedExample,
      ],
      [
        "priority",
        p(
          "Price priority, time priority and partial fills",
          "Ưu tiên giá, ưu tiên thời gian và khớp một phần",
        ),
        p(
          "For ordinary price–time matching, a higher bid ranks ahead on the buy side and a lower ask ranks ahead on the sell side. Within the same price, older orders rank first. An incoming marketable limit order can meet multiple eligible resting orders, but it cannot execute beyond the limit. Do not use this continuous example to infer the detailed price selection rule for an auction.",
          "Khi khớp theo giá–thời gian, lệnh mua giá cao đứng trước; lệnh bán giá thấp đứng trước. Cùng một giá, lệnh vào trước được ưu tiên. Lệnh giới hạn mới có thể khớp với nhiều lệnh đối ứng nhưng không vượt giá giới hạn. Không lấy cơ chế khớp liên tục trong ví dụ này để suy cách chọn giá của phiên định kỳ.",
        ),
        figure("vn-market-order-depth"),
        p(
          "An order book shows available quotes and their quantities. A fill changes the available depth; the order confirmation distinguishes executed and remaining quantity. A negotiated transaction is a separate mechanism in which parties agree terms subject to market rules, not a proof that the same quantity was available in the public order book.",
          "Sổ lệnh cho biết giá và lượng đang chờ. Khi khớp, độ sâu còn lại thay đổi; xác nhận lệnh tách lượng đã khớp và chưa khớp. Giao dịch thỏa thuận là cơ chế riêng trong đó các bên đồng ý điều kiện theo quy định, không chứng minh lượng đó có sẵn trên sổ lệnh công khai.",
        ),
        p("::vietnam-order-book", "::vietnam-order-book"),
      ],
      [
        "post-trade",
        p(
          "Trade date, clearing and delivery against payment",
          "Ngày giao dịch, bù trừ và giao chứng khoán đồng thời với thanh toán",
        ),
        p(
          "Execution agrees the trade; clearing determines the obligations to deliver cash and securities; settlement discharges those obligations. Delivery versus payment links securities delivery to cash payment. For standard transactions, VSDC specifies T+2 for stocks, fund certificates and covered warrants, and T+1 for listed corporate bonds under the described clearing mechanism. T+ counts eligible business days, not calendar dates.",
          "Khớp lệnh xác lập giao dịch; bù trừ xác định nghĩa vụ giao tiền và chứng khoán; thanh toán thực hiện các nghĩa vụ đó. Giao chứng khoán đồng thời với thanh toán gắn việc giao chứng khoán với chuyển tiền. Theo cơ chế chuẩn VSDC mô tả, cổ phiếu, chứng chỉ quỹ và chứng quyền có bảo đảm thanh toán T+2; trái phiếu doanh nghiệp niêm yết T+1. T+ tính ngày làm việc phù hợp, không đếm ngày dương lịch.",
        ),
        figure("vn-market-settlement"),
        p(
          "A screen may display a confirmed trade, pending stock and available cash differently. Check exceptions, holidays, settlement cutoffs and restrictions for the specific instrument. For new products or changes, distinguish a rule being announced from its effective date and actual implementation.",
          "Màn hình có thể hiển thị riêng lệnh đã khớp, chứng khoán chờ về và tiền dùng được. Kiểm tra ngoại lệ, ngày nghỉ, hạn thanh toán và hạn chế theo từng công cụ. Khi có sản phẩm hoặc quy định mới, phân biệt ngày thông báo, ngày hiệu lực và lúc thực sự vận hành.",
        ),
      ],
    ],
    application: [
      p(
        "Match a limit order and date its settlement",
        "Khớp lệnh giới hạn và xác định ngày thanh toán",
      ),
      p(
        "Teaching book of sell orders, prices in VND: 100 shares at 24,900 entered first, 200 at 24,900 entered later, and 100 at 25,100. A buy LO for 400 shares at 25,000 arrives in continuous trading on Thursday. No holiday; Friday and Monday are the next two business days. Ignore fees.",
        "Sổ lệnh bán minh họa, giá bằng đồng: 100 cổ phiếu giá 24.900 vào trước, 200 cổ phiếu giá 24.900 vào sau, và 100 cổ phiếu giá 25.100. Lệnh LO mua 400 cổ phiếu giá 25.000 vào phiên liên tục thứ Năm. Không có ngày nghỉ; thứ Sáu và thứ Hai là hai ngày làm việc tiếp theo. Bỏ qua phí.",
      ),
      p(
        "List how much fills at each level, the remaining quantity, gross cost and the standard stock settlement date.",
        "Ghi lượng khớp ở từng mức, lượng còn lại, tổng tiền mua và ngày thanh toán cổ phiếu theo chu kỳ chuẩn.",
      ),
      p(
        "Both sellers at 24,900 can execute, older first; 300 shares cost 7,470,000 VND and 100 remain unfilled at the given snapshot. The ask at 25,100 exceeds the limit. Standard T+2 falls on Monday under the stated calendar.",
        "Hai lệnh bán giá 24.900 đều khớp, lệnh cũ trước; 300 cổ phiếu hết 7.470.000 đồng, còn 100 chưa khớp tại thời điểm đang xét. Giá chào 25.100 vượt giới hạn. Theo lịch đã nêu, T+2 là thứ Hai.",
      ),
    ],
    sources: [
      ["VNX: listed trading rules", s.trading],
      ["VSDC: clearing and settlement", s.vsdc],
    ],
  },
  {
    key: "regulation",
    title: p(
      "Market rules and investor protection",
      "Quy định thị trường và bảo vệ nhà đầu tư",
    ),
    reading: "regulation",
    focus: p(
      "Read the governance discussion, then distinguish policy recommendations from rules already in force.",
      "Đọc phần quản trị rồi phân biệt khuyến nghị chính sách với quy định đã có hiệu lực.",
    ),
    objective: p(
      "Find a rule applicable to an instrument and date, recognize conflicts and suspicious claims, and know how to document an issue.",
      "Tìm quy định áp dụng cho đúng công cụ và ngày, nhận diện xung đột và dấu hiệu đáng ngờ, biết cách lưu chứng cứ.",
    ),
    concepts: [
      [
        "hierarchy",
        p(
          "Read the law, implementing rules and venue notices",
          "Đọc luật, văn bản hướng dẫn và thông báo nghiệp vụ",
        ),
        p(
          "Start with the Law on Securities as amended, then follow the relevant government decree, Ministry of Finance circular, and authorized exchange or VSDC rules. A consolidated text helps read amendments together, but the document’s date alone does not prove that every provision applies on the same day. Check entry into force, transitional rules, venue and instrument.",
          "Bắt đầu từ Luật Chứng khoán đã sửa đổi, rồi tới nghị định của Chính phủ, thông tư của Bộ Tài chính và quy chế nghiệp vụ của sở hoặc VSDC. Văn bản hợp nhất giúp đọc các lần sửa cùng nhau, nhưng ngày ban hành văn bản không chứng minh mọi điều có hiệu lực cùng lúc. Xem hiệu lực, điều khoản chuyển tiếp, thị trường và công cụ.",
        ),
        p(
          "The course uses consolidated Securities Law 102/VBHN-VPQH, Decree consolidation 48, and the cited 2026 trading and disclosure references as teaching sources. An exchange circular, a broker help page, and a consultation draft do not have the same authority. Bookmark the official source and record which version applies to your factual question.",
          "Khóa sử dụng Luật Chứng khoán hợp nhất số 102/VBHN-VPQH, bản hợp nhất nghị định số 48 và các tài liệu giao dịch, công bố năm 2026 đã dẫn. Thông báo của sở, trang hỗ trợ của công ty chứng khoán và dự thảo lấy ý kiến không có giá trị như nhau. Lưu nguồn chính thức và ghi phiên bản áp dụng cho câu hỏi cụ thể.",
        ),
      ],
      [
        "conduct",
        p(
          "Disclosure, conflicts and prohibited conduct",
          "Công bố, xung đột lợi ích và hành vi bị cấm",
        ),
        p(
          "Market integrity depends on investors seeing reliable public information and on prices not being manufactured by misleading orders or transactions. The law addresses prohibited conduct such as using inside information for trading, manipulating the market, and publishing materially false or misleading information. A sharp price move alone is not evidence that proves a violation.",
          "Tính liêm chính của thị trường cần thông tin công khai đáng tin và giá không bị tạo ra bằng lệnh hoặc giao dịch gây hiểu nhầm. Luật quy định các hành vi bị cấm như dùng thông tin nội bộ để giao dịch, thao túng thị trường, công bố thông tin sai lệch nghiêm trọng hoặc gây hiểu nhầm. Giá tăng giảm mạnh, tự nó, chưa chứng minh có vi phạm.",
        ),
        p(
          "Protect credentials, verify whether the intermediary is licensed, and look for the origin of claims about guaranteed returns. Do not share passwords or one-time codes. If a transaction is in dispute, keep order identifiers, timestamps, official messages and account records, contact the broker through a verified channel, and use the appropriate regulator or complaint procedure for escalation.",
          "Bảo vệ thông tin đăng nhập, kiểm tra đơn vị trung gian có giấy phép và truy nguồn lời hứa lợi nhuận bảo đảm. Không đưa mật khẩu hay mã dùng một lần cho người khác. Nếu tranh chấp giao dịch, lưu mã lệnh, thời điểm, thông báo và sao kê; liên hệ công ty chứng khoán qua kênh đã xác thực rồi dùng thủ tục khiếu nại hoặc cơ quan có thẩm quyền khi cần.",
        ),
      ],
      [
        "access",
        p(
          "Who can trade and what eligibility means",
          "Ai được giao dịch và điều kiện tham gia có nghĩa gì",
        ),
        p(
          "An ordinary trading account does not qualify its owner for every product. Professional-investor eligibility, margin eligibility and foreign ownership room address different questions. Even if a broker’s interface lets you view a price, restrictions on participation can still apply to the trade.",
          "Có tài khoản giao dịch thông thường không đồng nghĩa được tham gia mọi sản phẩm. Tư cách nhà đầu tư chuyên nghiệp, điều kiện giao dịch ký quỹ và room sở hữu nước ngoài trả lời ba câu hỏi khác nhau. Ứng dụng cho xem giá chưa chứng minh lệnh dự kiến đủ điều kiện.",
        ),
        p(
          "Check requirements by product, issuer, investor category and timing. A different rule can apply to privately placed bonds than to exchange-traded shares. For disputes between marketing material and official notices, pause and check the rules before funding or submitting the order.",
          "Kiểm tra theo sản phẩm, tổ chức phát hành, nhóm nhà đầu tư và thời điểm. Trái phiếu riêng lẻ có thể theo quy định khác cổ phiếu giao dịch trên sở. Nếu tài liệu quảng cáo trái với thông báo chính thức, dừng để kiểm tra trước khi nộp tiền hoặc đặt lệnh.",
        ),
        p(
          "For a privately placed domestic corporate bond, start with Decree 200/2026/NĐ-CP and its implementing Circular 138/2026/TT-BTC. Do not use the decree on private offerings as the rulebook for a domestic public bond offering. For a specific bond, check the issue documents, investor category, applicable transitional provisions, and the date of the contemplated transfer.",
          "Với trái phiếu doanh nghiệp riêng lẻ trong nước, bắt đầu từ Nghị định 200/2026/NĐ-CP và Thông tư 138/2026/TT-BTC hướng dẫn. Không dùng nghị định về phát hành riêng lẻ làm căn cứ cho một đợt chào bán trái phiếu ra công chúng trong nước. Với mã cụ thể, xem hồ sơ phát hành, nhóm nhà đầu tư, điều khoản chuyển tiếp áp dụng và ngày dự kiến chuyển nhượng.",
        ),
      ],
    ],
    application: [
      p(
        "Audit a claim about same-day resale",
        "Kiểm tra lời nói về bán lại trong ngày",
      ),
      p(
        "A post claims that all newly bought shares can be sold that afternoon because a new trading system has launched. It links a discussion draft and an undated screenshot.",
        "Một bài đăng nói cổ phiếu vừa mua đều bán lại được ngay chiều hôm đó vì hệ thống mới đã vận hành. Bài chỉ dẫn tới dự thảo thảo luận và ảnh không có ngày.",
      ),
      p(
        "Name three independent pieces of evidence you would require before relying on the claim, and explain why the screenshot is not enough.",
        "Nêu ba bằng chứng độc lập cần có trước khi tin lời này, và giải thích vì sao ảnh chụp không đủ.",
      ),
      p(
        "Require the effective legal or operational rule, its implementation date and scope for this product or account, and an official exchange/VSDC notice or documented broker status that implements it. A draft is not a binding rule; the screenshot may display pending holdings or a special case.",
        "Cần quy định pháp lý hoặc nghiệp vụ đã có hiệu lực, ngày triển khai và phạm vi đúng sản phẩm/tài khoản, cùng thông báo của sở/VSDC hoặc trạng thái nghiệp vụ được công ty xác nhận. Dự thảo chưa có hiệu lực; ảnh có thể hiện số cổ phiếu chờ về hoặc một trường hợp riêng.",
      ),
    ],
    sources: [
      ["Official Gazette: consolidated Securities Law", s.law],
      ["SSC: consolidated Decree 155/245", s.decree],
      ["SSC: consolidated trading circular", s.circular],
      ["Government: Decree 200/2026/NĐ-CP", s.privateBonds],
      ["Ministry of Finance: Circular 138/2026/TT-BTC", s.privateBondGuidance],
    ],
  },
] as const satisfies readonly MarketChapter[];
