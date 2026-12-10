import { pairs, type Wording } from "../econometrics/exam-design";

type Cards = readonly (readonly [Wording, Wording])[];

export function examUnit(read: Cards, concepts: Cards, audit: Cards) {
  if (read.length < 10 || concepts.length < 5 || audit.length < 5) {
    throw new Error(
      "Statistics exams need at least ten decisions and five cards in each matching family.",
    );
  }
  return { read: pairs(read), concepts: pairs(concepts), audit: pairs(audit) };
}
