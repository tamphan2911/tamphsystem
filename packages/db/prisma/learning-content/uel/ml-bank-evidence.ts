import {
  slotKey,
  type BankQuestion,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { mlEvidenceClassifiers } from "./ml-bank-evidence-classifiers";
import { mlEvidenceFoundations } from "./ml-bank-evidence-foundations";
import { mlEvidenceModels } from "./ml-bank-evidence-models";
import type { EvidenceCase, EvidenceTopics } from "./ml-bank-evidence-types";
import { mlFence } from "./machine-learning-remaster";

const topics: EvidenceTopics = {
  ...mlEvidenceFoundations,
  ...mlEvidenceClassifiers,
  ...mlEvidenceModels,
};
const difficultyOffset = { EASY: 0, MEDIUM: 2, HARD: 4 } as const;

export function mlBankEvidence(stock: BankQuestion[]) {
  const seen = new Map<string, number>();
  return stock.flatMap((question) => {
    const slot = slotKey(question);
    const index = seen.get(slot) ?? 0;
    seen.set(slot, index + 1);
    // Keep four of the ten input variants for each existing debugging pattern.
    const tail = index % 10;
    if (tail >= 6 || question.kind !== "SINGLE_CHOICE") return [];
    const key = question.poolKey?.replace(/^machine-learning-/, "") ?? "";
    const topic =
      topics[key]?.[difficultyOffset[question.difficulty] + (index % 2)];
    if (!topic)
      throw new Error(`Missing Machine Learning evidence for ${slot}`);
    const variant = Math.floor(index / 10) * 3 + Math.floor(tail / 2);
    const entry: EvidenceCase = topic(variant);
    const correct = (variant + (index % 2)) % 3;
    const rotated = [...entry.answers.slice(1)];
    rotated.splice(correct, 0, entry.answers[0]);
    const prompt = (lang: 0 | 1) =>
      [entry.context[lang], entry.code && mlFence(entry.code), entry.ask[lang]]
        .filter(Boolean)
        .join("\n\n");
    return [
      {
        stock: question,
        data: {
          prompt: prompt(0),
          promptVi: prompt(1),
          definition: { options: rotated.map((x) => x[0]), correct: [correct] },
          definitionVi: {
            options: rotated.map((x) => x[1]),
            correct: [correct],
          },
        },
      },
    ];
  });
}
