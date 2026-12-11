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
