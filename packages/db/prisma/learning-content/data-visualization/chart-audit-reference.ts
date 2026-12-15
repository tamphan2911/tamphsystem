import { node, p, type ReadingFigure } from "../lesson-figures/model";
import { capstoneId } from "./readability-data";

const figure = "dataviz-chart-audit-structure";
export const chartAuditFigure: ReadingFigure = {
  kind: "flow",
  title: p("How the chart audit is organized", "Cách tổ chức mã kiểm tra biểu đồ"),
  caption: p("The same functions run on the original and modified log; only the input rows change.", "Dùng cùng các hàm cho dữ liệu gốc và bản đã chỉnh; chỉ các dòng đầu vào thay đổi."),
  steps: [
    node(p("Read and validate", "Đọc và kiểm tra"), p("Keep coverage separate from blank waits.", "Phân biệt tháng thiếu báo cáo với từng lượt thiếu thời gian chờ.")),
    node(p("Calculate three summaries", "Tính ba bảng tổng hợp"), p("Eligible outcomes, recorded waits, and completed cases by month.", "Trạng thái lượt hợp lệ, thời gian chờ đã ghi và số lượt hoàn thành theo tháng.")),
    node(p("Plot and rerun", "Vẽ và chạy lại"), p("Preserve duplicates and gaps; test one added request without changing the source.", "Giữ điểm trùng và chỗ thiếu; thử thêm một lượt mà không sửa tệp gốc.")),
  ],
  target: { id: capstoneId },
  inline: true,
};

export const chartAuditPlan = { course: "data-visualization", stem: "chart-audit-project", base: "ipynb" };
export const chartAuditFigureEntry = { [figure]: chartAuditFigure };
export function renderChartAudit(id: string, body: string, lang: 0 | 1) {
  if (id !== capstoneId || !body.includes("quarter-chart-audit.csv") || !body.includes("chart-audit-project-")) return;
  const heading = lang ? "## Luyện tập với bộ dữ liệu khác" : "## Rehearse on different data";
  const link = "/courses/data-visualization/sessions/data-visualization-readability-repair-rounded-waits";
  const practice = lang
    ? `Dùng [bài luyện có notebook lời giải](${link}) để kiểm tra cách giữ các lượt trùng thời gian chờ. Sau đó tự áp dụng phương pháp lên tệp của đồ án, ghi rõ các tháng thiếu báo cáo và kiểm tra đủ ba bảng tổng hợp trước khi vẽ.`
    : `Use the [practice workshop with a solved notebook](${link}) to rehearse preserving repeated wait times. Then apply the method to the assignment CSV yourself, document missing reporting months, and verify all three summaries before plotting.`;
  return ["::reading-figure " + figure, body, heading, practice].join("\n\n");
}
