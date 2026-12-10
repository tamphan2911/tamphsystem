import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { composeAssessment } from "../assessment-banks";
import {
  analyticsPool,
  type ChoiceFamily,
} from "../large-scale-data-analytics/review-builder";
import { examBuilders, examInputs, type ExamBuilder } from "./exam-cases";
import { examMatches, observations, remedies } from "./exam-matches";
import { crowdDraft } from "./index";
import { crowdCourseId } from "./model";
import { transferExamObservations } from "./transfer-assessment";

export const crowdSequence = crowdDraft.map(({ key, lessons }) => ({
  id: crowdCourseId + "-" + key,
  sessions: lessons,
}));

export const crowdExamPlacement = assessmentPlacement(crowdSequence)!;
export const crowdExamId = (kind: "MIDTERM" | "FINAL") =>
  crowdCourseId + "-" + kind.toLowerCase();

export function crowdExam(kind: "MIDTERM" | "FINAL", { legacy = false } = {}) {
  const scope =
    kind === "MIDTERM"
      ? crowdExamPlacement.midtermScope
      : crowdSequence.map(({ id }) => id);
  const rows = examInputs.filter(({ district }) =>
    district.startsWith(kind === "MIDTERM" ? "M" : "F"),
  );
  const families = (
    label: string,
    builders: readonly ExamBuilder[],
  ): ChoiceFamily[] =>
    builders.map((build, i) => ({
      key: label + "-" + i,
      cases: rows.map(build),
    }));
  return composeAssessment(
    crowdExamId(kind),
    scope.map((id, i) => {
      const builders = examBuilders[i]!;
      const pool = analyticsPool(id, {
        easy: families("decision", builders.easy),
        medium: [],
        hard: families("application", builders.hard),
        match: examMatches(
          legacy
            ? observations[i]!
            : [...observations[i]!, transferExamObservations[i]!],
          kind,
        ),
        diagnose: remedies[i] ? examMatches(remedies[i], kind) : [],
      });
      // Only use combinations containing the stage-specific case.
      return {
        ...pool,
        questions: pool.questions.filter(
          ({ id, kind }) => kind !== "MATCHING" || /-0-\d-\d$/.test(id),
        ),
      };
    }),
    kind,
  );
}
