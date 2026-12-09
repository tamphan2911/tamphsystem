import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { composeAssessment } from "../assessment-banks";
import { analyticsAnalysis } from "./analysis";
import type { ExamBank } from "./exam-design";
import { finalBaseline, finalDistributed } from "./final-foundations";
import { finalReport, finalSql } from "./final-reporting";
import { finalIngestion, finalJoins } from "./final-sources";
import { midtermBaseline, midtermDistributed } from "./midterm-foundations";
import { midtermIngestion, midtermJoins } from "./midterm-sources";
import { analyticsOpening } from "./opening";
import { analyticsReport } from "./reproducibility";
import { analyticsPool } from "./review-builder";

const midterm = {
  "trustworthy-baseline": midtermBaseline,
  "local-and-distributed": midtermDistributed,
  "ingestion-and-storage": midtermIngestion,
  "dataframe-transforms": midtermJoins,
} as const;
const final = {
  "trustworthy-baseline": finalBaseline,
  "local-and-distributed": finalDistributed,
  "ingestion-and-storage": finalIngestion,
  "dataframe-transforms": finalJoins,
  "sql-and-exploration": finalSql,
  "reproducible-report": finalReport,
} as const;

export const analyticsDraftSequence = [
  ...analyticsOpening,
  ...analyticsAnalysis,
  analyticsReport,
].map(({ key, lessons }) => ({
  id: "large-scale-data-analytics-" + key,
  sessions: lessons,
}));

export const analyticsExamPlacement = assessmentPlacement(
  analyticsDraftSequence,
)!;

export function analyticsExam(kind: "MIDTERM" | "FINAL") {
  const banks: Record<string, ExamBank> = kind === "MIDTERM" ? midterm : final;
  const scope =
    kind === "MIDTERM"
      ? analyticsExamPlacement.midtermScope
      : analyticsDraftSequence.map(({ id }) => id);
  return composeAssessment(
    "large-scale-data-analytics-" + kind.toLowerCase(),
    scope.map((id) => {
      const bank = banks[id.replace(/^large-scale-data-analytics-/, "")];
      if (!bank) throw new Error(`Missing ${kind} bank for ${id}`);
      return analyticsPool(id, { ...bank, medium: [] });
    }),
    kind,
  );
}
