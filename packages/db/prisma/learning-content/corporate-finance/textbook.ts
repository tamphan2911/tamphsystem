import { p, type Passage } from "../textbook-path/model";

export const corporateFinanceId = "corporate-finance";
export const corporateFinanceBook = {
  author:
    "Stephen A. Ross, Randolph W. Westerfield, Bradford D. Jordan, Gordon S. Roberts, J. Ari Pandes, and Thomas A. Holloway",
  title: "Fundamentals of Corporate Finance",
  edition: p(
    "10th Canadian edition (2019)",
    "Ấn bản Canada thứ 10 (2019, tiếng Anh)",
  ),
  url: "https://books.google.com/books/about/Fundamentals_of_Corporate_Finance.html?id=ZIzQxwEACAAJ",
};

const open = (label: string, slug: string): Passage => [
  label,
  `https://openstax.org/books/principles-finance/pages/${slug}`,
];
export const financeFoundationsReadings = {
  decisions: open(
    "OpenStax §1.2",
    "1-2-the-role-of-finance-in-an-organization",
  ),
  cashStatement: open("OpenStax §5.5", "5-5-the-statement-of-cash-flows"),
  firmCash: open(
    "OpenStax §5.6",
    "5-6-operating-cash-flow-and-free-cash-flow-to-the-firm-fcff",
  ),
  workingCapital: open("OpenStax §19.1", "19-1-what-is-working-capital"),
  practice: open("OpenStax Chapter 5 summary", "5-summary"),
};

export const financeTimeValueReadings = {
  single: open("OpenStax §7.2", "7-2-time-value-of-money-tvm-basics"),
  timeline: open(
    "OpenStax §7.3",
    "7-3-methods-for-solving-time-value-of-money-problems",
  ),
  perpetuity: open("OpenStax §8.1", "8-1-perpetuities"),
  annuity: open("OpenStax §8.2", "8-2-annuities"),
  rates: open("OpenStax §8.4", "8-4-stated-versus-effective-rates"),
  loan: open("OpenStax §8.3", "8-3-loan-amortization"),
  practice: open("OpenStax Chapter 8 problems", "8-problems"),
};

export const financeBudgetReadings = {
  npv: open("OpenStax §16.2", "16-2-net-present-value-npv-method"),
  payback: open("OpenStax §16.1", "16-1-payback-period-method"),
  irr: open("OpenStax §16.3", "16-3-internal-rate-of-return-irr-method"),
  choices: open("OpenStax §16.5", "16-5-choosing-between-projects"),
  incremental: [
    "Damodaran, Chapter 5: Measuring Investment Returns",
    "https://pages.stern.nyu.edu/~adamodar/pdfiles/acf3E/book/ch5.pdf#page=10",
  ] as const,
  practice: open("OpenStax Chapter 16 problems", "16-problems"),
};

export const financeRiskReadings = {
  scenarios: open("OpenStax §18.5", "18-5-forecasting-cash-flow-and-assessing-the-value-of-growth"),
  breakEven: [
    "Damodaran, Chapter 5: Sensitivity Analysis and Break Even",
    "https://pages.stern.nyu.edu/~adamodar/pdfiles/acf3E/book/ch5.pdf#page=37",
  ] as const,
  leverage: [
    "OpenStax Managerial Accounting §3.5",
    "https://openstax.org/books/principles-managerial-accounting/pages/3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage",
  ] as const,
  returns: open("OpenStax §15.1", "15-1-risk-and-return-to-an-individual-asset"),
  probability: open("OpenStax §13.5", "13-5-probability-distributions"),
  portfolio: open("OpenStax §15.2", "15-2-risk-and-return-to-multiple-assets"),
  capm: open("OpenStax §15.3", "15-3-the-capital-asset-pricing-model-capm"),
  practice: open("OpenStax Chapter 15 problems", "15-problems"),
};

export const financeValuationReadings = {
  debt: open("OpenStax §10.2", "10-2-bond-valuation"),
  costs: open("OpenStax §17.2", "17-2-the-costs-of-debt-and-equity-capital"),
  dividends: open("OpenStax §11.2", "11-2-dividend-discount-models-ddms"),
  wacc: open("OpenStax §17.3", "17-3-calculating-the-weighted-average-cost-of-capital"),
  hurdle: [
    "Damodaran, open course notes: Project hurdle rates",
    "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/cfin2E/support/critthink.htm#:~:text=Estimating%20Hurdle%20Rates%20for%20Projects",
  ] as const,
  bridge: [
    "Damodaran, open course notes: Equity versus firm valuation",
    "https://pages.stern.nyu.edu/adamodar/New_Home_Page/lectures/approach.html#:~:text=Equity%20Valuation%20versus%20Firm%20Valuation",
  ] as const,
  terminal: [
    "Damodaran, open course notes: Estimating terminal value",
    "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/termvalapproaches.htm",
  ] as const,
  practice: open("OpenStax Chapter 17 problems", "17-problems"),
};

export const financeStructureReadings = {
  raising: open("OpenStax §17.6", "17-6-alternative-sources-of-funds"),
  rights: ["OpenStax Financial Accounting §14.1", "https://openstax.org/books/principles-financial-accounting/pages/14-1-explain-the-process-of-securing-equity-financing-through-the-issuance-of-stock"] as const,
  leverage: open("OpenStax §17.4", "17-4-capital-structure-choices"),
  distress: open("OpenStax §17.5", "17-5-optimal-capital-structure"),
  dividend: ["OpenStax Financial Accounting §14.3", "https://openstax.org/books/principles-financial-accounting/pages/14-3-record-transactions-and-the-effects-on-financial-statements-for-cash-dividends-property-dividends-stock-dividends-and-stock-splits"] as const,
  repurchase: ["Damodaran: Dividends versus stock buybacks", "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/AppldCF/derivn/ch10deriv.html#:~:text=Dividends%20versus%20Stock%20Buybacks"] as const,
  practice: ["Damodaran: Residual payout and cash needs", "https://pages.stern.nyu.edu/~adamodar/podcasts/cfspr24/session22slides.pdf#page=3"] as const,
};

export const financeLiquidityReadings = {
  forecast: open("OpenStax §18.4", "18-4-generating-the-complete-forecast"),
  cycle: open("OpenStax §19.1", "19-1-what-is-working-capital"),
  budget: open("OpenStax §19.6", "19-6-using-excel-to-create-the-short-term-plan"),
  credit: open("OpenStax §19.2", "19-2-what-is-trade-credit"),
  financing: open("OpenStax §19.3", "19-3-cash-management"),
  receivables: open("OpenStax §19.4", "19-4-receivables-management"),
  inventory: open("OpenStax §19.5", "19-5-inventory-management"),
  practice: open("OpenStax Chapter 19 review", "19-review-questions"),
};
