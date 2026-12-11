import { p, type Passage } from "../textbook-path/model";

export const financialInvestmentId = "financial-investment";
export const investmentPolicyId = `${financialInvestmentId}-policy`;
export const investmentReturnsId = `${financialInvestmentId}-returns-and-allocation`;
export const investmentDiversificationId = `${financialInvestmentId}-diversification`;
export const investmentFactorsId = `${financialInvestmentId}-factor-exposures`;
export const investmentBondCurrencyId = `${financialInvestmentId}-bond-and-currency-risk`;
export const investmentRebalancingId = `${financialInvestmentId}-rebalancing`;
export const investmentPerformanceId = `${financialInvestmentId}-performance-attribution`;
export const investmentGovernanceId = `${financialInvestmentId}-monitoring-governance`;

export const investmentBook = {
  author: "Zvi Bodie, Alex Kane, and Alan J. Marcus",
  title: "Investments",
  edition: p("11th edition (2018)", "Ấn bản thứ 11 (2018)"),
  url: "https://openlibrary.org/works/OL20739947W/Investments_-_Standalone_Book?edition=key%3A%2Fbooks%2FOL28051074M&mode=all",
};

const cfa = (title: string, slug: string): Passage => [
  title,
  `https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/${slug}`,
];

export const investmentPolicyReadings = {
  planning: cfa(
    "CFA Institute: Basics of Portfolio Planning and Construction",
    "basics-of-portfolio-planning-and-construction",
  ),
  objectives: [
    "OpenStax 2e §15.1: Risk and Return to an Individual Asset",
    "https://openstax.org/books/principles-finance-2e/pages/15-1-risk-and-return-to-an-individual-asset",
  ] as const,
  suitability: [
    "CFA Institute: Standard III(C), Suitability",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-iii-c",
  ] as const,
  benchmark: cfa(
    "CFA Institute: Portfolio Performance Evaluation",
    "portfolio-performance-evaluation",
  ),
  governance: [
    "CFA Institute Research and Policy Center: Four Considerations for Strong Investment Policy Statements",
    "https://rpc.cfainstitute.org/blogs/enterprising-investor/2021/four-considerations-for-strong-investment-policy-statements",
  ] as const,
};

const finance = (title: string, slug: string): Passage => [
  `OpenStax 2e ${title}`,
  `https://openstax.org/books/principles-finance-2e/pages/${slug}`,
];

export const investmentReturnReadings = {
  holding: [
    "OpenStax 2e §15.1: Individual Investment Realized Return",
    `${investmentPolicyReadings.objectives[1]}#sect-00003`,
  ] as const,
  compounding: finance(
    "§8.4: Stated versus Effective Rates",
    "8-4-stated-versus-effective-rates",
  ),
  probabilities: finance(
    "§13.5: Probability Distributions",
    "13-5-probability-distributions",
  ),
  allocation: cfa(
    "CFA Institute: Portfolio Risk and Return, Part I",
    "portfolio-risk-return-part-1",
  ),
  practice: finance("Chapter 15: Problems", "15-problems"),
};

export const investmentDiversificationReadings = {
  diversification: finance(
    "§15.2: Risk and Return to Multiple Assets",
    "15-2-risk-and-return-to-multiple-assets",
  ),
  covariance: cfa(
    "CFA Institute: Portfolio Mathematics",
    "portfolio-mathematics",
  ),
  feasible: [
    "MIT OpenCourseWare: Portfolio Theory",
    "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/portfolio-theory/",
  ] as const,
  frontier: investmentReturnReadings.allocation,
  stress: cfa(
    "CFA Institute: Asset Allocation with Real-World Constraints",
    "asset-allocation-with-real-world-constraints",
  ),
};

export const investmentPairedReturnsCsv =
  "/course-materials/practice/financial-investment/paired-monthly-returns.csv";

export const investmentFactorReadings = {
  beta: cfa(
    "CFA Institute: Portfolio Risk and Return, Part II",
    "portfolio-risk-return-part-2",
  ),
  capm: [
    "MIT OpenCourseWare: The CAPM and APT",
    "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/video-lectures-and-slides/the-capm-and-apt/",
  ] as const,
  multifactor: cfa(
    "CFA Institute: Using Multifactor Models",
    "using-multifactor-models",
  ),
  tracking: cfa(
    "CFA Institute: Measuring and Managing Market Risk",
    "measuring-managing-market-risk",
  ),
  appraisal: investmentPolicyReadings.benchmark,
};

export const investmentFactorReturnsCsv =
  "/course-materials/practice/financial-investment/factor-monthly-returns.csv";

export const investmentBondCurrencyReadings = {
  duration: cfa(
    "CFA Institute: Overview of Fixed-Income Portfolio Management",
    "overview-fixed-income-portfolio-management",
  ),
  curve: cfa("CFA Institute: Yield Curve Strategies", "yield-curve-strategies"),
  spread: cfa(
    "CFA Institute: Fixed-Income Active Management: Credit Strategies",
    "fixed-income-active-management-credit-strategies",
  ),
  liabilities: cfa(
    "CFA Institute: Liability-Driven and Index-Based Strategies",
    "liability-driven-index-based-strategies",
  ),
  currency: cfa(
    "CFA Institute: Currency Management: An Introduction",
    "currency-management-introduction",
  ),
};

export const investmentRebalancingReadings = {
  policy: cfa(
    "CFA Institute: Principles of Asset Allocation",
    "principles-asset-allocation",
  ),
  bands: investmentDiversificationReadings.stress,
  flows: [
    "Investor.gov: Asset Allocation, Diversification, and Rebalancing",
    "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset",
  ] as const,
  turnover: [
    "CFA Institute Research and Policy Center: Implementation Shortfalls Hamstring Factor Strategies",
    "https://rpc.cfainstitute.org/blogs/enterprising-investor/2024/implementation-shortfalls-hamstring-factor-strategies",
  ] as const,
  execution: cfa(
    "CFA Institute: Trade Strategy and Execution",
    "trade-strategy-execution",
  ),
};

export const investmentPerformanceReadings = {
  measurement: [
    "GIPS Standards Handbook for Firms: Input Data and Calculation Methodology",
    "https://www.gipsstandards.org/standards/gips-standards-for-firms/gips-standards-handbook-for-firms/",
  ] as const,
  benchmark: investmentPolicyReadings.benchmark,
  contribution: [
    "CFA Institute Research and Policy Center: Guide for Return Attribution Reporting",
    "https://rpc.cfainstitute.org/research/reports/2026/guide-return-attribution-reporting",
  ] as const,
  attribution: [
    "Carl Bacon, CFA Institute Research Foundation: Performance Attribution, Foundations",
    "https://rpc.cfainstitute.org/sites/default/files/-/media/documents/book/rf-lit-review/2019/rflr-performance-attribution.pdf#page=19",
  ] as const,
  appraisal: cfa(
    "CFA Institute: Analysis of Active Portfolio Management",
    "analysis-active-portfolio-management",
  ),
};

export const investmentGovernanceReadings = {
  monitoring: investmentPolicyReadings.governance,
  policy: investmentRebalancingReadings.bands,
  liquidity: [
    "Bank of England: System-Wide Exploratory Scenario, Final Report",
    "https://www.bankofengland.co.uk/financial-stability/boe-system-wide-exploratory-scenario-exercise/boe-swes-exercise-final-report",
  ] as const,
  model: investmentFactorReadings.tracking,
  conflicts: [
    "CFA Institute: Standard VI(A), Avoid or Disclose Conflicts",
    "https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-vi-a",
  ] as const,
};
