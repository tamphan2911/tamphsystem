import type { ReadingFigure, FigureText } from "../lesson-figures/model";
import { p } from "../lesson-figures/model";
import { readingLink, type ReadingFile } from "../reading-guides";
import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";

type Text = FigureText;
export { p };
export type Illustration = ReadingFigure extends infer Figure
  ? Figure extends ReadingFigure
    ? Omit<Figure, "target" | "inline">
    : never
  : never;

export type ReadingDepth = {
  sections: readonly (readonly [Text, Text])[];
  illustration: Illustration;
  worked: Text;
  practice: ReadingPractice;
  excerpt?: ReadingFile;
  lab?: string;
};

type Matrix = Extract<Illustration, { kind: "matrix" }>;
export const comparison = (
  title: Text,
  corner: Text,
  columns: Matrix["columns"],
  rows: Matrix["rows"],
  caption: Text,
): Matrix => ({ kind: "matrix", title, corner, columns, rows, caption });
export const row = (label: Text, ...cells: Text[]) => ({ label, cells });
export const n = (text: string): Text => [text, text];
export const keyFor = (id: string) => `macro-depth-${id}`;

export function deepenMacroTextbookReading(
  id: string,
  body: string,
  plan: ReadingDepth,
  lang: 0 | 1,
) {
  const source = lang
    ? "\n\n## Đọc trong giáo trình\n\n"
    : "\n\n## Read in the textbook\n\n";
  const where = body.indexOf(source);
  if (where < 0) return body;
  const sourceBody = body.slice(where + 2);
  const additional = sourceBody.indexOf("\n\n## ", source.length - 2);
  return [
    ...plan.sections.map(([label, text]) =>
      readingSection(label, text[lang], lang),
    ),
    additional < 0 ? sourceBody : sourceBody.slice(0, additional),
    plan.excerpt && readingLink(plan.excerpt, lang),
    readingSection(
      p("Worked example", "Ví dụ có lời giải"),
      plan.worked[lang],
      lang,
    ),
    `::reading-figure ${keyFor(id)}`,
    plan.lab && `::economics-lab ${plan.lab}`,
    independentPractice(plan.practice, lang),
    additional < 0 ? null : sourceBody.slice(additional + 2),
  ]
    .filter(Boolean)
    .join("\n\n");
}
