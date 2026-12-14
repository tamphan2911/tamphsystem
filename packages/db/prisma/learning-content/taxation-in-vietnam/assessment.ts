import { createHash } from "node:crypto";
import {
  hasRotationCapacity,
  isProgressive,
  validRules,
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { scenario, type Case } from "./assessment-cases";
import { concepts } from "./assessment-concepts";
import { taxModuleId } from "./curriculum";
import { p, type Text } from "./sources";
import { vatDepthQuestions } from "./vat-assessment";
import { vatLabQuestions } from "./vat-lab-bank";
import { citLabQuestions } from "./cit-lab-bank";
import { pitLabQuestions } from "./pit-lab-bank";
import { taxExamQuestions } from "./exam-bank";
import { taxDepthQuestions } from "./depth-bank";
import { customsLabQuestions } from "./customs-lab-bank";
import { exciseLabQuestions } from "./excise-lab-bank";

type Kind = "SECTION_REVIEW" | "MIDTERM" | "FINAL";
const join = (a: Text, b: Text) =>
  p(a[0] + "\n\n" + b[0], a[1] + "\n\n" + b[1]);

export function taxAssessment(
  sessionId: string,
  keys: readonly string[],
  kind: Kind,
  revision: "original" | "mixed" = "mixed",
) {
  const review = kind === "SECTION_REVIEW";
  const mixed = revision === "mixed";
  const appliedPool = (key: string) =>
    !["foundations", "administration"].includes(key);
  const multiplePool = (key: string) =>
    ["foundations", "customs", "pit", "reconciliation"].includes(key);
  const blueprint: Rule[] = [
    ...keys.map((key): Rule => ({
      poolKey: taxModuleId(key),
      kind: "TRUE_FALSE",
      difficulty: "EASY",
      count: 1,
      points: 1,
    })),
    ...keys.map((key): Rule => ({
      poolKey: taxModuleId(key),
      kind: "SINGLE_CHOICE",
      difficulty: "MEDIUM",
      count: review ? (mixed ? 3 : 4) : 1,
      points: 2,
    })),
    ...(mixed
      ? keys
          .filter((key) => review || multiplePool(key))
          .map((key): Rule => ({
            poolKey: taxModuleId(key),
            kind: "MULTIPLE_CHOICE",
            difficulty: "MEDIUM",
            count: 1,
            points: 2,
          }))
      : []),
    ...keys
      .filter((key) => !mixed || review || !appliedPool(key))
      .map((key): Rule => ({
        poolKey: taxModuleId(key),
        kind: "SINGLE_CHOICE",
        difficulty: "HARD",
        count: review ? (mixed ? 2 : 3) : 1,
        points: 3,
      })),
    ...(mixed
      ? keys
          .filter((key) => review || appliedPool(key))
          .map((key): Rule => ({
            poolKey: taxModuleId(key),
            kind: "SHORT_ANSWER",
            grading: "exact",
            difficulty: "HARD",
            count: 1,
            points: review ? 4 : 5,
          }))
      : []),
  ];
  const questions = keys.flatMap((key): BankQuestion[] => {
    const poolKey = taxModuleId(key);
    const id = (suffix: string) =>
      createHash("sha256")
        .update(`${sessionId}:${poolKey}:${suffix}`)
        .digest("hex")
        .slice(0, 32);
    const choice = (
      inputs: Text,
      data: Case,
      difficulty: "MEDIUM" | "HARD",
      i: number,
    ): BankQuestion => {
      const [prompt, answer, ...wrong] = data;
      const where = (i + (difficulty === "HARD" ? 1 : 0)) % 4;
      const options = [...wrong];
      options.splice(where, 0, answer);
      if (
        options.length !== 4 ||
        new Set(options.map((o) => o[0])).size !== 4 ||
        new Set(options.map((o) => o[1])).size !== 4
      ) {
        throw new Error(`Ambiguous tax options ${key}:${difficulty}:${i}`);
      }
      const [en, vi] = join(inputs, prompt);
      return {
        id: id(`${difficulty}-${i}`),
        poolKey,
        kind: "SINGLE_CHOICE",
        difficulty,
        prompt: en,
        promptVi: vi,
        definition: {
          options: options.map(([option]) => option),
          correct: [where],
        },
        definitionVi: {
          options: options.map(([, option]) => option),
          correct: [where],
        },
      };
    };
    return [
      ...concepts[key]!.map(([[en, vi], truth], i): BankQuestion => ({
        id: id(`concept-${i}`),
        poolKey,
        kind: "TRUE_FALSE",
        difficulty: "EASY",
        prompt: en,
        promptVi: vi,
        definition: { options: ["True", "False"], correct: [truth ? 0 : 1] },
        definitionVi: { options: ["Đúng", "Sai"], correct: [truth ? 0 : 1] },
      })),
      ...Array.from({ length: review ? 40 : 10 }, (_, i) => {
        const index = i + (kind === "MIDTERM" ? 40 : kind === "FINAL" ? 50 : 0);
        const medium = scenario[key]!(index);
        const hard = scenario[key]!(index + 60);
        return [
          choice(medium.inputs, medium.medium, "MEDIUM", i),
          choice(hard.inputs, hard.hard, "HARD", i),
        ];
      }).flat(),
    ];
  });
  if (keys.includes("vat")) questions.push(...vatDepthQuestions(sessionId));
  if (mixed)
    questions.push(
      ...taxExamQuestions(sessionId, keys),
      ...taxDepthQuestions(sessionId, keys),
      ...customsLabQuestions(sessionId, keys),
      ...exciseLabQuestions(sessionId, keys),
      ...vatLabQuestions(sessionId, keys),
      ...citLabQuestions(sessionId, keys),
      ...pitLabQuestions(sessionId, keys),
    );
  if (
    !validRules(blueprint) ||
    !isProgressive(blueprint) ||
    !hasRotationCapacity(blueprint, questions)
  ) {
    throw new Error(`Incomplete tax assessment: ${sessionId}`);
  }
  return {
    blueprint,
    questions,
    seconds:
      60 *
      (review
        ? mixed
          ? 28
          : 24
        : kind === "MIDTERM"
          ? mixed
            ? 65
            : 54
          : 75),
  };
}
