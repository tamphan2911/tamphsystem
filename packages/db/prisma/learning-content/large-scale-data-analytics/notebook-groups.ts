import { analyticsBaselineNotebooks } from "./baseline-notebooks";
import { analyticsExecutionNotebooks } from "./execution-notebooks";
import { analyticsExplorationNotebooks } from "./exploration-notebooks";
import { analyticsIngestionNotebooks } from "./ingestion-notebooks";
import { analyticsReportNotebooks } from "./report-notebooks";
import { analyticsTransformNotebooks } from "./transform-notebooks";

export const analyticsNotebookGroups = [
  analyticsBaselineNotebooks,
  analyticsExecutionNotebooks,
  analyticsIngestionNotebooks,
  analyticsTransformNotebooks,
  analyticsExplorationNotebooks,
  analyticsReportNotebooks,
] as const;
