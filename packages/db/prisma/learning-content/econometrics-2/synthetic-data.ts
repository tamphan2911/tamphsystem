import { advancedEconometricsBook, econometricsTwoId } from "./model";

export const syntheticChapter = advancedEconometricsBook.url + "11-synthetic_control";
export const syntheticKey = `${econometricsTwoId}-synthetic-control`;
export const syntheticFigureId = `${syntheticKey}-treated-and-weighted-paths`;
export const syntheticCsv = "port-scheduling-control.csv";
export const policyStart = 7;
export const periods = Array.from({ length: 10 }, (_, i) => i + 1);
const north = [36, 40, 37, 43, 40, 44, 46, 45, 49, 52];
const south = [50, 49, 55, 51, 53, 56, 59, 60, 61, 62];
const deviation = [0.2, -0.2, 0, 0.2, -0.2, 0];
export const untreatedHarbor = north.map((y, i) => Number((0.6 * y + 0.4 * south[i]!).toFixed(2)));
const observedHarbor = untreatedHarbor.map((y, i) => i < 6 ? y + deviation[i]! : y - (i - 3));
const neighbor = untreatedHarbor.map((y, i) => y + (i < 6 ? deviation[i]! : 2));

export const syntheticRows = [
  { port: "Harbor", role: "treated", outcome: observedHarbor },
  { port: "North", role: "donor", outcome: north },
  { port: "South", role: "donor", outcome: south },
  { port: "East", role: "donor", outcome: [49, 51, 49, 50, 50, 48, 50, 53, 54, 55] },
  { port: "West", role: "donor", outcome: [38, 41, 40, 36, 36, 42, 46, 42, 45, 46] },
  { port: "Neighbor", role: "spillover", outcome: neighbor },
].flatMap(({ port, role, outcome }) => periods.map((period, i) => ({
  port,
  role,
  period,
  wait_minutes: Number(outcome[i]!.toFixed(2)),
})));
