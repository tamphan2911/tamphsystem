import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

export const derivativesFigures = {
  "depth-derivatives-call-profit": {
    kind: "plots", inline: true,
    target: {id: "derivatives-analysis-option-rights-introduction"},
    title: p("Positive payoff does not necessarily mean a profit", "Khoản thu dương chưa chắc có lãi"),
    caption: p("For a long call with strike 100 and premium 8, payoff becomes positive above 100 but simple profit becomes positive only above 108. The example ignores premium financing and trading costs.", "Quyền chọn mua có giá thực hiện 100 và phí 8 cho khoản thu dương khi giá cuối vượt 100, nhưng lợi nhuận giản lược chỉ dương trên 108. Ví dụ bỏ qua tài trợ phí và chi phí giao dịch."),
    panels: [panel(
      [p("Underlying price at expiry", "Giá cơ sở khi đáo hạn"), p("Payoff or profit per unit", "Khoản thu hoặc lợi nhuận mỗi đơn vị")],
      {
        lines: [
          {points: [[80, 0], [100, 0], [125, 25]], tone: 0},
          {points: [[80, -8], [100, -8], [125, 17]], tone: 1, dashed: true},
        ],
        points: [{at: [108, 0], tone: 1}],
      },
      {xDomain: [80, 125], yDomain: [-10, 25], xTicks: [80, 90, 100, 108, 125].map(x => [x, value(String(x))]), legend: [p("Payoff", "Khoản thu"), p("Profit after premium", "Lợi nhuận sau phí")]},
    )],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
