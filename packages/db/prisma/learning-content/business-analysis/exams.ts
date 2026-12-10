import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { composeAssessment } from "../assessment-banks";
import { analyticsPool } from "../large-scale-data-analytics/review-builder";
import { businessEasyDecision } from "./exam-decisions";
import { businessMatchCards } from "./exam-matches";
import {
  businessExamRows,
  examQuestions,
  type BusinessExam,
} from "./exam-scenarios";
import { businessDraft } from "./index";
import { baCourseId } from "./model";

export const businessSequence = businessDraft.map(({ key, lessons }) => ({
  id: baCourseId + "-" + key,
  sessions: lessons,
}));

const placement = assessmentPlacement(businessSequence);
if (!placement) throw new Error("Business Analysis exam placement is missing.");
export const businessExamPlacement = placement;
export const businessExamId = (kind: BusinessExam) =>
  baCourseId + "-" + kind.toLowerCase();

export function businessExam(kind: BusinessExam) {
  const rows = businessExamRows(kind);
  const sequence =
    kind === "MIDTERM"
      ? businessDraft.slice(0, businessExamPlacement.midtermScope.length)
      : businessDraft;
  return composeAssessment(
    businessExamId(kind),
    sequence.map(({ key }, i) => {
      const { id } = businessSequence[i]!;
      const builders = examQuestions[key];
      const medium = businessMatchCards(key, kind);
      const hard = businessMatchCards(key, kind, true);
      const pool = analyticsPool(id, {
        easy: [
          {
            key,
            cases: rows.map(
              (row, index) =>
                businessEasyDecision(key, kind, row, index) ??
                builders.easy(row),
            ),
          },
        ],
        medium: [],
        hard: [{ key, cases: rows.map(builders.hard) }],
        match: medium.cards,
        diagnose: hard.cards,
      });
      return {
        ...pool,
        questions: pool.questions
          .filter((q) => q.kind !== "MATCHING" || /-0-\d-\d$/.test(q.id))
          .map((q) => {
            if (q.kind !== "MATCHING") return q;
            const { subject } = q.difficulty === "MEDIUM" ? medium : hard;
            return {
              ...q,
              prompt: subject[0] + ": " + q.prompt,
              promptVi: subject[1] + ": " + q.promptVi,
            };
          }),
      };
    }),
    kind,
  );
}
