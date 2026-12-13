import { p } from "../textbook-path/model";
import { figure, marketModuleRows, type MarketChapter } from "./model";
import { marketFoundations } from "./foundations";
import { marketEquities } from "./equities";
import { marketTrading } from "./trading";
import { vietnamMarketSources as s } from "./reference";

const products: MarketChapter = {
  key: "products",
  title: p(
    "Bonds, funds, derivatives and market boundaries",
    "Trái phiếu, quỹ, phái sinh và phạm vi thị trường",
  ),
  reading: "products",
  focus: p(
    "Compare public and privately placed bond markets. Do not infer equal disclosure, investor access, or liquidity.",
    "So thị trường trái phiếu công khai và riêng lẻ. Không suy ra hai bên giống nhau về công bố, người được tham gia hay thanh khoản.",
  ),
  objective: p(
    "Choose the right venue and source for each product; distinguish a bond coupon, fund NAV, and a futures margin payment.",
    "Chọn nơi giao dịch và nguồn đúng theo sản phẩm; phân biệt lãi trái phiếu, NAV của quỹ và tiền ký quỹ hợp đồng tương lai.",
  ),
  concepts: [
    [
      "bonds",
      p(
        "Government and corporate bond markets",
        "Thị trường trái phiếu Chính phủ và doanh nghiệp",
      ),
      p(
        "A bond promises specified payments under its terms, not a guaranteed market return. Government securities and a corporate issuer’s debts have different payment sources. A government auction can raise new funding; later trading transfers existing claims. Primary issuance value, outstanding face value, and secondary trading value therefore measure different things.",
        "Trái phiếu cam kết các khoản trả theo điều khoản, không bảo đảm tỷ suất thị trường. Trái phiếu Chính phủ và nợ doanh nghiệp có nguồn trả khác nhau. Đấu thầu phát hành có thể huy động vốn mới; giao dịch sau đó chuyển quyền đòi nợ đã tồn tại. Giá trị phát hành, mệnh giá đang lưu hành và giá trị giao dịch thứ cấp đo ba việc khác nhau.",
      ),
      p(
        "HNX operates distinct organized segments for government bonds and privately placed corporate bonds; a public corporate bond listing is not identical to registration on the private-placement system. Read the issuer, terms, eligibility, settlement and credit evidence. Coupon, yield and quoted price use different units and answer different questions. Models for bond pricing belong in [Securities Analysis](/courses/securities-analysis).",
        "HNX vận hành các phân khúc có tổ chức riêng cho trái phiếu Chính phủ và trái phiếu doanh nghiệp riêng lẻ; niêm yết trái phiếu doanh nghiệp ra công chúng khác đăng ký trên hệ thống riêng lẻ. Xem bên phát hành, điều khoản, đối tượng đầu tư, thanh toán và bằng chứng tín dụng. Lãi coupon, lợi suất và giá báo dùng đơn vị và mục đích khác nhau. Học mô hình tính giá ở [Phân tích chứng khoán](/courses/securities-analysis).",
      ),
    ],
    [
      "funds-and-futures",
      p(
        "ETF units, covered warrants and listed futures",
        "Chứng chỉ ETF, chứng quyền có bảo đảm và hợp đồng tương lai",
      ),
      p(
        "An ETF unit is a claim on a fund holding assets under its mandate; NAV per unit is net assets divided by units. A covered warrant is an issued security with contract-specific rights and settlement terms; it is not the same as a listed index futures position. Listed futures establish symmetric obligations with daily cash effects and require a margin arrangement, rather than paying the full notional at entry.",
        "Chứng chỉ ETF ghi nhận quyền đối với quỹ nắm tài sản theo điều lệ; NAV một chứng chỉ bằng tài sản ròng chia số chứng chỉ. Chứng quyền có bảo đảm do tổ chức phát hành, có quyền và điều khoản thanh toán riêng; không giống vị thế hợp đồng tương lai chỉ số. Hai phía hợp đồng tương lai có nghĩa vụ, lãi lỗ phát sinh từng ngày và cần ký quỹ, không nộp toàn bộ giá trị danh nghĩa lúc mở.",
      ),
      figure("vn-market-product-map"),
      p(
        "HNX publishes specifications for VN30 and VN100 index futures. A contract is different from the cash index it references. Contract units, expiry, settlement and position limits come from its own specification. Hedging, option models and swaps are covered separately in [Derivatives Analysis](/courses/derivatives-analysis).",
        "HNX công bố đặc tả hợp đồng tương lai chỉ số VN30 và VN100. Hợp đồng khác chỉ số cơ sở. Đơn vị, ngày đáo hạn, thanh toán và giới hạn vị thế phải lấy đúng đặc tả của mã hợp đồng. Phòng hộ, định giá quyền chọn và hoán đổi được học riêng ở [Phân tích chứng khoán phái sinh](/courses/derivatives-analysis).",
      ),
    ],
    [
      "interpret-market",
      p(
        "Build an investor’s market checklist",
        "Lập bảng kiểm trước khi tìm hiểu một sản phẩm",
      ),
      p(
        "Start by identifying the legal claim and venue. Then check the seller or issuer, access constraints, order type, settlement and disclosures. Separate the operational question of whether the trade is possible from the investment question of whether the price justifies the risk.",
        "Bắt đầu từ quyền pháp lý và nơi giao dịch. Sau đó xác minh người bán hoặc bên phát hành, điều kiện tham gia, loại lệnh, thanh toán và công bố. Tách việc giao dịch có thực hiện được không khỏi việc mức giá có đáng chấp nhận rủi ro không.",
      ),
      p(
        "Market development metrics answer different questions: market breadth concerns the range of issuers, market depth concerns available size, and accessibility concerns procedures and restrictions investors face. A larger market can still be concentrated or hard to access. A market classification is provider-specific and not a promise of returns.",
        "Các chỉ tiêu phát triển trả lời câu hỏi khác nhau: độ rộng nói về phạm vi doanh nghiệp, độ sâu nói về lượng có thể giao dịch, còn khả năng tiếp cận nói về thủ tục và hạn chế với nhà đầu tư. Thị trường lớn vẫn có thể tập trung hoặc khó tiếp cận. Xếp hạng thị trường phụ thuộc nhà cung cấp chỉ số, không phải cam kết lợi nhuận.",
      ),
    ],
  ],
  application: [
    p(
      "Compare three instruments before trading",
      "So sánh ba công cụ trước khi giao dịch",
    ),
    p(
      "Compare a listed equity ETF, a privately placed corporate bond, and a listed VN30 futures contract. You are not placing any live orders. Assume an ordinary domestic investor and do not assume eligibility to buy the bond.",
      "So sánh ETF cổ phiếu niêm yết, trái phiếu doanh nghiệp riêng lẻ và hợp đồng tương lai VN30 niêm yết. Không đặt lệnh thật. Giả sử là nhà đầu tư cá nhân trong nước thông thường; chưa giả định đủ điều kiện mua trái phiếu.",
    ),
    p(
      "Make a three-row comparison identifying the claim, a source for the rules, and the key cash or access constraint. Explain why daily futures cash is not a dividend.",
      "Lập bảng ba dòng nêu quyền, nguồn tra quy định và ràng buộc tiền hoặc tiếp cận chính. Giải thích vì sao tiền lãi lỗ hằng ngày của phái sinh không phải cổ tức.",
    ),
    p(
      "ETF: a fund unit; use issuer fund documents and exchange listing, compare traded price with NAV. Private bond: an issuer debt claim; check official issue documents, eligibility and transfer terms. VN30 future: an indexed contract; consult HNX/VSDC specifications and identify collateral plus daily settlement. Futures cash reflects marked contract P&L, not an issuer’s distribution.",
      "ETF: chứng chỉ quỹ; xem hồ sơ quỹ và niêm yết, so thị giá với NAV. Trái phiếu riêng lẻ: quyền đòi nợ; xem hồ sơ phát hành, tư cách và điều kiện chuyển nhượng. Hợp đồng VN30: nghĩa vụ theo chỉ số; tra đặc tả HNX/VSDC, tính đến ký quỹ và thanh toán hằng ngày. Tiền phái sinh là lãi lỗ khi đánh giá lại hợp đồng, không phải phân phối của doanh nghiệp.",
    ),
  ],
  sources: [
    ["HNX: futures specifications", s.futures],
    ["SSC: implementing decree", s.decree],
    ["VSDC: market post-trade service", s.vsdc],
  ],
};

export const marketChapters = [
  ...marketFoundations,
  ...marketEquities,
  ...marketTrading,
  products,
];
export const vietnamMarketUnits = marketChapters.map(marketModuleRows);
