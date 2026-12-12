import { accountingDepth } from "./accounting";
import { financeDepth } from "./finance";
import { financeActivities } from "./finance-activities";
import { businessTheoryDepth } from "./business";
import { systemsDepth } from "./business-systems";
import { securitiesDepth } from "./securities";
import { investmentDepth } from "./investment";
import { derivativesDepth } from "./derivatives";
import { microActivities } from "./micro-activities";
import { dataFoundationsStatistics } from "./data-foundations-statistics";
import { dataFoundationsModeling } from "./data-foundations-modeling";
import { researchDesignDepth } from "./research-design";
import { researchEvidenceDepth } from "./research-evidence";
import { researchMeasurementDepth } from "./research-measurement";
import { researchReportingDepth } from "./research-reporting";
import { crowdfundingDepth } from "./crowdfunding";
import { businessAnalysisDepth } from "./business-analysis";
import { fintechOpeningDepth } from "./fintech-opening";
import { fintechFinanceDepth } from "./fintech-finance";
import { miningFoundationsDepth } from "./mining-foundations";
import { miningMethodsDepth } from "./mining-methods";
import { miningApplicationDepth } from "./mining-applications";
import { capstoneTheory } from "./capstones";
import { econometricsDepth } from "./econometrics";
import { econometricsOne } from "./econometrics-one";
import { econometricsOneActivities } from "./econometrics-one-activities";
import { econometricsTwoCausal } from "./econometrics-two-causal";
import { econometricsTwoTiming } from "./econometrics-two-timing";
import { macroTwoDepth } from "./macro-two";
import { macroTwoActivities } from "./macro-two-activities";
import { macroOneActivities } from "./macro-one-activities";
import { macroOneStudios } from "./macro-one-studios";
import { statisticsDepth } from "./statistics";
import { statisticsCore } from "./statistics-core";
import { statisticsInference } from "./statistics-inference";
import { statisticsActivities } from "./statistics-activities";

export const theoryTargets = [
  ...macroTwoDepth,
  ...macroTwoActivities,
  ...macroOneActivities,
  ...macroOneStudios,
  ...statisticsDepth,
  ...statisticsCore,
  ...statisticsInference,
  ...statisticsActivities,
  ...econometricsDepth,
  ...econometricsOne,
  ...econometricsOneActivities,
  ...econometricsTwoCausal,
  ...econometricsTwoTiming,
  ...businessTheoryDepth,
  ...systemsDepth,
  ...securitiesDepth,
  ...investmentDepth,
  ...derivativesDepth,
  ...microActivities,
  ...dataFoundationsStatistics,
  ...dataFoundationsModeling,
  ...researchDesignDepth,
  ...researchEvidenceDepth,
  ...researchMeasurementDepth,
  ...researchReportingDepth,
  ...crowdfundingDepth,
  ...businessAnalysisDepth,
  ...fintechOpeningDepth,
  ...fintechFinanceDepth,
  ...miningFoundationsDepth,
  ...miningMethodsDepth,
  ...miningApplicationDepth,
  ...capstoneTheory,
  ...accountingDepth,
  ...financeDepth,
  ...financeActivities,
];
