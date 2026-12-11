import { p, type Passage } from "../textbook-path/model";

export const accountingId = "principles-of-accounting";
export const accountingTitle = p(
  "Principles of Accounting",
  "Nguyên lý kế toán",
);
export const accountingTextbook = {
  author: "Mitchell Franklin, Patty Graybeal, and Dixon Cooper",
  title: "Principles of Accounting, Volume 1: Financial Accounting",
  edition: p("OpenStax (2019)", "OpenStax (2019, tiếng Anh)"),
  url: "https://openstax.org/details/books/principles-financial-accounting",
};

const pages =
  "https://openstax.org/books/principles-financial-accounting/pages/";
const passage = (label: string, slug: string): Passage => [label, pages + slug];

export const accountingFoundationsReadings = {
  purpose: passage(
    "OpenStax §1.1",
    "1-1-explain-the-importance-of-accounting-and-distinguish-between-financial-and-managerial-accounting",
  ),
  roles: passage(
    "OpenStax §1.4",
    "1-4-explain-why-accounting-is-important-to-business-stakeholders",
  ),
  statements: passage(
    "OpenStax §2.1",
    "2-1-describe-the-income-statement-statement-of-owners-equity-balance-sheet-and-statement-of-cash-flows-and-how-they-interrelate",
  ),
  elements: passage(
    "OpenStax §2.2",
    "2-2-define-explain-and-provide-examples-of-current-and-noncurrent-assets-current-and-noncurrent-liabilities-equity-revenues-and-expenses",
  ),
  preparation: passage(
    "OpenStax §2.3",
    "2-3-prepare-an-income-statement-statement-of-owners-equity-and-balance-sheet",
  ),
  practice: passage("OpenStax Ch. 2, Exercise Set A", "2-exercise-set-a"),
};

export const accountingTransactionReadings = {
  equation: passage(
    "OpenStax §3.2",
    "3-2-define-and-describe-the-expanded-accounting-equation-and-its-relationship-to-analyzing-transactions",
  ),
  cycle: passage(
    "OpenStax §3.3",
    "3-3-define-and-describe-the-initial-steps-in-the-accounting-cycle",
  ),
  analysis: passage(
    "OpenStax §3.4",
    "3-4-analyze-business-transactions-using-the-accounting-equation-and-show-the-impact-of-business-transactions-on-financial-statements",
  ),
  journal: passage(
    "OpenStax §3.5",
    "3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts",
  ),
  trial: passage("OpenStax §3.6", "3-6-prepare-a-trial-balance"),
  practice: passage("OpenStax Ch. 3, Exercise Set A", "3-exercise-set-a"),
};

export const accountingAdjustmentReadings = {
  cutOff: passage(
    "OpenStax §4.1",
    "4-1-explain-the-concepts-and-guidelines-affecting-adjusting-entries",
  ),
  types: passage(
    "OpenStax §4.2",
    "4-2-discuss-the-adjustment-process-and-illustrate-common-types-of-adjusting-entries",
  ),
  posting: passage(
    "OpenStax §4.3",
    "4-3-record-and-post-the-common-types-of-adjusting-entries",
  ),
  balance: passage(
    "OpenStax §4.4",
    "4-4-use-the-ledger-balances-to-prepare-an-adjusted-trial-balance",
  ),
  practice: passage("OpenStax Ch. 4, Exercise Set A", "4-exercise-set-a"),
};

export const accountingClosingReadings = {
  statements: accountingFoundationsReadings.preparation,
  entries: passage(
    "OpenStax §5.1",
    "5-1-describe-and-prepare-closing-entries-for-a-business",
  ),
  trial: passage("OpenStax §5.2", "5-2-prepare-a-post-closing-trial-balance"),
  cycle: passage(
    "OpenStax §5.4",
    "5-4-appendix-complete-a-comprehensive-accounting-cycle-for-a-business",
  ),
  practice: passage("OpenStax Ch. 5, Exercise Set A", "5-exercise-set-a"),
};

