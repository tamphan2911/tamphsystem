import { p } from "../textbook-path/model";
import type { ExamText } from "../objective-exams";

type Principle = readonly [
  topic: ExamText,
  correct: ExamText,
  misconception: ExamText,
];
export const marketPrinciples: Readonly<Record<string, readonly Principle[]>> =
  {
    foundations: [
      [
        p("Issuing new shares", "Phát hành cổ phiếu mới"),
        p(
          "New subscription proceeds normally go to the company.",
          "Tiền đăng ký mua mới thường thuộc về công ty.",
        ),
        p(
          "New subscription proceeds must go to the previous investor.",
          "Tiền đăng ký mua mới phải trả cho nhà đầu tư trước đó.",
        ),
      ],
      [
        p(
          "An ordinary secondary purchase",
          "Mua lại cổ phiếu trên thị trường thứ cấp",
        ),
        p(
          "The purchaser buys an existing claim from its seller.",
          "Người mua nhận quyền đã tồn tại từ bên bán.",
        ),
        p(
          "The purchase creates new paid-in equity every time.",
          "Mỗi giao dịch đều làm tăng vốn góp của công ty.",
        ),
      ],
      [
        p("Holding common shares", "Nắm cổ phiếu phổ thông"),
        p(
          "The instrument gives an ownership interest.",
          "Công cụ ghi nhận quyền sở hữu.",
        ),
        p(
          "The issuer must repay face value at a fixed maturity.",
          "Doanh nghiệp phải hoàn lại mệnh giá ở ngày đáo hạn cố định.",
        ),
      ],
      [
        p("A straight bond", "Trái phiếu thông thường"),
        p(
          "The payment promise creates a debt claim.",
          "Cam kết trả tiền tạo quyền đòi nợ.",
        ),
        p(
          "The holder becomes a common shareholder by buying the bond.",
          "Mua trái phiếu làm người mua trở thành cổ đông phổ thông.",
        ),
      ],
      [
        p(
          "The first organized equity session",
          "Phiên cổ phiếu có tổ chức đầu tiên",
        ),
        p(
          "It took place in 2000, before the Hanoi trading centre opened.",
          "Phiên diễn ra năm 2000, trước khi Trung tâm GDCK Hà Nội khai trương.",
        ),
        p(
          "It followed the launch of UPCoM in 2009.",
          "Phiên diễn ra sau khi UPCoM mở năm 2009.",
        ),
      ],
      [
        p("A technology launch", "Ra mắt hệ thống công nghệ"),
        p(
          "A system capability is not permission to use it in every account.",
          "Có khả năng kỹ thuật chưa phải mọi tài khoản đều được phép sử dụng.",
        ),
        p(
          "New software automatically authorizes every new trading practice.",
          "Phần mềm mới tự động cho phép mọi phương thức giao dịch mới.",
        ),
      ],
    ],
    exchanges: [
      [
        p("SSC", "UBCKNN"),
        p(
          "This authority supervises securities markets.",
          "Đây là cơ quan giám sát thị trường chứng khoán.",
        ),
        p(
          "It normally acts as the retail investor’s broker.",
          "Đây thường là đơn vị môi giới cho nhà đầu tư cá nhân.",
        ),
      ],
      [
        p("VNX", "VNX"),
        p(
          "It is the parent of HOSE and HNX.",
          "Đây là công ty mẹ của HOSE và HNX.",
        ),
        p(
          "It is the alternative name for the VN-Index.",
          "Đây là tên khác của VN-Index.",
        ),
      ],
      [
        p("UPCoM", "UPCoM"),
        p(
          "HNX operates this registered trading market.",
          "HNX tổ chức thị trường đăng ký giao dịch này.",
        ),
        p(
          "UPCoM is an independently owned third exchange.",
          "UPCoM là sở giao dịch thứ ba độc lập.",
        ),
      ],
      [
        p("VSDC", "VSDC"),
        p(
          "Its post-trade functions include registration, depository and settlement.",
          "Nghiệp vụ sau giao dịch gồm đăng ký, lưu ký và thanh toán.",
        ),
        p(
          "Its routine job is to recommend which company shares to buy.",
          "Công việc thường xuyên là khuyến nghị nên mua cổ phiếu công ty nào.",
        ),
      ],
      [
        p("A canceled personal order", "Một lệnh cá nhân bị hủy"),
        p(
          "The broker’s dated order log is a relevant first source.",
          "Lịch sử lệnh có thời điểm của công ty chứng khoán là nguồn kiểm tra đầu tiên.",
        ),
        p(
          "A general index chart proves why it was canceled.",
          "Biểu đồ chỉ số chứng minh lý do hủy.",
        ),
      ],
      [
        p("ETF ownership", "Quyền sở hữu ETF"),
        p(
          "The investor normally holds a fund unit, not a separately registered share of every holding.",
          "Nhà đầu tư thường nắm chứng chỉ quỹ, không đứng tên riêng ở từng cổ phiếu mà quỹ nắm.",
        ),
        p(
          "The investor gains a separate voting account at every portfolio company.",
          "Nhà đầu tư tự có tài khoản biểu quyết riêng ở từng doanh nghiệp trong danh mục.",
        ),
      ],
    ],
    scale: [
      [
        p("Capitalization", "Vốn hóa"),
        p(
          "Multiply current price by outstanding shares.",
          "Lấy giá hiện tại nhân số cổ phiếu đang lưu hành.",
        ),
        p(
          "Multiply current price by the shares traded today to find total equity capitalization.",
          "Lấy giá hiện tại nhân lượng giao dịch hôm nay để tính tổng vốn hóa.",
        ),
      ],
      [
        p("Traded value", "Giá trị giao dịch"),
        p(
          "It sums consideration for transactions in the stated period.",
          "Cộng giá trị của các giao dịch trong kỳ đã nêu.",
        ),
        p(
          "It counts all outstanding shares each day whether they traded or not.",
          "Đếm toàn bộ cổ phiếu đang lưu hành mỗi ngày, dù có giao dịch hay không.",
        ),
      ],
      [
        p("Order book depth", "Độ sâu sổ lệnh"),
        p(
          "It shows quantities available at price levels.",
          "Cho biết lượng chờ ở từng mức giá.",
        ),
        p(
          "It is measured only by the last traded price.",
          "Chỉ được đo bằng giá giao dịch gần nhất.",
        ),
      ],
      [
        p("A weighted index", "Chỉ số có trọng số"),
        p(
          "A large-weight stock can pull the index up even when more names fall.",
          "Mã có trọng số lớn có thể kéo chỉ số tăng dù nhiều mã giảm hơn.",
        ),
        p(
          "A rising weighted index proves that over half its constituents rose.",
          "Chỉ số tăng chứng minh hơn một nửa mã thành phần tăng.",
        ),
      ],
      [
        p("Price-only index", "Chỉ số giá"),
        p(
          "Check dividend treatment before comparing it with a total-return portfolio.",
          "Kiểm tra cách xử lý cổ tức trước khi so với danh mục tính tỷ suất toàn phần.",
        ),
        p(
          "All dividends are necessarily included as reinvested cash in a price index.",
          "Chỉ số giá luôn tính mọi cổ tức như tiền được tái đầu tư.",
        ),
      ],
      [
        p("A quoted spread", "Chênh lệch giá chào"),
        p(
          "The gap is between the best ask and best bid.",
          "Đó là chênh giữa giá bán và giá mua tốt nhất.",
        ),
        p(
          "The spread tells you the total value of all trades in a session.",
          "Chênh lệch này cho biết tổng giá trị giao dịch trong phiên.",
        ),
      ],
    ],
    issuance: [
      [
        p("IPO", "IPO"),
        p(
          "This is an initial public offering, not synonymous with the first secondary trade.",
          "Đây là lần chào bán công khai đầu tiên, không đồng nghĩa giao dịch thứ cấp đầu tiên.",
        ),
        p(
          "This is always just another name for a listing decision.",
          "Đây luôn chỉ là tên khác của quyết định niêm yết.",
        ),
      ],
      [
        p("Private placement", "Phát hành riêng lẻ"),
        p(
          "Eligibility and transfer restrictions can depend on the product and applicable rules.",
          "Đối tượng tham gia và điều kiện chuyển nhượng có thể tùy sản phẩm và quy định.",
        ),
        p(
          "Any ordinary trading account is enough to buy every privately placed bond.",
          "Bất kỳ tài khoản thông thường nào cũng mua được mọi trái phiếu riêng lẻ.",
        ),
      ],
      [
        p("As-of information", "Thông tin có tại thời điểm phân tích"),
        p(
          "A report can be used only after its relevant version was publicly available.",
          "Chỉ dùng báo cáo khi phiên bản liên quan đã được công bố.",
        ),
        p(
          "Year-end results may be assumed public at the fiscal year-end date.",
          "Mặc định kết quả năm đã công khai ngay ngày kết thúc năm tài chính.",
        ),
      ],
      [
        p("Record date", "Ngày đăng ký cuối cùng"),
        p(
          "It is used to identify the entitlement list.",
          "Mốc này dùng để xác định danh sách hưởng quyền.",
        ),
        p(
          "It is always the date when the cash reaches the account.",
          "Mốc này luôn là ngày tiền về tài khoản.",
        ),
      ],
      [
        p("Ex-rights date", "Ngày giao dịch không hưởng quyền"),
        p(
          "The traded instrument no longer carries the pending entitlement.",
          "Công cụ giao dịch không còn kèm quyền đang chờ.",
        ),
        p(
          "It confirms that all entitled holders have already received the cash.",
          "Mốc này xác nhận mọi người hưởng quyền đã nhận được tiền.",
        ),
      ],
      [
        p("Adjusted prices", "Giá điều chỉnh"),
        p(
          "They can help compare returns across a corporate action but are not actual trade prints.",
          "Có thể dùng để so tỷ suất qua sự kiện, nhưng không phải giá đã khớp.",
        ),
        p(
          "An adjusted close is necessarily the executed closing price.",
          "Giá đóng cửa điều chỉnh luôn chính là giá khớp cuối.",
        ),
      ],
    ],
    trading: [
      [
        p("Buy limit", "Lệnh giới hạn mua"),
        p(
          "The limit is the highest acceptable execution price.",
          "Giá giới hạn là giá khớp cao nhất có thể chấp nhận.",
        ),
        p(
          "If there is no matching seller it automatically executes at a higher ask.",
          "Nếu không có người bán phù hợp, lệnh tự khớp ở giá chào bán cao hơn.",
        ),
      ],
      [
        p("Price–time priority", "Ưu tiên giá–thời gian"),
        p(
          "Among equal-priced eligible orders, the earlier one has priority.",
          "Trong các lệnh cùng giá và hợp lệ, lệnh vào trước được ưu tiên.",
        ),
        p(
          "A newer equal-priced order must always jump ahead.",
          "Lệnh mới cùng giá luôn phải đứng trước.",
        ),
      ],
      [
        p("A periodic auction", "Phiên khớp định kỳ"),
        p(
          "The venue collects orders and determines an execution price using applicable rules.",
          "Sở gom lệnh và xác định giá khớp theo quy chế.",
        ),
        p(
          "Every order has an immediate individual fill when it reaches the auction.",
          "Mỗi lệnh khớp riêng ngay khi tới phiên định kỳ.",
        ),
      ],
      [
        p("Partial execution", "Khớp một phần"),
        p(
          "A remaining quantity may still be unfilled after the first trade.",
          "Sau giao dịch đầu vẫn có thể còn lượng chưa khớp.",
        ),
        p(
          "A partial fill proves the whole instruction was settled.",
          "Khớp một phần chứng minh toàn bộ lệnh đã thanh toán.",
        ),
      ],
      [
        p("Stock T+2", "Cổ phiếu T+2"),
        p(
          "Count eligible business days after trade date for ordinary stock settlement.",
          "Tính các ngày làm việc phù hợp sau ngày giao dịch đối với thanh toán cổ phiếu thông thường.",
        ),
        p(
          "Always count Saturday and Sunday as settlement days for this calculation.",
          "Luôn đếm thứ Bảy và Chủ nhật là ngày thanh toán.",
        ),
      ],
      [
        p(
          "Delivery versus payment",
          "Giao chứng khoán đồng thời với thanh toán",
        ),
        p(
          "Securities delivery is linked to cash payment after execution.",
          "Giao chứng khoán được gắn với trả tiền sau khi khớp.",
        ),
        p(
          "It means a broker can omit the cash side whenever an order matches.",
          "Công ty chứng khoán có thể bỏ vế tiền mỗi khi khớp lệnh.",
        ),
      ],
    ],
    regulation: [
      [
        p("Consultation draft", "Dự thảo lấy ý kiến"),
        p(
          "A proposal is not proof of a rule currently in effect.",
          "Đề xuất không chứng minh có quy định đang hiệu lực.",
        ),
        p(
          "A consultation draft supersedes the currently effective rule as soon as it is shared.",
          "Dự thảo thay quy định đang áp dụng ngay khi được chia sẻ.",
        ),
      ],
      [
        p("Consolidated text", "Văn bản hợp nhất"),
        p(
          "Also check effective dates and any transitional clauses.",
          "Cần xem thêm hiệu lực và điều khoản chuyển tiếp.",
        ),
        p(
          "Its publication date alone resolves every effective date issue.",
          "Chỉ ngày công bố của bản hợp nhất đã đủ giải quyết mọi câu hỏi về hiệu lực.",
        ),
      ],
      [
        p("A suspicious price move", "Biến động giá đáng ngờ"),
        p(
          "A price move can justify checking evidence but does not by itself prove manipulation.",
          "Biến động có thể đáng kiểm tra nhưng tự nó chưa chứng minh thao túng.",
        ),
        p(
          "A sharp gain always proves market manipulation.",
          "Giá tăng mạnh luôn chứng minh có thao túng.",
        ),
      ],
      [
        p("A trade dispute", "Tranh chấp giao dịch"),
        p(
          "Preserve order identifiers, timestamps, confirmations and account records.",
          "Lưu mã lệnh, thời điểm, xác nhận và sao kê.",
        ),
        p(
          "Delete the dated records and rely exclusively on memory.",
          "Xóa chứng từ có ngày và chỉ dựa vào trí nhớ.",
        ),
      ],
      [
        p("A one-time code", "Mã dùng một lần"),
        p(
          "Keep it private and use only a verified support channel for an issue.",
          "Giữ kín và dùng kênh hỗ trợ xác thực khi có sự cố.",
        ),
        p(
          "Share it with any person promising a fast transaction reversal.",
          "Đưa cho bất cứ ai hứa đảo giao dịch nhanh.",
        ),
      ],
      [
        p("Foreign ownership room", "Room sở hữu nước ngoài"),
        p(
          "This is a different eligibility question from an account’s ability to trade on margin.",
          "Đây là điều kiện khác với khả năng giao dịch ký quỹ của tài khoản.",
        ),
        p(
          "A margin-enabled account automatically removes foreign ownership restrictions.",
          "Có ký quỹ tự động xóa giới hạn sở hữu nước ngoài.",
        ),
      ],
    ],
    products: [
      [
        p("Government bond auction", "Đấu thầu trái phiếu Chính phủ"),
        p(
          "It can raise new funding on the primary market.",
          "Có thể huy động vốn mới trên thị trường sơ cấp.",
        ),
        p(
          "It is necessarily just an investor reselling an existing bond.",
          "Chắc chắn chỉ là nhà đầu tư bán lại trái phiếu cũ.",
        ),
      ],
      [
        p("Corporate coupon", "Lãi coupon doanh nghiệp"),
        p(
          "It is a cash payment specified by the bond terms.",
          "Đây là khoản tiền theo điều khoản trái phiếu.",
        ),
        p(
          "It gives the observed secondary-market yield by itself.",
          "Tự nó cho biết lợi suất quan sát trên thị trường thứ cấp.",
        ),
      ],
      [
        p("ETF NAV", "NAV của ETF"),
        p(
          "NAV per unit divides fund net assets by the number of units.",
          "NAV một chứng chỉ bằng tài sản ròng của quỹ chia số chứng chỉ.",
        ),
        p(
          "NAV per unit must equal each individual trade price.",
          "NAV mỗi chứng chỉ phải bằng giá của từng giao dịch.",
        ),
      ],
      [
        p("Index futures margin", "Ký quỹ hợp đồng tương lai chỉ số"),
        p(
          "Collateral is distinct from paying the full notional.",
          "Ký quỹ khác nộp toàn bộ giá trị danh nghĩa.",
        ),
        p(
          "Posting margin gives the investor shares in all index companies.",
          "Nộp ký quỹ làm nhà đầu tư sở hữu cổ phiếu của mọi công ty trong chỉ số.",
        ),
      ],
      [
        p(
          "A futures contract versus its index",
          "Hợp đồng tương lai và chỉ số cơ sở",
        ),
        p(
          "Expiry and cash settlement are defined for the contract.",
          "Đáo hạn và thanh toán được quy định cho hợp đồng.",
        ),
        p(
          "The cash index itself has the same margin ledger as the futures contract.",
          "Bản thân chỉ số cơ sở có sổ ký quỹ giống hợp đồng tương lai.",
        ),
      ],
      [
        p(
          "Applicability of a private bond offer",
          "Khả năng tham gia chào bán trái phiếu riêng lẻ",
        ),
        p(
          "Check issue terms and investor eligibility as separate matters.",
          "Kiểm tra điều khoản phát hành và tư cách nhà đầu tư riêng.",
        ),
        p(
          "A ticker alone proves any investor can buy it.",
          "Chỉ cần có mã là mọi nhà đầu tư đều mua được.",
        ),
      ],
    ],
  };
