import { p, value, type ReadingFigure } from "../lesson-figures/model";

export const researchMethodsFigures = {
  "research-conditional-counts": {
    kind: "matrix",
    inline: true,
    target: { id: "research-methods-finance-banking-analysis-crosstab" },
    title: p("One table, three denominators", "Một bảng, ba mẫu số"),
    caption: p("For first-time borrowers with arrears, the cell count is 12. The arrears rate in the first-time group is 12/60; the first-time share among all borrowers in arrears is 12/20; the share of all borrowers with both characteristics is 12/100.", "Có 12 người vay lần đầu bị quá hạn. Tỷ lệ quá hạn trong nhóm vay lần đầu là 12/60; tỷ lệ người vay lần đầu trong số người bị quá hạn là 12/20; tỷ lệ có cả hai đặc điểm trong toàn bộ người vay là 12/100."),
    corner: p("Borrowers", "Người vay"),
    columns: [p("Arrears", "Quá hạn"), p("No arrears", "Không quá hạn"), p("Total", "Tổng")],
    rows: [
      { label: p("First-time", "Vay lần đầu"), cells: [value("12"), value("48"), value("60")] },
      { label: p("Returning", "Vay tiếp"), cells: [value("8"), value("32"), value("40")] },
      { label: p("Total", "Tổng"), cells: [value("20"), value("80"), value("100")], tone: "result" },
    ],
  },
} satisfies Readonly<Record<string, ReadingFigure>>;
