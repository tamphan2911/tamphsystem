import { econometricsTwoId } from "./model";

export const randomizationKey = `${econometricsTwoId}-potential-outcomes-and-randomization`;
export const counterfactualFigureId = "econometrics-two-two-potential-outcomes";

// The eight fictional shops have fixed potential outcomes over the same week.
// The two assignment columns represent different hypothetical assignment rules.
export const shopSchedule = [
  ["S01", "low", 4, 8, 0, 1],
  ["S02", "low", 5, 7, 0, 0],
  ["S03", "low", 6, 10, 0, 1],
  ["S04", "low", 7, 9, 0, 0],
  ["S05", "high", 12, 12, 1, 0],
  ["S06", "high", 13, 15, 1, 1],
  ["S07", "high", 14, 14, 1, 0],
  ["S08", "high", 15, 17, 1, 1],
] as const;
