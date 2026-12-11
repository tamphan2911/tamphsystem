import { p, type Passage } from "../textbook-path/model";

export const securitiesAnalysisId = "securities-analysis";
export const securityClaimsId = securitiesAnalysisId + "-claims";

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
