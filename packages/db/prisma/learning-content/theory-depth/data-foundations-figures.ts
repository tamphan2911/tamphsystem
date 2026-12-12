import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

export const dataFoundationsFigures = {
  "data-foundations-confusion": {
    kind: "matrix",
    inline: true,
    target: { id: "basic-data-analysis-classification-check-textbook-introduction-v1" },
    title: p("Read different rates from the same counts", "Đọc các tỷ lệ khác nhau từ cùng một bảng đếm"),
    caption: p("There are 30 actual positives and 40 flags. Recall is 20/30, precision is 20/40 and accuracy is (20 + 50)/100. Each fraction answers a different question.", "Có 30 ca dương thật và 40 cảnh báo. Độ bao phủ là 20/30, độ chính xác dương là 20/40 và tỷ lệ đúng chung là (20 + 50)/100. Mỗi phân số trả lời một câu hỏi khác."),
    corner: p("Observed outcome", "Kết quả quan sát"),
    columns: [p("Flagged", "Có cảnh báo"), p("Not flagged", "Không cảnh báo")],
    rows: [
      { label: p("Positive", "Dương"), cells: [value("20"), value("10")] },
      { label: p("Negative", "Âm"), cells: [value("20"), value("50")] },
    ],
  },
  "data-foundations-residual": {
    kind: "plots",
    inline: true,
    target: { id: "basic-data-analysis-regression-textbook-introduction-v1" },
    title: p("A residual is measured vertically", "Đo phần dư theo phương dọc"),
    caption: p("At x = 3 the illustrative line predicts 5, while the observed response is 7. The vertical gap is +2 response units. The line is supplied for illustration and was not fitted to these points.", "Tại x = 3, đường minh họa dự đoán 5, còn giá trị quan sát là 7. Khoảng cách theo phương dọc là +2 đơn vị của biến kết quả. Đường thẳng được cho để minh họa, không ước lượng từ các điểm này."),
    panels: [
      panel([p("Predictor (units)", "Biến đầu vào (đơn vị)"), p("Response (units)", "Biến kết quả (đơn vị)")], {
        lines: [{ points: [[1, 3], [5, 7]], tone: 0 }, { points: [[3, 5], [3, 7]], tone: 1, dashed: true }],
        points: [{ at: [1, 3], tone: 1 }, { at: [3, 7], tone: 1 }, { at: [5, 6], tone: 1 }],
      }, { xDomain: [0, 6], yDomain: [0, 9], legend: [p("Illustrative line", "Đường minh họa"), p("Observations and residual", "Quan sát và phần dư")] }),
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
