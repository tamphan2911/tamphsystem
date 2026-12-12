import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

export const investmentFigures = {
  "depth-investment-diversification": {
    kind: "plots", inline: true,
    target: {id: "financial-investment-diversification-introduction"},
    title: p("Correlation changes risk even when weights stay fixed", "Tương quan làm rủi ro đổi dù tỷ trọng giữ nguyên"),
    caption: p("Two equally weighted assets each have 10% volatility. Portfolio volatility is √(50 + 50ρ) in percent. It is about 7.07% at zero correlation and 10% at correlation +1.", "Hai tài sản tỷ trọng bằng nhau đều biến động 10%. Độ lệch chuẩn danh mục là √(50 + 50ρ), tính theo phần trăm. Khi tương quan bằng 0, kết quả khoảng 7,07%; khi tương quan bằng +1, kết quả là 10%."),
    panels: [panel(
      [p("Return correlation (ρ)", "Tương quan lợi suất (ρ)"), p("Portfolio volatility (%)", "Độ lệch chuẩn danh mục (%)")],
      {lines: [{points: Array.from({length: 41}, (_, i) => [i / 20 - 1, Math.sqrt(2.5 * i)] as const), tone: 0}],
       points: [{at: [0, Math.sqrt(50)], tone: 1}, {at: [1, 10], tone: 1}]},
      {xDomain: [-1, 1], yDomain: [0, 11], xTicks: [-1, 0, 1].map(x => [x, value(String(x))])},
    )],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
