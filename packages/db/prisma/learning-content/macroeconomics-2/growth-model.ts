export type GrowthInputs = {
  saving: number;
  depreciation: number;
  productivity: number;
};

export function growthStep(
  capital: number,
  { saving, depreciation, productivity }: GrowthInputs,
) {
  const output = productivity * Math.sqrt(capital);
  const investment = saving * output;
  const replacement = depreciation * capital;
  return {
    output,
    investment,
    replacement,
    consumption: output - investment,
    nextCapital: capital + investment - replacement,
  };
}

export function steadyCapital({
  saving,
  depreciation,
  productivity,
}: GrowthInputs) {
  return ((saving * productivity) / depreciation) ** 2;
}

export function accountingResidual(
  outputGrowth: number,
  capitalGrowth: number,
  laborGrowth: number,
  capitalShare: number,
) {
  return (
    outputGrowth -
    capitalShare * capitalGrowth -
    (1 - capitalShare) * laborGrowth
  );
}
