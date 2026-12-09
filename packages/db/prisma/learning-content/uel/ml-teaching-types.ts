import type { Text } from "./types";

export const p = (en: string, vi: string): Text => [en, vi];

export type TeachingUnit = {
  concept: string;
  title: Text;
  problem: Text;
  table: {
    headers: readonly Text[];
    rows: readonly (readonly (string | Text)[])[];
  };
  steps: readonly Text[];
  boundary: Text;
  exercise: Text;
  answer: Text;
  choices: readonly [Text, Text, Text];
  worksheet: {
    title: Text;
    setup: Text;
    tasks: readonly Text[];
    checks: readonly Text[];
  };
  source?: readonly [title: string, url: string, purpose: Text];
};
