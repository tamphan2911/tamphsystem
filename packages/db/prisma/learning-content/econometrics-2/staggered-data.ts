import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const staggeredChapter = advancedEconometricsBook.url + "10-complex_diff_in_diff";
export const staggeredKey = `${econometricsTwoId}-staggered-adoption`;
export const staggeredFigureId = `${staggeredKey}-cohort-time-grid`;
export const staggeredCsv = "route-rollout-cohorts.csv";

export const cohorts = [
  { adoption: 2, n: 2, effects: [2, 3, 7, 10, 13, 16] },
  { adoption: 4, n: 4, effects: [1, 3, 4, 5] },
  { adoption: 6, n: 2, effects: [5, 5] },
  { adoption: 0, n: 2, effects: [] },
];
const commonTime = [0, 1, 4, 3, 6, 9, 8];

export const staggeredRows = cohorts.flatMap(({ adoption, n, effects }) =>
  Array.from({ length: n }, (_, i) => commonTime.map((common, j) => {
    const period = j + 1;
    const treated = Number(adoption > 0 && period >= adoption);
    const effect = treated ? effects[period - adoption]! : 0;
    return {
      depot: `D${adoption}-${i + 1}`,
      period,
      adoption,
      treated,
      on_time: 20 + 2 * adoption + 2 * i + common + effect,
    };
  })).flat(),
);
