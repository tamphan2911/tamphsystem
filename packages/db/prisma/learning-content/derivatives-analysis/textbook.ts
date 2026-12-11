import { p } from "../textbook-path/model";

export const derivativesAnalysisId = "derivatives-analysis";
export const derivativeMechanicsId = `${derivativesAnalysisId}-contract-mechanics`;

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
