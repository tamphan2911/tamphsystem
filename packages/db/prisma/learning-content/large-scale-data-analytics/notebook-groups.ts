import { analyticsBaselineNotebooks } from "./baseline-notebooks";
import { analyticsExecutionNotebooks } from "./execution-notebooks";
import { analyticsIngestionNotebooks } from "./ingestion-notebooks";

export const analyticsNotebookGroups = [
  analyticsBaselineNotebooks,
  analyticsExecutionNotebooks,
  analyticsIngestionNotebooks,
] as const;
