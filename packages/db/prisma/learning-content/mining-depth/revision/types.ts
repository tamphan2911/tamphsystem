import { p, type FigureText } from "../../lesson-figures/model";

export type Pair = FigureText;
export const t = p;
export type Topic = {
  key: string;
  title: Pair;
  explanation: Pair;
  use: Pair;
  check: Pair;
};
export const topic = (
  key: string,
  title: Pair,
  explanation: Pair,
  use: Pair,
  check: Pair,
): Topic => ({ key, title, explanation, use, check });

export type Section = {
  key: string;
  question: Pair;
  opening: Pair;
  sequence: Pair;
  workshop: Pair;
  review: Pair;
  topics: readonly Topic[];
};
