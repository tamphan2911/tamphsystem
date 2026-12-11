import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const discontinuityChapter =
  advancedEconometricsBook.url + "06-regression_discontinuity";
export const discontinuityKey = `${econometricsTwoId}-regression-discontinuity`;
export const discontinuityFigureId = `${discontinuityKey}-separate-fits`;
export const grantCutoff = 50;
export const grantCsv = "grant-score-discontinuity.csv";

const scoreOffsets = Array.from({ length: 40 }, (_, i) =>
  i < 20 ? (i - 20) / 2 : (i - 19) / 2,
);

export const grantRows = scoreOffsets.flatMap((x, group) =>
  [-0.45, -0.15, 0.15, 0.45].map((noise, i) => {
    const grant = Number(x >= 0);
    const observed = 25 + 3 * grant + (grant ? 0.9 : 0.4) * x +
      (grant ? 0.12 : 0.04) * x ** 2 + noise;
    return {
      firm_id: `F${String(group * 4 + i + 1).padStart(3, "0")}`,
      score: grantCutoff + x,
      grant,
      prior_orders: Number((12 + 0.3 * x + 2 * noise).toFixed(2)),
      orders: Number(observed.toFixed(2)),
    };
  }),
);
