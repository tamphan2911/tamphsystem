import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const overlapKey = `${econometricsTwoId}-unconfoundedness-and-overlap`;
export const overlapChapter =
  advancedEconometricsBook.url + "05-causal_cross_sectional_designs";
export const overlapFigureId = "econometrics-two-overlap-by-demand";

// Independent, symmetric outcome offsets balance within every observed arm and demand cell.
export const supportCells = [
  { demand: "low", offer: 0, count: 12, mean: 10 },
  { demand: "low", offer: 1, count: 4, mean: 12 },
  { demand: "high", offer: 0, count: 2, mean: 20 },
  { demand: "high", offer: 1, count: 14, mean: 28 },
] as const;

export const overlapRows = supportCells.flatMap(
  ({ demand, offer, count, mean }) =>
    Array.from({ length: count }, (_, i) => ({
      shop_id: `${demand}-${offer}-${i + 1}`,
      demand,
      offer,
      orders: mean + (i % 2 === 0 ? -1 : 1),
    })),
);
