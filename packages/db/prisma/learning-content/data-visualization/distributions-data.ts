import { dataVisualizationId } from "./model";

export const distributionsKey = `${dataVisualizationId}-distributions`;
export const distributionsWorkshopId = `${distributionsKey}-compare-service-waits`;
export const waitDensityFigureId = "dataviz-wait-density";
export const waitCdfFigureId = "dataviz-wait-ecdf";
export const waitThreshold = 20;
export const waitEdges = [0, 10, 20, 35, 60] as const;

export const waitSamples = {
  desk: [4, 6, 8, 9, 11, 12, 14, 18, 20, 56, null, null],
  online: [
    5,
    7,
    10,
    12,
    14,
    15,
    17,
    19,
    22,
    23,
    24,
    25,
    26,
    28,
    30,
    33,
    36,
    42,
    null,
  ],
} as const;

export function waitBins(values: readonly number[], edges: readonly number[]) {
  return edges.slice(1).map((upper, i) => {
    const lower = edges[i]!;
    const count = values.filter(
      (v) =>
        v >= lower && (v < upper || (i === edges.length - 2 && v === upper)),
    ).length;
    return {
      lower,
      upper,
      count,
      height: values.length
        ? (100 * count) / (values.length * (upper - lower))
        : 0,
    };
  });
}

export function waitEcdf(
  values: readonly number[],
  start: number,
  end: number,
) {
  const positions = [...new Set(values)].sort((a, b) => a - b);
  let previous = 0;
  const points: (readonly [number, number])[] = [[start, 0]];
  for (const x of positions) {
    const next = (100 * values.filter((v) => v <= x).length) / values.length;
    points.push([x, previous], [x, next]);
    previous = next;
  }
  points.push([end, previous]);
  return points;
}

export const recordedWaits = Object.fromEntries(
  Object.entries(waitSamples).map(([channel, waits]) => [
    channel,
    waits.filter((v) => v !== null),
  ]),
) as Record<keyof typeof waitSamples, number[]>;
