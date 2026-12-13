import { node, p, panel, type ReadingFigure } from "../lesson-figures/model";
import {
  allocationEffects,
  average,
  classroomWeights,
  covariance,
  fptDrift,
  investmentMarket,
  investmentReturnSeries,
  investmentSymbols,
  marketGrowth,
  observedCorrelation,
  vietnamMix,
} from "./vietnam-models";

const target = (suffix: string) => ({ id: "financial-investment-" + suffix });
const percent = p("Return (%)", "Tỷ suất (%)");
const dates = [0, 28, 58, 89].map((i) => {
  const date = investmentMarket[i]![0];
  return [i, p(date.slice(5), date.slice(8) + "/" + date.slice(5, 7))] as const;
});
const [stock, , , market] = investmentReturnSeries;
const beta = covariance(stock!, market!) / covariance(market!, market!);
const intercept = average(stock!) - beta * average(market!);
const curve = (rho: number, tone: number) => ({
  tone,
  dashed: tone !== 0,
  points: Array.from({ length: 101 }, (_, i) => {
    const result = vietnamMix(i / 100, rho);
    return [result.sd, result.mean] as const;
  }),
});

export const remasteredInvestmentFigures = {
  "investment-mandate-flow": {
    kind: "flow",
    inline: true,
    target: target("policy-textbook-mandate-v1"),
    title: p("From mandate to implementation", "Từ nhiệm vụ đến thực thi"),
    caption: p(
      "The constraint screen comes before choosing the portfolio, not after.",
      "Lọc các phương án không khả thi trước khi chọn danh mục.",
    ),
    steps: [
      node(
        p("Specify the objective", "Chốt mục tiêu"),
        p(
          "Define the outcome, horizon and currency.",
          "Nêu kết quả cần đạt, kỳ hạn và đồng tiền.",
        ),
      ),
      node(
        p("Screen constraints", "Kiểm tra ràng buộc"),
        p(
          "Check liquidity, eligibility and concentration.",
          "Kiểm tra thanh khoản, phạm vi đầu tư và tập trung.",
        ),
      ),
      node(
        p("Choose and monitor", "Chọn và theo dõi"),
        p(
          "Record the policy benchmark and who acts.",
          "Ghi chuẩn chính sách và người có quyền xử lý.",
        ),
      ),
    ],
  },
  "investment-actual-wealth": {
    kind: "plots",
    inline: true,
    target: target("returns-and-allocation-return-workshop"),
    title: p(
      "Same starting value, different paths",
      "Cùng điểm xuất phát, khác đường đi",
    ),
    caption: p(
      "Each series starts at 100. The stocks use provider-adjusted closes, while VN-Index measures price only. Direct attribution versus the index would need comparable income treatment.",
      "Mỗi chuỗi bắt đầu ở 100. Ba mã dùng giá điều chỉnh của nguồn dữ liệu, còn VN-Index chỉ phản ánh giá. Muốn phân tích chênh lệch so chỉ số phải xử lý thu nhập đầu tư nhất quán.",
    ),
    panels: [
      panel(
        [
          p("2025 trading dates", "Ngày giao dịch năm 2025"),
          p("Indexed wealth (100 at start)", "Giá trị quy đổi (đầu kỳ = 100)"),
        ],
        {
          lines: investmentSymbols.map((_, j) => ({
            tone: j,
            dashed: j === 3,
            points: marketGrowth.map((row, i) => [i, row[j]! * 100] as const),
          })),
        },
        { xTicks: dates, legend: investmentSymbols.map((s) => p(s, s)) },
        undefined,
        "time-series",
      ),
    ],
  },
  "investment-correlation-frontier": {
    kind: "plots",
    inline: true,
    target: target("diversification-textbook-efficient-frontier-v1"),
    title: p(
      "Two-asset feasible sets: changing only correlation",
      "Tập danh mục hai mã khi chỉ đổi tương quan",
    ),
    caption: p(
      "For each curve the leftmost point is the minimum-variance mix. The efficient frontier starts there and continues toward higher sample mean returns. The high-correlation line is a scenario, not a second observed sample.",
      "Điểm ngoài cùng bên trái của mỗi đường có phương sai thấp nhất. Đường biên hiệu quả bắt đầu từ đó và đi về phía tỷ suất trung bình cao hơn. Đường tương quan cao là kịch bản, không phải một mẫu quan sát khác.",
    ),
    panels: [
      panel(
        [
          p("Sample daily volatility (%)", "Biến động ngày trong mẫu (%)"),
          p("Sample daily mean (%)", "Tỷ suất ngày bình quân trong mẫu (%)"),
        ],
        { lines: [curve(observedCorrelation, 0), curve(0.9, 1)] },
        {
          legend: [
            p("Observed correlation ≈ 0.57", "Tương quan quan sát ≈ 0,57"),
            p("Scenario correlation 0.90", "Kịch bản tương quan 0,90"),
          ],
        },
      ),
    ],
  },
  "investment-market-regression": {
    kind: "plots",
    inline: true,
    target: target("factor-exposures-beta-workshop"),
    title: p(
      "FPT daily returns versus the VN-Index",
      "Tỷ suất ngày của FPT và VN-Index",
    ),
    caption: p(
      "Each dot is one matched trading day; the fitted line describes sample co-movement, not the CAPM security market line.",
      "Mỗi điểm là một ngày giao dịch ghép đúng; đường hồi quy mô tả đồng biến trong mẫu, không phải đường định giá chứng khoán theo CAPM.",
    ),
    panels: [
      panel(
        [
          p("VN-Index daily change (%)", "VN-Index thay đổi trong ngày (%)"),
          p("FPT daily change (%)", "FPT thay đổi trong ngày (%)"),
        ],
        {
          points: stock!.map((y, i) => ({
            at: [100 * market![i]!, y * 100] as const,
            tone: 0,
          })),
          lines: [
            {
              tone: 1,
              points: [Math.min(...market!), Math.max(...market!)].map(
                (x) => [x * 100, (intercept + beta * x) * 100] as const,
              ),
            },
          ],
        },
        {},
        undefined,
        "scatter",
      ),
    ],
  },
  "investment-bond-risk-grid": {
    kind: "matrix",
    inline: true,
    target: target("bond-and-currency-risk-textbook-key-rate-exposure-v1"),
    title: p(
      "Equal total duration does not imply equal curve risk",
      "Cùng tổng duration không có nghĩa cùng rủi ro đường cong",
    ),
    caption: p(
      "Illustrative sensitivities in years. A +100 bp bump at five years alone gives first-order losses of about 3.5% versus 1.0%.",
      "Các độ nhạy minh họa tính theo năm. Nếu chỉ nút 5 năm tăng 100 điểm cơ bản, mức lỗ xấp xỉ bậc nhất là 3,5% và 1,0%.",
    ),
    corner: p("Portfolio", "Danh mục"),
    columns: [p("5-year", "5 năm"), p("10-year", "10 năm"), p("Total", "Tổng")],
    rows: [
      {
        label: p("A", "A"),
        cells: [p("3.5", "3,5"), p("1.5", "1,5"), p("5.0", "5,0")],
      },
      {
        label: p("B", "B"),
        cells: [p("1.0", "1,0"), p("4.0", "4,0"), p("5.0", "5,0")],
      },
    ],
    highlightColumn: 2,
  },
  "investment-actual-drift": {
    kind: "plots",
    inline: true,
    target: target("rebalancing-funded-reset-workshop"),
    title: p(
      "FPT drift without trades: from a 50% starting weight",
      "Tỷ trọng FPT tự thay đổi từ mức ban đầu 50%",
    ),
    caption: p(
      "The path is buy-and-hold. The first breach of the ±3 percentage point band is an alert, not a simulated fill.",
      "Đường biểu diễn giả định không giao dịch. Lần đầu vượt biên ±3 điểm phần trăm là tín hiệu xem xét, không phải lệnh đã khớp.",
    ),
    panels: [
      panel(
        [
          p("2025 trading dates", "Ngày giao dịch năm 2025"),
          p("FPT weight (%)", "Tỷ trọng FPT (%)"),
        ],
        {
          lines: [
            { tone: 0, points: fptDrift.map((w, i) => [i, w * 100] as const) },
            ...[47, 53].map((band) => ({
              tone: 1,
              dashed: true,
              points: [
                [0, band],
                [89, band],
              ] as const,
            })),
          ],
        },
        { xTicks: dates },
        undefined,
        "time-series",
      ),
    ],
  },
  "investment-allocation-bars": {
    kind: "plots",
    inline: true,
    target: target("performance-attribution-attribution-bridge-practice"),
    title: p(
      "Attribution: effects of different starting weights",
      "Phân tích chênh lệch do tỷ trọng đầu kỳ",
    ),
    caption: p(
      "Allocation-only example: both portfolios hold the same stocks over the same period. The effects sum to the active return; selection and interaction are zero by design.",
      "Ví dụ chỉ có hiệu ứng phân bổ: hai danh mục giữ cùng các mã trong cùng kỳ. Tổng các cột bằng chênh lệch tỷ suất; lựa chọn và tương tác bằng 0 theo thiết kế.",
    ),
    panels: [
      panel(
        [
          p("Holding", "Mã"),
          p(
            "Allocation effect (percentage points)",
            "Hiệu ứng phân bổ (điểm phần trăm)",
          ),
        ],
        {
          rects: allocationEffects.map(
            (v, i) =>
              [
                i - 0.3,
                i + 0.3,
                Math.min(0, v * 100),
                Math.max(0, v * 100),
                v < 0 ? 1 : 0,
              ] as const,
          ),
        },
        {
          xTicks: classroomWeights.map(
            (_, i) =>
              [i, p(investmentSymbols[i]!, investmentSymbols[i]!)] as const,
          ),
        },
        undefined,
        "bar-chart",
      ),
    ],
  },
  "investment-review-controls": {
    kind: "flow",
    inline: true,
    target: target(
      "monitoring-governance-textbook-monitoring-and-escalation-v1",
    ),
    title: p(
      "Audit a breach before changing policy",
      "Kiểm tra vi phạm trước khi đổi chính sách",
    ),
    caption: p(
      "A new fact can justify a prospective decision. It cannot change the comparison that applied in a closed period.",
      "Thông tin mới có thể làm đổi quyết định từ kỳ sau, nhưng không đổi chuẩn dùng cho kỳ đã khóa.",
    ),
    steps: [
      node(
        p("Measure", "Đo"),
        p(
          "Record exposure, timestamp and data version.",
          "Ghi mức chịu rủi ro, thời điểm và phiên bản dữ liệu.",
        ),
      ),
      node(
        p("Verify", "Kiểm chứng"),
        p(
          "Recompute and identify data or model errors.",
          "Tính lại và tìm lỗi dữ liệu hoặc mô hình.",
        ),
      ),
      node(
        p("Classify and act", "Phân loại và xử lý"),
        p(
          "Apply the rule or record an approved exception.",
          "Áp dụng quy tắc hoặc ghi ngoại lệ đã duyệt.",
        ),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
