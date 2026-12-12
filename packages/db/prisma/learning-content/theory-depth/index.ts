import { accountingDepth } from "./accounting";
import { businessTheoryDepth } from "./business";
import { econometricsDepth } from "./econometrics";
import { macroTwoDepth } from "./macro-two";
import { macroTwoActivities } from "./macro-two-activities";
import { statisticsDepth } from "./statistics";

export const theoryTargets = [
  ...macroTwoDepth,
  ...macroTwoActivities,
  ...statisticsDepth,
  ...econometricsDepth,
  ...businessTheoryDepth,
  ...accountingDepth,
];
