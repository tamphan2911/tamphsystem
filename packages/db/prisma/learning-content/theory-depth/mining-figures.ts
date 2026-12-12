import { p, value, type ReadingFigure } from "../lesson-figures/model";

export const miningFigures = {
  "depth-mining-capacity": {
    kind: "matrix", inline: true,
    target: {id: "data-mining-evaluation-evaluation-brief"},
    title: p("A threshold can improve recall and still exceed capacity", "Ngưỡng có thể tăng recall nhưng vượt sức xử lý"),
    caption: p("Illustrative cohort with five actual positive cases. The team can review at most four. A lower threshold catches one more case but adds another false alarm, so it is not feasible without a second selection rule.", "Đoàn hệ minh họa có năm trường hợp dương thực tế. Nhóm chỉ kiểm tra được tối đa bốn. Ngưỡng thấp hơn bắt thêm một trường hợp đúng nhưng cũng thêm một cảnh báo sai, nên không khả thi nếu thiếu quy tắc chọn tiếp."),
    corner: p("Outcome", "Kết quả"),
    columns: [p("Higher threshold", "Ngưỡng cao hơn"), p("Lower threshold", "Ngưỡng thấp hơn")],
    rows: [
      {label: p("True positives", "Dương đúng"), cells: [value("3"), value("4")]},
      {label: p("False positives", "Dương sai"), cells: [value("1"), value("2")]},
      {label: p("Review slots required", "Số lượt cần kiểm tra"), cells: [value("4"), value("6")], tone: "result"},
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
