import { bankExpansion, reportingExpansion } from "./expansion-banks";
import { capitalExpansion, digitalExpansion } from "./expansion-capital";
import { countryExpansion } from "./expansion-countries";
import { firmExpansion } from "./expansion-firms";
import { businessExpansion, economicsExpansion, financeExpansion } from "./expansion-majors";
import { seriesExpansion } from "./expansion-series";

export const fintechExpansion = [
  bankExpansion, reportingExpansion, capitalExpansion, digitalExpansion,
  firmExpansion, seriesExpansion, countryExpansion,
];
export const majorExpansion = {
  "finance-banking": financeExpansion, business: businessExpansion, economics: economicsExpansion,
};
