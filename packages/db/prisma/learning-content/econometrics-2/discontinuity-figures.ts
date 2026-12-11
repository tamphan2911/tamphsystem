import { p, panel, type ReadingFigure } from "../lesson-figures/model";
import { discontinuityFigureId, discontinuityKey, grantCutoff, grantRows } from "./discontinuity-data";

const offsets = [...new Set(grantRows.map(({ score }) => score - grantCutoff))];
const score = p("Score minus cutoff (X − 50)", "Điểm trừ ngưỡng (X − 50)");
const legend = [p("Below cutoff", "Dưới ngưỡng"), p("At or above cutoff", "Từ ngưỡng trở lên")];
const cutoff = (lo: number, hi: number) => ({
  points: [[0, lo], [0, hi]] as const,
  tone: 2,
  dashed: true,
});

export const discontinuityFigures = {
  [discontinuityFigureId]: {
    kind: "plots",
    target: { id: `${discontinuityKey}-textbook-compare-local-fits-v1` },
    title: p("The jump is a gap between limits", "Bước nhảy là chênh lệch giữa hai giới hạn"),
    caption: p(
      "The first panel shows the grant rule; the second shows mean follow-up orders at each score within three points of the cutoff. The curves are the known simulation means, not fitted estimates. At zero the left limit is 25 and the right limit is 28 orders. The local fit in the lab approximates the limits without observing them. Comparing averages over all scores would also capture how orders change with the score.",
      "Biểu đồ đầu cho thấy quy tắc cấp tài trợ; biểu đồ sau cho thấy số đơn trung bình ở từng mức điểm cách ngưỡng không quá ba điểm. Các đường là trung bình đã biết của mô phỏng, không phải kết quả khớp hồi quy. Tại 0, giới hạn bên trái là 25, bên phải là 28 đơn. Hồi quy cục bộ trong bài thực hành xấp xỉ hai giới hạn mà không quan sát trực tiếp được chúng. So trung bình trên mọi mức điểm còn gộp cả phần biến động của số đơn theo điểm.",
    ),
    panels: [
      panel([score, p("Grant received (0/1)", "Có nhận tài trợ (0/1)")], {
        lines: [
          { points: [[-3, 0], [0, 0]], tone: 0 },
          { points: [[0, 1], [3, 1]], tone: 1 },
          cutoff(-0.2, 1.2),
        ],
        points: offsets.filter((x) => Math.abs(x) <= 3).map((x) => ({
          at: [x, Number(x > 0)], tone: Number(x > 0),
        })),
      }, { xDomain: [-3, 3], yDomain: [-0.2, 1.2], yTicks: [[0, p("0", "0")], [1, p("1", "1")]], legend }, p("Assignment", "Phân bổ"), "scatter"),
      panel([score, p("Follow-up orders", "Số đơn sau can thiệp")], {
        lines: [
          { points: [-3, -2, -1, 0].map((x) => [x, 25 + 0.4 * x + 0.04 * x ** 2]), tone: 0 },
          { points: [0, 1, 2, 3].map((x) => [x, 28 + 0.9 * x + 0.12 * x ** 2]), tone: 1 },
          cutoff(23, 33),
        ],
        points: offsets.filter((x) => Math.abs(x) <= 3).map((x) => {
          const cell = grantRows.filter(({ score: x0 }) => x0 === x + grantCutoff);
          return { at: [x, cell.reduce((sum, row) => sum + row.orders, 0) / cell.length], tone: Number(x > 0) };
        }),
      }, { xDomain: [-3, 3], yDomain: [23, 33], legend }, p("Outcome by score", "Kết quả theo điểm"), "scatter"),
    ],
  },
} satisfies Record<string, ReadingFigure>;
