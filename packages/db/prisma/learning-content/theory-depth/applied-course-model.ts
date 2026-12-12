import type { FigureText } from "../lesson-figures/model";
import type { EconomicsModelKey } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { modelNote, sectionDepth } from "./model";

export const a = modelNote;
type Note = ReturnType<typeof a>;
const workshop = { type: "LESSON_WORKSHOP" } as const;
const practice = { type: "LESSON_EXPLORATION" } as const;

type Opening = {
  note: Note;
  reading: readonly [string, string];
  example: FigureText;
  check: FigureText;
  figure?: string;
  lab?: EconomicsModelKey;
};
type Activity = readonly [id: string, note: Note, figure?: string];

export function appliedUnit(
  course: string, key: string, opening: Opening,
  activities: readonly Activity[], review: Note, reviewId = "textbook-chapter-practice-v1",
) {
  return sectionDepth(course, key, [
    ["introduction", opening.note, { figure: opening.figure, lab: opening.lab, openingReading: {
      title: opening.note[0], reference: opening.reading, example: opening.example, check: opening.check,
    } }],
    ...activities.map(([id, note, figure]) => [id, note, { ...workshop, figure }] as const),
    [reviewId, review, practice],
  ]);
}
