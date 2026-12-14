import { p } from "../../textbook-path/model";

export { p };
export type Pair = ReturnType<typeof p>;
export type Recipe = {
  key: string;
  title: Pair;
  theory: Pair;
  read: Pair;
  labels: readonly Pair[];
  code: string;
  params: readonly [start: string, exercise: string, solution: string];
  task: Pair;
  answer: Pair;
  check: string;
  chapter: string;
  gallery: string;
};

export const recipe = (
  key: string,
  title: Pair,
  chapter: string,
  gallery: string,
  theory: Pair,
  read: Pair,
  labels: readonly Pair[],
  code: string,
  params: Recipe["params"],
  task: Pair,
  answer: Pair,
  check: string,
): Recipe => ({
  key,
  title,
  chapter,
  gallery,
  theory,
  read,
  labels,
  code: code.trim(),
  params,
  task,
  answer,
  check: check.trim(),
});

export function pythonCode(item: Recipe, lang: 0 | 1) {
  return [
    "import numpy as np",
    "import matplotlib.pyplot as plt",
    ...(item.code.includes("sns.")
      ? ["import pandas as pd", "import seaborn as sns"]
      : []),
    ...(item.code.includes("stats.") ? ["from scipy import stats"] : []),
    "",
    "labels = " + JSON.stringify(item.labels.map((label) => label[lang])),
    item.code,
  ].join("\n");
}
