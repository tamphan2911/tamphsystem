export const inflationTarget = 2;

export type InflationQuarter = {
  demandGap: number;
  costPressure: number;
};

// Rates are percentages, while contributions to inflation are percentage points.
export function inflationPath(
  quarters: readonly InflationQuarter[],
  persistence: number,
  reaction: number,
  initialInflation = inflationTarget,
) {
  let last = initialInflation;
  return quarters.map(({ demandGap, costPressure }) => {
    const previousMiss = last - inflationTarget;
    const expected = inflationTarget + persistence * previousMiss;
    const gap = demandGap - reaction * previousMiss;
    const inflation = expected + 0.5 * gap + costPressure;
    last = inflation;
    return { expected, gap, inflation, costPressure };
  });
}
