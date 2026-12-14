import { readingSection } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type TextbookSection,
} from "../textbook-path/model";

type Text = ReturnType<typeof p>;
export const dataVisualizationId = "data-visualization";
export const galleryPrefix = dataVisualizationId + "-python-";
export const visualBook = {
  author: "Claus O. Wilke",
  title: "Fundamentals of Data Visualization",
  edition: p("1st edition (2019)", "Ấn bản thứ nhất (2019)"),
  url: "https://clauswilke.com/dataviz/",
};
export const visualMaterials = `/course-materials/practice/${dataVisualizationId}`;

export function visualUnit(
  section: TextbookSection,
  title: Text,
  outcomes: readonly Text[],
  workshop: {
    key: string;
    title: Text;
    body: Text;
    minutes: number;
  },
) {
  const authored = lessonRows(section);
  const introduction = (locale: 0 | 1) =>
    [
      textbookMap(section, locale),
      readingSection(
        p("What you will be able to do", "Kết quả cần đạt"),
        outcomes.map((row) => `- ${row[locale]}`).join("\n"),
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
        estimatedMinutes: 7,
        content: introduction(0),
        contentVi: introduction(1),
      },
      ...authored.texts.map(({ after: _, ...row }) => ({
        ...row,
        type: "LESSON_TEXT" as const,
      })),
      {
        key: workshop.key,
        title: workshop.title[0],
        titleVi: workshop.title[1],
        type: "LESSON_WORKSHOP" as const,
        estimatedMinutes: workshop.minutes,
        content: workshop.body[0],
        contentVi: workshop.body[1],
      },
      { ...authored.review, type: "LESSON_EXPLORATION" as const },
    ],
  };
}
