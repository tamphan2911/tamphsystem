import { p } from "../textbook-path/model";

export const derivativesAnalysisId = "derivatives-analysis";
export const derivativeMechanicsId = `${derivativesAnalysisId}-contract-mechanics`;
export const derivativeHedgingId = `${derivativesAnalysisId}-hedge-sizing`;
export const derivativeForwardId = `${derivativesAnalysisId}-forward-pricing`;
export const derivativeSwapsId = `${derivativesAnalysisId}-swaps`;
export const derivativeOptionsId = `${derivativesAnalysisId}-option-rights`;
export const derivativeBinomialId = `${derivativesAnalysisId}-binomial`;
export const derivativeBsmId = `${derivativesAnalysisId}-continuous-valuation`;
export const derivativeControlsId = `${derivativesAnalysisId}-hedge-controls`;

export const derivativesBook = {
  author: "John C. Hull",
  title: "Options, Futures, and Other Derivatives",
  edition: p("11th Global Edition (©2022)", "Ấn bản quốc tế thứ 11 (©2022)"),
  url: "https://www.pearson.com/en-gb/subject-catalog/p/options-futures-and-other-derivatives-global-edition/P200000004519",
};

export const derivativeMechanicsReadings = {
  obligations: [
    "MIT OpenCourseWare: Forward and Futures Contracts, recitation notes",
    "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/resources/forward-and-futures-contracts/",
  ] as const,
  terms: [
    "CFTC: Economic purpose and market terms of futures",
    "https://www.cftc.gov/LearnAndProtect/EducationCenter/economicpurpose",
  ] as const,
  clearing: [
    "Bank of England: Central counterparties, netting and collateral",
    "https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2013/central-counterparties-what-are-they-why-do-they-matter-and-how-does-the-boe-supervise-them.pdf#page=4",
  ] as const,
  daily: [
    "UK HMRC: How daily exchange-traded margin works",
    "https://www.gov.uk/hmrc-internal-manuals/corporate-finance-manual/cfm13070",
  ] as const,
  delivery: [
    "CFTC Futures Glossary: Cash settlement, delivery and settlement price",
    "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm",
  ] as const,
};

export const derivativeHedgingReadings = {
  direction: [
    "Iowa State University Extension: Crop Price Hedging Basics",
    "https://www.extension.iastate.edu/AgDM/crops/html/a2-60.html",
  ] as const,
  basis: [
    "Iowa State University Extension: Using Hedging in a Marketing Program",
    "https://www.extension.iastate.edu/AgDM/crops/html/a2-61.html",
  ] as const,
  ratio: [
    "MIT OpenCourseWare: Cross Hedging and the Minimum-Variance Ratio",
    "https://ocw.mit.edu/courses/15-433-investments-spring-2003/2bca024b70143e5d8f63df171c30e83f_1543316riskmanagement.pdf#page=17",
  ] as const,
  funding: [
    "Bank of England: Liquidity Impact of the System-Wide Exploratory Scenario",
    "https://www.bankofengland.co.uk/financial-stability/boe-system-wide-exploratory-scenario-exercise/boe-swes-exercise-final-report",
  ] as const,
  roll: [
    "Iowa State University Extension: Basis and Spread Risk when Rolling",
    "https://www.extension.iastate.edu/AgDM/crops/html/a2-74.html",
  ] as const,
};

export const derivativeForwardReadings = {
  discount: [
    "OpenStax: Stated versus effective rates",
    "https://openstax.org/books/principles-finance-2e/pages/8-4-stated-versus-effective-rates",
  ],
  replicate: [
    "MIT OpenCourseWare: Spot and futures parity",
    "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/resources/forward-and-futures-contracts/",
  ],
  income: [
    "CNMV: Carry costs and dividends, Options and Futures Guide",
    "https://www.cnmv.es/docportal/publicaciones/guias/guia_opcyfut_engen.pdf#page=20",
  ],
  value: [
    "OpenStax: Discounting a single future cash flow",
    "https://openstax.org/books/principles-finance-2e/pages/7-2-time-value-of-money-tvm-basics",
  ],
  currency: [
    "BIS: Covered interest parity and the cross-currency basis",
    "https://www.bis.org/publications/qr-201609/covered-interest-parity-lost-understanding-cross-currency-basis",
  ],
} as const;

export const derivativeSwapsReadings = {
  mechanics: [
    "Bank of England: Fixed and floating payments on swap notional",
    "https://www.bankofengland.co.uk/-/media/boe/files/working-paper/2019/simulating-liquidity-stress-in-the-derivatives-market#page=12",
  ],
  fixing: [
    "ARRC: Observing and compounding overnight rates",
    "https://www.newyorkfed.org/medialibrary/Microsites/arrc/files/2021/users-guide-to-sofr2021-update.pdf#page=10",
  ],
  projection: [
    "BIS: A historical illustration of interest rate swap valuation",
    "https://www.bis.org/publications/valuation-us-dollar-interest-rate-swaps",
  ],
  par: [
    "OpenStax: Discount a stream of fixed payments",
    "https://openstax.org/books/principles-finance-2e/pages/8-2-annuities",
  ],
  currencies: [
    "BIS: Compare currency swaps, FX swaps and forwards",
    "https://www.bis.org/publications/qr-201709/fx-swaps-and-forwards-missing-global-debt",
  ],
  residual: [
    "BIS: Cross-currency basis and covered funding",
    "https://www.bis.org/publications/cip-fx-swaps-cross-currency-swaps-and-factors-move-basis",
  ],
} as const;

