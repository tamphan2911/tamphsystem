import { dataVisualizationId } from "./model";

export const comparisonsKey = `${dataVisualizationId}-comparing-amounts-and-proportions`;
export const compositionWorkshopId = `${comparisonsKey}-audit-service-mix`;
export const rankingsFigureId = "dataviz-service-volume-and-rate";
export const compositionFigureId = "dataviz-service-outcome-composition";
export const outcomes = ["on_time", "late", "open"] as const;
export const serviceMix = [
  { branch: "A", channel: "desk", on_time: 88, late: 10, open: 2 },
  { branch: "A", channel: "online", on_time: 264, late: 27, open: 9 },
  { branch: "B", channel: "desk", on_time: 67, late: 2, open: 1 },
  { branch: "B", channel: "online", on_time: 25, late: 3, open: 2 },
  { branch: "C", channel: "desk", on_time: 114, late: 3, open: 3 },
  { branch: "C", channel: "online", on_time: 66, late: 10, open: 4 },
] as const;

export const byBranch = ["A", "B", "C"].map((branch) => {
  const rows = serviceMix.filter((row) => row.branch === branch);
  const counts = outcomes.map((outcome) =>
    rows.reduce((sum, row) => sum + row[outcome], 0),
  );
  const eligible = counts.reduce((a, b) => a + b, 0);
  return {
    branch,
    counts,
    eligible,
    share: counts.map((n) => (100 * n) / eligible),
  };
});
