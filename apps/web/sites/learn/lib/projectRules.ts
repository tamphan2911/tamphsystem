import type { LearnProjectFileKind } from "@repo/db";
import { PASS_SCORE } from "./exerciseRules";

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
export const isPolicyMemo = (sessionId: string) =>
  sessionId === policyMemoSessionId;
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

export const projectSlotsFor = (sessionId: string) =>
  isPolicyMemo(sessionId) ? policyMemoSlots : projectFileSlots;
export const projectRubricFor = (sessionId: string) =>
  isPolicyMemo(sessionId) ? policyMemoRubric : projectRubric;
export const projectUploadErrorFor = (sessionId: string) =>
  isPolicyMemo(sessionId)
    ? "Upload the policy memo and calculation appendix as PDFs within the listed limits."
    : projectUploadError;

export type ProjectRubricKey = (typeof projectRubric)[number]["key"];
export type ProjectScores = Record<ProjectRubricKey, number>;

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
