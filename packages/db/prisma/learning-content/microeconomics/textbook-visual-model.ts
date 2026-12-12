import {
  independentPractice,
  readingSection,
  type ReadingPractice,
} from "../reading-structure";
import type { LocalText } from "./types";

export type ChapterReading = {
  theory: readonly (readonly [heading: LocalText, explanation: LocalText])[];
  illustration: LocalText;
  practice: ReadingPractice;
  source?: readonly [label: string, slug: string];
};

export const t = (en: string, vi: string): LocalText => [en, vi];
export const visual = (id: string) => `::reading-figure micro-chapter-${id}`;

export function expandChapterReading(
  body: string,
  plan: ChapterReading,
  lang: 0 | 1,
) {
  const sourceHeading = lang
    ? "## Đọc trong giáo trình\n\n"
    : "## Read in the textbook\n\n";
  const sourceStart = body.indexOf(sourceHeading);
  if (sourceStart < 0) return body;
  const extraSource = plan.source
    ? `[OpenStax ${plan.source[0]}](https://openstax.org/books/principles-microeconomics-3e/pages/${plan.source[1]})${lang ? " (tiếng Anh)" : ""}.`
    : null;
  const sourceTail = body.slice(sourceStart);
  const practiceStart = sourceTail.indexOf("\n\n## ", sourceHeading.length);
  const source =
    practiceStart < 0 ? sourceTail : sourceTail.slice(0, practiceStart);
  const existingPractice =
    practiceStart < 0 ? null : sourceTail.slice(practiceStart + 2);
  return [
    ...plan.theory.map(([heading, text]) =>
      readingSection(heading, text[lang], lang),
    ),
    source,
    extraSource,
    readingSection(
      t("Read the illustration", "Đọc hình và bảng"),
      plan.illustration[lang],
      lang,
    ),
    independentPractice(plan.practice, lang),
    existingPractice,
  ]
    .filter(Boolean)
    .join("\n\n");
}
