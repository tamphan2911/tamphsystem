import { node, p, panel, type ReadingFigure } from "../lesson-figures/model";
import {
  securityBondPricingId,
  securityClaimsId,
  securityComparativesId,
  securityIssuerId,
} from "./textbook";

const flow = (
  id: string,
  title: ReadingFigure["title"],
  caption: ReadingFigure["caption"],
  steps: ReturnType<typeof node>[],
): ReadingFigure => ({
  kind: "flow",
  target: { id },
  inline: true,
  title,
  caption,
  steps,
});
const pattern = (
  label: ReadingFigure["title"],
  values: number[],
  level: number,
) =>
  panel(
    [p("Sequence", "Thứ tự quan sát"), p("Illustrative price", "Giá giả định")],
    {
      lines: [
        { points: values.map((v, i) => [i, v] as const), tone: 0 },
        {
          points: [
            [0, level],
            [6, level],
          ],
          tone: 1,
          dashed: true,
        },
      ],
    },
    {
      xDomain: [0, 6],
      yDomain: [0, 8],
      legend: [
        p("Price sequence", "Diễn biến giá"),
        p("Confirmation level", "Mức xác nhận"),
      ],
    },
    label,
    "time-series",
  );
export const securitiesVietnamFigures: Record<string, ReadingFigure> = {
  "securities-claim-map": {
    kind: "matrix",
    target: { id: securityClaimsId + "-instruments-and-boundary" },
    inline: true,
    title: p("What has the buyer acquired?", "Người mua có quyền gì?"),
    caption: p(
      "These are three kinds of claim, not stages or a priority ranking. Check the actual terms before inferring rights.",
      "Đây là ba loại quyền, không phải các bước hay thứ tự ưu tiên. Hãy đọc đúng điều khoản để xác định quyền.",
    ),
    corner: p("Instrument", "Công cụ"),
    columns: [
      p("Right or obligation", "Quyền hoặc nghĩa vụ"),
      p("Example", "Ví dụ"),
    ],
    rows: [
      {
        label: p("Stock", "Cổ phiếu"),
        cells: [
          p(
            "Ownership and a residual claim",
            "Quyền sở hữu và hưởng phần còn lại",
          ),
          p("FPT common share", "Cổ phiếu phổ thông FPT"),
        ],
      },
      {
        label: p("Bond", "Trái phiếu"),
        cells: [
          p("Contractual debt claim", "Quyền đòi nợ theo điều khoản"),
          p("Vietnamese government bond", "Trái phiếu Chính phủ Việt Nam"),
        ],
      },
      {
        label: p("Derivative", "Phái sinh"),
        cells: [
          p(
            "Contract exposure to a reference asset",
            "Quyền và nghĩa vụ theo hợp đồng gắn với tài sản cơ sở",
          ),
          p("VN30 index futures", "Hợp đồng tương lai chỉ số VN30"),
        ],
      },
    ],
  },
  "securities-stock-methods": {
    kind: "matrix",
    target: { id: securityIssuerId + "-fundamental-and-technical" },
    inline: true,
    title: p(
      "Two ways to investigate the same stock",
      "Hai cách phân tích cùng một cổ phiếu",
    ),
    caption: p(
      "The methods answer different questions. If you use both, date each conclusion and say what would change it; agreement is not independent proof.",
      "Hai phương pháp trả lời hai câu hỏi khác nhau. Nếu dùng cả hai, ghi ngày phân tích và điều kiện làm đổi từng kết luận; kết quả cùng hướng chưa đủ để chứng minh.",
    ),
    corner: p("Compare", "Tiêu chí"),
    columns: [
      p("Fundamental analysis", "Phân tích cơ bản"),
      p("Technical analysis", "Phân tích kỹ thuật"),
    ],
    rows: [
      {
        label: p("Question", "Câu hỏi"),
        cells: [
          p(
            "What value do the business and its risks justify?",
            "Hoạt động và rủi ro của doanh nghiệp hỗ trợ mức giá trị nào?",
          ),
          p(
            "What pattern does an explicit rule identify?",
            "Quy tắc đã định nhận diện đặc điểm gì trên đồ thị?",
          ),
        ],
      },
      {
        label: p("Evidence", "Bằng chứng"),
        cells: [
          p(
            "Operating drivers and issuer disclosures",
            "Yếu tố chi phối hoạt động và công bố doanh nghiệp",
          ),
          p(
            "Historical price and volume",
            "Giá và khối lượng giao dịch lịch sử",
          ),
        ],
      },
      {
        label: p("Output", "Kết quả"),
        cells: [
          p(
            "Value range under stated assumptions",
            "Khoảng giá trị theo giả định đã nêu",
          ),
          p(
            "Dated pattern or signal, with invalidation criteria",
            "Mẫu hình hoặc tín hiệu có ngày và điều kiện bác bỏ",
          ),
        ],
      },
    ],
  },
  "securities-report-flow": flow(
    securityIssuerId + "-vietnam-equity-research",
    p(
      "An equity report connects evidence to value",
      "Báo cáo cổ phiếu nối bằng chứng với định giá",
    ),
    p(
      "Top-down starts with context; bottom-up starts with the issuer. Both must connect assumptions to observable evidence.",
      "Từ trên xuống bắt đầu ở bối cảnh; từ dưới lên bắt đầu ở doanh nghiệp. Cả hai cần nối giả định với bằng chứng kiểm tra được.",
    ),
    [
      node(
        p("Market and industry", "Thị trường và ngành"),
        p(
          "Demand, rates, competition and exposure",
          "Nhu cầu, lãi suất, cạnh tranh và mức độ chịu tác động",
        ),
      ),
      node(
        p("Company and forecast", "Doanh nghiệp và dự báo"),
        p(
          "Segments, earnings, reinvestment and cash",
          "Mảng kinh doanh, lợi nhuận, tái đầu tư và tiền",
        ),
      ),
      node(
        p("Valuation and risk", "Định giá và rủi ro"),
        p(
          "Method, scenarios and thesis invalidation",
          "Mô hình, kịch bản và điều kiện bác bỏ luận điểm",
        ),
      ),
    ],
  ),
  "securities-bond-timeline-vn": flow(
    securityBondPricingId + "-vietnam-bond-market",
    p(
      "A 10-year bullet bond's cash-flow timeline",
      "Lịch dòng tiền trái phiếu 10 năm trả gốc một lần",
    ),
    p(
      "Illustrative cash flows per 100 of face value, assuming no missed payments.",
      "Dòng tiền minh họa trên mệnh giá 100, giả định trả đúng lịch.",
    ),
    [
      node(
        p("Settlement: t = 0", "Thanh toán: t = 0"),
        p(
          "The investor pays the bond price.",
          "Nhà đầu tư trả giá mua trái phiếu.",
        ),
      ),
      node(
        p("Years 1–9", "Năm 1–9"),
        p("Receive 2.83 per year.", "Mỗi năm nhận 2,83 tiền lãi."),
      ),
      node(
        p("Year 10", "Năm 10"),
        p(
          "Receive 102.83: the last coupon plus principal.",
          "Nhận 102,83: lãi kỳ cuối cộng tiền gốc.",
        ),
      ),
    ],
  ),
  "securities-pattern-comparison": {
    kind: "plots",
    inline: true,
    target: { id: securityComparativesId + "-technical-patterns" },
    title: p(
      "The level matters more than the resemblance",
      "So với mức xác nhận, không chỉ nhìn hình dạng",
    ),
    caption: p(
      "Synthetic schematics with identical early shapes: only the first closes below the reference trough.",
      "Hai sơ đồ giả lập giống nhau ở đoạn đầu: chỉ hình thứ nhất có giá đóng dưới đáy tham chiếu.",
    ),
    panels: [
      pattern(
        p("Break below the trough", "Giá đóng dưới đáy"),
        [2, 6, 7, 4, 6.8, 5.1, 3],
        4,
      ),
      pattern(
        p("No closing confirmation", "Chưa có giá đóng xác nhận"),
        [2, 6, 7, 4, 6.8, 5.1, 4.6],
        4,
      ),
    ],
  },
};
