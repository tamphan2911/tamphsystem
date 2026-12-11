import { p, value, type ReadingFigure } from "../lesson-figures/model";
import { cohorts, staggeredFigureId, staggeredKey } from "./staggered-data";

export const staggeredFigures = {
  [staggeredFigureId]: {
    kind: "matrix",
    target: { id: `${staggeredKey}-textbook-cohort-time-att-v1` },
    title: p("Effects by adoption cohort and calendar period", "Tác động theo nhóm bắt đầu và kỳ lịch"),
    caption: p(
      "Each number is an effect in on-time deliveries per depot per day under the simulated design. A dash means the cohort has not adopted, not an estimated zero. The never-treated depots provide untreated support throughout. If they are removed, no cohort has an untreated comparison for periods 6 and 7.",
      "Mỗi số đo tác động theo lượt giao đúng hẹn trên một điểm giao nhận mỗi ngày trong mô phỏng. Dấu gạch nghĩa là nhóm chưa bắt đầu, không phải tác động ước lượng bằng 0. Nhóm không triển khai cung cấp đối chứng chưa can thiệp ở mọi kỳ. Nếu bỏ nhóm đó, không còn đối chứng chưa nhận can thiệp cho kỳ 6 và 7.",
    ),
    corner: p("Adoption period", "Kỳ bắt đầu"),
    columns: [2, 3, 4, 5, 6, 7].map((n) => value(String(n))),
    rows: cohorts.filter(({ adoption }) => adoption > 0).map(({ adoption, n, effects }) => ({
      label: p(`Period ${adoption} (${n} depots)`, `Kỳ ${adoption} (${n} điểm giao nhận)`),
      cells: [2, 3, 4, 5, 6, 7].map((period) => value(period >= adoption ? String(effects[period - adoption]) : "–")),
    })),
  },
} satisfies Record<string, ReadingFigure>;
