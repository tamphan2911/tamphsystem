import { dataVisualizationId } from "./model";

export const timeSeriesKey = `${dataVisualizationId}-time-series`;
export const monthlyCountsId = "dataviz-monthly-counts-and-gaps";
export const monthlyTrendsId = "dataviz-monthly-index";
export const monthlyRollingId = "dataviz-monthly-moving-average";

export const months = Array.from({ length: 9 }, (_, i) => `2025-0${i + 1}`);
export const monthlyCounts = {
  desk: [40, 44, 0, 48, 52, 56, 50, 58, 60],
  online: [160, 168, 176, null, 190, 192, 200, 210, 220],
} as const;
export const recoveredApril = 184;

export function trailingMean(
  values: readonly (number | null)[],
  width: number,
) {
  if (!Number.isInteger(width) || width < 1)
    throw new RangeError("Width must be a positive integer.");
  return values.map((_, i) => {
    if (i + 1 < width) return null;
    const window = values.slice(i + 1 - width, i + 1);
    if (window.some((v) => v === null)) return null;
    return window.reduce<number>((total, v) => total + (v ?? 0), 0) / width;
  });
}

export function rebase(values: readonly (number | null)[], base: number) {
  const denominator = values[base];
  if (denominator == null || denominator <= 0) return values.map(() => null);
  return values.map((v) => (v == null ? null : (100 * v) / denominator));
}

export function contiguousMarks(values: readonly (number | null)[]) {
  const segments: (readonly [number, number])[][] = [];
  let segment: (readonly [number, number])[] = [];
  values.forEach((value, month) => {
    if (value === null) {
      if (segment.length) segments.push(segment);
      segment = [];
    } else {
      segment.push([month + 1, value]);
    }
  });
  if (segment.length) segments.push(segment);
  return segments;
}
