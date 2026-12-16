import {bankingPrograms} from "./banking/programs";
import bankingFits from "./banking/fits.json";
import {corporatePrograms} from "./corporate/programs";
import corporateFits from "./corporate/fits.json";
import {marketsPrograms} from "./markets/programs";
import marketsFits from "./markets/fits.json";

export const vietnamPrograms={...bankingPrograms,...corporatePrograms,...marketsPrograms};
export const vietnamFits={...bankingFits,...corporateFits,...marketsFits};
