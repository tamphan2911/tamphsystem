import { readingSection, type Locale } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";
import { claimsWorkshop } from "./claims-workshop";
import { securityClaimsId, securityClaimsReadings as source } from "./textbook";

const title = p(
  "Securities, ownership and priority",
  "Chứng khoán, quyền sở hữu và thứ tự ưu tiên",
);
const section: TextbookSection = {
  moduleId: securityClaimsId,
  introKey: "introduction",
  coreKeys: [],
  bookRange: p(
    "Pinto, Equity Asset Valuation, fourth edition, Chapter 1 §§3–5; Wiley makes these pages and the chapter problems available as a preview. Risk, required returns and the distinction between book and market value are taken up later in the course. For creditor rights, see Fixed Income Analysis, fifth edition, Chapter 1 and the linked OpenStax reading.",
    "Pinto, Equity Asset Valuation, ấn bản thứ 4, chương 1, mục 3–5. Wiley cho đọc thử các mục này và bài tập cuối chương. Các phần sau của khóa học sẽ giải thích rủi ro, tỷ suất sinh lời yêu cầu và sự khác nhau giữa giá trị sổ sách với giá trị thị trường. Về quyền của chủ nợ, xem thêm Fixed Income Analysis, ấn bản thứ 5, chương 1 và phần đọc OpenStax được dẫn trong bài.",
  ),
  map: p(
    "Start with what the security promises, not with today's price. Learn the rights attached to equity and debt, which disclosures can establish those rights, and why liquidity is separate from the quality of the claim. Principles of Accounting and introductory time value of money are recommended. No programming is required.",
    "Trước khi xem giá, hãy xác định người mua chứng khoán có những quyền gì. Phần này giải thích quyền của cổ đông và chủ nợ, cách tìm văn bản xác nhận từng quyền và vì sao một chứng khoán có quyền lợi rõ ràng vẫn có thể khó bán. Nên biết kiến thức Nguyên lý kế toán và giá trị thời gian của tiền. Không cần lập trình.",
  ),
  concepts: [
    {
      key: "common-equity",
      after: "introduction",
      title: p(
        "Common stock as a residual claim",
        "Cổ phiếu phổ thông và quyền hưởng phần còn lại",
      ),
      passage: source.equity,
      focus: p(
        "Read the comparison of common-stock rights and share classes. Identify which differences affect control and which affect distributions.",
        "Đọc phần so sánh các loại cổ phần phổ thông. Phân biệt điều khoản làm thay đổi quyền biểu quyết với điều khoản làm thay đổi số tiền được nhận.",
      ),
      theory: [
        [
          p(
            "Ownership is not a promise of cash",
            "Có quyền sở hữu không có nghĩa là chắc chắn được trả tiền",
          ),
          p(
            "A common share is a unit of ownership in the issuer. Common shareholders have a residual claim: they can benefit from what remains after obligations and higher-priority claims are met. A regular dividend is a distribution chosen under the applicable rules, not an interest payment the issuer must make every period merely because a share exists. On liquidation there may be nothing left. Before liquidation, anticipated growth can still matter to price even when a firm retains all current earnings.",
            "Một cổ phần phổ thông là một phần quyền sở hữu doanh nghiệp. Cổ đông phổ thông hưởng phần còn lại sau khi doanh nghiệp đáp ứng các nghĩa vụ và quyền lợi có thứ tự ưu tiên cao hơn. Cổ tức thường kỳ là khoản phân phối được quyết định theo quy định áp dụng, không phải lãi vay doanh nghiệp bắt buộc trả đều đặn cho mỗi cổ phần đang lưu hành. Khi thanh lý có thể không còn gì để chia. Trong lúc doanh nghiệp còn hoạt động, kỳ vọng tăng trưởng vẫn ảnh hưởng đến giá dù chưa chia lợi nhuận kỳ này.",
          ),
        ],
        [
          p(
            "Cash rights and control are different",
            "Quyền nhận tiền khác quyền kiểm soát",
          ),
          p(
            "Some companies have classes with the same per-share distribution rights but different numbers of votes. An investor who owns one-tenth of the shares need not control one-tenth of the votes. Ownership may provide a voice without the power to determine the result. When comparing share classes, verify the specific class, the voting terms, transfer or conversion rules, and economic rights. Do not infer one right from the other.",
            "Có doanh nghiệp chia cổ phần thành nhiều loại: số tiền được chia trên mỗi cổ phần có thể giống nhau nhưng số phiếu biểu quyết lại khác. Nắm một phần mười số cổ phần không nhất thiết có một phần mười số phiếu. Cổ đông có thể được tham gia biểu quyết nhưng không đủ phiếu để quyết định kết quả. Khi so sánh, hãy kiểm tra đúng loại cổ phần, số phiếu, điều kiện chuyển nhượng hoặc chuyển đổi và quyền được nhận tiền. Không suy quyền này từ quyền kia.",
          ),
        ],
        [
          p(
            "Issuance and trading move money to different parties",
            "Phát hành và giao dịch chuyển tiền cho các bên khác nhau",
          ),
          p(
            "A new share sold by the issuer raises funds for the business. A later trade between investors normally transfers cash to the seller, not the business. New issuance can change each continuing holder's percentage of ownership; a transfer of already issued shares does not change the number outstanding. Whether new issuance increases or reduces value per share depends on the price, how the funds are used, and the rights issued, not the change in percentage alone.",
            "Khi doanh nghiệp bán cổ phần mới phát hành, tiền vào doanh nghiệp. Khi hai nhà đầu tư mua bán lại cổ phần đã phát hành, tiền thường vào tay người bán. Phát hành thêm có thể làm thay đổi tỷ lệ sở hữu của cổ đông hiện tại; mua bán cổ phần đang lưu hành không làm đổi tổng số cổ phần. Muốn biết giá trị trên mỗi cổ phần tăng hay giảm, phải xét giá phát hành, cách sử dụng vốn và quyền của cổ phần mới, không chỉ nhìn tỷ lệ sở hữu.",
          ),
        ],
      ],
    },
    {
      key: "preferred-equity",
      after: "introduction",
      title: p(
        "Preferred stock: priority, dividends and conversion",
        "Cổ phiếu ưu đãi: thứ tự chi trả, cổ tức và quyền chuyển đổi",
      ),
      passage: source.preferred,
      focus: p(
        "Use the discussion of preferred stock to separate dividend rights from liquidation and conversion terms.",
        "Đọc phần về cổ phiếu ưu đãi. Tách điều khoản cổ tức khỏi quyền được nhận tiền khi thanh lý và điều kiện chuyển đổi.",
      ),
      theory: [
        [
          p("Which payment comes first?", "Ưu tiên khi trả khoản nào?"),
          p(
            "Preferred shares normally rank ahead of common shares for specified dividends or liquidation proceeds, but behind creditor claims. A dividend preference and a liquidation preference are separate terms. A dividend rate may be stated on the original or face amount and does not by itself describe return at today's price. The preferred holder may receive more predictable cash when the issuer pays, but usually has less exposure to rising profits than a common holder unless the terms grant participation or conversion.",
            "Cổ phần ưu đãi thường đứng trước cổ phần phổ thông khi chia cổ tức hoặc tiền thanh lý theo điều khoản cụ thể, nhưng đứng sau chủ nợ. Quyền ưu tiên cổ tức và quyền ưu tiên khi thanh lý là hai điều khoản khác nhau. Tỷ lệ cổ tức có thể tính trên mệnh giá hoặc giá gốc, nên không tự cho biết tỷ suất sinh lời nếu mua theo giá hôm nay. Nếu doanh nghiệp chi trả đều, dòng tiền của cổ đông ưu đãi có thể dễ dự tính hơn. Bù lại, họ thường hưởng ít hơn khi lợi nhuận tăng, trừ khi có quyền chia thêm hoặc chuyển đổi.",
          ),
        ],
        [
          p(
            "Cumulative does not mean guaranteed payment today",
            "Tích lũy không có nghĩa là chắc chắn được trả ngay",
          ),
          p(
            "In a typical cumulative issue, specified dividends not distributed in past periods build up and must be addressed before covered common dividends. In a noncumulative issue, an omitted dividend usually does not carry into the next period. Neither label promises that cash is available or makes the instrument rank as a bond. Check what the documents say about voting after missed payments, any call by the issuer, and conditions for conversion. Conversion normally exchanges the preferred claim for common shares; it does not let the investor keep both claims.",
            "Với loại ưu đãi tích lũy thông thường, cổ tức chưa chia của các kỳ trước được cộng dồn và phải xử lý trước khi chia cổ tức phổ thông thuộc phạm vi điều khoản. Với loại không tích lũy, cổ tức đã bỏ qua thường không được chuyển sang kỳ sau. Cả hai loại đều không bảo đảm có sẵn tiền và không được xếp ngang trái phiếu. Đọc thêm quy định về quyền biểu quyết khi chậm chi trả, quyền mua lại của bên phát hành và điều kiện chuyển đổi. Khi chuyển đổi, nhà đầu tư thường đổi quyền của cổ phần ưu đãi lấy cổ phần phổ thông, không giữ cả hai.",
          ),
        ],
        [
          p(
            "Options and extra distributions depend on the issue",
            "Mua lại, bán lại và chia thêm tùy điều khoản",
          ),
          p(
            "A callable issue gives the issuer a right to buy the shares back on specified terms; a putable issue gives that right to the investor to sell them back. A preferred issue need not contain either option. Participating preferred shares can receive additional distributions if the stated condition is met. That does not by itself grant extra votes or a right to convert.",
            "Nếu điều khoản cho phép, bên phát hành có thể chủ động mua lại cổ phần theo giá và thời điểm đã định; ở chiều ngược lại, điều khoản bán lại trao cho nhà đầu tư quyền yêu cầu doanh nghiệp mua lại. Có loại cổ phần ưu đãi không kèm quyền nào trong hai quyền này. Cổ phần ưu đãi có quyền chia thêm được nhận thêm tiền khi đáp ứng điều kiện đã nêu, nhưng không vì thế mà có thêm phiếu biểu quyết hay quyền chuyển đổi.",
          ),
        ],
      ],
    },
    {
      key: "ways-to-hold-equity",
      after: "introduction",
      title: p(
        "Listed, private and cross-border equity",
        "Cổ phần niêm yết, cổ phần không niêm yết và đầu tư qua biên giới",
      ),
      passage: source.access,
      focus: p(
        "Compare listed and private equity in §4, then find how a depository receipt differs from buying a foreign share directly in §5.",
        "Đọc mục 4 để so sánh cổ phần niêm yết với cổ phần giao dịch riêng. Ở mục 5, tìm điểm khác nhau giữa mua chứng chỉ lưu ký và mua trực tiếp cổ phiếu nước ngoài.",
      ),
      theory: [
        [
          p(
            "An observed market price needs a market",
            "Có giao dịch mới có giá để quan sát",
          ),
          p(
            "Listed shares can trade on an exchange, where quoted prices usually make a potential sale easier to evaluate. Listing does not ensure that a large order can execute at one price. Shares that trade privately may require a negotiated buyer and permission to transfer. Their price and financial disclosures can be harder to observe, even if the holders have substantial voting and cash rights. Compare available information, transfer terms and the ability to exit separately from the company's earnings potential.",
            "Cổ phiếu niêm yết có thể giao dịch trên sở, nơi giá chào giúp người nắm giữ ước lượng giá bán. Niêm yết không bảo đảm lệnh lớn sẽ khớp hết ở một mức giá. Với cổ phần giao dịch riêng, có thể phải tự tìm người mua, thương lượng và xin chấp thuận chuyển nhượng. Giá và thông tin tài chính thường khó quan sát hơn dù người nắm giữ có nhiều quyền biểu quyết và quyền nhận tiền. Khi phân tích, hãy tách thông tin có thể tiếp cận, điều kiện chuyển nhượng và khả năng bán ra khỏi triển vọng lợi nhuận của doanh nghiệp.",
          ),
        ],
        [
          p(
            "Trading in your own currency does not remove foreign exposure",
            "Giao dịch bằng nội tệ không loại bỏ ảnh hưởng từ nước ngoài",
          ),
          p(
            "An investor can sometimes buy foreign shares directly or buy a depository receipt traded in another market. A receipt represents interests in a stated number or fraction of underlying shares held through a depositary arrangement. Compare its conversion ratio, fee schedule, treatment of dividends and voting, and trading depth. Changing the quote currency does not change the currency exposure of the underlying value. Convert units and currency before comparing a receipt with its underlying shares.",
            "Nhà đầu tư có thể mua trực tiếp cổ phiếu nước ngoài hoặc mua chứng chỉ lưu ký giao dịch ở một thị trường khác. Mỗi chứng chỉ đại diện cho quyền lợi gắn với một số lượng hoặc một phần cổ phiếu cơ sở được giữ qua tổ chức lưu ký. Hãy so tỷ lệ quy đổi, biểu phí, cách nhận cổ tức, cách thực hiện quyền biểu quyết và khối lượng có thể giao dịch. Đổi đồng tiền niêm yết không xóa ảnh hưởng tỷ giá lên giá trị của cổ phiếu cơ sở. Trước khi so giá, phải quy đổi cả số cổ phiếu tương ứng lẫn đồng tiền.",
          ),
        ],
      ],
    },
    {
      key: "debt-priority",
      after: "introduction",
      title: p(
        "Debt claims, collateral and order of payment",
        "Quyền của chủ nợ, tài sản bảo đảm và thứ tự thanh toán",
      ),
      passage: source.debt,
      focus: p(
        "Identify what fixes the amount and timing of promised payments. Then distinguish a promise from the amount actually recovered.",
        "Xác định điều khoản quy định số tiền và thời điểm trả. Sau đó phân biệt số tiền được cam kết với số thực thu.",
      ),
      theory: [
        [
          p(
            "Debt specifies obligations rather than ownership",
            "Nợ quy định nghĩa vụ trả tiền, không trao quyền sở hữu",
          ),
          p(
            "A plain bond sets out payments such as coupon and principal. A missed amount can trigger remedies specified by the documents; ordinary creditors do not normally gain the common shareholder's vote merely by holding debt. A fixed coupon is part of the contract, whereas market yield depends on price and specified cash flows. A contract can describe a payment that the issuer is ultimately unable to make.",
            "Một trái phiếu thông thường quy định tiền lãi định kỳ và tiền gốc. Nếu không trả đúng cam kết, chủ nợ có thể thực hiện các quyền xử lý được ghi trong văn bản. Việc nắm trái phiếu không tự trao quyền biểu quyết như cổ đông phổ thông. Lãi suất danh nghĩa cố định là điều khoản hợp đồng, còn lợi suất trên thị trường phụ thuộc vào giá và dòng tiền dùng để tính. Có nghĩa vụ trả không đồng nghĩa với đủ khả năng trả.",
          ),
        ],
        [
          p(
            "Priority changes recovery, not the existence of risk",
            "Thứ tự ưu tiên ảnh hưởng số tiền thu hồi, không xóa rủi ro",
          ),
          p(
            "A secured creditor has rights over specified collateral. Its proceeds depend on the assets available, their sale value, the scope of the security interest and competing claims. Unsecured creditors have no such specific collateral; the order among them can differ by contract and governing rules. In a strict priority schedule for the same pool of proceeds, a junior rank receives nothing unless senior ranks are paid in full. Actual recoveries can also depend on cost, enforceability and the entity that owes or guarantees the debt. When several creditors share one rank, follow the applicable allocation rules rather than paying the first creditor listed.",
            "Chủ nợ có bảo đảm có quyền đối với tài sản được chỉ định. Số thu được phụ thuộc tài sản còn lại, giá bán, phạm vi bảo đảm và quyền của các bên khác. Chủ nợ không bảo đảm không có quyền trên một tài sản chỉ định như vậy; thứ tự giữa họ có thể khác nhau tùy điều khoản và quy định áp dụng. Khi chia cùng một khoản tiền theo thứ tự ưu tiên chặt chẽ, nhóm đứng sau chỉ được chia nếu các nhóm đứng trước đã được trả đủ. Số thu hồi thực tế còn phụ thuộc chi phí, khả năng thực thi, pháp nhân đi vay và bên bảo lãnh. Nếu nhiều chủ nợ cùng bậc, phải dùng quy tắc phân bổ áp dụng, không trả trước cho người được liệt kê đầu tiên.",
          ),
        ],
      ],
    },
    {
      key: "liquidity-and-orders",
      after: "introduction",
      title: p(
        "Market liquidity, quotes and order execution",
        "Thanh khoản giao dịch, giá chào và khớp lệnh",
      ),
      passage: source.execution,
      focus: p(
        "Compare what a market order and a limit order can and cannot promise.",
        "So sánh điều lệnh thị trường và lệnh giới hạn có thể kiểm soát, cũng như điều không được bảo đảm.",
      ),
      theory: [
        [
          p(
            "A quote is not a price for every quantity",
            "Giá chào không áp dụng cho mọi khối lượng",
          ),
          p(
            "Market liquidity is the ability to trade a desired amount promptly without moving the price much. The best bid is the highest displayed buying price; the best ask is the lowest displayed selling price. Their difference is the quoted spread. A small spread can coexist with little size at those prices. A last-traded price describes a completed trade; an indicative quote and the price available for your full order can be different.",
            "Thanh khoản giao dịch là khả năng mua bán nhanh khối lượng mong muốn mà không làm giá biến động nhiều. Giá mua tốt nhất là mức cao nhất bên mua đang chào; giá bán tốt nhất là mức thấp nhất bên bán đang chào. Chênh lệch giữa hai mức là chênh lệch giá mua và giá bán. Chênh lệch hẹp vẫn có thể đi kèm khối lượng chào rất ít. Giá khớp gần nhất là giá của một giao dịch đã xong; giá tham khảo và giá có thể khớp cho cả lệnh của mình có thể khác.",
          ),
        ],
        [
          p(
            "Trade-off: price control or prompt execution",
            "Đánh đổi giữa kiểm soát giá và ưu tiên khớp nhanh",
          ),
          p(
            "A market order prioritizes execution, not a specified price. If the best quote is depleted, part of the order can execute at a worse price. A buy limit sets the maximum acceptable price; a sell limit sets the minimum. That constraint can result in only part of the order filling or none at all. Assess spread, depth, order size and quote age together. A liquid security can still lose value when new information arrives; market liquidity is not credit quality.",
            "Lệnh thị trường ưu tiên khớp, không giữ một mức giá cụ thể. Nếu khối lượng ở giá tốt nhất đã hết, phần còn lại có thể khớp ở giá bất lợi hơn. Lệnh giới hạn mua đặt giá tối đa chấp nhận được, còn lệnh giới hạn bán đặt giá tối thiểu. Vì ràng buộc về giá, lệnh có thể chỉ khớp một phần hoặc không khớp. Hãy xem cùng lúc chênh lệch mua bán, khối lượng ở các mức giá, quy mô lệnh và thời điểm lấy giá chào. Chứng khoán dễ giao dịch vẫn có thể giảm giá khi có tin mới; thanh khoản không phải chất lượng tín dụng.",
          ),
        ],
      ],
    },
    {
      key: "security-evidence",
      after: "introduction",
      title: p(
        "Verify the instrument and the information date",
        "Kiểm tra đúng chứng khoán và ngày công bố thông tin",
      ),
      passage: source.filings,
      focus: p(
        "Use this U.S. filing guide to distinguish the audited statements and notes from management discussion and supporting exhibits. The format is a source example, not a requirement for Vietnamese issuers.",
        "Dùng hướng dẫn về hồ sơ tại Hoa Kỳ để phân biệt báo cáo đã kiểm toán và thuyết minh với phần giải trình của ban điều hành và tài liệu đính kèm. Đây là ví dụ về nguồn đọc, không phải mẫu bắt buộc đối với doanh nghiệp Việt Nam.",
      ),
      theory: [
        [
          p(
            "Identify the legal entity and the class",
            "Xác định pháp nhân phát hành và loại chứng khoán",
          ),
          p(
            "A short ticker or brand is a starting clue, not a full description. Record the issuer, security class or issue identifier, trading venue if applicable, and currency. Confirm whether a parent or subsidiary owes the amount and whether another entity guarantees it. Use offering terms, charter provisions, or the bond agreement for rights. Financial statements and notes explain the issuer's resources and obligations; a summary quote cannot establish either one on its own.",
            "Mã giao dịch hoặc tên thương hiệu chỉ giúp tìm nhanh, chưa đủ để xác định chứng khoán. Ghi pháp nhân phát hành, loại cổ phần hoặc mã của đợt phát hành, nơi giao dịch nếu có và đồng tiền. Kiểm tra bên có nghĩa vụ là công ty mẹ hay công ty con, và có bên nào bảo lãnh không. Muốn xác nhận quyền của người nắm giữ, hãy đọc điều khoản chào bán, điều lệ hoặc hợp đồng trái phiếu. Báo cáo tài chính và thuyết minh cho biết nguồn lực và nghĩa vụ của doanh nghiệp; một dòng báo giá không thay được các nguồn ấy.",
          ),
        ],
        [
          p(
            "The fiscal period and publication date answer different questions",
            "Ngày kết thúc kỳ khác ngày thị trường biết số liệu",
          ),
          p(
            "A period-end date tells you what period an amount describes. A filing or release date tells you when that document became available. In an as-of analysis, use only information available by the stated decision time. A later document may be useful to check what ultimately happened, but it does not belong in the earlier input set. Keep a short evidence log for each important fact: source, exact location, relevant period, availability date, and whether the item is reported or estimated.",
            "Ngày kết thúc kỳ cho biết số liệu mô tả kỳ nào. Ngày nộp hoặc công bố cho biết tài liệu xuất hiện khi nào. Khi phân tích tại một thời điểm, chỉ dùng thông tin đã công bố tính đến lúc ra quyết định. Tài liệu ra sau có thể dùng để kiểm tra kết quả về sau, nhưng không được đưa ngược vào dữ liệu của lần phân tích trước. Với mỗi dữ kiện quan trọng, ghi nguồn, vị trí tra cứu, kỳ liên quan, ngày công bố và phân biệt số liệu báo cáo với số ước tính.",
          ),
        ],
      ],
    },
  ],
  review: [
    [
      p(
        "Why can two common share classes have different control value but identical dividend rights?",
        "Vì sao hai loại cổ phần phổ thông có thể có quyền kiểm soát khác nhau dù quyền cổ tức giống nhau?",
      ),
      p(
        "The vote and the distribution are separate rights. One class might have more votes per share even though both receive the same amount per share when a dividend is declared.",
        "Biểu quyết và nhận cổ tức là hai quyền riêng. Một loại có thể có nhiều phiếu hơn trên mỗi cổ phần dù khi chia cổ tức, hai loại nhận cùng số tiền trên mỗi cổ phần.",
      ),
    ],
    [
      p(
        "Why does an unpaid cumulative preferred dividend not automatically give a creditor's rights?",
        "Vì sao cổ tức ưu đãi tích lũy chưa trả không tự làm cổ đông có quyền như chủ nợ?",
      ),
      p(
        "Cumulative preference governs how skipped dividends affect later distributions. It does not by itself change the investor's rank from equity to debt. Verify the documents for any additional remedy.",
        "Điều khoản tích lũy quy định cổ tức đã bỏ qua ảnh hưởng thế nào đến các lần phân phối sau. Điều khoản này không tự đổi cổ phần thành khoản nợ. Cần đọc văn bản để biết có quyền xử lý nào khác không.",
      ),
    ],
    [
      p(
        "Can a collateralized lender still suffer a loss?",
        "Bên cho vay có tài sản bảo đảm vẫn có thể bị lỗ không?",
      ),
      p(
        "Yes. Sale proceeds after costs and claims with priority over that collateral can be less than the balance owed. The protection may improve expected recovery without guaranteeing full payment.",
        "Có. Số tiền bán tài sản sau chi phí và quyền của bên được ưu tiên hơn có thể thấp hơn dư nợ. Tài sản bảo đảm có thể giúp thu hồi nhiều hơn nhưng không bảo đảm thu đủ.",
      ),
    ],
    [
      p(
        "Why might buying a large quantity cost more than the displayed best ask?",
        "Vì sao mua khối lượng lớn có thể tốn hơn mức giá bán tốt nhất đang hiển thị?",
      ),
      p(
        "There may not be enough shares offered at the best ask. A market order can consume those offers and execute the rest at higher prices; a limit order may leave shares unfilled.",
        "Khối lượng chào ở mức giá bán tốt nhất có thể không đủ. Lệnh thị trường có thể khớp hết phần đó rồi mua phần còn lại ở các mức giá cao hơn; lệnh giới hạn có thể không khớp hết.",
      ),
    ],
    [
      p(
        "Which report can you use to justify a decision on 15 March: one published on 10 March or an audited update published on 20 March?",
        "Để giải thích quyết định ngày 15 tháng 3, dùng báo cáo công bố ngày 10 hay bản đã kiểm toán công bố ngày 20 tháng 3?",
      ),
      p(
        "Use the March 10 report for information that was actually available then. Put the later update in a separate hindsight check, even if it describes the same reporting period.",
        "Dùng báo cáo ngày 10 cho phần thông tin đã có tại thời điểm đó. Tách bản cập nhật ngày 20 sang phần đối chiếu về sau, dù hai tài liệu mô tả cùng một kỳ.",
      ),
    ],
    [
      p(
        "Does the company normally receive proceeds when one investor sells already issued shares to another?",
        "Doanh nghiệp có thường nhận được tiền khi một nhà đầu tư bán cổ phần đang lưu hành cho người khác không?",
      ),
      p(
        "No. That is a secondary trade; the money goes to the seller. A sale of new shares by the company is the transaction that raises equity funds for the business.",
        "Không. Đó là giao dịch thứ cấp, tiền về người bán. Khi doanh nghiệp bán cổ phần mới phát hành thì doanh nghiệp mới huy động được vốn cổ phần.",
      ),
    ],
    [
      p(
        "Does a depository receipt quoted in VND remove exchange-rate exposure on its underlying foreign shares?",
        "Chứng chỉ lưu ký được báo giá bằng đồng Việt Nam có loại bỏ ảnh hưởng tỷ giá của cổ phiếu nước ngoài bên dưới không?",
      ),
      p(
        "No. The quote currency affects how price is displayed and traded. The receipt still represents foreign shares, whose value must be translated. Check the shares per receipt and any fees before comparing prices.",
        "Không. Đồng tiền báo giá chỉ thay đổi cách niêm yết và thanh toán. Chứng chỉ vẫn đại diện cho cổ phiếu nước ngoài, nên phải quy đổi giá trị của cổ phiếu đó. Trước khi so giá, kiểm tra số cổ phiếu trên mỗi chứng chỉ và các loại phí.",
      ),
    ],
  ],
  reviewLinks: [source.problems],
  practiceSource: p(
    "In Wiley's public preview, try Chapter 1 problems 1, 3 and 4 on common and preferred rights. For private and cross-border equity, use the original checks above; the other publisher problems require some topics beyond this unit.",
    "Trong bản đọc thử của Wiley, làm câu 1, 3 và 4 về quyền của cổ đông phổ thông và cổ đông ưu đãi. Với cổ phần giao dịch riêng và đầu tư qua biên giới, dùng các câu tự kiểm ở trên vì các câu còn lại trong sách có phần kiến thức nằm ngoài bài này.",
  ),
};

