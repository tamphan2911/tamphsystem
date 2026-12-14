import type { LearnDifficulty, LearnQuestionKind } from "@repo/db";

export const questionKinds = [
  "SINGLE_CHOICE",
  "MULTIPLE_CHOICE",
  "TRUE_FALSE",
  "SHORT_ANSWER",
  "ESSAY",
  "MATCHING",
] as const;
export const difficulties = ["EASY", "MEDIUM", "HARD"] as const;
export const kindLabels: Record<LearnQuestionKind, string> = {
  SINGLE_CHOICE: "Single choice",
  MULTIPLE_CHOICE: "Multiple choice",
  TRUE_FALSE: "True or false",
  SHORT_ANSWER: "Short answer",
  ESSAY: "Essay",
  MATCHING: "Matching",
};
export const PASS_SCORE = 7;
export const QUESTION_ROTATION = 10;
export const BANK_NOT_READY =
  "The test bank needs more questions for ten non-repeating attempts.";

export type Rule = {
  kind: LearnQuestionKind;
  difficulty: LearnDifficulty;
  count: number;
  points: number;
  grading?: "exact";
  poolKey?: string | null;
};
export type Definition = {
  options?: string[];
  correct?: number[];
  accepted?: string[];
  grading?: "exact";
  rubric?: string[][];
  pairs?: { left: string; right: string }[];
};
export type BankQuestion = {
  id: string;
  kind: LearnQuestionKind;
  difficulty: LearnDifficulty;
  poolKey?: string | null;
  prompt: string;
  definition: Definition;
  promptVi?: string | null;
  definitionVi?: Definition | null;
};
export type PublicQuestion = {
  id: string;
  kind: LearnQuestionKind;
  difficulty: LearnDifficulty;
  prompt: string;
  points: number;
  options: string[];
  left: string[];
  right: { id: string; text: string }[];
  vi?: Pick<PublicQuestion, "prompt" | "options" | "left" | "right">;
};
export type FrozenQuestion = PublicQuestion & {
  definition: Definition;
  matchIds: string[];
};

function translatedQuestion(
  prompt: string | null | undefined,
  vi: Definition | null | undefined,
  definition: Definition,
  matchIds: string[],
): PublicQuestion["vi"] {
  if (!prompt || !vi) return undefined;
  const options = definition.options ?? [];
  const pairs = definition.pairs ?? [];
  const translatedPairs = vi.pairs?.length === pairs.length ? vi.pairs : pairs;
  return {
    prompt,
    options: vi.options?.length === options.length ? vi.options : options,
    left: translatedPairs.map(({ left }) => left),
    right: translatedPairs
      .map(({ right: text }, index) => ({ id: matchIds[index]!, text }))
      .sort((a, b) => Number(a.id) - Number(b.id)),
  };
}

export function attachVietnamese(
  question: FrozenQuestion,
  promptVi?: string | null,
  definitionVi?: Definition | null,
): FrozenQuestion {
  if (!promptVi || !definitionVi || question.vi) return question;
  const { definition } = question;
  const rubricVi = definitionVi.rubric;
  return {
    ...question,
    vi: translatedQuestion(
      promptVi,
      definitionVi,
      definition,
      question.matchIds,
    ),
    definition: {
      ...definition,
      ...(definitionVi.accepted && {
        accepted: [...(definition.accepted ?? []), ...definitionVi.accepted],
      }),
      ...(definition.rubric &&
        rubricVi?.length === definition.rubric.length && {
          rubric: definition.rubric.map((criterion, index) => [
            ...criterion,
            ...rubricVi[index]!,
          ]),
        }),
    },
  };
}
export type Answer = string | string[] | Record<string, string>;
export type Answers = Record<string, Answer>;

type QuestionSlot = Pick<Rule, "kind" | "difficulty" | "poolKey">;
export const validPoolKey = (value: unknown): value is string =>
  typeof value === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(value);
export const slotKey = ({ kind, difficulty, poolKey }: QuestionSlot) =>
  poolKey ? `${kind}:${difficulty}:${poolKey}` : `${kind}:${difficulty}`;

export function slotCounts<T extends QuestionSlot>(
  rows: readonly T[],
  count: (row: T) => number,
) {
  const slots: Record<string, number> = {};
  for (const row of rows) {
    const key = slotKey(row);
    slots[key] = (slots[key] ?? 0) + count(row);
  }
  return slots;
}

export function hasRotationCapacity(rules: Rule[], pool: QuestionSlot[]) {
  const counts = slotCounts(pool, () => 1);
  return Object.entries(
    slotCounts(rules, (row) => row.count * QUESTION_ROTATION),
  ).every(([key, required]) => (counts[key] ?? 0) >= required);
}

export function isProgressive(rules: Rule[]) {
  return (
    rules[0]?.difficulty === "EASY" &&
    rules.at(-1)?.difficulty === "HARD" &&
    rules.every(
      (rule, index) =>
        index === 0 ||
        difficulties.indexOf(rules[index - 1]!.difficulty) <=
          difficulties.indexOf(rule.difficulty),
    )
  );
}

