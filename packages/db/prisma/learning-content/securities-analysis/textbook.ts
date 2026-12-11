import { p, type Passage } from "../textbook-path/model";

export const securitiesAnalysisId = "securities-analysis";
export const securityClaimsId = securitiesAnalysisId + "-claims";
export const securityIssuerId = securitiesAnalysisId + "-issuer";
export const securityValuationId =
  securitiesAnalysisId + "-valuation-foundations";
export const securityDividendsId = securitiesAnalysisId + "-dividends";
export const securityCashFlowsId = securitiesAnalysisId + "-cash-flows";
export const securityComparativesId =
  securitiesAnalysisId + "-comparative-valuation";
export const securityBondPricingId = securitiesAnalysisId + "-bond-pricing";
export const securityBondRiskId = securitiesAnalysisId + "-bond-risk";

export const securitiesBook = {
  author: "Jerald E. Pinto (ed.)",
  title: "Equity Asset Valuation",
  edition: p("4th edition", "Ấn bản thứ 4 (tiếng Anh)"),
  url: "https://bcs.wiley.com/he-bcs/Books?action=contents&bcsId=11686&itemId=1119628105",
};

export const fixedIncomeTextbook =
  "https://www.wiley.com/en-us/fixed-income-analysis-5th-edition-p-9781119850564";

const open = (label: string, slug: string): Passage => [
  label,
  "https://openstax.org/books/principles-finance-2e/pages/" + slug,
];
const pinto = (label: string, page: number): Passage => [
  label,
  `https://catalogimages.wiley.com/images/db/pdf/9781119628101.excerpt.pdf#page=${page}`,
];

export const securityClaimsReadings = {
  equity: pinto("Pinto §3.1: Common shares", 9),
  preferred: pinto("Pinto §3.2: Preference shares", 11),
  access: pinto("Pinto §§4–5: Private, public and cross-border equity", 13),
  problems: pinto("Pinto Chapter 1: Practice problems", 31),
  debt: open(
    "OpenStax §10.1: Characteristics of Bonds",
    "10-1-characteristics-of-bonds",
  ),
  execution: [
    "Investor.gov: Types of Orders",
    "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders",
  ],
  filings: [
    "SEC: How to Read a 10-K/10-Q",
    "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/how-read",
  ],
} satisfies Record<string, Passage>;

const cfa = (label: string, slug: string): Passage => [
  label,
  `https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/${slug}`,
];
const costcoDirectory =
  "https://www.sec.gov/Archives/edgar/data/909832/000090983224000049/";
const costco = (label: string, id: number): Passage => [
  label,
  `${costcoDirectory}cost-20240901.htm#ied98cc882e5d481daeb0d876006a17ac_${id}`,
];

export const securityIssuerReadings = {
  industry: cfa(
    "CFA Institute: Industry and Competitive Analysis",
    "industry-and-competitive-analysis",
  ),
  business: cfa(
    "CFA Institute: Company Analysis: Past and Present",
    "company-analysis-past-and-present",
  ),
  financials: open(
    "OpenStax §5.5: The Statement of Cash Flows",
    "5-5-the-statement-of-cash-flows",
  ),
  ratios: cfa(
    "CFA Institute: Financial Analysis Techniques",
    "financial-analysis-techniques",
  ),
  methods: open(
    "OpenStax §6.1: Ratios: Condensing Information",
    "6-1-ratios-condensing-information-into-smaller-pieces",
  ),
  practice: open("OpenStax Chapter 6: Review Questions", "6-review-questions"),
  index: [
    "SEC EDGAR: Costco 2024 filing index",
    costcoDirectory + "0000909832-24-000049-index.htm",
  ],
  release: [
    "Costco: 26 September 2024 earnings release",
    "https://www.sec.gov/Archives/edgar/data/909832/000090983224000043/costex9918-k92624.htm",
  ],
  discussion: costco("Costco FY2024 Form 10-K, Item 7", 46),
  income: costco("Costco FY2024 Form 10-K, consolidated income statements", 85),
  cash: costco(
    "Costco FY2024 Form 10-K, consolidated cash-flow statements",
    100,
  ),
  notes: costco("Costco FY2024 Form 10-K, Note 1", 106),
} satisfies Record<string, Passage>;

export const issuerWorksheet =
  "/course-materials/practice/securities-analysis/issuer-comparison.csv";

