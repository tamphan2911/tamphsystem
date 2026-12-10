import { readingSection } from "../reading-structure";
import {
  lessonRows,
  p,
  textbookMap,
  type Concept,
  type Passage,
  type ReviewItem,
  type TextbookSection,
} from "../textbook-path/model";

type Text = ReturnType<typeof p>;
export const statisticsCourseId = "statistics";
export const openIntroStatistics = {
  title: "OpenIntro Statistics",
  author: "David M. Diez, Mine Çetinkaya-Rundel, and Christopher D. Barr",
  edition: p("4th edition (2019)", "Ấn bản thứ tư (2019)"),
  url: "https://www.openintro.org/book/os/",
};
const pdf = "https://www.openintro.org/go/?id=os4_for_screen_reader_orig";
export const statisticsBookPage = (page: number) => `${pdf}#page=${page}`;

export function bookPassage(page: number, label: string): Passage {
  return [`OpenIntro 4e, ${label}`, statisticsBookPage(page)];
}

export function vietnamesePassage(
  chapter: number,
  page: number,
  label: string,
): Passage {
  return [
    label,
    `https://www.openintro.org/go/?id=os4_vn_ch${chapter}#page=${page}`,
  ];
}

export function statisticsChapter(input: {
  key: string;
  title: Text;
  bookRange: Text;
  map: Text;
  outcomes: readonly Text[];
  concepts: readonly Concept[];
  practice: readonly ReviewItem[];
  practiceSource: Text;
  links: readonly Passage[];
  workshop: { key: string; title: Text; content: Text; minutes: number };
}) {
  const section: TextbookSection = {
    moduleId: statisticsCourseId + "-" + input.key,
    introKey: "introduction",
    coreKeys: [],
    bookRange: input.bookRange,
    map: input.map,
    concepts: input.concepts,
    review: input.practice,
    reviewLinks: input.links,
    practiceSource: input.practiceSource,
  };
  const authored = lessonRows(section);
  const introduction = (locale: 0 | 1) =>
    [
      textbookMap(section, locale),
      readingSection(
        p("What you will be able to do", "Kết quả cần đạt"),
        input.outcomes.map((outcome) => "- " + outcome[locale]).join("\n"),
        locale,
      ),
    ].join("\n\n");
  return {
    key: input.key,
    title: input.title,
    section,
    lessons: [
      {
        key: section.introKey,
        title: input.title[0],
        titleVi: input.title[1],
        content: introduction(0),
        contentVi: introduction(1),
        type: "LESSON_INTRODUCTION" as const,
        estimatedMinutes: 5,
      },
      ...authored.texts.map(({ after: _, ...row }) => ({
        ...row,
        type: "LESSON_TEXT" as const,
      })),
      {
        key: input.workshop.key,
        title: input.workshop.title[0],
        titleVi: input.workshop.title[1],
        content: input.workshop.content[0],
        contentVi: input.workshop.content[1],
        type: "LESSON_WORKSHOP" as const,
        estimatedMinutes: input.workshop.minutes,
      },
      { ...authored.review, type: "LESSON_EXPLORATION" as const },
    ],
  };
}
