import { accountingDepth } from "./accounting";
import { financeDepth } from "./finance";
import { financeActivities } from "./finance-activities";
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
  ...financeDepth,
  ...financeActivities,
];
