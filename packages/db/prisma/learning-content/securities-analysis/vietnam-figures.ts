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
  "securities-claim-map": flow(
    securityClaimsId + "-instruments-and-boundary",
    p("What has the buyer acquired?", "Người mua có quyền gì?"),
    p(
      "Start with the documents: similar names do not create identical rights.",
      "Bắt đầu từ văn bản: tên gọi gần giống nhau không tạo ra quyền giống nhau.",
    ),
    [
      node(
        p("Stock", "Cổ phiếu"),
        p(
          "Ownership and a residual claim",
          "Quyền sở hữu và hưởng phần còn lại",
        ),
      ),
      node(
        p("Bond", "Trái phiếu"),
        p("Contractual debt claim", "Quyền đòi nợ theo điều khoản"),
      ),
      node(
        p("Derivative", "Phái sinh"),
        p("Exposure through a contract", "Quyền và nghĩa vụ theo hợp đồng"),
      ),
    ],
  ),
  "securities-stock-methods": flow(
    securityIssuerId + "-fundamental-and-technical",
    p("Evidence, method and conclusion", "Bằng chứng, phương pháp và kết luận"),
    p(
      "Don't treat agreement between a valuation model and a price indicator as independent proof.",
      "Đừng coi định giá và chỉ báo giá cùng hướng là hai bằng chứng độc lập chứng minh kết luận.",
    ),
    [
      node(
        p("Fundamental", "Cơ bản"),
        p(
          "Disclosure → cash-flow assumptions → value range",
          "Công bố → giả định dòng tiền → khoảng giá trị",
        ),
      ),
      node(
        p("Technical", "Kỹ thuật"),
        p(
          "Trading records → repeatable rules → description",
          "Dữ liệu giao dịch → quy tắc rõ ràng → mô tả giá",
        ),
      ),
      node(
        p("Reconcile", "Đối chiếu"),
        p(
          "State the date, risk and what would change each conclusion.",
          "Ghi ngày, rủi ro và yếu tố có thể làm đổi từng kết luận.",
        ),
      ),
    ],
  ),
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
