import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  baselineFigureId,
  baselineWorkshopId,
  branchRates,
  croppedBaseline,
} from "./encodings-data";

const plot = (base: number, ticks: number[], label: ReturnType<typeof p>) =>
  panel(
    [
      p("Branch", "Chi nhánh"),
      p("Completed on time (%)", "Hoàn tất đúng hạn (%)"),
    ],
    {
      rects: branchRates.map(({ percent }, index) => [
        index - 0.3,
        index + 0.3,
        base,
        percent,
        1,
      ]),
    },
    {
      xDomain: [-0.6, 2.6],
      yDomain: [base, 100],
      xTicks: branchRates.map(({ code }, index) => [index, value(code)]),
      yTicks: ticks.map((n) => [n, value(String(n))]),
    },
    label,
    "bar-chart",
  );

export const dataVisualizationFigures = {
  [baselineFigureId]: {
    kind: "plots",
    target: { id: baselineWorkshopId },
    title: p(
      "The same rates on two baselines",
      "Cùng tỷ lệ, hai cách đặt mốc trục",
    ),
    caption: p(
      "A is 88%, B is 92%, and C is 90% in both panels. The 80% panel measures only the distance above 80%, so its visible bar lengths can exaggerate the comparison. The zero-based panel encodes the full rates. Neither shows precision or a causal effect.",
      "Cả hai hình đều dùng A 88%, B 92% và C 90%. Hình bắt đầu ở 80% chỉ cho thấy độ dài tính từ 80%, nên dễ làm chênh lệch có vẻ lớn hơn. Hình bắt đầu từ 0 biểu diễn toàn bộ tỷ lệ. Cả hai không cho biết độ chính xác thống kê hay tác động nhân quả.",
    ),
    panels: [
      plot(
        croppedBaseline,
        [80, 85, 90, 95, 100],
        p("Cropped example: starts at 80%", "Ví dụ cắt trục: bắt đầu ở 80%"),
      ),
      plot(
        0,
        [0, 25, 50, 75, 100],
        p("Comparable lengths: starts at 0%", "So độ dài: bắt đầu ở 0%"),
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
