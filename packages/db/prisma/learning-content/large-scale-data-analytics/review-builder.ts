import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment } from "../assessment-banks";
import { b, pythonFence } from "./contract";

export type Text = ReturnType<typeof b>;
export type Choice = {
  prompt: Text;
  correct: readonly Text[];
  wrong: readonly Text[];
};
export type ChoiceFamily = {
  key: string;
  cases: readonly Choice[];
};
export type Pair = readonly [Text, Text];
export type Bank = {
  easy: readonly ChoiceFamily[];
  medium: readonly ChoiceFamily[];
  hard: readonly ChoiceFamily[];
  match: readonly Pair[];
  diagnose: readonly Pair[];
};

export const one = (prompt: Text, correct: Text, ...wrong: Text[]): Choice => ({
  prompt,
  correct: [correct],
  wrong,
});
export const both = (
  prompt: Text,
  first: Text,
  second: Text,
  ...wrong: Text[]
): Choice => ({ prompt, correct: [first, second], wrong });
export const codePrompt = (
  prompt: Text,
  code: string,
  language: "python" | "sql" = "python",
) => {
  const fenced =
    language === "python"
      ? pythonFence(code)
      : "\x60\x60\x60sql\n" + code + "\n\x60\x60\x60";
  return b(prompt[0] + "\n\n" + fenced, prompt[1] + "\n\n" + fenced);
};

function choices(
  families: readonly ChoiceFamily[],
  difficulty: "EASY" | "MEDIUM" | "HARD",
): BankQuestion[] {
  const layouts =
    difficulty === "EASY"
      ? [[0], [1], [2], [3]]
      : [
          [0, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [2, 3],
        ];
  return families.flatMap(({ key, cases }, family) =>
    cases.map((question, i) => {
      const correct = layouts[(family * 3 + i) % layouts.length]!;
      const remaining = [...question.wrong];
      const answers = Array.from({ length: 4 }, (_, index) => {
        const place = correct.indexOf(index);
        return place >= 0 ? question.correct[place]! : remaining.shift()!;
      });
      return {
        id: `${difficulty}-${key}-${i + 1}`,
        kind: difficulty === "EASY" ? "SINGLE_CHOICE" : "MULTIPLE_CHOICE",
        difficulty,
        prompt: question.prompt[0],
        promptVi: question.prompt[1],
        definition: { options: answers.map(([en]) => en), correct },
        definitionVi: { options: answers.map(([, vi]) => vi), correct },
      };
    }),
  );
}

function matches(
  cards: readonly Pair[],
  difficulty: "MEDIUM" | "HARD",
): BankQuestion[] {
  const result: BankQuestion[] = [];
  for (let first = 0; first < cards.length; first++) {
    for (let second = first + 1; second < cards.length; second++) {
      for (let third = second + 1; third < cards.length; third++) {
        const positions = [first, second, third];
        const cases = positions.map((i) => cards[i]!);
        const translate = (lang: 0 | 1) =>
          cases.map(([left, right]) => ({
            left: left[lang],
            right: right[lang],
          }));
        result.push({
          id: `match-${difficulty}-${positions.join("-")}`,
          kind: "MATCHING",
          difficulty,
          prompt:
            difficulty === "MEDIUM"
              ? "Match each observation with what it tells you."
              : "Match each symptom with the check or correction that addresses it.",
          promptVi:
            difficulty === "MEDIUM"
              ? "Ghép từng quan sát với ý nghĩa của nó."
              : "Ghép từng dấu hiệu với cách kiểm tra hoặc sửa phù hợp.",
          definition: { pairs: translate(0) },
          definitionVi: { pairs: translate(1) },
        });
      }
    }
  }
  return result;
}

export function analyticsPool(id: string, bank: Bank) {
  return {
    id,
    hardKind: "MULTIPLE_CHOICE" as const,
    questions: [
      ...choices(bank.easy, "EASY"),
      ...choices(bank.medium, "MEDIUM"),
      ...choices(bank.hard, "HARD"),
      ...matches(bank.match, "MEDIUM"),
      ...matches(bank.diagnose, "HARD"),
    ],
  };
}

export function analyticsSectionReview(key: string, bank: Bank) {
  const id = `large-scale-data-analytics-${key}`;
  return composeAssessment(
    id + "-review",
    [analyticsPool(id, bank)],
    "SECTION_REVIEW",
  );
}
