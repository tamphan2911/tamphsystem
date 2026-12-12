import { macroOneOpenings } from "./macro-one";
import { macroOnePolicyOpenings } from "./macro-one-policy";
import type { Opening } from "./model";

export const sectionOpenings: Readonly<
  Record<string, Readonly<Record<string, Opening>>>
> = {
  "macroeconomics-1": { ...macroOneOpenings, ...macroOnePolicyOpenings },
};
