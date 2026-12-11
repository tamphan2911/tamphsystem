import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { instrumentFigureId, instrumentRows, instrumentsKey, trainingCutoff } from "./instruments-data";

const rows = instrumentRows.filter(({ design }) => design === "fuzzy");
const xs = [...new Set(rows.map(({ score }) => score - trainingCutoff))].filter((x) => Math.abs(x) <= 3);
const axes = p("Score minus cutoff (X − 60)", "Điểm trừ ngưỡng (X − 60)");
const legend = [p("Below cutoff", "Dưới ngưỡng"), p("Above cutoff", "Trên ngưỡng")];
function limits(measure: "trained" | "orders", left: number, right: number, sl: number, sr: number, lo: number, hi: number) {
  return {
    lines: [
      { points: [[-3, left - 3 * sl], [0, left]] as const, tone: 0 },
      { points: [[0, right], [3, right + 3 * sr]] as const, tone: 1 },
      { points: [[0, lo], [0, hi]] as const, tone: 2, dashed: true },
    ],
    points: xs.map((x) => {
      const cell = rows.filter(({ score }) => score === trainingCutoff + x);
      return { at: [x, cell.reduce((s, row) => s + row[measure], 0) / cell.length] as const, tone: Number(x > 0) };
    }),
  };
}

export const instrumentsFigures = {
  [instrumentFigureId]: {
    kind: "plots",
    target: { id: `${instrumentsKey}-textbook-fuzzy-eligibility-v1` },
    title: p("Eligibility shifts participation by less than one", "Đủ điều kiện không làm tỷ lệ tham gia tăng từ 0 lên 1"),
    caption: p(
      "The simulated participation rate jumps from 0.25 to 0.75, while the average outcome jumps from 21.5 to 24.5 orders per week. With the identification assumptions, the vertical gaps give 3 / 0.50 = 6 orders per week for firms induced to train at the cutoff. The curves and points stop at the threshold rather than bridging it.",
      "Trong dữ liệu mô phỏng, tỷ lệ tham gia tăng từ 0,25 lên 0,75 và số đơn trung bình tăng từ 21,5 lên 24,5 mỗi tuần. Nếu các giả định nhận diện đúng, chia hai bước nhảy cho nhau được 3 / 0,50 = 6 đơn/tuần cho những doanh nghiệp tham gia nhờ vượt ngưỡng. Đường ở hai phía không nối qua ngưỡng.",
    ),
    panels: [
      panel([axes, p("Participation rate", "Tỷ lệ tham gia")], limits("trained", 0.25, 0.75, 0, 0, 0, 1), { xDomain: [-3, 3], yDomain: [0, 1], legend }, p("First stage", "Bước nhảy tỷ lệ tham gia"), "scatter"),
      panel([axes, p("Average orders per week", "Số đơn trung bình mỗi tuần")], limits("orders", 21.5, 24.5, 0.45, 0.55, 19, 27), { xDomain: [-3, 3], yDomain: [19, 27], legend }, p("Reduced form", "Bước nhảy kết quả"), "scatter"),
    ],
  },
} satisfies Record<string, ReadingFigure>;
