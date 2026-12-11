import { dataVisualizationId } from "./model";

export const relationshipsKey = `${dataVisualizationId}-relationships`;
export const branchScatterId = "dataviz-branch-relationship";
export const branchMeanId = "dataviz-branch-mean-uncertainty";

// Each record describes a distinct branch in the same reporting week.
export const branchGroups = {
  neighborhood: [
    [4, 9],
    [5, 8],
    [6, 7],
    [7, 7],
    [8, 6],
    [9, 5],
  ],
  regional: [
    [8, 18],
    [9, 17],
    [10, 16],
    [11, 16],
    [12, 15],
    [13, 14],
  ],
} as const;
export const additionalBranch = [9, 13] as const;

type Observation = readonly [agents: number, wait: number];

export function fitBranchLine(rows: readonly Observation[]) {
  const n = rows.length;
  const xMean = rows.reduce((sum, [x]) => sum + x, 0) / n;
  const yMean = rows.reduce((sum, [, y]) => sum + y, 0) / n;
  const numerator = rows.reduce(
    (sum, [x, y]) => sum + (x - xMean) * (y - yMean),
    0,
  );
  const denominator = rows.reduce((sum, [x]) => sum + (x - xMean) ** 2, 0);
  if (!(denominator > 0))
    throw new Error("At least two distinct x values are required.");
  const slope = numerator / denominator;
  return { slope, predict: (x: number) => yMean + slope * (x - xMean) };
}

export function branchMean95(rows: readonly Observation[]) {
  // Two-sided Student t quantile at 0.975, with 5 degrees of freedom.
  if (rows.length !== 6)
    throw new Error("This teaching calculation requires six branches.");
  const mean = rows.reduce((sum, [, y]) => sum + y, 0) / rows.length;
  const sd = Math.sqrt(
    rows.reduce((sum, [, y]) => sum + (y - mean) ** 2, 0) / (rows.length - 1),
  );
  const margin = (2.5705818356363146 * sd) / Math.sqrt(rows.length);
  return { mean, lower: mean - margin, upper: mean + margin };
}
