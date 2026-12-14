import { node, panel, type ReadingFigure } from "../lesson-figures/model";
import { p } from "./sources";

const ratios = [
  { label: p("Singapore", "Singapore"), rate: 13.4 },
  { label: p("Thailand", "Thái Lan"), rate: 17.1 },
  { label: p("Vietnam", "Việt Nam"), rate: 17.2 },
  { label: p("Korea", "Hàn Quốc"), rate: 25.3 },
];

export const taxDepthFigures = {
  "tax-asia-revenue-comparison": {
    kind: "plots",
    title: p(
      "Tax revenue as a share of GDP, 2024",
      "Thu thuế trên GDP, năm 2024",
    ),
    caption: p(
      "OECD Revenue Statistics in Asia and the Pacific 2026, Table 3.1. These are aggregate revenue measures, not statutory or individual rates. Reporting of social contributions is partial for Vietnam.",
      "Nguồn: OECD Revenue Statistics in Asia and the Pacific 2026, Bảng 3.1. Đây là tỷ lệ thu tổng hợp, không phải thuế suất luật định hay của từng người. Số liệu đóng góp an sinh tại Việt Nam chưa đầy đủ.",
    ),
    target: {
      id: "taxation-in-vietnam-foundations-compare-tax-systems-and-read-laws",
    },
    inline: true,
    panels: [
      panel(
        [
          p("Economy", "Nền kinh tế"),
          p("Share of GDP (%)", "Tỷ lệ trên GDP (%)"),
        ],
        {
          rects: ratios.map(({ rate }, i) => [
            i - 0.28,
            i + 0.28,
            0,
            rate,
            i === 2 ? 1 : 0,
          ]),
        },
        {
          xDomain: [-0.55, 3.55],
          yDomain: [0, 30],
          xTicks: ratios.map(({ label }, i) => [i, label]),
        },
      ),
    ],
  },
  "tax-vat-export-claim": {
    kind: "flow",
    title: p(
      "Three distinct decisions in an export VAT claim",
      "Ba bước cần xét riêng khi hoàn GTGT xuất khẩu",
    ),
    caption: p(
      "If the refund test fails, that alone does not reverse the original output classification or invalidate eligible input credit.",
      "Không đủ điều kiện hoàn không tự làm đổi cách xác định thuế đầu ra hay làm mất số đầu vào đủ điều kiện.",
    ),
    target: {
      id: "taxation-in-vietnam-vat-vat-export-claims-and-carryforward",
    },
    inline: true,
    steps: [
      node(
        p("Output classification", "Xác định thuế đầu ra"),
        p(
          "Check the supply, destination and evidence for 0%.",
          "Xét giao dịch, nơi tiêu dùng và chứng từ để áp 0%.",
        ),
      ),
      node(
        p("Eligible input", "Đầu vào đủ điều kiện"),
        p(
          "Attribute qualifying inputs and offset domestic VAT where required.",
          "Tập hợp đầu vào đủ điều kiện và bù trừ thuế nội địa khi phải bù trừ.",
        ),
      ),
      node(
        p("Disposition", "Xử lý số dư"),
        p(
          "Test the export refund threshold and cap; track remaining credit.",
          "Xét ngưỡng và trần hoàn xuất khẩu; theo dõi số khấu trừ còn lại.",
        ),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
