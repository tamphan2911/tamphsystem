import { baselineBank } from "./baseline-review";
import { distributedBank } from "./distributed-review";
import { ingestionBank } from "./ingestion-review";
import { analyticsSectionReview } from "./review-builder";

export const analyticsReviewBanks = {
  "trustworthy-baseline": baselineBank,
  "local-and-distributed": distributedBank,
  "ingestion-and-storage": ingestionBank,
} as const;

export function analyticsReview(key: keyof typeof analyticsReviewBanks) {
  return analyticsSectionReview(key, analyticsReviewBanks[key]);
}
