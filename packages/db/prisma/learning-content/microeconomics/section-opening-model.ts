import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import { readingLink } from "../reading-guides";
import { microReadingFocus, type MicroFile } from "./resource-plan";
import type { LocalText } from "./types";
import { t } from "./textbook-visual-model";

export type OpeningLesson = {
  title: LocalText;
  goals: readonly LocalText[];
  theory: readonly (readonly [LocalText, LocalText])[];
  comparison: readonly (readonly [LocalText, LocalText])[];
  example: LocalText;
  exampleFigure?: true;
  practice: ReadingPractice;
  reading: readonly MicroFile[];
  route: readonly LocalText[];
};

export const microOpeningId = (key: string) =>
  `microeconomics-${key}-campus-introduction-v1`;

export function microOpeningBody(
  key: string,
  plan: OpeningLesson,
  lang: 0 | 1,
) {
  const list = (items: readonly LocalText[], ordered = false) =>
    items
      .map((item, i) => `${ordered ? `${i + 1}.` : "-"} ${item[lang]}`)
      .join("\n");
  return [
    readingSection(
      t("Learning objectives", "Mục tiêu học tập"),
      list(plan.goals),
      lang,
    ),
    ...plan.theory.map(([title, text]) =>
      readingSection(title, text[lang], lang),
    ),
    readingSection(
      t("Textbook downloads", "Tải trích đoạn giáo trình"),
      [
        lang
          ? "Các trích đoạn dưới đây lấy từ *Principles of Microeconomics*, ấn bản thứ ba của OpenStax. Tải đúng mục được giao và đọc theo gợi ý bên dưới."
          : "These assigned excerpts are from OpenStax, *Principles of Microeconomics*, 3rd edition. Download the assigned passage and use the reading focus below each link.",
        ...plan.reading.map(
          (file) =>
            `- ${readingLink(file, lang)} ${microReadingFocus[file][lang]}`,
        ),
      ].join("\n\n"),
      lang,
    ),
    `::reading-figure micro-opening-${key}`,
    readingSection(
      t("Worked example", "Ví dụ có lời giải"),
      plan.example[lang],
      lang,
    ),
    ...(plan.exampleFigure
      ? [`::reading-figure micro-opening-example-${key}`]
      : []),
    independentPractice(plan.practice, lang),
    readingSection(
      t("How this section fits together", "Trình tự các bài trong phần"),
      list(plan.route, true),
      lang,
    ),
  ].join("\n\n");
}