export const accountingInventoryReadings = {
  commerce: passage(
    "OpenStax §6.1",
    "6-1-compare-and-contrast-merchandising-versus-service-activities-and-transactions",
  ),
  systems: passage(
    "OpenStax §6.2",
    "6-2-compare-and-contrast-perpetual-versus-periodic-inventory-systems",
  ),
  purchases: passage(
    "OpenStax §6.3",
    "6-3-analyze-and-record-transactions-for-merchandise-purchases-using-the-perpetual-inventory-system",
  ),
  sales: passage(
    "OpenStax §6.4",
    "6-4-analyze-and-record-transactions-for-the-sale-of-merchandise-using-the-perpetual-inventory-system",
  ),
  assumptions: passage(
    "OpenStax §10.1",
    "10-1-describe-and-demonstrate-the-basic-inventory-valuation-methods-and-their-cost-flow-assumptions",
  ),
  periodic: passage(
    "OpenStax §10.2",
    "10-2-calculate-the-cost-of-goods-sold-and-ending-inventory-using-the-periodic-method",
  ),
  perpetual: passage(
    "OpenStax §10.3",
    "10-3-calculate-the-cost-of-goods-sold-and-ending-inventory-using-the-perpetual-method",
  ),
  practice: passage("OpenStax Ch. 10, Exercise Set A", "10-exercise-set-a"),
};

export const accountingCashReadings = {
  controls: passage(
    "OpenStax §8.2",
    "8-2-define-and-explain-internal-controls-and-their-purpose-within-an-organization",
  ),
  roles: passage(
    "OpenStax §8.3",
    "8-3-describe-internal-controls-within-an-organization",
  ),
  reconciliation: passage(
    "OpenStax §8.6",
    "8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries",
  ),
  allowance: passage(
    "OpenStax §9.2",
    "9-2-account-for-uncollectible-accounts-using-the-balance-sheet-and-income-statement-approaches",
  ),
  bankPractice: passage("OpenStax Ch. 8, Exercise Set A", "8-exercise-set-a"),
  allowancePractice: passage(
    "OpenStax Ch. 9, Exercise Set A",
    "9-exercise-set-a",
  ),
};

export const accountingCapitalReadings = {
  cost: passage(
    "OpenStax §11.2",
    "11-2-analyze-and-classify-capitalized-costs-versus-expenses",
  ),
  depreciation: passage(
    "OpenStax §11.3",
    "11-3-explain-and-apply-depreciation-methods-to-allocate-capitalized-costs",
  ),
  liability: passage(
    "OpenStax §12.1",
    "12-1-identify-and-describe-current-liabilities",
  ),
  interest: passage(
    "OpenStax §12.4",
    "12-4-prepare-journal-entries-to-record-short-term-notes-payable",
  ),
  longDebt: passage(
    "OpenStax §13.4, loan discussion",
    "13-4-appendix-special-topics-related-to-long-term-liabilities",
  ),
  shares: passage(
    "OpenStax §14.2",
    "14-2-analyze-and-record-transactions-for-the-issuance-and-repurchase-of-stock",
  ),
  dividends: passage(
    "OpenStax §14.3, cash dividends",
    "14-3-record-transactions-and-the-effects-on-financial-statements-for-cash-dividends-property-dividends-stock-dividends-and-stock-splits",
  ),
  assetPractice: passage(
    "OpenStax Ch. 11, Exercise Set A",
    "11-exercise-set-a",
  ),
  equityPractice: passage(
    "OpenStax Ch. 14, Exercise Set A",
    "14-exercise-set-a",
  ),
};

export const accountingCashFlowReadings = {
  purpose: passage(
    "OpenStax §16.1",
    "16-1-explain-the-purpose-of-the-statement-of-cash-flows",
  ),
  categories: passage(
    "OpenStax §16.2",
    "16-2-differentiate-between-operating-investing-and-financing-activities",
  ),
  indirect: passage(
    "OpenStax §16.3",
    "16-3-prepare-the-statement-of-cash-flows-using-the-indirect-method",
  ),
  direct: passage(
    "OpenStax §16.6",
    "16-6-appendix-prepare-a-completed-statement-of-cash-flows-using-the-direct-method",
  ),
  ratios: passage("OpenStax Appendix A", "a-financial-statement-analysis"),
  practice: passage("OpenStax Ch. 16, Exercise Set A", "16-exercise-set-a"),
};