const { texts, review } = lessonRows(section);
const introduction = (lang: Locale) =>
  [
    textbookMap(section, lang),
    readingSection(
      p("Learning outcomes", "Kết quả cần đạt"),
      p(
        "- Distinguish common, preferred and debt claims, including rights that vary by issue.\n- Build and check a simplified liquidation distribution.\n- Separate execution risk from issuer risk and record evidence available on a stated date.",
        "- Phân biệt quyền của cổ đông phổ thông, cổ đông ưu đãi và chủ nợ; nhận ra quyền nào cần kiểm tra riêng theo điều khoản.\n- Lập và kiểm tra bảng phân chia tiền khi thanh lý trong mô hình đơn giản.\n- Phân biệt rủi ro khớp lệnh với rủi ro của bên phát hành; ghi lại nguồn đã có tại ngày phân tích.",
      )[lang],
      lang,
    ),
  ].join("\n\n");

export const securitiesClaims = {
  id: securityClaimsId,
  title: title[0],
  titleVi: title[1],
  lessons: [
    {
      key: section.introKey,
      title: title[0],
      titleVi: title[1],
      content: introduction(0),
      contentVi: introduction(1),
      estimatedMinutes: 8,
      type: "LESSON_INTRODUCTION" as const,
    },
    ...texts.map(({ after: _, ...lesson }) => ({
      ...lesson,
      type: "LESSON_TEXT" as const,
    })),
    {
      key: "liquidation-workshop",
      title: "Workshop: Trace who is paid first in a liquidation",
      titleVi: "Thực hành: Xác định bên nào được trả trước khi thanh lý",
      content: claimsWorkshop(0),
      contentVi: claimsWorkshop(1),
      estimatedMinutes: 30,
      type: "LESSON_WORKSHOP" as const,
    },
    { ...review, type: "LESSON_EXPLORATION" as const },
  ],
};
