import { businessChangeControl } from "./change-control";
import { changeControlReview } from "./change-review";
import { businessElicitation } from "./elicitation";
import { elicitationReview } from "./elicitation-review";
import { businessEnterprise } from "./enterprise";
import { enterpriseReview } from "./enterprise-review";
import { businessFeasibility } from "./feasibility";
import { feasibilityReview } from "./feasibility-review";
import { businessPlanning } from "./planning";
import { planningReview } from "./planning-review";
import { businessProfession } from "./profession";
import { professionReview } from "./profession-review";
import { businessPrototyping } from "./prototyping";
import { prototypeReview } from "./prototype-review";
import { businessValidation } from "./validation";
import { validationReview } from "./validation-review";

export const businessDraft = [
  { ...businessProfession, review: professionReview },
  { ...businessEnterprise, review: enterpriseReview },
  { ...businessFeasibility, review: feasibilityReview },
  { ...businessPlanning, review: planningReview },
  { ...businessChangeControl, review: changeControlReview },
  { ...businessElicitation, review: elicitationReview },
  { ...businessPrototyping, review: prototypeReview },
  { ...businessValidation, review: validationReview },
] as const;
