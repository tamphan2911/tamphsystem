import type { Text } from "./types";

export const p = (en: string, vi: string): Text => [en, vi];
export const vn = (n: number) => String(n).replace(".", ",");

export type CompositeCase = {
  input: Text;
  result: Text;
  check: Text;
  errors: readonly [Text, Text];
};
export type CompositeCases = Record<
  string,
  readonly [
    (n: number) => CompositeCase,
    (n: number) => CompositeCase,
    (n: number) => CompositeCase,
    (n: number) => CompositeCase,
  ]
>;
