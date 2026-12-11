import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { periods, policyStart, syntheticFigureId, syntheticKey, syntheticRows, untreatedHarbor } from "./synthetic-data";

const observed = syntheticRows.filter(({ port }) => port === "Harbor").map(({ wait_minutes }) => wait_minutes);
const points = (series: readonly number[]) => periods.map((period, i) => [period, series[i]!] as const);
const boundary = (low: number, high: number) => ({ points: [[policyStart - 0.5, low], [policyStart - 0.5, high]] as const, tone: 2, dashed: true });
const xAxis = p("Period", "Kỳ quan sát");
const gap = observed.map((y, i) => y - untreatedHarbor[i]!);

export const syntheticFigures = {
  [syntheticFigureId]: {
    kind: "plots",
    target: { id: `${syntheticKey}-textbook-weights-and-gap-v1` },
    title: p("From a weighted pre-policy match to a post-policy gap", "Từ khớp trước chính sách đến chênh lệch sau chính sách"),
    caption: p(
      "The dashed vertical line separates the last pre-policy observation from the first treated period. The synthetic series uses 0.60 North and 0.40 South throughout. The lower post-policy wait at Harbor gives observed-minus-synthetic gaps of −3, −4, −5, and −6 minutes. Small gaps before launch describe fit; they do not prove the post-policy comparison is valid.",
      "Đường dọc nét đứt ngăn kỳ trước chính sách cuối cùng và kỳ đầu đã áp dụng. Chuỗi tổng hợp dùng 0,60 North và 0,40 South ở mọi kỳ. Thời gian chờ tại Harbor thấp hơn sau triển khai, nên lấy thực tế trừ tổng hợp được −3, −4, −5 và −6 phút. Chênh lệch nhỏ trước triển khai cho biết độ khớp, không chứng minh đối chứng vẫn phù hợp về sau.",
    ),
    panels: [
      panel([xAxis, p("Mean wait (minutes)", "Thời gian chờ trung bình (phút)")], {
        lines: [{ points: points(observed), tone: 0 }, { points: points(untreatedHarbor), tone: 1, dashed: true }, boundary(40, 58)],
        points: points(observed).map((at) => ({ at, tone: 0 })),
      }, { xDomain: [1, 10], yDomain: [40, 58], legend: [p("Observed Harbor", "Harbor quan sát"), p("Synthetic Harbor", "Harbor tổng hợp")] }, p("Observed and synthetic paths", "Đường quan sát và đường tổng hợp"), "time-series"),
      panel([xAxis, p("Wait gap (minutes)", "Chênh lệch thời gian chờ (phút)")], {
        lines: [{ points: points(gap), tone: 0 }, { points: [[1, 0], [10, 0]], tone: 1, dashed: true }, boundary(-7, 1)],
        points: points(gap).map((at) => ({ at, tone: 0 })),
      }, { xDomain: [1, 10], yDomain: [-7, 1] }, p("Observed minus synthetic", "Quan sát trừ tổng hợp"), "time-series"),
    ],
  },
} satisfies Record<string, ReadingFigure>;
