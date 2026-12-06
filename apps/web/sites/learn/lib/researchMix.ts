export const repaymentRates = [
  { key: "low", reminder: 90, comparison: 80 },
  { key: "high", reminder: 40, comparison: 30 },
] as const;

export function simulatedRepayment(reminderHigh: number) {
  const comparisonHigh = 20;
  const weighted = (low: number, high: number, highShare: number) =>
    Math.round(low * (100 - highShare) + high * highShare) / 100;
  return {
    reminder: weighted(90, 40, reminderHigh),
    comparison: weighted(80, 30, comparisonHigh),
    standardizedReminder: weighted(90, 40, comparisonHigh),
    comparisonHigh,
  };
}
