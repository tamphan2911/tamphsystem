import data from "./vietnam-market-2025.json";

export const investmentMarket = data as [
  string,
  number,
  number,
  number,
  number,
][];
export const investmentDownloadRoot =
  "/course-materials/practice/financial-investment";
export const investmentSymbols = ["FPT", "VCB", "HPG", "VN-Index"] as const;
export const investmentMarketSource =
  "https://cafef.vn/du-lieu/lich-su-giao-dich-kse-1.chn";
export const investmentReturnSeries = [1, 2, 3, 4].map((col) =>
  investmentMarket
    .slice(1)
    .map((row, i) => Number(row[col]) / Number(investmentMarket[i]![col]) - 1),
);

export const average = (a: readonly number[]) =>
  a.reduce((sum, n) => sum + n, 0) / a.length;
export function covariance(a: readonly number[], b: readonly number[]) {
  const ma = average(a),
    mb = average(b);
  return (
    a.reduce((sum, n, i) => sum + (n - ma) * (b[i]! - mb), 0) / (a.length - 1)
  );
}

export const classroomWeights = [0.5, 0.3, 0.2];
export const vietnamMix = (w: number, rho: number) => {
  const [a, b] = investmentReturnSeries;
  const sdA = Math.sqrt(covariance(a!, a!)),
    sdB = Math.sqrt(covariance(b!, b!));
  return {
    mean: 100 * (w * average(a!) + (1 - w) * average(b!)),
    sd:
      100 *
      Math.sqrt(
        Math.max(
          0,
          (w * sdA) ** 2 +
            ((1 - w) * sdB) ** 2 +
            2 * w * (1 - w) * rho * sdA * sdB,
        ),
      ),
  };
};
const [a, b] = investmentReturnSeries;
export const observedCorrelation =
  covariance(a!, b!) / Math.sqrt(covariance(a!, a!) * covariance(b!, b!));
export const marketGrowth = investmentMarket.map((row) =>
  investmentSymbols.map(
    (_, i) => Number(row[i + 1]) / Number(investmentMarket[0]![i + 1]),
  ),
);
export const fptDrift = marketGrowth.map(
  (row) =>
    (classroomWeights[0]! * row[0]!) /
    classroomWeights.reduce((sum, w, i) => sum + w * row[i]!, 0),
);
export const marketPeriodReturns = marketGrowth.at(-1)!.map((x) => x - 1);
export const allocationEffects = classroomWeights.map(
  (w, i) =>
    (w - 1 / 3) *
    (marketPeriodReturns[i]! - average(marketPeriodReturns.slice(0, 3))),
);
