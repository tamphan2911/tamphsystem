import { baselineBank } from "./baseline-review";
import { distributedBank } from "./distributed-review";
import { ingestionBank } from "./ingestion-review";
import { joinBank } from "./join-review";
import { reportBank } from "./report-review";
import { analyticsSectionReview } from "./review-builder";
import { sqlBank } from "./sql-review";

export const analyticsReviewBanks = {
  "trustworthy-baseline": baselineBank,
  "local-and-distributed": distributedBank,
  "ingestion-and-storage": ingestionBank,
  "dataframe-transforms": joinBank,
  "sql-and-exploration": sqlBank,
  "reproducible-report": reportBank,
} as const;

export function analyticsReview(key: keyof typeof analyticsReviewBanks) {
  return analyticsSectionReview(key, analyticsReviewBanks[key]);
}
