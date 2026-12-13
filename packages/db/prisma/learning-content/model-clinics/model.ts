import { p, type ReadingFigure } from "../lesson-figures/model";
import type { ClinicLab } from "./calculations";

export type Pair = ReturnType<typeof p>;
export const section = (title: Pair, body: Pair): Pair =>
  p("### " + title[0] + "\n\n" + body[0], "### " + title[1] + "\n\n" + body[1]);

export const source = (label: Pair, url: string) => ({ label, url });
export const choice = (
  prompt: Pair,
  correct: 0 | 1 | 2,
  ...options: [Pair, Pair, Pair]
) => ({ prompt, options, correct });
export const multi = (
  prompt: Pair,
  correct: readonly number[],
  ...options: [Pair, Pair, Pair, Pair]
) => ({ prompt, options, correct });

export type Clinic = {
  key: string;
  module: string;
  lesson: string;
  title: Pair;
  opening: Pair;
  theory: readonly Pair[];
  sources: readonly { label: Pair; url: string }[];
  figure:
    | Omit<Extract<ReadingFigure, { kind: "matrix" }>, "target" | "inline">
    | Omit<Extract<ReadingFigure, { kind: "plots" }>, "target" | "inline">
    | Omit<Extract<ReadingFigure, { kind: "flow" }>, "target" | "inline">;
  lab?: ClinicLab;
  worked: Pair;
  task: Pair;
  solution: Pair;
  check: {
    prompt: Pair;
    options: readonly [Pair, Pair, Pair];
    correct: 0 | 1 | 2;
  };
  applied?: ReturnType<typeof multi>;
};

export const fptFiling =
  "https://bctn2025.fpt.com/wp-content/uploads/2026/04/Annual-Report-2025.pdf";

export const clinicHeader = p("## Model clinic:", "## Phân tích mô hình:");
export const openingHeader = p(
  "### What to verify in the model clinic",
  "### Cần kiểm tra được gì khi vận dụng mô hình?",
);

export function clinicText(clinic: Clinic, language: 0 | 1) {
  const h = (en: string, vi: string) => (language ? vi : en);
  return [
    clinicHeader[language] + " " + clinic.title[language],
    ...clinic.theory.map((part) => part[language]),
    "::reading-figure clinic-" + clinic.key,
    h("### Worked example", "### Ví dụ có lời giải"),
    clinic.worked[language],
    ...(clinic.lab ? ["::model-clinic-lab " + clinic.lab] : []),
    h(
      "### Try it before opening the solution",
      "### Tự làm trước khi xem lời giải",
    ),
    clinic.task[language],
    "::reading-answer\n" + clinic.solution[language] + "\n::end-reading-answer",
    h(
      "### Sources and further reading",
      "### Nguồn số liệu và tài liệu đọc thêm",
    ) +
      "\n\n" +
      clinic.sources
        .map(({ label, url }) => "- [" + label[language] + "](" + url + ")")
        .join("\n"),
  ].join("\n\n");
}
