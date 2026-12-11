import { readingSection } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

type Text = ReturnType<typeof p>;
export const econometricsTwoId = "econometrics-2";
export const advancedEconometricsBook = {
  author: "Scott Cunningham",
  title: "Causal Inference: The Remix",
  edition: p("2nd edition (2026)", "Ấn bản thứ 2 (2026)"),
  url: "https://mixtape.scunning.com/",
};
export const potentialOutcomesChapter =
  advancedEconometricsBook.url + "03-potential_outcomes_and_randomization";
export const econometricsTwoMaterials = `/course-materials/practice/${econometricsTwoId}`;

export function advancedEconometricsUnit(
  section: TextbookSection,
  title: Text,
  outcomes: readonly Text[],
  lab: { key: string; title: Text; body: Text; minutes: number },
) {
  const authored = lessonRows(section);
  const introduction = (locale: 0 | 1) =>
    [
      textbookMap(section, locale),
      readingSection(
        p("Learning outcomes", "Kết quả cần đạt"),
        outcomes.map((outcome) => `- ${outcome[locale]}`).join("\n"),
        locale,
      ),
    ].join("\n\n");
  return {
    id: section.moduleId,
    title: title[0],
    titleVi: title[1],
    lessons: [
      {
        key: section.introKey,
        title: title[0],
        titleVi: title[1],
        type: "LESSON_INTRODUCTION" as const,
        content: introduction(0),
        contentVi: introduction(1),
        estimatedMinutes: 8,
      },
      ...authored.texts.map(({ after: _, ...row }) => ({
        ...row,
        type: "LESSON_TEXT" as const,
      })),
      {
        key: lab.key,
        title: lab.title[0],
        titleVi: lab.title[1],
        type: "LESSON_WORKSHOP" as const,
        content: lab.body[0],
        contentVi: lab.body[1],
        estimatedMinutes: lab.minutes,
      },
      { ...authored.review, type: "LESSON_EXPLORATION" as const },
    ],
  };
}