export const securityValuationReadings = {
  foundations: cfa(
    "CFA Institute: Equity Valuation, Concepts and Basic Tools",
    "equity-valuation-concepts-basic-tools",
  ),
  process: cfa(
    "CFA Institute: Equity Valuation, Applications and Processes",
    "equity-valuation-applications-and-processes",
  ),
  holding: open(
    "OpenStax §15.1: Risk and Return to an Individual Asset",
    "15-1-risk-and-return-to-an-individual-asset",
  ),
  required: open(
    "OpenStax §15.3: The Capital Asset Pricing Model",
    "15-3-the-capital-asset-pricing-model-capm",
  ),
  forecast: open(
    "OpenStax §18.5: Forecasting Cash Flow and Assessing the Value of Growth",
    "18-5-forecasting-cash-flow-and-assessing-the-value-of-growth",
  ),
  practice: open(
    "OpenStax Chapter 15: Review Questions",
    "15-review-questions",
  ),
  problems: open("OpenStax Chapter 15: Problems", "15-problems"),
} satisfies Record<string, Passage>;

export const securityDividendsReadings = {
  payout: cfa(
    "CFA Institute: Analysis of Dividends and Share Repurchases",
    "analysis-of-dividends-and-share-repurchases",
  ),
  gordon: open(
    "OpenStax §11.2: The Gordon Growth Model",
    "11-2-dividend-discount-models-ddms",
  ),
  stages: cfa(
    "CFA Institute: Discounted Dividend Valuation",
    "discounted-dividend-valuation",
  ),
  practice: open("OpenStax Chapter 11: Problems", "11-problems"),
} satisfies Record<string, Passage>;

export const securityCashFlowReadings = {
  cash: open(
    "OpenStax §5.6: Free Cash Flow to the Firm",
    "5-6-operating-cash-flow-and-free-cash-flow-to-the-firm-fcff",
  ),
  equity: cfa(
    "CFA Institute: Free Cash Flow Valuation",
    "free-cash-flow-valuation",
  ),
  wacc: open(
    "OpenStax §17.3: Weighted Average Cost of Capital",
    "17-3-calculating-the-weighted-average-cost-of-capital",
  ),
  terminal: [
    "Aswath Damodaran: Excess Returns and Terminal Value",
    "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/termvalueexreturns.htm",
  ],
  practice: open("OpenStax Chapter 17: Problems", "17-problems"),
} satisfies Record<string, Passage>;

export const securityComparativeReadings = {
  multiples: cfa(
    "CFA Institute: Market-Based Valuation, Price and Enterprise Value Multiples",
    "market-based-valuation-price-enterprise-value-multiples",
  ),
  ratios: open(
    "OpenStax §11.1: Multiple Approaches to Stock Valuation",
    "11-1-multiple-approaches-to-stock-valuation",
  ),
  residual: cfa(
    "CFA Institute: Residual Income Valuation",
    "residual-income-valuation",
  ),
  private: cfa(
    "CFA Institute: Private Company Valuation",
    "private-company-valuation",
  ),
  practice: open(
    "OpenStax Chapter 11: Review Questions",
    "11-review-questions",
  ),
} satisfies Record<string, Passage>;

export const securityBondPricingReadings = {
  structure: [
    "Wiley preview: Fixed Income Analysis, Chapter 1, bond features",
    "https://catalogimages.wiley.com/images/db/pdf/9781119850540.excerpt.pdf#page=5",
  ],
  price: open("OpenStax §10.2: Bond Valuation", "10-2-bond-valuation"),
  quotes: cfa(
    "CFA Institute: Fixed-Income Bond Valuation, Prices and Yields",
    "fixed-income-bond-valuation-prices-and-yields",
  ),
  yield: cfa(
    "CFA Institute: Yield and Yield Spread Measures",
    "yield-and-yield-spread-measures-for-fixed-rate-bonds",
  ),
  curve: cfa(
    "CFA Institute: Spot, Par, and Forward Curves",
    "the-term-structure-of-interest-rates-spot-par-and-forward-curves",
  ),
  practice: open("OpenStax Chapter 10: Problems", "10-problems"),
} satisfies Record<string, Passage>;

export const securityBondRiskReadings = {
  duration: cfa(
    "CFA Institute: Yield-Based Bond Duration Measures",
    "yield-based-bond-duration-measures-and-properties",
  ),
  convexity: cfa(
    "CFA Institute: Yield-Based Bond Convexity",
    "yield-based-bond-convexity-and-portfolio-properties",
  ),
  curve: cfa(
    "CFA Institute: Curve-Based Fixed-Income Risk Measures",
    "curve-based-and-empirical-fixed-income-risk-measures",
  ),
  credit: cfa("CFA Institute: Credit Risk", "credit-risk"),
  issuer: cfa(
    "CFA Institute: Credit Analysis for Corporate Issuers",
    "credit-analysis-for-corporate-issuers",
  ),
  practice: open("OpenStax Chapter 6: Problems", "6-problems"),
} satisfies Record<string, Passage>;
