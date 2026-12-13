export const clinicLabs = [
  "terminal-value",
  "portfolio-correlation",
  "threshold-cost",
] as const;
export type ClinicLab = (typeof clinicLabs)[number];
export function isClinicLab(value: string): value is ClinicLab {
  return clinicLabs.some((lab) => lab === value);
}

export function terminalValue(
  cash: number,
  waccPct: number,
  growthPct: number,
) {
  return waccPct > growthPct ? (cash * 100) / (waccPct - growthPct) : null;
}

export function thresholdCosts(
  falseAlarm: number,
  miss: number,
  capacity: number,
) {
  return [
    [10, 20, 30],
    [38, 8, 70],
  ].map(([fp, fn, flags]) => ({
    cost: fp! * falseAlarm + fn! * miss,
    flags: flags!,
    feasible: flags! <= capacity,
  }));
}
