import { analyticsBaselineNotebooks } from "./baseline-notebooks";
import { analyticsExecutionNotebooks } from "./execution-notebooks";

export const analyticsNotebookGroups = [
  analyticsBaselineNotebooks,
  analyticsExecutionNotebooks,
] as const;
