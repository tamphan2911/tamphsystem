import type { LearnProjectFileKind } from "@repo/db";
import { PASS_SCORE } from "./exerciseRules";
import { econometricsCapstoneId } from "@repo/db/prisma/learning-content/econometrics/capstone";
import { replicationCapstoneId } from "@repo/db/prisma/learning-content/econometrics-2/capstone-data";
import { bisCapstoneId } from "@repo/db/prisma/learning-content/business-information-systems/capstone";
import { sqlCapstoneId } from "@repo/db/prisma/learning-content/sql/reconciliation-unit";
import { capstoneId as chartAuditCapstoneId } from "@repo/db/prisma/learning-content/data-visualization/readability-data";
import { accountingCapstoneId } from "@repo/db/prisma/learning-content/principles-of-accounting/capstone-data";
import { financeCapstoneId } from "@repo/db/prisma/learning-content/corporate-finance/capstone";
import { securitiesCapstoneId } from "@repo/db/prisma/learning-content/securities-analysis/capstone";
import { investmentCapstoneId } from "@repo/db/prisma/learning-content/financial-investment/capstone";
import { derivativesCapstoneId } from "@repo/db/prisma/learning-content/derivatives-analysis/capstone";
import { ethicsCapstoneId } from "@repo/db/prisma/learning-content/professional-ethics/model";
import { ecommerceProjectId } from "@repo/db/prisma/learning-content/programs";

export const projectPassScore = PASS_SCORE;

export const projectRubric = [
  {
    key: "question",
    label: "Research question and contribution",
    detail: "Define the population, outcome, scope, and contribution.",
  },
  {
    key: "literature",
    label: "Literature review and synthesis",
    detail:
      "Compare findings and designs, identify a gap, and support claims with sources.",
  },
  {
    key: "methods",
    label: "Design, measures, and ethics",
    detail:
      "Justify the design, define the measures, and address access, ethics, and limitations.",
  },
  {
    key: "search",
    label: "Reproducible academic search",
    detail:
      "Record databases, dates, exact queries, filters, screening, and exclusions.",
  },
  {
    key: "references",
    label: "Citation integrity and EndNote library",
    detail:
      "Match citations to the source records and export clean, deduplicated RIS references.",
  },
] as const;

export const projectScoreLevels = [
  { score: 0, label: "Missing" },
  { score: 0.5, label: "Limited evidence" },
  { score: 1, label: "Developing" },
  { score: 1.5, label: "Competent" },
  { score: 2, label: "Strong" },
] as const;

export const projectFileSlots = [
  { kind: "PROPOSAL", label: "Research proposal", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Literature review",
    extension: "pdf",
    maxMB: 4,
  },
  { kind: "SEARCH_LOG", label: "Search log", extension: "csv", maxMB: 1 },
  {
    kind: "REFERENCES",
    label: "EndNote references",
    extension: "ris",
    maxMB: 1,
  },
] as const satisfies readonly {
  kind: LearnProjectFileKind;
  label: string;
  extension: string;
  maxMB: number;
}[];

export const projectUploadError =
  "Upload both PDFs, a UTF-8 CSV search log, and an RIS reference export within the listed limits.";
export const projectPendingError =
  "Wait for feedback on your current submission before revising.";
export const projectPassedError = "This project has already been passed.";
export const projectGradeError =
  "Score all five criteria and enter feedback of at most 4000 characters.";

export const policyMemoSessionId = "macroeconomics-2-policy-memo";
export const analyticsProjectSessionId = "large-scale-data-analytics-report";
export const crowdCapstoneId = "crowdfunding-and-crowd-markets-operations-memo";
export const businessAnalysisCapstoneId =
  "business-analysis-requirements-capstone";
