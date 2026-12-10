import { categorical } from "./categorical";
import { categoricalReview } from "./categorical-review";
import { distributions } from "./distributions";
import { distributionsReview } from "./distributions-review";
import { inference } from "./inference";
import { inferenceReview } from "./inference-review";
import { numerical } from "./numerical";
import { numericalReview } from "./numerical-review";
import { probability } from "./probability";
import { probabilityReview } from "./probability-review";
import { regression } from "./regression";
import { regressionReview } from "./regression-review";
import { studyDesign } from "./study-design";
import { studyDesignReview } from "./study-design-review";
import { summarizingData } from "./summarizing-data";
import { summarizingDataReview } from "./summarizing-review";

export const statisticsCurriculum = [
  [studyDesign, studyDesignReview],
  [summarizingData, summarizingDataReview],
  [probability, probabilityReview],
  [distributions, distributionsReview],
  [inference, inferenceReview],
  [categorical, categoricalReview],
  [numerical, numericalReview],
  [regression, regressionReview],
] as const;
