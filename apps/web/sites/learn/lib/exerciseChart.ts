export type ExerciseChart = {
  title: string;
  x: string;
  y: string;
  labels: string[];
  edges?: number[];
  series: { label: string; values: (number | null)[] }[];
  kind: "bars" | "lines";
};

export function readExerciseChart(text: string): ExerciseChart | undefined {
  try {
    const value = JSON.parse(text);
    const label = (s: unknown): s is string =>
      typeof s === "string" && !!s.trim() && s.length <= 150;
    if (
      !value ||
      !label(value.title) ||
      !label(value.x) ||
      !label(value.y) ||
      !["bars", "lines"].includes(value.kind) ||
      !Array.isArray(value.labels) ||
      value.labels.length < 2 ||
      value.labels.length > 8 ||
      !value.labels.every(label) ||
      !Array.isArray(value.series) ||
      !value.series.length ||
      value.series.length > 3 ||
      (value.edges !== undefined &&
        (value.kind !== "bars" ||
          !Array.isArray(value.edges) ||
          value.edges.length !== value.labels.length + 1 ||
          !value.edges.every(
            (edge: unknown, i: number) =>
              typeof edge === "number" &&
              Number.isFinite(edge) &&
              Math.abs(edge) <= 1e9 &&
              (i === 0 || edge > value.edges[i - 1]),
          ) ||
          value.series.length !== 1)) ||
      !value.series.every(
        (entry: ExerciseChart["series"][number]) =>
          entry &&
          label(entry.label) &&
          Array.isArray(entry.values) &&
          entry.values.length === value.labels.length &&
          entry.values.some((v) => typeof v === "number") &&
          entry.values.every(
            (v) =>
              v === null ||
              (typeof v === "number" &&
                Number.isFinite(v) &&
                Math.abs(v) <= 1e9),
          ),
      )
    )
      return;
    return value as ExerciseChart;
  } catch {
    return;
  }
}
