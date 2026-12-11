export const encodingsKey = "data-visualization-encodings-and-scales";
export const baselineWorkshopId = `${encodingsKey}-audit-a-cropped-chart`;
export const branches = [
  { code: "A", received: 400, onTime: 352 },
  { code: "B", received: 100, onTime: 92 },
  { code: "C", received: 200, onTime: 180 },
] as const;
export const croppedBaseline = 80;
export const branchRates = branches.map(({ code, received, onTime }) => ({
  code,
  percent: (100 * onTime) / received,
}));
export const baselineFigureId = "dataviz-branch-rate-baseline";
