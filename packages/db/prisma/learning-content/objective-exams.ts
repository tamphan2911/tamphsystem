import { createHash } from "node:crypto";
import {
  hasRotationCapacity,
  isProgressive,
  slotKey,
  validRules,
  type BankQuestion,
  type Rule,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";

export type ExamText = readonly [en: string, vi: string];
export type ExamKind = "SECTION_REVIEW" | "MIDTERM" | "FINAL";
export type ObjectivePool = { id: string; questions: readonly BankQuestion[] };
type ChoiceKind = "SINGLE_CHOICE" | "MULTIPLE_CHOICE" | "TRUE_FALSE";

export function objectiveQuestion(
  id: string,
  kind: ChoiceKind,
  difficulty: Rule["difficulty"],
  prompt: ExamText,
  right: readonly ExamText[],
  wrong: readonly ExamText[],
  offset = 0,
): BankQuestion {
  const all = [...right, ...wrong];
  const options = all.map((_, i) => all[(i + offset) % all.length]!);
  const correct = options.flatMap((value, i) =>
    right.includes(value) ? [i] : [],
  );
  if (
    kind === "TRUE_FALSE" ||
    correct.length !== (kind === "SINGLE_CHOICE" ? 1 : 2) ||
    options.length !== 4 ||
    [0, 1].some(
      (lang) => new Set(options.map((text) => text[lang as 0 | 1])).size !== 4,
    )
  )
    throw new Error("Invalid four-option question: " + id);
  return {
    id,
    kind,
    difficulty,
    prompt: prompt[0],
    promptVi: prompt[1],
    definition: { options: options.map(([en]) => en), correct },
    definitionVi: { options: options.map(([, vi]) => vi), correct },
  };
}

export function trueFalse(
  id: string,
  prompt: ExamText,
  value: boolean,
): BankQuestion {
  return {
    id,
    kind: "TRUE_FALSE",
    difficulty: "MEDIUM",
    prompt: prompt[0],
    promptVi: prompt[1],
    definition: { options: ["True", "False"], correct: [value ? 0 : 1] },
    definitionVi: { options: ["Đúng", "Sai"], correct: [value ? 0 : 1] },
  };
}

export function objectiveBlueprint(
  sessionId: string,
  modules: readonly ObjectivePool[],
  kind: ExamKind,
) {
  const section = kind === "SECTION_REVIEW";
  const rules = modules
    .flatMap(({ id, questions }) => {
      const tf =
        questions.filter(
          (q) => q.kind === "TRUE_FALSE" && q.difficulty === "MEDIUM",
        ).length >= 10;
      const rule = (
        kind: ChoiceKind,
        difficulty: Rule["difficulty"],
        count: number,
        points: number,
      ): Rule => ({ poolKey: id, kind, difficulty, count, points });
      return [
        rule("SINGLE_CHOICE", "EASY", section ? 2 : 1, 1),
        ...(section || !tf
          ? [rule("SINGLE_CHOICE", "MEDIUM", section ? 2 : 1, 2)]
          : []),
        ...(tf ? [rule("TRUE_FALSE", "MEDIUM", 1, 2)] : []),
        rule("MULTIPLE_CHOICE", "HARD", section ? (tf ? 3 : 4) : 1, 3),
      ];
    })
    .sort(
      (a, b) =>
        ["EASY", "MEDIUM", "HARD"].indexOf(a.difficulty) -
        ["EASY", "MEDIUM", "HARD"].indexOf(b.difficulty),
    );
  const slots = new Set(rules.map(slotKey));
  const distinct = new Set<string>();
  const questions = modules.flatMap(({ id, questions }) =>
    questions.flatMap((q) => {
      const signature = JSON.stringify([
        id,
        q.kind,
        q.prompt,
        q.definition.options?.slice().sort(),
      ]);
      if (!slots.has(slotKey({ ...q, poolKey: id })) || distinct.has(signature))
        return [];
      distinct.add(signature);
      return [
        {
          ...q,
          poolKey: id,
          id: createHash("sha256")
            .update(
              JSON.stringify([sessionId, "objective-v2", id, q.id, q.prompt]),
            )
            .digest("hex")
            .slice(0, 32),
        },
      ];
    }),
  );
  if (
    !validRules(rules) ||
    !isProgressive(rules) ||
    !hasRotationCapacity(rules, questions)
  )
    throw new Error("Objective exam lacks ten-form capacity: " + sessionId);
  return {
    blueprint: rules,
    questions,
    seconds: 60 * (section ? 28 : Math.max(30, modules.length * 7)),
  };
}
