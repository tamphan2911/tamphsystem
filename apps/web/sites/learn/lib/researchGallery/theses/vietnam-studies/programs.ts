import {bankingPrograms} from "./banking/programs";
import bankingFits from "./banking/fits.json";
import {corporatePrograms} from "./corporate/programs";
import corporateFits from "./corporate/fits.json";

export const vietnamPrograms={...bankingPrograms,...corporatePrograms};
export const vietnamFits={...bankingFits,...corporateFits};
