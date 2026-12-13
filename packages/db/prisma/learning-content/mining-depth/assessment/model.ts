import type { ExerciseChart } from "../../../../../../apps/web/sites/learn/lib/exerciseChart";
import { t, type Pair } from "../revision/types";

export { t, type Pair };
export const same = (s: string | number): Pair => t(String(s), String(s));
export const pick = (n: number, values: readonly number[]) =>
  values[n % values.length]!;
export const digits = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
  useGrouping: false,
});
export const number = (n: number): Pair =>
  t(digits.format(n), digits.format(n).replace(".", ","));
export type Evidence =
  | { table: { columns: readonly Pair[]; rows: readonly (readonly Pair[])[] } }
  | {
      chart: {
        kind: ExerciseChart["kind"];
        title: Pair;
        x: Pair;
        y: Pair;
        labels: readonly Pair[];
        edges?: number[];
        series: readonly (readonly [Pair, (number | null)[]])[];
      };
    };
export type Item = {
  ask: Pair;
  options: readonly Pair[];
  correct: readonly number[];
  rationale: Pair;
};
export type Case = {
  context: Pair;
  evidence: Evidence;
  items: readonly [Item, Item, Item, Item];
};
export type CaseFamily = {
  key: string;
  lessons: readonly [string, string, string, string];
  build: (variant: number) => Case;
};
export const table = (
  columns: readonly Pair[],
  rows: readonly (readonly Pair[])[],
): Evidence => ({ table: { columns, rows } });
export const chart = (
  kind: ExerciseChart["kind"],
  title: Pair,
  x: Pair,
  y: Pair,
  labels: readonly Pair[],
  series: readonly (readonly [Pair, (number | null)[]])[],
  edges?: number[],
): Evidence => ({ chart: { kind, title, x, y, labels, series, edges } });
export const one = (
  ask: Pair,
  answer: Pair,
  wrongA: Pair,
  wrongB: Pair,
  rationale: Pair,
): Item => ({
  ask,
  options: [answer, wrongA, wrongB],
  correct: [0],
  rationale,
});
export const two = (
  ask: Pair,
  a: Pair,
  b: Pair,
  c: Pair,
  d: Pair,
  rationale: Pair,
): Item => ({ ask, options: [a, b, c, d], correct: [0, 1], rationale });

export function promptFor(question: Case, item: Item, lang: 0 | 1) {
  const evidence = question.evidence;
  let display: string;
  if ("table" in evidence) {
    const { columns, rows } = evidence.table;
    const line = (values: readonly string[]) =>
      "| " + values.join(" | ") + " |";
    display = [
      line(columns.map((column) => column[lang])),
      line(columns.map(() => "---")),
      ...rows.map((row) => line(row.map((value) => value[lang]))),
    ].join("\n");
  } else {
    const { kind, title, x, y, labels, series, edges } = evidence.chart;
    const rendered: ExerciseChart = {
      kind,
      title: title[lang],
      x: x[lang],
      y: y[lang],
      labels: labels.map((label) => label[lang]),
      ...(edges ? { edges } : {}),
      series: series.map(([label, values]) => ({ label: label[lang], values })),
    };
    display = "```learn-chart\n" + JSON.stringify(rendered) + "\n```";
  }
  return [question.context[lang], display, item.ask[lang]].join("\n\n");
}
