import { crowdGovernance } from "./governance";
import { crowdGovernanceReview } from "./governance-review";
import { crowdLending } from "./lending";
import { crowdLendingReview } from "./lending-review";
import { crowdOpening } from "./opening";
import { crowdOpeningReview } from "./opening-review";
import { crowdOutcomes } from "./outcomes";
import { crowdOutcomesReview } from "./outcomes-review";
import { crowdPlatform } from "./platform";
import { crowdPlatformReview } from "./platform-review";

export const crowdDraft = [
  { ...crowdOpening, review: crowdOpeningReview },
  { ...crowdPlatform, review: crowdPlatformReview },
  { ...crowdLending, review: crowdLendingReview },
  { ...crowdGovernance, review: crowdGovernanceReview },
  { ...crowdOutcomes, review: crowdOutcomesReview },
] as const;
