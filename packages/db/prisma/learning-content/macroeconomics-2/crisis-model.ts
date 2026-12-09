export type CreditShock = {
  collateral: number;
  haircut: number;
  maturingFunding: number;
  cash: number;
  salePrice: number;
  equity: number;
};

export function crisisCase(input: CreditShock, backstop = 0, injection = 0) {
  const capacity = input.collateral * (1 - input.haircut);
  const privateRoll = Math.min(capacity, input.maturingFunding);
  const fundingGap = Math.max(
    0,
    input.maturingFunding - privateRoll - input.cash,
  );
  const unpaid = Math.max(0, fundingGap - backstop - injection);
  const forcedSale = unpaid / input.salePrice;
  const loss = forcedSale * (1 - input.salePrice);
  return {
    capacity,
    privateRoll,
    fundingGap,
    forcedSale,
    loss,
    endingEquity: input.equity + injection - loss,
  };
}
