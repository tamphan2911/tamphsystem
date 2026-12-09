export type DebtYear = {
  nominalRate: number;
  nominalGrowth: number;
  primaryBalance: number;
  stockFlow: number;
};

// Rates are decimals. Ratios are percentage points of current-year GDP.
export function debtPath(initialRatio: number, years: readonly DebtYear[]) {
  let ratio = initialRatio;
  return years.map(
    ({ nominalRate, nominalGrowth, primaryBalance, stockFlow }) => {
      const inherited = ((1 + nominalRate) / (1 + nominalGrowth)) * ratio;
      const snowball = inherited - ratio;
      ratio = inherited - primaryBalance + stockFlow;
      return { ratio, snowball, stabilizingBalance: snowball + stockFlow };
    },
  );
}
