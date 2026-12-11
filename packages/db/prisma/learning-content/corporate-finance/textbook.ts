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
