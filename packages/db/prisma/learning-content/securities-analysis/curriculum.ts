import {
  securityBondPricingId,
  securityBondRiskId,
  securityClaimsId,
  securityComparativesId,
} from "./textbook";

export const securitiesTechnicalOpeningId =
  securityComparativesId + "-technical-bars";

export const securitiesParts = [
  {
    id: "securities",
    title: [
      "Securities: instruments and rights",
      "Chứng khoán: công cụ và quyền của nhà đầu tư",
    ],
  },
  {
    id: "stocks",
    title: [
      "Stocks: fundamental and technical analysis",
      "Cổ phiếu: phân tích cơ bản và phân tích kỹ thuật",
    ],
  },
  {
    id: "bonds",
    title: [
      "Bonds: analysis and valuation",
      "Trái phiếu: phân tích và định giá",
    ],
  },
] as const;

export function securitiesPartIndex(moduleId: string) {
  if (moduleId === securityClaimsId) return 0;
  return moduleId === securityBondPricingId || moduleId === securityBondRiskId
    ? 2
    : 1;
}