export const fintechCapstoneId = "fintech-entrepreneurship-capstone";
export const webDesignCapstoneId = "web-design-and-security-directory-capstone";
const ethicsSlots = [
  { kind: "PROPOSAL", label: "Code of conduct and decision memo", extension: "pdf", maxMB: 8 },
  { kind: "LITERATURE_REVIEW", label: "Control, incident and redress appendix", extension: "pdf", maxMB: 4 },
] as const;
const ethicsRubric = [
  { key: "question", label: "Scope and professional standards", detail: "Distinguish applicable law, professional codes and internal rules with exact sources and roles." },
  { key: "literature", label: "Code of conduct clauses", detail: "Give all six clauses clear actions, exceptions and reporting routes." },
  { key: "methods", label: "Control design and testing", detail: "Assign an owner, trigger, evidence and an independent test for each key risk." },
  { key: "search", label: "Incident decisions and customer redress", detail: "Reconcile verified charges and refunds; separate evidence gaps, reporting and restart decisions." },
  { key: "references", label: "Evidence and communication", detail: "Write a usable customer update and decision memo with relevant evidence and source locators." },
] as const;
const policyMemoSlots = [
  { kind: "PROPOSAL", label: "Policy memo", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Calculation appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;
const policyMemoRubric = [
  {
    key: "question",
    label: "Calculations and chart",
    detail:
      "Show reproducible calculations, correct units and the quarter-by-quarter comparison.",
  },
  {
    key: "literature",
    label: "Competing explanations",
    detail:
      "Compare the demand and cost accounts and name evidence that could rule one out.",
  },
  {
    key: "methods",
    label: "Banking and fiscal evidence",
    detail:
      "Use the balance sheets and budget entries without mistaking stocks for flows.",
  },
  {
    key: "search",
    label: "Policy recommendation",
    detail:
      "Defend an action and explain why you reject one realistic alternative.",
  },
  {
    key: "references",
    label: "Sensitivity and limitations",
    detail:
      "Recalculate under a changed input and state when the decision would change.",
  },
] as const satisfies readonly {
  key: ProjectRubricKey;
  label: string;
  detail: string;
}[];

export type ProjectRubricKey = (typeof projectRubric)[number]["key"];
export type ProjectScores = Record<ProjectRubricKey, number>;

const analyticsSlots = [
  { kind: "PROPOSAL", label: "Decision brief", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Reproduction appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;
const analyticsRubric = [
  {
    key: "question",
    label: "Inputs and reconciliation",
    detail:
      "Validate keys and reconcile manifest, scan and route counts without dropping unmeasured shipments.",
  },
  {
    key: "literature",
    label: "Metrics and coverage",
    detail:
      "Show the populations behind the rates, a labeled visual, and an explicit missingness audit.",
  },
  {
    key: "methods",
    label: "Runnable Spark workflow",
    detail:
      "Provide copyable code, versioned inputs, and evidence of an equivalent clean rerun.",
  },
  {
    key: "search",
    label: "Operational decision",
    detail:
      "Prioritize an investigation, justify it with the evidence, and state a credible alternative.",
  },
  {
    key: "references",
    label: "Change check and limitations",
    detail:
      "Show which metrics change after a controlled input edit and what still cannot be concluded.",
  },
] as const satisfies readonly {
  key: ProjectRubricKey;
  label: string;
  detail: string;
}[];

const crowdSlots = [
  { kind: "PROPOSAL", label: "Decision brief", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Calculation appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;

const crowdRubric = [
  {
    key: "question",
    label: "Payout reconciliation",
    detail:
      "Calculate the discrepancy and all hold reasons, counting each request only once.",
  },
  {
    key: "literature",
    label: "Predictive evaluation and missingness",
    detail:
      "Freeze the rule, reproduce the test metrics and distinguish unverified from on-time outcomes.",
  },
  {
    key: "methods",
    label: "Traceable calculations",
    detail:
      "Provide checkable formulas or copyable code, selected IDs, and a labeled chart or table.",
  },
  {
    key: "search",
    label: "Justified decision",
    detail:
      "Justify the staffing choice, the cost of deferral, and evidence that would change the decision.",
  },
  {
    key: "references",
    label: "Sensitivity and limitations",
    detail:
      "Recompute both scenarios and explain why neither measures the intervention's causal benefit.",
  },
] as const satisfies readonly {
  key: ProjectRubricKey;
  label: string;
  detail: string;
}[];

const businessAnalysisSlots = [
  { kind: "PROPOSAL", label: "Decision brief", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Requirements package",
    extension: "pdf",
    maxMB: 4,
  },
] as const;
const businessAnalysisRubric = [
  {
    key: "question",
    label: "Evidence reconciliation",
    detail:
      "Use the correct cohorts and denominators; identify confirmed and unresolved control gaps without counting any claim twice.",
  },
  {
    key: "literature",
    label: "Traceable requirements and models",
    detail:
      "Link four versioned requirements to evidence, case and event identifiers, ownership and agreeing models.",
  },
  {
    key: "methods",
    label: "Acceptance coverage",
    detail:
      "Define observable expected outcomes for ordinary, exception, permission and repeat-event cases.",
  },
  {
    key: "search",
    label: "Defensible recommendation",
    detail:
      "Compare three real options and name authority, mandatory controls, and the evidence needed before approval.",
  },
  {
    key: "references",
    label: "Change analysis and limitations",
    detail:
      "Reconcile the controlled edit, state which gaps remain, and distinguish measured evidence from assumptions.",
  },
] as const satisfies readonly {
  key: ProjectRubricKey;
  label: string;
  detail: string;
}[];

const fintechSlots = [
  { kind: "PROPOSAL", label: "Investor brief", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Risk and calculation appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;
const fintechRubric = [
  {
    key: "question",
    label: "Customer evidence and test",
    detail:
      "State the nine-box canvas, separate buyer and user evidence, and define a test with a guardrail.",
  },
  {
    key: "literature",
    label: "Cash and financing",
    detail:
      "Reconcile all three cash schedules, compare funding dates and conditions, and define a measurable milestone.",
  },
  {
    key: "methods",
    label: "Portfolio reconciliation",
    detail:
      "Use the correct age groups and denominators for coverage, lateness bounds, and exposure concentration before and after the correction.",
  },
  {
    key: "search",
    label: "Decision and restart rule",
    detail:
      "Justify the software scope and the separate credit decision, name servicing actions, and identify required restart evidence and authority.",
  },
  {
    key: "references",
    label: "Reproducible calculations",
    detail:
      "Keep the original inputs and provide reconstructible formulas, units and before-and-after tables.",
  },
] as const;

const webDesignSlots = [
  { kind: "PROPOSAL", label: "Release handoff", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Code and verification appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;
const webDesignRubric = [
  {
    key: "question",
    label: "Semantic and responsive directory",
    detail:
      "Retain correct labels, table headers, keyboard focus, and readable narrow and wide layouts.",
  },
  {
    key: "literature",
    label: "Runnable JavaScript and data",
    detail:
      "Provide reproducible code, amended records and localized outputs, including opening and closing boundaries.",
  },
  {
    key: "methods",
    label: "Failure and fallback evidence",
    detail:
      "Distinguish empty, invalid and unavailable data; show the usable baseline without enhancement.",
  },
  {
    key: "search",
    label: "Verified restoration",
    detail:
      "Reproduce the hold and successful restore using stable service IDs and changed values.",
  },
  {
    key: "references",
    label: "Defensive release handoff",
    detail:
      "Identify permissions, observed impact, uncertainties, inventory and an authorized decision owner.",
  },
] as const;

const econometricsSlots = [
  { kind: "PROPOSAL", label: "Analytical report", extension: "pdf", maxMB: 8 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Reproducibility appendix",
    extension: "pdf",
    maxMB: 4,
  },
] as const;

const econometricsRubric = [
  {
    key: "question",
    label: "Data integrity",
    detail:
      "Verify firm-year coverage, unique keys, missingness, event labels and the common estimation sample.",
  },
  {
    key: "literature",
    label: "Regression comparisons",
    detail:
      "Explain pooled and fixed-effects training slopes in units and report the changed-sample sensitivity without making a causal claim.",
  },
  {
    key: "methods",
    label: "Chronological forecast evaluation",
    detail:
      "Keep 2024 out of estimation, use the same scored branches, and interpret the comparison with the last-observation baseline.",
  },
  {
    key: "search",
    label: "Binary probability evidence",
    detail:
      "Predict both specified profiles with the two models and report percentage-point differences and support limitations.",
  },
  {
    key: "references",
    label: "Reproducibility and limitations",
    detail:
      "Provide runnable, selectable R code, actual outputs, run steps, and honest limits for the fictional evidence.",
  },
] as const;

const replicationSlots = [
  { kind: "PROPOSAL", label: "Replication brief", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "R evidence appendix", extension: "pdf", maxMB: 8 },
] as const;

const replicationRubric = [
  { key: "question", label: "Design and data audit", detail: "Verify depot-period keys, timing, eligible donors and the cohort-time estimand in the stated outcome units." },
  { key: "literature", label: "Correct replication", detail: "Reproduce all six effects, the first interaction coefficient and the treated-count-weighted event profile." },
  { key: "methods", label: "Spillover and support checks", detail: "Predict and verify affected cells, interpret the manual placebo and leave cells missing when clean controls are absent." },
  { key: "search", label: "Assumptions and recommendation", detail: "Distinguish the simulated contrast from empirical causal or significance claims, and name a concrete assumption to investigate." },
  { key: "references", label: "Reproducible R evidence", detail: "Include runnable selectable code, exact outputs, the comparison plot and a check that source data did not change." },
] as const;

const bisSlots = [
  { kind: "PROPOSAL", label: "Release decision", extension: "pdf", maxMB: 4 },
  {
    kind: "LITERATURE_REVIEW",
    label: "Reconciliation and testing appendix",
    extension: "pdf",
    maxMB: 8,
  },
] as const;

const bisRubric = [
  {
    key: "question",
    label: "Document trace",
    detail:
      "Link authorized orders, receipts, issues, invoices and payments by document and line with accountable roles.",
  },
  {
    key: "literature",
    label: "Stock and open quantities",
    detail:
      "Reconcile location and company stock, open purchase and sales quantities, and unbilled issues.",
  },
  {
    key: "methods",
    label: "Financial reconciliation",
    detail:
      "Show balanced referenced postings and both open balances at the same cutoff.",
  },
  {
    key: "search",
    label: "Unapplied cash scenario",
    detail:
      "Explain what confirmed cash changes and what remains open before verified allocation.",
  },
  {
    key: "references",
    label: "Release decision and repeat-posting controls",
    detail:
      "Distinguish observed mismatch from suspected cause; show qualified normal and retry tests and an approval gate.",
  },
] as const;

const sqlSlots = [
  { kind: "PROPOSAL", label: "Settlement decision", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "SQL evidence appendix", extension: "pdf", maxMB: 8 },
] as const;

const sqlRubric = [
  { key: "question", label: "Population and cutoff", detail: "Use the local half-open period, verify source grain, and independently reconcile eligible, outside-period, and missing-time rows." },
  { key: "literature", label: "Report construction", detail: "Match both sources on the complete branch-day key without losing one-sided rows or multiplying measures." },
  { key: "methods", label: "Exception interpretation", detail: "Distinguish zero, unknown, one-sided data, count differences and known monetary discrepancies." },
  { key: "search", label: "Targeted change test", detail: "Predict one changed key and difference, run the test, and verify restoration after rollback." },
  { key: "references", label: "Reproducible SQL handoff", detail: "Provide runnable SQL, actual results and limits, and identify what must be verified before releasing the close." },
] as const;

const chartAuditSlots = [
  { kind: "PROPOSAL", label: "Decision brief", extension: "pdf", maxMB: 8 },
  { kind: "LITERATURE_REVIEW", label: "Reproduction appendix", extension: "pdf", maxMB: 8 },
] as const;

const chartAuditRubric = [
  { key: "question", label: "Denominator and reconciliation", detail: "Reconcile eligible, completed, open, and observed-wait counts to the original log." },
  { key: "literature", label: "Readable and honest encodings", detail: "Use defensible scales, redundant group labels, captions, and accessible exact values." },
  { key: "methods", label: "Ties and missing periods", detail: "Preserve tied waits, the inclusive threshold, and the gap in reporting coverage." },
  { key: "search", label: "Interpretation and limits", detail: "Distinguish observed differences from causal claims and explain coverage limits." },
  { key: "references", label: "Reproducible chart audit", detail: "Provide runnable Python, exact outputs, and a check of altered and unchanged results." },
] as const;

const accountingSlots = [
  { kind: "PROPOSAL", label: "Close decision brief", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "Accounting schedules appendix", extension: "pdf", maxMB: 8 },
] as const;

const accountingRubric = [
  { key: "question", label: "Source and journal checks", detail: "Tie opening balances and inventory, distinguish bank timing items, and post only supported adjustments." },
  { key: "literature", label: "Linked statements and closing", detail: "Reconcile the adjusted trial balance, financial statements, capital, and temporary balances after closing." },
  { key: "methods", label: "Cash flows and liquidity", detail: "Reconcile both operating methods and ending cash, and interpret ratios with a timing limitation." },
  { key: "search", label: "Alternative receipt allocation", detail: "Show the changed receivable, advance liability and quick ratio; explain unchanged cash and equity." },
  { key: "references", label: "Review and reproducibility", detail: "Use the source references, show checkable calculations and recommend an independent control." },
] as const;

const financeSlots = [
  { kind: "PROPOSAL", label: "Investment decision brief", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "Valuation and liquidity appendix", extension: "pdf", maxMB: 8 },
] as const;

const financeRubric = [
  { key: "question", label: "Incremental project cash flows", detail: "Trace the outlay, foregone contribution, operating tax, disposal and working capital recovery to their dates." },
  { key: "literature", label: "Valuation and economic sensitivity", detail: "Reproduce operating NPV and the lower-savings NPV; keep funding cash flows out of operating value." },
  { key: "methods", label: "Financing and ownership", detail: "Reconcile gross and net proceeds, upfront fees, opening debt, diluted ownership and fee-adjusted values." },
  { key: "search", label: "Dated cash and reserve test", detail: "Roll forward both offers under both collection schedules; identify the first reserve breach and its size." },
  { key: "references", label: "Decision and verification", detail: "Defend a conditional decision with traceable schedules, dated next steps and limits on what the forecast proves." },
] as const;

const securitiesSlots = [
  { kind: "PROPOSAL", label: "Security research memo", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "Evidence and valuation appendix", extension: "pdf", maxMB: 8 },
] as const;

const securitiesRubric = [
  { key: "question", label: "Dated evidence and claim rights", detail: "Trace the sources available on the decision date; distinguish senior unsecured debt from common equity." },
  { key: "literature", label: "Equity values and assumptions", detail: "Reproduce stable reinvestment, the discounted FCFF and equity bridge, a WACC sensitivity and the normalized peer comparison." },
  { key: "methods", label: "Bond cash flows and spread", detail: "Price both scenarios from dated coupon and principal cash flows. Compare full prices and isolate the spread shock." },
  { key: "search", label: "Debt service and cash reserve", detail: "Separate a payment gap from a reserve gap, and explain why interest coverage does not prove liquidity." },
  { key: "references", label: "Conclusion and next evidence", detail: "Defend the conclusion for the chosen security and give two observable conditions that would change it." },
] as const;

const investmentSlots = [
  { kind: "PROPOSAL", label: "Portfolio committee memo", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "Allocation and attribution appendix", extension: "pdf", maxMB: 8 },
] as const;

const investmentRubric = [
  { key: "question", label: "Mandate and evidence", detail: "Distinguish the historical comparison from the new allocation and state the three decision gates." },
  { key: "literature", label: "Attribution and fee reconciliation", detail: "Reproduce contributions, benchmark return, the three attribution effects, and the bridge after management fees." },
  { key: "methods", label: "Allocation, costs and stress", detail: "Test all candidates on comparable starting values; show both shocks and distinguish pre-cost screens from cost-inclusive estimates." },
  { key: "search", label: "Dated portfolio liquidity", detail: "Verify cash at the payment cutoff, retain the reserve, and quantify the effect of restricted cash." },
  { key: "references", label: "Decision, monitoring and conflicts", detail: "Defend the conditional recommendation with measurable triggers, a review owner and independent conflict handling." },
] as const;

const derivativesSlots = [
  { kind: "PROPOSAL", label: "Hedge decision memo", extension: "pdf", maxMB: 4 },
  { kind: "LITERATURE_REVIEW", label: "Dated hedge and liquidity appendix", extension: "pdf", maxMB: 8 },
] as const;

const derivativesRubric = [
  { key: "question", label: "Exposure, policy and benchmark", detail: "Identify the sale exposure, instrument signs, basis convention, and separate revenue and cash mandates." },
  { key: "literature", label: "Contract and receipts reconciliation", detail: "Reconcile both futures paths, put premium and payoff, and the combined net receipts without double counting collateral." },
  { key: "methods", label: "Dated liquidity and funded hedge", detail: "Show the first deficit by cutoff, distinguish payment from reserve breaches, and derive funded and target quantities." },
  { key: "search", label: "Bridge and delayed settlement sensitivity", detail: "Quantify the smallest bridge and repayment for each viable alternative, and recheck the revenue deadline if the put is late." },
  { key: "references", label: "Decision controls and evidence", detail: "Support a conditional decision with auditable inputs, named owners, measurable triggers and relevant limitations." },
] as const;

function instructorProject(sessionId: string) {
  switch (sessionId) {
    case derivativesCapstoneId:
      return {
        slots: derivativesSlots,
        rubric: derivativesRubric,
        filenames: ["hedge-decision-memo", "dated-hedge-liquidity-appendix"],
        uploadError: "Upload the hedge decision memo and dated hedge and liquidity appendix as separate PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the hedge decision memo and dated hedge and liquidity appendix as separate PDFs.",
      };
    case investmentCapstoneId:
      return {
        slots: investmentSlots,
        rubric: investmentRubric,
        filenames: ["portfolio-committee-memo", "allocation-attribution-appendix"],
        uploadError: "Upload the portfolio committee memo and allocation and attribution appendix as separate PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the portfolio committee memo and allocation and attribution appendix as separate PDFs.",
      };
    case securitiesCapstoneId:
      return {
        slots: securitiesSlots,
        rubric: securitiesRubric,
        filenames: ["security-research-memo", "evidence-valuation-appendix"],
        uploadError: "Upload the security research memo and evidence and valuation appendix as separate PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the security research memo and evidence and valuation appendix as separate PDFs.",
      };
    case financeCapstoneId:
      return {
        slots: financeSlots,
        rubric: financeRubric,
        filenames: ["investment-decision-brief", "valuation-liquidity-appendix"],
        uploadError: "Upload the investment decision brief and valuation and liquidity appendix as PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit a separate investment decision brief and valuation and liquidity appendix, both as PDFs.",
      };
    case accountingCapstoneId:
      return {
        slots: accountingSlots,
        rubric: accountingRubric,
        filenames: ["close-decision-brief", "accounting-schedules"],
        uploadError: "Upload the close decision brief and accounting schedules appendix as PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the close decision brief and accounting schedules appendix as separate PDFs.",
      };
    case replicationCapstoneId:
      return {
        slots: replicationSlots,
        rubric: replicationRubric,
        filenames: ["replication-brief", "r-evidence-appendix"],
        uploadError: "Upload the replication brief and R evidence appendix as PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit a replication brief and a separate R evidence appendix.",
      };
    case chartAuditCapstoneId:
      return {
        slots: chartAuditSlots,
        rubric: chartAuditRubric,
        filenames: ["chart-audit-brief", "chart-audit-reproduction"],
        uploadError: "Upload the chart audit brief and reproduction appendix as PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the chart audit brief and a separate reproduction appendix.",
      };
    case sqlCapstoneId:
      return {
        slots: sqlSlots,
        rubric: sqlRubric,
        filenames: ["settlement-decision", "sql-evidence-appendix"],
        uploadError: "Upload the settlement decision and SQL evidence appendix as PDFs within the listed limits.",
        instructions: "An instructor grades this project. Submit the settlement decision and a separate SQL evidence appendix.",
      };
    case bisCapstoneId:
      return {
        slots: bisSlots,
        rubric: bisRubric,
        filenames: ["release-decision", "reconciliation-and-tests"],
        uploadError:
          "Upload the release decision and reconciliation and testing appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the release decision and a separate reconciliation and testing appendix.",
      };
    case econometricsCapstoneId:
      return {
        slots: econometricsSlots,
        rubric: econometricsRubric,
        filenames: ["analytical-report", "reproducibility-appendix"],
        uploadError:
          "Upload the analytical report and reproducibility appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the analytical report and the reproducibility appendix as separate PDFs.",
      };
    case webDesignCapstoneId:
      return {
        slots: webDesignSlots,
        rubric: webDesignRubric,
        filenames: ["release-handoff", "code-verification-appendix"],
        uploadError:
          "Upload the release handoff and code and verification appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit a release handoff and a separate appendix with selectable code, fixtures and verification results.",
      };
    case ecommerceProjectId:
      return {
        slots: [{ kind: "PROPOSAL", label: "Checkout decision and notebook appendix", extension: "pdf", maxMB: 8 }] as const,
        rubric: [
          { key: "question", label: "Measurement design", detail: "Define the eligible shoppers, randomized unit, outcome and observation window." },
          { key: "literature", label: "Data checks", detail: "Audit assignment and explain how duplicate, unassigned and out-of-window rows were handled." },
          { key: "methods", label: "Estimation and interpretation", detail: "Report arm denominators, absolute lift and appropriate uncertainty without overclaiming." },
          { key: "search", label: "Decision and guardrails", detail: "Defend the decision against the primary criterion and two guardrails." },
          { key: "references", label: "Reproducibility", detail: "Provide selectable notebook code, inputs and outputs that reproduce the report." },
        ] as const,
        filenames: ["checkout-release-review"],
        uploadError: "Upload one checkout decision PDF with the notebook appendix (up to 8 MB).",
        instructions: "An instructor grades this project. Submit the checkout decision and notebook appendix together in one PDF.",
      };
    case ethicsCapstoneId:
      return {
        slots: ethicsSlots, rubric: ethicsRubric, filenames: ["code-and-decision-memo", "controls-and-redress"],
        uploadError: "Upload the code and decision memo and the control appendix as separate PDFs within their limits.",
        instructions: "An instructor grades this project. Submit the code and decision memo and the control appendix as separate PDFs.",
      };
    case fintechCapstoneId:
      return {
        slots: fintechSlots,
        rubric: fintechRubric,
        filenames: ["investor-brief", "risk-calculation-appendix"],
        uploadError:
          "Upload the investor brief and risk and calculation appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the investor brief and risk and calculation appendix as separate PDFs.",
      };
    case businessAnalysisCapstoneId:
      return {
        slots: businessAnalysisSlots,
        rubric: businessAnalysisRubric,
        filenames: ["decision-brief", "requirements-package"],
        uploadError:
          "Upload the decision brief and requirements package as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the decision brief and requirements package as separate PDFs.",
      };
    case policyMemoSessionId:
      return {
        slots: policyMemoSlots,
        rubric: policyMemoRubric,
        filenames: ["policy-memo", "calculation-appendix"],
        uploadError:
          "Upload the policy memo and calculation appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the memo and calculation appendix as separate PDFs.",
      };
    case analyticsProjectSessionId:
      return {
        slots: analyticsSlots,
        rubric: analyticsRubric,
        filenames: ["decision-brief", "reproduction-appendix"],
        uploadError:
          "Upload the decision brief and reproduction appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the decision brief and reproduction appendix as separate PDFs.",
      };
    case crowdCapstoneId:
      return {
        slots: crowdSlots,
        rubric: crowdRubric,
        filenames: ["decision-brief", "calculation-appendix"],
        uploadError:
          "Upload the decision brief and calculation appendix as PDFs within the listed limits.",
        instructions:
          "An instructor grades this project. Submit the decision brief and calculation appendix as separate PDFs.",
      };
  }
}

export const requiresProjectInstructor = (sessionId: string) =>
  !!instructorProject(sessionId);
export const projectSlotsFor = (sessionId: string) =>
  instructorProject(sessionId)?.slots ?? projectFileSlots;
export const projectRubricFor = (sessionId: string) =>
  instructorProject(sessionId)?.rubric ?? projectRubric;
export const projectUploadErrorFor = (sessionId: string) =>
  instructorProject(sessionId)?.uploadError ?? projectUploadError;
export const projectInstructionsFor = (sessionId: string) =>
  instructorProject(sessionId)?.instructions ??
  "AI grading starts 30 minutes after submission. OpenAI evaluates the submitted files; remove personal or confidential data that the rubric does not require.";

export function projectDownloadName(
  sessionId: string,
  kind: LearnProjectFileKind,
) {
  const instructor = instructorProject(sessionId);
  const slots = instructor?.slots ?? projectFileSlots;
  const index = slots.findIndex((slot) => slot.kind === kind);
  const slot = slots[index];
  if (!slot) return null;
  const basename =
    instructor?.filenames[index] ?? kind.toLowerCase().replaceAll("_", "-");
  return `${basename}.${slot.extension}`;
}

export function readProjectScores(value: unknown): ProjectScores | null {
  if (!value || typeof value !== "object") return null;
  const entries = projectRubric.map(
    ({ key }) => [key, (value as Partial<ProjectScores>)[key]] as const,
  );
  if (
    entries.some(
      ([, score]) => !projectScoreLevels.some((level) => level.score === score),
    )
  )
    return null;
  return Object.fromEntries(entries) as ProjectScores;
}

export function projectScore(scores: ProjectScores) {
  return projectRubric.reduce((sum, { key }) => sum + scores[key], 0);
}

export function projectVersionState(submission?: {
  gradedAt: Date | null;
  score: number | null;
}) {
  if (!submission) return "Not submitted";
  if (!submission.gradedAt) return "Awaiting grade";
  return (submission.score ?? 0) >= projectPassScore
    ? "Passed"
    : "Revision needed";
}

function safeCsv(text: string) {
  let start = true,
    quoted = false,
    first = true;
  const whitespace = /[\s\p{Cc}\p{Cf}]/u;
  for (let i = 0; i < text.length; i++) {
    const char = text[i]!;
    if (start && char === '"') {
      quoted = true;
      start = false;
      continue;
    }
    if (quoted && char === '"') {
      if (text[i + 1] === '"') {
        first = false;
        i++;
        continue;
      }
      quoted = false;
      continue;
    }
    if (
      !quoted &&
      (char === "," || char === ";" || char === "\r" || char === "\n")
    ) {
      start = true;
      first = true;
      continue;
    }
    if (start && whitespace.test(char)) continue;
    if (first && !whitespace.test(char)) {
      if ("=+-@".includes(char)) return false;
      first = false;
    }
    start = false;
  }
  return !quoted && text.includes(",");
}

export function projectFileMatches(extension: string, bytes: Uint8Array) {
  if (extension === "pdf") {
    const ascii = new TextDecoder("ascii");
    return (
      ascii.decode(bytes.subarray(0, 5)) === "%PDF-" &&
      /%%EOF[\r\n\t ]*$/.test(ascii.decode(bytes.subarray(-512)))
    );
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    if (!text.trim() || text.includes("\0")) return false;
    if (extension === "ris")
      return /^TY\s+-\s*\w+/m.test(text) && /^ER\s+-\s*\r?$/m.test(text);
    if (extension === "csv") {
      // These files are opened by instructors in spreadsheets; accept data, not formulas.
      return safeCsv(text);
    }
  } catch {
    return false;
  }
  return false;
}
