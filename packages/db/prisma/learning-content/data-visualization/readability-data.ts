import { dataVisualizationId } from "./model";

export const readabilityKey = `${dataVisualizationId}-readability`;
export const overlapFigureId = "dataviz-visible-multiplicity";
export const capstoneId = `${readabilityKey}-chart-audit-capstone`;
export const channels = ["desk", "online"] as const;

// Each repeated value represents a separate observed request.
export const practiceWaits = {
  desk: [5, 5, 5, 10, 10, 15, 20],
  online: [5, 10, 10, 10, 15, 15, 20, 20],
} as const;

export function stackWaits(values: readonly number[]) {
  const counts = new Map<number, number>();
  return values.map((wait) => {
    const level = (counts.get(wait) ?? 0) + 1;
    counts.set(wait, level);
    return [wait, level] as const;
  });
}

// One row per observed request, with the status at a fixed reporting cutoff.
export const auditMonths = ["2025-10", "2025-11", "2025-12"] as const;
export const auditLog = {
  desk: [
    [
      [4, "on_time"],
      [5, "on_time"],
      [9, "late"],
      [null, "open"],
    ],
    [
      [4, "on_time"],
      [4, "on_time"],
      [7, "late"],
      [8, "on_time"],
      [null, "open"],
    ],
    [
      [3, "on_time"],
      [5, "on_time"],
      [5, "on_time"],
      [10, "late"],
      [11, "on_time"],
      [null, "open"],
    ],
  ],
  online: [
    [
      [4, "on_time"],
      [9, "on_time"],
      [14, "late"],
      [15, "late"],
      [null, "open"],
      [null, "open"],
    ],
    [],
    [
      [4, "on_time"],
      [5, "on_time"],
      [8, "on_time"],
      [9, "late"],
      [11, "late"],
      [12, "on_time"],
      [null, "open"],
      [null, "open"],
    ],
  ],
} as const;
