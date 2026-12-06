import {
  exactShortAnswer,
  validAnswer,
  type Answers,
  type FrozenQuestion,
} from "./exerciseRules";
import {
  projectRubric,
  readProjectScores,
  type ProjectRubricKey,
  type ProjectScores,
} from "./projectRules";

const minute = 60_000;
export const gradingDelay = 30 * minute;
export function gradingDue(submittedAt: Date) {
  const releaseAt = new Date(submittedAt.getTime() + gradingDelay);
  return { releaseAt, runAfter: releaseAt };
}

export const writtenFractions = [0, 0.25, 0.5, 0.75, 1] as const;
export type DetailedFeedback = { en: string; vi: string };
export type WrittenGrade = {
  id: string;
  fraction: number;
  feedback: DetailedFeedback;
};
export type ProjectEvaluation = {
  rubric: ProjectScores;
  feedback: DetailedFeedback;
  criteria: Record<ProjectRubricKey, DetailedFeedback>;
};

export function writtenQuestions(
  questions: FrozenQuestion[],
  answers: Answers,
) {
  return questions.flatMap((question, index) => {
    if (question.kind !== "ESSAY" && question.kind !== "SHORT_ANSWER")
      return [];
    const answer = answers[question.id];
    return typeof answer === "string" &&
      answer.trim() &&
      validAnswer(question, answer) &&
      (question.kind === "ESSAY" || !exactShortAnswer(question, answer))
      ? [{ question, answer, number: index + 1 }]
      : [];
  });
}

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function readFeedback(
  value: unknown,
  max: number,
  min = 1,
): DetailedFeedback | null {
  const item = record(value);
  if (typeof item?.en !== "string" || typeof item.vi !== "string") return null;
  const en = item.en.trim();
  const vi = item.vi.trim();
  return [en, vi].every((text) => text.length >= min && text.length <= max)
    ? { en, vi }
    : null;
}

export function readWrittenGrades(
  value: unknown,
  ids: readonly string[],
  min = 1,
): WrittenGrade[] | null {
  if (!Array.isArray(value) || value.length !== ids.length) return null;
  const grades = new Map<string, WrittenGrade>();
  for (const entry of value) {
    const row = record(entry);
    if (
      !row ||
      typeof row.id !== "string" ||
      !ids.includes(row.id) ||
      grades.has(row.id) ||
      !writtenFractions.some((fraction) => fraction === row.fraction)
    )
      return null;
    const feedback = readFeedback(row.feedback, 1600, min);
    if (!feedback) return null;
    grades.set(row.id, {
      id: row.id,
      fraction: row.fraction as number,
      feedback,
    });
  }
  return ids.map((id) => grades.get(id)!);
}

export function readProjectEvaluation(
  value: unknown,
): ProjectEvaluation | null {
  const row = record(value);
  if (row?.review !== false) return null;
  const rubric = readProjectScores(row.rubric);
  const feedback = readFeedback(row.feedback, 4000, 60);
  const items = record(row.criteria);
  if (!rubric || !feedback || !items) return null;
  const criteria = {} as ProjectEvaluation["criteria"];
  for (const { key } of projectRubric) {
    const item = readFeedback(items[key], 1800, 35);
    if (!item) return null;
    criteria[key] = item;
  }
  return { rubric, feedback, criteria };
}
