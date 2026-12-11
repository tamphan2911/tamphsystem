import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const didChapter = advancedEconometricsBook.url + "09-difference_in_differences";
export const didKey = `${econometricsTwoId}-difference-in-differences`;
export const didFigureId = `${didKey}-observed-and-counterfactual`;
export const didCsv = "dispatch-policy-did.csv";

export const didWeeks = [-3, -2, -1, 0, 1, 2] as const;
const shifts = [0, 1, 3, 5, 8, 10];

export const didRows = Array.from({ length: 8 }, (_, i) => {
  const rollout = Number(i >= 4);
  const deviation = [-3, -1, 1, 3][i % 4]!;
  return didWeeks.map((week, w) => {
    const season = shifts[w]!;
    const effect = week >= 0 ? rollout * (3 + week) : 0;
    const shock = week >= 0 ? 2 * rollout : 0;
    const base = 20 + deviation + season + 7 * rollout + effect;
    return {
      center: `C${i + 1}`,
      week,
      rollout,
      parcels_base: base,
      parcels_early: base + (week === -1 ? 2 * rollout : 0),
      parcels_shock: base + shock,
      manual_queue_shock: 9 + deviation + 2 * season + 4 * rollout + shock,
    };
  });
}).flat();
