import { macroOneOpenings } from "./macro-one";
import { macroOnePolicyOpenings } from "./macro-one-policy";
import { macroTwoOpenings } from "./macro-two";
import { macroTwoOutcomeOpenings } from "./macro-two-outcomes";
import type { Opening } from "./model";

export const sectionOpenings: Readonly<
  Record<string, Readonly<Record<string, Opening>>>
> = {
  "macroeconomics-1": { ...macroOneOpenings, ...macroOnePolicyOpenings },
  "macroeconomics-2": { ...macroTwoOpenings, ...macroTwoOutcomeOpenings },
};
