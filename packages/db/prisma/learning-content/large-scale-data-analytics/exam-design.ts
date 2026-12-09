import { b } from "./contract";
import {
  type Bank,
  type Choice,
  type ChoiceFamily,
  type Pair,
} from "./review-builder";

export type ExamBank = Omit<Bank, "medium">;

export function examBank(
  easy: [ChoiceFamily, ChoiceFamily],
  match: readonly Pair[],
  advanced:
    { choose: [ChoiceFamily, ChoiceFamily] } | { diagnose: readonly Pair[] },
): ExamBank {
  return {
    easy,
    match,
    hard: "choose" in advanced ? advanced.choose : [],
    diagnose: "diagnose" in advanced ? advanced.diagnose : [],
  };
}

const scenarios = [
  { hub: "BAY", deadline: 6, measured: 5 },
  { hub: "CANAL", deadline: 12, measured: 8 },
  { hub: "DELTA", deadline: 18, measured: 11 },
  { hub: "PORT", deadline: 24, measured: 14 },
  { hub: "RIDGE", deadline: 48, measured: 17 },
] as const;

export const five = (
  key: string,
  build: (
    context: (en: string, vi: string) => ReturnType<typeof b>,
    data: (typeof scenarios)[number],
  ) => Choice,
): ChoiceFamily => ({
  key,
  cases: scenarios.map((data) =>
    build(
      (en, vi) => b(`At ${data.hub}, ${en}`, `Tại ${data.hub}, ${vi}`),
      data,
    ),
  ),
});

export const pair = (
  en: string,
  vi: string,
  result: string,
  resultVi: string,
): Pair => [b(en, vi), b(result, resultVi)];
