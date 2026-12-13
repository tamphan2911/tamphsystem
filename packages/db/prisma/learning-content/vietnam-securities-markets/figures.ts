import {
  node,
  p,
  panel,
  value,
  type ReadingFigure,
} from "../lesson-figures/model";
import { marketModuleId } from "./model";

const target = (id: string) => ({ id: marketModuleId(id) });
export const vietnamMarketFigures = {
  "vn-market-history": {
    kind: "flow",
    inline: true,
    target: target("foundations-history"),
    title: p(
      "Selected Vietnam market milestones",
      "Một số mốc của thị trường Việt Nam",
    ),
    caption: p(
      "Arrows indicate chronological order, not proof that each event caused the next.",
      "Mũi tên chỉ thứ tự thời gian, không hàm ý mốc trước gây ra mốc sau.",
    ),
    steps: [
      node(
        p("2000 / 2005", "2000 / 2005"),
        p(
          "First organized equity trading; Hanoi trading centre opens.",
          "Phiên cổ phiếu đầu tiên; khai trương Trung tâm GDCK Hà Nội.",
        ),
      ),
      node(
        p("2009 / 2017", "2009 / 2017"),
        p(
          "UPCoM opens; listed derivatives launch.",
          "Mở UPCoM; khai trương thị trường phái sinh.",
        ),
      ),
      node(
        p("2021 / 2025", "2021 / 2025"),
        p(
          "VNX structure enters operation; KRX goes live.",
          "VNX hoạt động theo mô hình mới; KRX vận hành.",
        ),
      ),
    ],
  },
  "vn-market-institutions": {
    kind: "matrix",
    inline: true,
    target: target("exchanges-vietnam-institutions"),
    title: p(
      "The institutions do different jobs",
      "Các tổ chức đảm nhiệm những việc khác nhau",
    ),
    caption: p(
      "An institution may cooperate with others without replacing their legal or operational role.",
      "Phối hợp không có nghĩa thay thế chức năng pháp lý hay nghiệp vụ của nhau.",
    ),
    corner: p("Institution", "Tổ chức"),
    columns: [
      p("Core responsibility", "Vai trò chính"),
      p("Typical question", "Câu hỏi phù hợp"),
    ],
    rows: [
      {
        label: p("SSC", "UBCKNN"),
        cells: [
          p("Supervision", "Giám sát"),
          p("Which regulation applies?", "Quy định nào áp dụng?"),
        ],
      },
      {
        label: p("VNX / HOSE / HNX", "VNX / HOSE / HNX"),
        cells: [
          p("Exchange organization and operations", "Tổ chức và vận hành sở"),
          p(
            "Is this security tradable today?",
            "Hôm nay mã có được giao dịch không?",
          ),
        ],
      },
      {
        label: p("VSDC", "VSDC"),
        cells: [
          p(
            "Depository, clearing and settlement",
            "Lưu ký, bù trừ và thanh toán",
          ),
          p(
            "What is the announced record date?",
            "Ngày đăng ký cuối cùng là ngày nào?",
          ),
        ],
      },
    ],
  },
  "vn-market-size-metrics": {
    kind: "matrix",
    inline: true,
    target: target("scale-liquidity"),
    title: p(
      "Read the time basis before the number",
      "Xem kỳ đo trước khi đọc con số",
    ),
    caption: p(
      "Use the OECD PDF for the scope of each market metric.",
      "Dùng bản PDF OECD để kiểm tra phạm vi từng chỉ tiêu.",
    ),
    corner: p("Measure", "Chỉ tiêu"),
    columns: [
      p("Unit and timing", "Đơn vị và thời điểm"),
      p("Does not measure", "Không đo"),
    ],
    rows: [
      {
        label: p("Capitalization", "Vốn hóa"),
        cells: [
          p("VND at a date", "Đồng tại một ngày"),
          p("Cash raised", "Tiền huy động"),
        ],
      },
      {
        label: p("Trading value", "Giá trị giao dịch"),
        cells: [
          p("VND per stated period", "Đồng trong kỳ xác định"),
          p("Outstanding equity value", "Giá trị vốn đang lưu hành"),
        ],
      },
      {
        label: p("Index level", "Mức chỉ số"),
        cells: [
          p("Points at a date", "Điểm tại một ngày"),
          p("Number of shares traded", "Số cổ phiếu đã giao dịch"),
        ],
      },
    ],
  },
  "vn-market-settlement": {
    kind: "flow",
    inline: true,
    target: target("trading-post-trade"),
    title: p(
      "From a matched stock order to settlement",
      "Từ lệnh cổ phiếu đã khớp đến thanh toán",
    ),
    caption: p(
      "Illustrative ordinary stock trade using VSDC’s T+2 convention. Product rules and eligible business dates determine the actual schedule.",
      "Minh họa giao dịch cổ phiếu thường theo chu kỳ T+2 của VSDC. Quy định sản phẩm và lịch ngày làm việc quyết định ngày thực tế.",
    ),
    steps: [
      node(
        p("T: order matches", "T: khớp lệnh"),
        p("Price and quantity are confirmed.", "Xác nhận giá và khối lượng."),
      ),
      node(
        p("Clearing", "Bù trừ"),
        p(
          "Establish cash and security obligations.",
          "Xác định nghĩa vụ về tiền và chứng khoán.",
        ),
      ),
      node(
        p("T+2: settlement", "T+2: thanh toán"),
        p(
          "Deliver securities against cash.",
          "Giao chứng khoán đồng thời với chuyển tiền.",
        ),
      ),
    ],
  },
  "vn-market-order-depth": {
    kind: "plots",
    inline: true,
    target: target("trading-priority"),
    title: p(
      "Read available sell quantity at each price",
      "Đọc lượng chờ bán ở từng mức giá",
    ),
    caption: p(
      "Illustrative order book: 300 shares available at VND 24,900 and 100 more at VND 25,100. With a buy limit of VND 25,000, only the first level is eligible. Time priority still determines the order of allocation at VND 24,900.",
      "Sổ lệnh minh họa: 300 cổ phiếu chờ bán tại 24.900 đồng và 100 tại 25.100 đồng. Lệnh mua giới hạn 25.000 đồng chỉ khớp được mức đầu. Tại 24.900 đồng, ưu tiên thời gian vẫn quyết định lệnh nào được khớp trước.",
    ),
    panels: [
      panel(
        [
          p("Ask price (VND)", "Giá chào bán (đồng)"),
          p("Shares offered", "Cổ phiếu chào bán"),
        ],
        {
          rects: [
            [24870, 24930, 0, 300, 0],
            [25070, 25130, 0, 100, 1],
          ],
          lines: [
            {
              points: [
                [25000, 0],
                [25000, 330],
              ],
              tone: 2,
              dashed: true,
            },
          ],
        },
        {
          xDomain: [24825, 25175],
          yDomain: [0, 350],
          xTicks: [
            [24900, value("24900")],
            [25000, value("25000")],
            [25100, value("25100")],
          ],
          legend: [
            p("Eligible", "Có thể khớp"),
            p("Outside limit", "Vượt giá giới hạn"),
            p("Buy limit", "Giá mua giới hạn"),
          ],
        },
      ),
    ],
  },
  "vn-market-product-map": {
    kind: "matrix",
    inline: true,
    target: target("products-funds-and-futures"),
    title: p(
      "Products give different rights and obligations",
      "Quyền và nghĩa vụ khác nhau theo sản phẩm",
    ),
    caption: p(
      "For bonds, see market structure in the OECD excerpt. For futures, use the dated HNX product specification.",
      "Với trái phiếu, xem cấu trúc thị trường trong trích đoạn OECD. Với hợp đồng tương lai, xem đặc tả HNX đúng thời điểm.",
    ),
    corner: p("Product", "Sản phẩm"),
    columns: [
      p("What you hold", "Bạn nắm gì"),
      p("Main evidence", "Bằng chứng chính"),
    ],
    rows: [
      {
        label: p("ETF", "ETF"),
        cells: [
          p("Fund unit", "Chứng chỉ quỹ"),
          p("Fund documents and NAV", "Hồ sơ quỹ và NAV"),
        ],
      },
      {
        label: p("Corporate bond", "Trái phiếu doanh nghiệp"),
        cells: [
          p("Debt claim", "Quyền đòi nợ"),
          p("Issue terms and notices", "Điều khoản và thông báo"),
        ],
      },
      {
        label: p("Index future", "Hợp đồng tương lai chỉ số"),
        cells: [
          p("Contract obligation", "Nghĩa vụ theo hợp đồng"),
          p("Product and clearing rules", "Quy định sản phẩm và bù trừ"),
        ],
      },
    ],
  },
} satisfies Record<string, ReadingFigure>;
