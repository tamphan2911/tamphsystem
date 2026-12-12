import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

export const securitiesFigures = {
  "depth-securities-waterfall": {
    kind: "matrix", inline: true,
    target: {id: "securities-analysis-claims-introduction"},
    title: p("The residual changes when the recovery pool falls", "Phần còn lại thay đổi khi quỹ thu hồi giảm"),
    caption: p("Illustrative contract only: senior debt claims 60 and preferred equity has preference up to 20. Common equity absorbs the initial reduction. The contract and applicable law determine the actual order.", "Chỉ là hợp đồng minh họa: nợ ưu tiên đòi 60, cổ phần ưu đãi được ưu tiên tối đa 20. Cổ phần phổ thông chịu phần giảm đầu tiên. Hợp đồng và luật áp dụng mới xác định thứ tự thực tế."),
    corner: p("Priority order", "Thứ tự ưu tiên"),
    columns: [p("Available: 90", "Có thể chi: 90"), p("Available: 65", "Có thể chi: 65")],
    rows: [
      {label: p("Senior debt", "Nợ ưu tiên"), cells: [value("60"), value("60")]},
      {label: p("Preferred equity", "Cổ phần ưu đãi"), cells: [value("20"), value("5")]},
      {label: p("Common equity", "Cổ phần phổ thông"), cells: [value("10"), value("0")], tone: "result"},
    ],
  },
  "depth-securities-gordon": {
    kind: "plots", inline: true,
    target: {id: "securities-analysis-dividends-textbook-gordon-growth-v1"},
    title: p("The model grows more sensitive near r = g", "Mô hình nhạy hơn khi g tiến sát r"),
    caption: p("Hold next year's dividend at 6 and the cost of equity at 11%. Raising growth from 3% to 5% raises the model value from 75 to 100. Near 11%, the model no longer gives a defensible estimate under these inputs.", "Giữ cổ tức năm sau là 6 và chi phí vốn chủ 11%. Tăng tốc độ dài hạn từ 3% lên 5% làm giá trị mô hình tăng từ 75 lên 100. Khi tiến gần 11%, kết quả theo các đầu vào này không còn đáng tin cậy."),
    panels: [panel(
      [p("Perpetual growth (%)", "Tăng trưởng dài hạn (%)"), p("Model value per share", "Giá trị mô hình trên mỗi cổ phần")],
      {lines: [{points: Array.from({length: 19}, (_, i) => [i / 2, 6 / (0.11 - i / 200)] as const), tone: 0}],
       points: [{at: [3, 75], tone: 1}, {at: [5, 100], tone: 1}]},
      {xDomain: [0, 10], yDomain: [0, 320], xTicks: [0, 3, 5, 7, 9].map(x => [x, value(String(x))])},
    )],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
