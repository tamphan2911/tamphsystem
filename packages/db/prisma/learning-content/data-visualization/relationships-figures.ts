import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  branchGroups,
  branchMean95,
  branchMeanId,
  branchScatterId,
  fitBranchLine,
  relationshipsKey,
} from "./relationships-data";

const groups = [branchGroups.neighborhood, branchGroups.regional];
const pooled = groups.flat();
const names = [
  p("Neighborhood", "Chi nhánh khu phố"),
  p("Regional", "Chi nhánh vùng"),
];
const xAxis = p("Staff on duty", "Số nhân viên trực");
const yAxis = p(
  "Branch mean wait (minutes)",
  "Thời gian chờ trung bình tại chi nhánh (phút)",
);
const ticks = (values: readonly number[]) =>
  values.map((n) => [n, value(String(n))] as const);
const xDomain = [3, 14] as const;
const yDomain = [3, 20] as const;
const range = {
  xDomain,
  yDomain,
  xTicks: ticks([4, 6, 8, 10, 12, 14]),
  yTicks: ticks([4, 8, 12, 16, 20]),
};

function trend(data: typeof pooled, tone: number, dashed = false) {
  const fit = fitBranchLine(data);
  const xs = data.map(([x]) => x);
  return {
    points: [Math.min(...xs), Math.max(...xs)].map(
      (x) => [x, fit.predict(x)] as const,
    ),
    tone,
    dashed,
  };
}

export const relationshipFigures = {
  [branchScatterId]: {
    kind: "plots",
    target: { id: `${relationshipsKey}-textbook-stratified-scatter-v1` },
    title: p(
      "Same 12 branches, different comparisons",
      "Cùng 12 chi nhánh, hai cách so sánh",
    ),
    caption: p(
      "Each marker is one branch, and both panels use the same axes. The pooled line slopes up (+0.99 minute per staff member). Both lines fitted separately slope down (−0.74 minute per staff member). These are descriptive slopes. The reversal does not identify staffing's effect on wait time.",
      "Mỗi điểm là một chi nhánh; hai hình dùng cùng trục. Đường gộp dốc lên (+0,99 phút cho mỗi nhân viên), còn hai đường khớp riêng đều dốc xuống (−0,74 phút cho mỗi nhân viên). Các hệ số này chỉ mô tả dữ liệu; việc đổi chiều không cho biết tăng nhân sự sẽ làm thời gian chờ thay đổi thế nào.",
    ),
    panels: [
      panel(
        [xAxis, yAxis],
        {
          points: pooled.map((at) => ({ at, tone: 0 })),
          lines: [trend(pooled, 2, true)],
        },
        range,
        p("All branches together", "Gộp tất cả chi nhánh"),
        "scatter",
      ),
      panel(
        [xAxis, yAxis],
        {
          points: groups.flatMap((data, tone) =>
            data.map((at) => ({ at, tone })),
          ),
          lines: groups.map((data, tone) => trend([...data], tone)),
        },
        { ...range, legend: names },
        p("By branch category", "Tách theo loại chi nhánh"),
        "scatter",
      ),
    ],
  },
  [branchMeanId]: {
    kind: "plots",
    target: { id: `${relationshipsKey}-textbook-mean-interval-v1` },
    title: p(
      "Individual branch means and uncertainty about a group mean",
      "Trung bình từng chi nhánh và độ bất định của trung bình nhóm",
    ),
    caption: p(
      "The dots in the first panel are six observed neighborhood branch means. Two branches recorded 7 minutes, so their dots are stacked at 7. The second panel marks the unweighted sample mean (7.00) and its model-based 95% t interval (5.52 to 8.48 minutes). The dots describe variation between branches. The interval estimates the mean across comparable branches under the sampling assumptions, not the wait of an individual request or branch.",
      "Hình đầu có sáu điểm trung bình quan sát của các chi nhánh khu phố. Hai chi nhánh cùng đạt 7 phút nên hai điểm được xếp chồng tại mốc 7. Hình sau đánh dấu trung bình mẫu không trọng số (7,00) và khoảng tin cậy t 95% theo mô hình (5,52 đến 8,48 phút). Các điểm mô tả sự khác nhau giữa chi nhánh. Khoảng dùng để ước lượng trung bình của các chi nhánh tương tự theo giả định lấy mẫu, không phải thời gian chờ của từng yêu cầu hay từng chi nhánh.",
    ),
    panels: [
      panel(
        [yAxis, p("Observed branch means", "Trung bình quan sát")],
        {
          points: branchGroups.neighborhood.map(([, wait], i) => ({
            at: [wait, i === 3 ? 0.47 : 0],
            tone: 0,
          })),
        },
        { xDomain: [4, 10], yDomain: [-1, 1], yTicks: [] },
        p("Six observations", "Sáu quan sát"),
        "dot-strip",
      ),
      (() => {
        const { mean, lower, upper } = branchMean95(branchGroups.neighborhood);
        return panel(
          [
            p(
              "Mean across neighborhood branches (minutes)",
              "Trung bình của nhóm chi nhánh khu phố (phút)",
            ),
            p("95% t interval", "Khoảng tin cậy t 95%"),
          ],
          {
            lines: [
              {
                points: [
                  [lower, 0],
                  [upper, 0],
                ],
                tone: 0,
              },
            ],
            points: [
              { at: [lower, 0], tone: 0 },
              { at: [upper, 0], tone: 0 },
              { at: [mean, 0], tone: 2 },
            ],
          },
          { xDomain: [4, 10], yDomain: [-1, 1], yTicks: [] },
          p("Mean and 95% t interval", "Trung bình và khoảng tin cậy t 95%"),
          "interval",
        );
      })(),
    ],
  },
} satisfies Record<string, ReadingFigure>;
