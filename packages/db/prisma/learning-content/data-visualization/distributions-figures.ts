import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  distributionsKey,
  recordedWaits,
  waitBins,
  waitCdfFigureId,
  waitDensityFigureId,
  waitEcdf,
  waitEdges,
  waitThreshold,
} from "./distributions-data";

const axis = p("Recorded wait (minutes)", "Thời gian chờ đã ghi (phút)");
const names = [p("Desk", "Tại quầy"), p("Online", "Trực tuyến")];
const ticks = (values: readonly number[]) =>
  values.map((n) => [n, value(String(n))] as const);
const channels = [recordedWaits.desk, recordedWaits.online];

export const distributionFigures = {
  [waitDensityFigureId]: {
    kind: "plots",
    target: { id: `${distributionsKey}-textbook-histogram-areas-v1` },
    title: p(
      "Unequal bins on a common density scale",
      "Các lớp rộng khác nhau trên cùng thang mật độ",
    ),
    caption: p(
      "Area, not height alone, is the observed percent in each bin. At the desk, [0,10) and [10,20) each have 40%; [20,35) and [35,60] each have 10% despite different heights. Both panels use the same boundaries and density scale. Unrecorded waits are excluded and counted separately.",
      "Diện tích cột, không chỉ chiều cao, là phần trăm quan sát trong lớp. Tại quầy, [0,10) và [10,20) đều chiếm 40%; [20,35) và [35,60] đều chiếm 10% dù cao khác nhau. Hai hình dùng cùng ranh giới lớp và thang mật độ. Thời gian chưa ghi được loại khỏi hình và đếm riêng.",
    ),
    panels: channels.map((values, i) =>
      panel(
        [
          axis,
          p(
            "Density (percentage points per minute)",
            "Mật độ (điểm phần trăm mỗi phút)",
          ),
        ],
        {
          rects: waitBins(values, waitEdges).map(({ lower, upper, height }) => [
            lower,
            upper,
            0,
            height,
            i,
          ]),
        },
        {
          xDomain: [0, 60],
          yDomain: [0, 5],
          xTicks: ticks(waitEdges),
          yTicks: ticks([0, 1, 2, 3, 4, 5]),
        },
        names[i],
        "bin-density",
      ),
    ),
  },
  [waitCdfFigureId]: {
    kind: "plots",
    target: { id: `${distributionsKey}-textbook-exact-thresholds-v1` },
    title: p(
      "Read the recorded share at the same threshold",
      "Đọc tỷ lệ quan sát tại cùng một ngưỡng",
    ),
    caption: p(
      "The markers at 20 minutes are 9/10 (90%) at the desk and 8/18 (44.44%) online. The desk observation at exactly 20 counts. A step happens only at a recorded wait; this is not a smooth fitted distribution or a promise about future waits.",
      "Tại mốc 20 phút, điểm ở quầy là 9/10 (90%), còn trực tuyến là 8/18 (44,44%). Lượt chờ đúng 20 phút tại quầy được tính. Đường chỉ nhảy tại thời gian đã quan sát; đây không phải phân bố làm trơn hay cam kết cho các lượt sau.",
    ),
    panels: [
      panel(
        [axis, p("At or below the wait (%)", "Chờ không quá mốc (%)")],
        {
          lines: channels.map((values, tone) => ({
            points: waitEcdf(values, 0, 60),
            tone,
            dashed: tone === 1,
          })),
          points: channels.map((values, tone) => ({
            at: [
              waitThreshold,
              (100 * values.filter((v) => v <= waitThreshold).length) /
                values.length,
            ],
            tone,
          })),
        },
        {
          xDomain: [0, 60],
          yDomain: [0, 100],
          xTicks: ticks([0, 10, 20, 35, 60]),
          yTicks: ticks([0, 25, 50, 75, 100]),
          legend: names,
        },
        undefined,
        "ecdf",
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
