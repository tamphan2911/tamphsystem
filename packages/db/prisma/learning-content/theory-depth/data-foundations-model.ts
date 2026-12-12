import { p, type FigureText } from "../lesson-figures/model";
import { statsPage } from "../textbook-path/basic-data-statistics";
import { modelNote, sectionDepth } from "./model";

const c = "basic-data-analysis";
const w = {type: "LESSON_WORKSHOP"} as const;
const i = {type: "LESSON_INTERACTIVE"} as const;
const e = {type: "LESSON_EXPLORATION"} as const;
const v = {type: "LESSON_VIDEO"} as const;
const o = {type: "LESSON_INTRODUCTION"} as const;

type Note = ReturnType<typeof modelNote>;
type Topic = readonly [key: string, note: Note, worked: FigureText, practice: FigureText];
type Unit = {
  opening: Note;
  title: FigureText;
  example: FigureText;
  check: FigureText;
  reading: readonly [string, string];
  concepts: readonly (readonly [key: string, note: Note])[];
  topics: readonly Topic[];
  bridge: Note;
  studio: Note;
  workshop: readonly [key: string, note: Note];
  memo: Note;
  review: Note;
  video?: readonly [key: string, note: Note];
  figure?: string;
};

export const s = statsPage;
export const n = (en: string, vi: string, body: FigureText, limit: FigureText): Note =>
  [p(en, vi), body, limit];

export function dataUnit(key: string, unit: Unit) {
  const lab = `uel-basic-data-${key}`;
  const [title, theory, limit] = unit.studio;
  return sectionDepth(c, key, [
    ["textbook-introduction-v1", unit.opening, { ...o, figure: unit.figure, openingReading: {
      title: unit.title, example: unit.example, check: unit.check, reference: unit.reading,
    }}],
    ...unit.concepts,
    ...unit.topics.flatMap(([stem, note, worked, practice]) => [
      [`${stem}-concept`, note] as const,
      [`${stem}-worked`, n("Set up the worked comparison", "Chuẩn bị phép so có lời giải", worked, note[2]), w] as const,
      [`${stem}-practice`, n("Check the evidence before applying the rule", "Kiểm tra bằng chứng trước khi áp quy tắc", practice, note[2]), w] as const,
    ]),
    [`${key}-brief`, unit.bridge],
    [`${lab}-reading`, unit.studio],
    [`${lab}-lab`, n("Predict the indicator before moving the control", "Dự đoán chỉ tiêu trước khi đổi điều khiển", theory, limit), i],
    [`${lab}-practice`, [title, theory, unit.check], w],
    [...unit.workshop, w],
    [`${key}-decision-memo`, unit.memo, w],
    ["textbook-chapter-practice-v1", unit.review, e],
    ...(unit.video ? [[...unit.video, v] as const] : []),
  ]);
}