export const derivativeOptionsReadings = {
  terms: [
    "OIC: Option terms and the buyer's and writer's roles",
    "https://www.optionseducation.org/referencelibrary/faq/basics",
  ],
  payoff: [
    "OIC: Option premiums and moneyness",
    "https://www.optionseducation.org/optionsoverview/options-pricing",
  ],
  exercise: [
    "OIC: Exercise and assignment",
    "https://www.optionseducation.org/referencelibrary/faq/options-exercise",
  ],
  bounds: [
    "Duke University: Option price bounds, section 5",
    "https://people.duke.edu/~charvey/classes/ba350_1997/options/options.htm",
  ],
  parity: [
    "OIC: Put-call parity and the trading assumptions",
    "https://www.optionseducation.org/advancedconcepts/put-call-parity",
  ],
  positions: [
    "OIC: Protective put, covered call and collar",
    "https://www.optionseducation.org/strategies/all-strategies/collar-protective-collar",
  ],
} as const;

const mitBinomialNotes =
  "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/d0734e7fec7b333f1255a6dc3dff389c_MIT15_401F08_rec05.pdf";

export const derivativeBinomialReadings = {
  replicate: ["MIT OpenCourseWare: Replicating a one-step claim", mitBinomialNotes + "#page=10"],
  weights: ["MIT OpenCourseWare: Risk-neutral weights", mitBinomialNotes + "#page=11"],
  rollback: [
    "NYU Stern: Binomial replication and multi-period valuation",
    "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/invfables/optionarb.htm",
  ],
  exercise: [
    "MIT OpenCourseWare: American option pricing by backward induction",
    "https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/434ff3cbe0f9753416e4979d9ef1e34a_MIT15_450F10_lec05.pdf#page=21",
  ],
  hedge: [
    "NYU Courant: Hedge ratios in a binomial model",
    "https://math.nyu.edu/inmemoriam/cai/Courses/Derivatives/lecture5.pdf#page=5",
  ],
  grid: [
    "CRAN: Binomial trees and early exercise comparisons",
    "https://cran.r-project.org/web/packages/derivmkts/vignettes/derivmkts-vignette.pdf#page=8",
  ],
} as const;

export const derivativeBsmReadings = {
  rationale: [
    "MIT OpenCourseWare: The Black-Scholes hedge and valuation equation",
    "https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/0d1260b891a96241316d883d4f5bfaec_MIT15_450F10_lec02.pdf#page=18",
  ],
  formula: [
    "MIT OpenCourseWare: The European call pricing formula",
    "https://ocw.mit.edu/courses/15-450-analytics-of-finance-fall-2010/0d1260b891a96241316d883d4f5bfaec_MIT15_450F10_lec02.pdf#page=20",
  ],
  gamma: [
    "OIC: Gamma and changes in delta",
    "https://www.optionseducation.org/advancedconcepts/gamma",
  ],
  units: [
    "OIC: Volatility and the Greeks",
    "https://www.optionseducation.org/advancedconcepts/volatility-the-greeks",
  ],
  implied: [
    "OIC: Implied volatility and volatility skew",
    "https://www.optionseducation.org/referencelibrary/faq/technical-information",
  ],
  limitations: [
    "OIC: Greeks as local theoretical estimates",
    "https://www.optionseducation.org/advancedconcepts/understanding-options-greeks",
  ],
} as const;

export const derivativeControlsReadings = {
  mandate: [
    "Iowa State Extension: Defining and evaluating a crop hedge",
    "https://www.extension.iastate.edu/agdm/crops/html/a2-60.html",
  ],
  attribution: [
    "Iowa State Extension: Basis and net cash sale results",
    "https://www.extension.iastate.edu/agdm/crops/html/a2-61.html",
  ],
  rebalance: [
    "OIC: Gamma and the changing delta hedge",
    "https://www.optionseducation.org/advancedconcepts/gamma",
  ],
  funding: [
    "BIS: Variation and initial margin in commodity stress",
    "https://www.bis.org/publications/financial-implications-volatile-commodity-markets",
  ],
  stress: [
    "Bank of England: Stress testing margin and liquidity together",
    "https://www.bankofengland.co.uk/financial-stability/boe-system-wide-exploratory-scenario-exercise/boe-swes-exercise-final-report",
  ],
  controls: [
    "BIS Financial Stability Institute: Liquidity readiness and governance",
    "https://www.bis.org/publications/fsi-summary-liquidity-preparedness-margin-and-collateral-calls-executive-summary",
  ],
} as const;
