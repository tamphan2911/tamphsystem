import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";

const target = (chapter: string, concept: string) => ({ id: `statistics-${chapter}-textbook-${concept}-v1` });
const ticks = (values: number[]) => values.map((n) => [n, value(String(n))] as const);

export const statisticsAuditFigures = {
  "stats-audit-scatter": {
    kind: "plots", target: target("summarizing-data", "scatterplots-patterns-and-units"), inline: true,
    title: p("Paired daily calls and wait times", "Số cuộc gọi và thời gian chờ theo ngày"),
    caption: p("Each dot is a day, not a single call. The upward pattern shown uses the three initial days only.", "Mỗi điểm là một ngày, không phải một cuộc gọi. Xu hướng tăng trong hình chỉ dựa trên ba ngày đầu."),
    panels: [panel([p("Calls per day", "Cuộc gọi mỗi ngày"), p("Wait (minutes)", "Thời gian chờ (phút)")],
      { points: [{ at: [10, 3], tone: 0 }, { at: [20, 6], tone: 0 }, { at: [30, 9], tone: 0 }] },
      { xDomain: [0, 40], yDomain: [0, 12], xTicks: ticks([0, 10, 20, 30, 40]), yTicks: ticks([0, 3, 6, 9, 12]) }, undefined, "scatter")],
  },
  "stats-audit-bin-density": {
    kind: "plots", target: target("summarizing-data", "histograms-center-and-tails"), inline: true,
    title: p("Read the area when bins have unequal width", "Đọc diện tích khi các khoảng không rộng bằng nhau"),
    caption: p("The last bar is wider but lower. Its area 10 × 1.2 = 12 waits exceeds the area of the tallest bar, 5 × 2 = 10 waits.", "Cột cuối rộng hơn nhưng thấp hơn. Diện tích 10 × 1,2 = 12 lượt chờ lớn hơn diện tích cột cao nhất, 5 × 2 = 10 lượt."),
    panels: [panel([p("Wait (minutes)", "Thời gian chờ (phút)"), p("Count per minute", "Tần số trên phút")],
      { rects: [[0, 5, 0, 2, 0], [5, 10, 0, 1.6, 1], [10, 20, 0, 1.2, 2]] },
      { xDomain: [0, 20], yDomain: [0, 2.4], xTicks: ticks([0, 5, 10, 15, 20]), yTicks: ticks([0, 0.4, 0.8, 1.2, 1.6, 2]) }, undefined, "bin-density")],
  },
  "stats-audit-bayes-tree": {
    kind: "matrix", target: target("probability", "trees-and-bayes"), inline: true,
    title: p("Read across the two screening branches", "Đọc số đếm theo hai nhánh kiểm tra"),
    caption: p("Follow each actual state to the observed flag. Bayes' question conditions on the flagged column, which has 178 cases.", "Từ trạng thái thực, theo dõi kết quả bộ lọc. Câu hỏi Bayes xét riêng cột bị đánh dấu, tổng cộng 178 ca."),
    corner: p("Actual state", "Trạng thái thực"), columns: [p("Flagged", "Bị đánh dấu"), p("Not flagged", "Không bị đánh dấu"), p("Total", "Tổng")],
    rows: [
      { label: p("Defective", "Có lỗi"), cells: [value("90"), value("30"), value("120")] },
      { label: p("No defect", "Không lỗi"), cells: [value("88"), value("792"), value("880")] },
      { label: p("Total", "Tổng"), cells: [value("178"), value("822"), p("1,000", "1.000")], tone: "result" },
    ],
    highlightColumn: 0,
  },
  "stats-audit-uniform-area": {
    kind: "plots", target: target("probability", "continuous-density"), inline: true,
    title: p("The shaded probability is area, not height", "Xác suất tô màu là diện tích, không phải chiều cao"),
    caption: p("The whole density is 0.05 per minute from 0 to 20. The shaded interval 4 to 9 has width 5, giving an area of one quarter.", "Mật độ bằng 0,05 trên phút từ 0 đến 20. Khoảng tô từ 4 đến 9 rộng 5 phút nên diện tích bằng một phần tư."),
    panels: [panel([p("Wait (minutes)", "Thời gian chờ (phút)"), p("Density per minute", "Mật độ trên phút")],
      { rects: [[4, 9, 0, 0.05, 0]], lines: [{ points: [[0, 0.05], [20, 0.05]], tone: 1 }] },
      { xDomain: [0, 20], yDomain: [0, 0.065], xTicks: ticks([0, 4, 9, 15, 20]), yTicks: [[0, value("0")], [0.05, p("0.05", "0,05")]] }, undefined, "response-curve")],
  },
  "stats-audit-ci-width": {
    kind: "plots", target: target("foundations-for-inference", "constructing-proportion-intervals"), inline: true,
    title: p("A wider interval at higher confidence", "Độ tin cậy cao hơn cho khoảng rộng hơn"),
    caption: p("Both intervals use 160 of 400 at the center. The 95% interval extends farther on each side than the interval made with a lower confidence level.", "Cả hai khoảng cùng có tâm là tỷ lệ 160 trên 400. Khoảng 95% kéo dài hơn về hai phía so với khoảng có độ tin cậy thấp hơn."),
    panels: [panel([p("Estimated percentage", "Tỷ lệ ước lượng (%)"), p("Confidence level", "Độ tin cậy")],
      { lines: [{ points: [[35.2, 1], [44.8, 1]], tone: 0 }, { points: [[36.9, 2], [43.1, 2]], tone: 1 }],
        points: [{ at: [40, 1], tone: 0 }, { at: [40, 2], tone: 1 }] },
      { xDomain: [33, 47], yDomain: [0.5, 2.5], xTicks: ticks([34, 36, 38, 40, 42, 44, 46]), yTicks: [[1, value("95%")], [2, value("80%")]] }, undefined, "interval")],
  },
  "stats-audit-expected-table": {
    kind: "matrix", target: target("inference-for-categorical-data", "independence-and-expected-table"), inline: true,
    title: p("The fixed margins of the expected table", "Giữ nguyên các tổng biên trong bảng kỳ vọng"),
    caption: p("The first inner cell is shown as an example. Complete the other three using the row total times the column total, divided by 100.", "Ô trong đầu tiên là ví dụ. Tính ba ô còn lại bằng tổng hàng nhân tổng cột rồi chia 100."),
    corner: p("Channel", "Kênh"), columns: [p("Success", "Thành công"), p("Failure", "Thất bại"), p("Total", "Tổng")],
    rows: [
      { label: value("A"), cells: [value("12"), value("?"), value("40")] },
      { label: value("B"), cells: [value("?"), value("?"), value("60")] },
      { label: p("Total", "Tổng"), cells: [value("30"), value("70"), value("100")], tone: "result" },
    ],
  },
  "stats-audit-anova-table": {
    kind: "matrix", target: target("inference-for-numerical-data", "anova-table-and-diagnostics"), inline: true,
    title: p("Convert sums of squares to mean squares", "Chuyển tổng bình phương thành bình phương trung bình"),
    caption: p("The F ratio compares the last column. It does not divide raw variation totals, which are based on different degrees of freedom.", "Tỷ số F so cột cuối. Không chia trực tiếp các tổng bình phương vì chúng có bậc tự do khác nhau."),
    corner: p("Source", "Nguồn biến thiên"), columns: [p("Sum of squares", "Tổng bình phương"), p("Degrees of freedom", "Bậc tự do"), p("Mean square", "Bình phương trung bình")],
    rows: [
      { label: p("Between groups", "Giữa nhóm"), cells: [value("48"), value("2"), value("24")] },
      { label: p("Within groups", "Trong nhóm"), cells: [value("72"), value("12"), value("6")] },
    ],
  },
  "stats-audit-regression-residual": {
    kind: "plots", target: target("simple-linear-regression", "fitted-values-and-residuals"), inline: true,
    title: p("Read a residual vertically at fixed x", "Đọc phần dư theo chiều đứng tại cùng x"),
    caption: p("At x = 4 the line predicts 13 minutes, and the observation is at 16. The dashed segment is the positive residual of 3 minutes.", "Ở x = 4, đường dự báo 13 phút, còn quan sát là 16. Đoạn nét đứt là phần dư dương 3 phút."),
    panels: [panel([p("Input x", "Đầu vào x"), p("Time (minutes)", "Thời gian (phút)")],
      { lines: [{ points: [[0, 5], [7, 19]], tone: 0 }, { points: [[4, 13], [4, 16]], tone: 1, dashed: true }], points: [{ at: [4, 16], tone: 1 }, { at: [4, 13], tone: 0 }] },
      { xDomain: [0, 7], yDomain: [4, 20], xTicks: ticks([0, 2, 4, 6]), yTicks: ticks([5, 10, 13, 16, 19]) }, undefined, "scatter")],
  },
} as const satisfies Record<string, ReadingFigure>;
