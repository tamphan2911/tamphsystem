import { p } from "../textbook-path/model";
import { marketPrinciples } from "./question-topics";
import { marketPdf, marketReadings, vietnamMarketCourseId } from "./reference";

type Text = ReturnType<typeof p>;
export type MarketChapter = {
  key: string;
  title: Text;
  reading: keyof typeof marketReadings;
  additionalReading?: keyof typeof marketReadings;
  introductionNotes?: readonly Text[];
  focus: Text;
  objective: Text;
  concepts: readonly (readonly [
    key: string,
    title: Text,
    ...paragraphs: Text[],
  ])[];
  application: readonly [title: Text, evidence: Text, task: Text, answer: Text];
  sources: readonly (readonly [label: string, url: string])[];
};

export const marketModuleId = (key: string) =>
  vietnamMarketCourseId + "-" + key;
const body = (blocks: Text[], lang: 0 | 1) =>
  blocks.map((part) => part[lang]).join("\n\n");
export const figure = (key: string) =>
  p("::reading-figure " + key, "::reading-figure " + key);
const header = (text: Text) => p("## " + text[0], "## " + text[1]);
const practice = (task: Text, answer: Text): Text[] => [
  header(p("Try it yourself", "Tự kiểm tra")),
  task,
  p("::reading-answer", "::reading-answer"),
  answer,
  p("::end-reading-answer", "::end-reading-answer"),
];

export function marketModuleRows(chapter: MarketChapter) {
  const moduleId = marketModuleId(chapter.key);
  const session = (
    key: string,
    type:
      | "LESSON_INTRODUCTION"
      | "LESSON_TEXT"
      | "LESSON_WORKSHOP"
      | "LESSON_EXPLORATION",
    title: Text,
    minutes: number,
    blocks: Text[],
  ) => ({
    id: moduleId + "-" + key,
    type,
    title: title[0],
    titleVi: title[1],
    content: body(blocks, 0),
    contentVi: body(blocks, 1),
    estimatedMinutes: minutes,
  });
  const reading = marketReadings[chapter.reading];
  const link = marketPdf(chapter.reading);
  const pages = reading.pages.join("–");
  const [title, evidence, task, answer] = chapter.application;
  const [topic, correct, misconception] = marketPrinciples[chapter.key]![0]!;
  const [, other] = marketPrinciples[chapter.key]![1]!;
  const check = {
    prompt: `Which statement about this topic is accurate: ${topic[0]}?`,
    promptVi: `Nhận định nào đúng về chủ đề này: ${topic[1]}?`,
    options: [misconception[0], correct[0], other[0]],
    optionsVi: [misconception[1], correct[1], other[1]],
    correct: 1,
    explanation: correct[0],
    explanationVi: correct[1],
  };
  const sources = chapter.sources
    .map(([label, url]) => "- " + label + " · [Source](" + url + ")")
    .join("\n");
  return {
    id: moduleId,
    title: chapter.title[0],
    titleVi: chapter.title[1],
    lessons: [
      session("introduction", "LESSON_INTRODUCTION", chapter.title, 7, [
        header(p("Learning objectives", "Mục tiêu học tập")),
        chapter.objective,
        header(p("Topics covered", "Nội dung chính")),
        p(
          chapter.concepts
            .map((entry, i) => i + 1 + ". " + entry[1][0])
            .join("\n"),
          chapter.concepts
            .map((entry, i) => i + 1 + ". " + entry[1][1])
            .join("\n"),
        ),
        header(p("Reading downloads", "Tải tài liệu đọc")),
        p(
          `[OECD 2026: ${reading.label[0]}, pp. ${pages} (English PDF)](${link})\n\n${chapter.focus[0]}`,
          `[OECD 2026: ${reading.label[1]}, tr. ${pages} (PDF tiếng Anh)](${link})\n\n${chapter.focus[1]}`,
        ),
        ...(chapter.additionalReading
          ? [
              p(
                `[Additional reading: ${marketReadings[chapter.additionalReading].label[0]} (English PDF)](${marketPdf(chapter.additionalReading)})`,
                `[Đọc thêm: ${marketReadings[chapter.additionalReading].label[1]} (PDF tiếng Anh)](${marketPdf(chapter.additionalReading)})`,
              ),
            ]
          : []),
        header(p("Official sources", "Nguồn chính thức")),
        p(sources, sources),
        ...(chapter.introductionNotes ?? []),
      ]),
      ...chapter.concepts.map(([key, title, ...parts]) =>
        session(key, "LESSON_TEXT", title, 15, parts),
      ),
      {
        ...session("application", "LESSON_WORKSHOP", title, 18, [
          header(p("Evidence and assumptions", "Dữ liệu và giả định")),
          evidence,
          ...practice(task, answer),
        ]),
        completionCheck: check,
      },
    ],
  };
}
