import { accountingDepth } from "./accounting";
import { financeDepth } from "./finance";
import { financeActivities } from "./finance-activities";
import { businessTheoryDepth } from "./business";
import { econometricsDepth } from "./econometrics";
import { econometricsOne } from "./econometrics-one";
import { econometricsOneActivities } from "./econometrics-one-activities";
import { econometricsTwoCausal } from "./econometrics-two-causal";
import { econometricsTwoTiming } from "./econometrics-two-timing";
import { macroTwoDepth } from "./macro-two";
import { macroTwoActivities } from "./macro-two-activities";
import { statisticsDepth } from "./statistics";
import { statisticsCore } from "./statistics-core";
import { statisticsInference } from "./statistics-inference";
import { statisticsActivities } from "./statistics-activities";

export const theoryTargets = [
  ...macroTwoDepth,
  ...macroTwoActivities,
  ...statisticsDepth,
  ...statisticsCore,
  ...statisticsInference,
  ...statisticsActivities,
  ...econometricsDepth,
  ...econometricsOne,
  ...econometricsOneActivities,
  ...econometricsTwoCausal,
  ...econometricsTwoTiming,
  ...businessTheoryDepth,
  ...accountingDepth,
  ...financeDepth,
  ...financeActivities,
];