export function validRules(value: unknown): value is Rule[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 40 &&
    value.every(
      (row) =>
        row &&
        questionKinds.includes(row.kind) &&
        difficulties.includes(row.difficulty) &&
        (row.grading === undefined ||
          (row.kind === "SHORT_ANSWER" && row.grading === "exact")) &&
        (row.poolKey == null || validPoolKey(row.poolKey)) &&
        Number.isInteger(row.count) &&
        row.count >= 1 &&
        row.count <= 20 &&
        Number.isInteger(row.points) &&
        row.points >= 1 &&
        row.points <= 20,
    ) &&
    value.reduce((sum, row) => sum + row.count, 0) <= 40
  );
}

export function publicQuestions(questions: FrozenQuestion[]): PublicQuestion[] {
  return questions.map(
    ({ id, kind, difficulty, prompt, points, options, left, right, vi }) => ({
      id,
      kind,
      difficulty,
      prompt,
      points,
      options,
      left,
      right,
      ...(vi ? { vi } : {}),
    }),
  );
}

export function drawQuestions(
  rules: Rule[],
  pool: BankQuestion[],
  recent: Set<string>,
  shuffle: <T>(values: T[]) => T[],
): FrozenQuestion[] {
  const unused = new Set(pool.map(({ id }) => id));
  return rules.flatMap((rule) => {
    const poolForRule = shuffle(
      pool.filter(
        (question) =>
          unused.has(question.id) &&
          !recent.has(question.id) &&
          slotKey(question) === slotKey(rule),
      ),
    );
    if (poolForRule.length < rule.count) {
      throw new Error(BANK_NOT_READY);
    }
    return poolForRule
      .slice(0, rule.count)
      .map(
        ({
          id,
          kind,
          difficulty,
          prompt,
          definition,
          promptVi,
          definitionVi,
        }) => {
          unused.delete(id);
          const pairs = definition.pairs ?? [];
          const matchIds: string[] = [];
          const right = shuffle(
            pairs.map(({ right: text }, index) => ({ text, index })),
          ).map(({ text, index }, position) => {
            const id = String(position);
            matchIds[index] = id;
            return { id, text };
          });
          return attachVietnamese(
            {
              id,
              kind,
              difficulty,
              prompt,
              definition:
                rule.grading === "exact"
                  ? { ...definition, grading: "exact" }
                  : definition,
              points: rule.points,
              options: definition.options ?? [],
              left: pairs.map(({ left }) => left),
              right,
              matchIds,
            },
            promptVi,
            definitionVi,
          );
        },
      );
  });
}

export function validAnswer(
  question: PublicQuestion,
  answer: unknown,
): answer is Answer {
  if (question.kind === "MATCHING") {
    if (!answer || Array.isArray(answer) || typeof answer !== "object")
      return false;
    return Object.entries(answer).every(
      ([key, value]) =>
        renderedIndex(key, question.left.length) &&
        (value === "" || question.right.some(({ id }) => id === value)),
    );
  }
  if (question.kind === "MULTIPLE_CHOICE") {
    return (
      Array.isArray(answer) &&
      answer.length <= question.options.length &&
      new Set(answer).size === answer.length &&
      answer.every((option) => renderedIndex(option, question.options.length))
    );
  }
  if (typeof answer !== "string") return false;
  if (question.options.length)
    return answer === "" || renderedIndex(answer, question.options.length);
  return answer.length <= (question.kind === "ESSAY" ? 8000 : 600);
}

function renderedIndex(value: unknown, length: number) {
  return (
    typeof value === "string" &&
    /^(0|[1-9]\d*)$/.test(value) &&
    Number(value) < length
  );
}

const normalize = (value: string) =>
  value.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");

export function exactShortAnswer(question: FrozenQuestion, answer: string) {
  return (
    question.definition.accepted?.some(
      (value) => normalize(value) === normalize(answer),
    ) ?? false
  );
}

export function scoreAttempt(
  questions: FrozenQuestion[],
  answers: Answers,
  written?: ReadonlyMap<string, number>,
) {
  let earned = 0;
  let available = 0;
  for (const question of questions) {
    const { definition, kind, points } = question;
    const answer = answers[question.id];
    available += points;
    if (!validAnswer(question, answer)) continue;
    if (written?.has(question.id)) {
      earned += points * written.get(question.id)!;
      continue;
    }
    if (kind === "ESSAY" && typeof answer === "string") {
      const text = ` ${normalize(answer).replace(/[^\p{L}\p{N}]+/gu, " ")} `;
      const rubric = definition.rubric ?? [];
      if (rubric.length)
        earned +=
          (points *
            rubric.filter((criterion) =>
              criterion.some((term) =>
                text.includes(
                  ` ${normalize(term).replace(/[^\p{L}\p{N}]+/gu, " ")} `,
                ),
              ),
            ).length) /
          rubric.length;
    } else if (kind === "SHORT_ANSWER" && typeof answer === "string") {
      if (exactShortAnswer(question, answer)) earned += points;
    } else if (
      kind === "MATCHING" &&
      typeof answer === "object" &&
      !Array.isArray(answer)
    ) {
      if (question.left.length)
        earned +=
          (points *
            question.left.filter(
              (_, index) => answer[String(index)] === question.matchIds[index],
            ).length) /
          question.left.length;
    } else {
      const values = Array.isArray(answer)
        ? answer.map(Number)
        : typeof answer === "string" && answer !== ""
          ? [Number(answer)]
          : [];
      const correct = definition.correct ?? [];
      if (
        correct.length &&
        values.length === correct.length &&
        correct.every((value) => values.includes(value))
      )
        earned += points;
    }
  }
  return available ? Math.round((earned / available) * 1000) / 100 : 0;
}
