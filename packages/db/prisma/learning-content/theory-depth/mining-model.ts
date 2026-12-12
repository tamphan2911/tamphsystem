import { p, type FigureText } from "../lesson-figures/model";
import { modelNote as n, sectionDepth, type TheoryTarget } from "./model";

type Lesson = ReturnType<typeof n>;
type Topic = readonly [
  key: string, concept: Lesson, workedPrompt: FigureText, practicePrompt: FigureText,
];

export const topic = (key: string, concept: Lesson, worked: FigureText, practice: FigureText): Topic =>
  [key, concept, worked, practice];

export function method(
  key: string, concept: FigureText, theory: FigureText, limit: FigureText,
  worked: FigureText = p("", ""), practice: FigureText = p("", ""),
): Topic {
  return topic(key, [concept, theory, limit], worked, practice);
}

type MiningUnit = {
  opening: Lesson;
  openingFigure?: string;
  title: FigureText;
  example: FigureText;
  check: FigureText;
  reading: readonly [string, string];
  textbook: readonly [suffix: string, lesson: Lesson];
  topics: readonly Topic[];
  studio: Lesson;
  spreadsheet: Lesson;
  memo: Lesson;
  review: Lesson;
  extras?: readonly [key: string, lesson: Lesson, kind: "LESSON_VIDEO" | "LESSON_EXPLORATION" | "LESSON_WORKSHOP"][];
};
const c = "data-mining";
const w = {type: "LESSON_WORKSHOP"} as const;
const e = {type: "LESSON_EXPLORATION"} as const;
const i = {type: "LESSON_INTERACTIVE"} as const;

export function miningUnit(key: string, unit: MiningUnit): TheoryTarget[] {
  const studio = `uel-mining-${key}`;
  const [th, explain, boundary] = unit.studio;
  return sectionDepth(c, key, [
    ["opening", unit.opening, {
      id: `${c}-${key}-${key}-brief`,
      type: "LESSON_INTRODUCTION",
      figure: unit.openingFigure,
      openingReading: {
        title: unit.title, example: unit.example, check: unit.check, reference: unit.reading,
      },
    }],
    unit.textbook,
    ...unit.topics.flatMap(([stem, concept, worked, practice]) => {
      const lessons: Parameters<typeof sectionDepth>[2][number][] = [[`${stem}-concept`, concept]];
      if (worked[0]) {
        lessons.push(
          [`${stem}-worked`, [p("Read the model before the worked example", "Đọc cơ chế trước khi xem ví dụ"), worked, concept[2]], w],
          [`${stem}-practice`, [p("Set up the comparison", "Chuẩn bị phép so sánh"), practice, concept[2]], w],
        );
      }
      return lessons;
    }),
    [`${studio}-reading`, unit.studio],
    [`${studio}-trace`, [p("Explain the result before opening the trace", "Tự giải thích trước khi xem lời giải từng bước"), explain, boundary], e],
    [`${studio}-lab`, [p("Predict what the changed input will do", "Dự đoán đầu vào thay đổi sẽ làm gì"), explain, unit.check], i],
    [`${studio}-practice`, [th, explain, unit.check], w],
    [`${studio}-code`, unit.spreadsheet, w],
    [`${key}-decision-memo`, unit.memo, w],
    ["textbook-chapter-practice-v1", unit.review, e],
    ...(unit.extras?.map(([id, lesson, type]) => [id, lesson, {type, id: id.startsWith("data-mining-") ? id : undefined}] as const) ?? []),
  ]);
}
