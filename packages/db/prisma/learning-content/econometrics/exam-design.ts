import type { Pair, Text } from "../large-scale-data-analytics/review-builder";

// Both decisions must follow from the evidence without relying on the chapter's lab.
export type ExamCase = readonly [
  evidence: Text,
  interpretation: Text,
  check: Text,
  wrongInterpretation: Text,
  wrongCheck: Text,
];

export type ExamSection = {
  cases: readonly ExamCase[];
  match: readonly Pair[];
  diagnose: readonly Pair[];
};

// A compact authoring format keeps the English and Vietnamese choices adjacent.
export type Wording = `${string}|${string}`;
export const words = (line: Wording): Text => {
  const [en, vi, ...rest] = line.split("|");
  if (!en?.trim() || !vi?.trim() || rest.length) {
    throw new Error(`Malformed bilingual exam wording: ${line}`);
  }
  return [en, vi];
};

export const item = (
  evidence: Wording,
  interpretation: Wording,
  check: Wording,
  wrongInterpretation: Wording,
  wrongCheck: Wording,
): ExamCase => [
  words(evidence),
  words(interpretation),
  words(check),
  words(wrongInterpretation),
  words(wrongCheck),
];

export const pairs = (rows: readonly (readonly [Wording, Wording])[]): Pair[] =>
  rows.map(([left, right]) => [words(left), words(right)]);
