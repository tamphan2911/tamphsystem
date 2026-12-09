export const initialSpot = 25;
export const impliedDomesticReturn = (
  spot: number,
  expectedSpot: number,
  foreignRate: number,
) => ((1 + foreignRate) * expectedSpot) / spot - 1;
export const impliesSpot = (
  expectedSpot: number,
  foreignRate: number,
  domesticRate: number,
) => ((1 + foreignRate) * expectedSpot) / (1 + domesticRate);
export const fxDemand = (
  spot: number,
  domesticRatePP: number,
  foreignRatePP: number,
) => 8 * (foreignRatePP - domesticRatePP) - 4 * (spot - initialSpot);
export const floatingSpot = (domesticRatePP: number, foreignRatePP: number) =>
  initialSpot + 2 * (foreignRatePP - domesticRatePP);
