import { crowdLending } from "./lending";
import { crowdLendingReview } from "./lending-review";
import { crowdOpening } from "./opening";
import { crowdOpeningReview } from "./opening-review";
import { crowdPlatform } from "./platform";
import { crowdPlatformReview } from "./platform-review";

export const crowdDraft = [
  { ...crowdOpening, review: crowdOpeningReview },
  { ...crowdPlatform, review: crowdPlatformReview },
  { ...crowdLending, review: crowdLendingReview },
] as const;
