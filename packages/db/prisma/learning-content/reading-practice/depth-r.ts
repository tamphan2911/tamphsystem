import type { ReadingExpansion } from "../reading-depth";
import { rApplicationsDepth } from "./depth-r-applications";
import { rBriefDepth } from "./depth-r-briefs";
import { rCalculationDepth } from "./depth-r-calculations";
import { rFoundationsDepth } from "./depth-r-foundations";
import { rModelsDepth } from "./depth-r-models";

const concepts = {
  ...rFoundationsDepth,
  ...rModelsDepth,
  ...rApplicationsDepth,
};

export const rFinanceDepth: Readonly<Record<string, ReadingExpansion>> =
  Object.fromEntries([
    ...Object.entries(concepts).map(
      ([key, addition]) =>
        [`financial-software-r-${key}-concept`, addition] as const,
    ),
    ...Object.entries(rBriefDepth).map(
      ([key, addition]) =>
        [`financial-software-r-${key}-${key}-brief`, addition] as const,
    ),
    ...Object.entries(rCalculationDepth).flatMap(([key, pair]) => [
      [
        `financial-software-r-${key}-uel-finance-r-${key}-reading`,
        pair.calculation,
      ] as const,
      [`financial-software-r-${key}-${key}-r-trace`, pair.trace] as const,
    ]),
  ]);
