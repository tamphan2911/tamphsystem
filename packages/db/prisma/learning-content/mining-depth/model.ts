import { p, type ReadingFigure } from "../lesson-figures/model";

export type Pair = ReturnType<typeof p>;
export const t = p;
export const h = (heading: Pair, text: Pair): Pair =>
  t(
    "### " + heading[0] + "\n\n" + text[0],
    "### " + heading[1] + "\n\n" + text[1],
  );
export const link = (label: Pair, url: string): Pair =>
  t("[" + label[0] + "](" + url + ")", "[" + label[1] + "](" + url + ")");
export const solution = (text: Pair): Pair =>
  t(
    "::reading-answer\n" + text[0] + "\n::end-reading-answer",
    "::reading-answer\n" + text[1] + "\n::end-reading-answer",
  );
export const fig = (key: string): Pair =>
  t("::reading-figure " + key, "::reading-figure " + key);
export const lab = (key: "histogram" | "scatter"): Pair =>
  t("::mining-viz " + key, "::mining-viz " + key);
export const weka = (page: number) =>
  link(
    t(
      "Weka Workbench (4th-edition appendix)",
      "Phụ lục Weka Workbench của giáo trình ấn bản 4",
    ),
    "https://ml.cms.waikato.ac.nz/weka/Witten_et_al_2016_appendix.pdf#page=" +
      page,
  );
export const chapter = (part: string, section: Pair) =>
  link(section, "https://doi.org/10.1016/B978-0-12-804291-5." + part);
export type Lesson = {
  id: string;
  title: Pair;
  theory: readonly Pair[];
  evidence: readonly Pair[];
  practice: Pair;
  answer: Pair;
  reading: readonly Pair[];
  question?: {
    prompt: Pair;
    correct: number;
    options: readonly [Pair, Pair, Pair];
  };
};
export type Figures = Record<string, ReadingFigure>;
export const heading = t(
  "## Theory in practice:",
  "## Từ lý thuyết đến phân tích:",
);
export function renderLesson(lesson: Lesson, lang: 0 | 1) {
  return [
    heading[lang] + " " + lesson.title[lang],
    ...[...lesson.theory, ...lesson.evidence].map((part) => part[lang]),
    t("### Practice and discussion", "### Tự luyện và thảo luận")[lang],
    lesson.practice[lang],
    solution(lesson.answer)[lang],
    t("### Assigned reading and data", "### Tài liệu đọc và dữ liệu")[lang],
    lesson.reading.map((part) => "- " + part[lang]).join("\n"),
  ].join("\n\n");
}
