import type { ReadingPractice } from "../reading-structure";

export type PracticeBank = Readonly<Record<string, ReadingPractice>>;

export function practice(
  question: string,
  questionVi: string,
  solution: string,
  solutionVi: string,
): ReadingPractice {
  return [
    [question, questionVi],
    [solution, solutionVi],
  ];
}
