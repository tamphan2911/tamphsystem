import { analyticsBaselineNotebooks } from "./baseline-notebooks";
import { analyticsExecutionNotebooks } from "./execution-notebooks";
import { analyticsIngestionNotebooks } from "./ingestion-notebooks";
import { analyticsTransformNotebooks } from "./transform-notebooks";

export const analyticsNotebookGroups = [
  analyticsBaselineNotebooks,
  analyticsExecutionNotebooks,
  analyticsIngestionNotebooks,
  analyticsTransformNotebooks,
] as const;
