import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { causalPanelKey, panelFigureId, panelRows } from "./panel-data";

const mean = (xs: readonly number[]) => xs.reduce((sum, n) => sum + n, 0) / xs.length;
const columns = (name: "extra_hours" | "orders_base") => {
  const overall = mean(panelRows.map((r) => r[name]));
  return panelRows.map((r) => r[name] - mean(panelRows.filter((n) => n.warehouse === r.warehouse).map((n) => n[name])) -
    mean(panelRows.filter((n) => n.period === r.period).map((n) => n[name])) + overall);
};
const adjustedHours = columns("extra_hours");
const adjustedOrders = columns("orders_base");
const pooledY = (x: number) => 70 + (x - 10) * 119 / 27;

export const panelFigures = {
  [panelFigureId]: {
    kind: "plots",
    target: { id: `${causalPanelKey}-textbook-period-effects-v1` },
    title: p("The same panel, two sources of comparison", "Cùng một bộ dữ liệu, hai cách so sánh"),
    caption: p(
      "In the simulated base outcome, the pooled slope is about 4.41 orders per staffing hour. Once both variables are adjusted for warehouse and period effects, the slope is 2. Multiple observations overlap in the right panel. Its axes show deviations, not negative counts of hours or orders.",
      "Với kết quả cơ sở trong mô phỏng, hồi quy gộp cho độ dốc khoảng 4,41 đơn trên một giờ nhân công. Sau khi loại phần cố định theo kho và kỳ khỏi cả hai biến, độ dốc còn 2. Nhiều quan sát trùng vị trí ở biểu đồ bên phải. Các trục đo phần lệch, không phải số giờ hay số đơn âm.",
    ),
    panels: [
      panel([p("Extra hours", "Giờ bổ sung"), p("Orders processed", "Đơn đã xử lý")], {
        points: panelRows.map(({ extra_hours, orders_base }) => ({ at: [extra_hours, orders_base], tone: 0 })),
        lines: [{ points: [[3, pooledY(3)], [17, pooledY(17)]], tone: 1 }],
      }, { xDomain: [3, 17], yDomain: [32, 109] }, p("Pooled levels", "Giá trị gộp"), "scatter"),
      panel([p("Adjusted hours", "Giờ sau khi loại hiệu ứng"), p("Adjusted orders", "Đơn sau khi loại hiệu ứng")], {
        points: adjustedHours.map((x, i) => ({ at: [x, adjustedOrders[i]!], tone: 0 })),
        lines: [{ points: [[-1.15, -2.3], [1.15, 2.3]], tone: 1 }],
      }, { xDomain: [-1.25, 1.25], yDomain: [-2.5, 2.5] }, p("Adjusted for warehouse and period", "Sau khi loại hiệu ứng theo kho và kỳ"), "scatter"),
    ],
  },
} satisfies Record<string, ReadingFigure>;
