import { p, type ReadingFigure } from "../lesson-figures/model";
import { sectionOpenings } from ".";
import { openingId } from "./model";

export const sectionOpeningFigures = Object.fromEntries(
  Object.entries(sectionOpenings).flatMap(([course, openings]) =>
    Object.entries(openings).map(([key, lesson]): [string, ReadingFigure] => [
      `opening-${course}-${key}`,
      {
        kind: "matrix",
        inline: true,
        target: { id: openingId(course, key) },
        title: p("Key distinctions", "Những điểm cần phân biệt"),
        corner: p("Concept", "Khái niệm"),
        columns: [p("How to read it", "Cách hiểu")],
        rows: lesson.comparison.map(([label, detail]) => ({
          label,
          cells: [detail],
        })),
        caption: p(
          "Apply these distinctions to the worked example below.",
          "Dùng bảng để phân biệt các khái niệm trong ví dụ bên dưới.",
        ),
      },
    ]),
  ),
);
