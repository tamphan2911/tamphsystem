import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const graphsKey = `${econometricsTwoId}-causal-graphs`;
export const graphsChapter =
  advancedEconometricsBook.url + "04-directed_acyclical_graphs";
export const pathFigureId = "econometrics-two-three-causal-paths";

// Full factorial grid; shocks are orthogonal, not estimated noise from real shops.
export const designFactors = {
  demand: [0, 1],
  ticket: [1, 2, 3, 4],
  quality: [-1, 1],
  signal_noise: [-1, 1],
  outcome_noise: [-1, 1],
} as const;
