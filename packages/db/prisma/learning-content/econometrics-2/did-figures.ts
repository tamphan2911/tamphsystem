import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { didFigureId, didKey, didRows, didWeeks } from "./did-data";

const averaged = (field: "parcels_base" | "parcels_shock", group: number) => didWeeks.map((week) => {
  const cell = didRows.filter((row) => row.rollout === group && row.week === week);
  return [week, cell.reduce((sum, row) => sum + row[field], 0) / cell.length] as const;
});
const control = averaged("parcels_base", 0);
const implied = control.filter(([week]) => week >= -1).map(([week, y]) => [week, y + 7] as const);
const axes = [p("Week relative to launch", "Tuần so với lúc triển khai"), p("Parcels per center", "Số kiện trung bình mỗi trung tâm")] as const;
const legend = [p("Comparison group", "Nhóm so sánh"), p("Rollout group", "Nhóm triển khai"), p("Implied untreated path", "Đường không can thiệp suy ra")];

export const didFigures = {
  [didFigureId]: {
    kind: "plots",
    target: { id: `${didKey}-textbook-parallel-trends-v1` },
    title: p("A plausible pretrend can hide a later shock", "Xu hướng trước can thiệp giống nhau vẫn có thể che cú sốc về sau"),
    caption: p(
      "Before launch, the two groups stay seven parcels apart. The dashed line projects that gap forward using the comparison group's changes. In the base scenario, the dashed line matches the true untreated path in the simulation. In the second panel, a launch-week demand shock affects only the rollout group, so its true untreated path after launch is two parcels above the dashed line. The graph alone does not tell us which design we have.",
      "Trước khi triển khai, hai nhóm luôn chênh bảy kiện. Đường đứt nét kéo dài khoảng cách đó bằng cách lấy mức thay đổi của nhóm so sánh. Ở kịch bản cơ sở, đường đứt nét trùng với đường không can thiệp thật trong mô phỏng. Ở biểu đồ thứ hai, một cú sốc nhu cầu từ tuần triển khai chỉ ảnh hưởng nhóm áp dụng, nên đường không can thiệp thật sau đó cao hơn đường đứt nét hai kiện. Chỉ nhìn đồ thị không đủ để biết thiết kế thuộc trường hợp nào.",
    ),
    panels: (["parcels_base", "parcels_shock"] as const).map((field) => {
      const observed = averaged(field, 1);
      return panel(axes, {
        lines: [{ points: control, tone: 0 }, { points: observed, tone: 1 }, { points: implied, tone: 2, dashed: true }],
        points: [...control.map((at) => ({ at, tone: 0 })), ...observed.map((at) => ({ at, tone: 1 }))],
      }, { legend, xDomain: [-3, 2], yDomain: [18, 46], xTicks: didWeeks.map((n) => [n, p(String(n), String(n))] as const) },
      field === "parcels_base" ? p("Parallel untreated changes", "Mức thay đổi khi không can thiệp song song") : p("A shock specific to the rollout group", "Cú sốc riêng nhóm triển khai"), "time-series");
    }),
  },
} satisfies Record<string, ReadingFigure>;
