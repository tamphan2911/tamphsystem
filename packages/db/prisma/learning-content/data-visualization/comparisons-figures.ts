import { p, panel, value, type ReadingFigure } from "../lesson-figures/model";
import {
  byBranch,
  comparisonsKey,
  compositionFigureId,
  compositionWorkshopId,
  rankingsFigureId,
} from "./comparisons-data";

const branchAxis = p("Branch", "Chi nhánh");
const ticks = (numbers: number[]) =>
  numbers.map((n) => [n, value(String(n))] as const);
const branchTicks = (rows: typeof byBranch) =>
  rows.map(({ branch }, i) => [i, value(branch)] as const);
const byVolume = [...byBranch].sort((a, b) => b.eligible - a.eligible);
const byRate = [...byBranch].sort((a, b) => b.share[0]! - a.share[0]!);
const labels = [
  p("On time", "Đúng hạn"),
  p("Completed late", "Hoàn tất trễ"),
  p("Still open", "Chưa hoàn tất"),
];

export const comparisonFigures = {
  [rankingsFigureId]: {
    kind: "plots",
    title: p(
      "One week, two different rankings",
      "Cùng một tuần, hai thứ tự xếp hạng",
    ),
    caption: p(
      "A has the most eligible requests (400) but the lowest on-time rate (88%). B has the smallest workload (100) but the highest on-time rate (92%). The right panel uses dots and a labeled narrow position scale, not cropped bars. Neither ranking alone gives both workload and outcome.",
      "A có nhiều yêu cầu đến hạn nhất (400) nhưng tỷ lệ đúng hạn thấp nhất (88%). B có ít yêu cầu nhất (100) nhưng tỷ lệ đúng hạn cao nhất (92%). Hình bên phải dùng điểm trên trục hẹp ghi rõ, không dùng cột cắt chân. Mỗi bảng xếp hạng chỉ nói được một trong hai điều: khối lượng hoặc kết quả.",
    ),
    target: { id: `${comparisonsKey}-textbook-rank-amounts-and-rates-v1` },
    panels: [
      panel(
        [branchAxis, p("Requests due (count)", "Yêu cầu đến hạn (số lượt)")],
        {
          rects: byVolume.map(({ eligible }, i) => [
            i - 0.28,
            i + 0.28,
            0,
            eligible,
            1,
          ]),
        },
        {
          xDomain: [-0.6, 2.6],
          yDomain: [0, 450],
          xTicks: branchTicks(byVolume),
          yTicks: ticks([0, 100, 200, 300, 400]),
        },
        p("Workload", "Khối lượng"),
        "bar-chart",
      ),
      panel(
        [branchAxis, p("On-time rate (%)", "Tỷ lệ đúng hạn (%)")],
        {
          points: byRate.map(({ share }, i) => ({
            at: [i, share[0]!],
            tone: 1,
          })),
        },
        {
          xDomain: [-0.6, 2.6],
          yDomain: [85, 95],
          xTicks: branchTicks(byRate),
          yTicks: ticks([85, 88, 90, 92, 95]),
        },
        p("Outcome rate", "Tỷ lệ kết quả"),
        "categorical-dot",
      ),
    ],
  },
  [compositionFigureId]: {
    kind: "plots",
    title: p(
      "Each branch's outcome mix totals 100%",
      "Cơ cấu kết quả của mỗi chi nhánh cộng thành 100%",
    ),
    caption: p(
      "Segments run from on time at the bottom to completed late and still open. Equal column height does not mean equal workload. For example, A has 37 late completions and B has five, while their late shares are 9.25% and 5%. Use the table and exact values, not hue alone, to distinguish the outcomes.",
      "Đọc từ dưới lên: đúng hạn, hoàn tất trễ và chưa hoàn tất. Ba cột cao bằng nhau không có nghĩa ba chi nhánh có cùng số yêu cầu. Chẳng hạn A hoàn tất trễ 37 lượt, B có 5 lượt; tỷ trọng tương ứng là 9,25% và 5%. Dùng bảng và số liệu chính xác để phân biệt kết quả, không chỉ nhìn màu.",
    ),
    target: { id: compositionWorkshopId },
    panels: [
      panel(
        [
          branchAxis,
          p(
            "Share of branch requests (%)",
            "Tỷ trọng yêu cầu trong chi nhánh (%)",
          ),
        ],
        {
          rects: byBranch.flatMap(({ share }, i) =>
            share.map((percent, index) => {
              const lower = share
                .slice(0, index)
                .reduce((total, n) => total + n, 0);
              return [
                i - 0.27,
                i + 0.27,
                lower,
                lower + percent,
                index,
              ] as const;
            }),
          ),
        },
        {
          xDomain: [-0.6, 2.6],
          yDomain: [0, 100],
          xTicks: branchTicks(byBranch),
          yTicks: ticks([0, 25, 50, 75, 100]),
          legend: labels,
        },
        undefined,
        "stacked-bar",
      ),
    ],
  },
} satisfies Record<string, ReadingFigure>;
