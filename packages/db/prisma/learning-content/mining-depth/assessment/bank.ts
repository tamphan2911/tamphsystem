import type {
  BankQuestion,
  Rule,
} from "../../../../../../apps/web/sites/learn/lib/exerciseRules";
import { alternates } from "./alternates";
import { applications } from "./applications";
import { foundations } from "./foundations";
import { models } from "./models";
import { promptFor, type CaseFamily } from "./model";
import { transferFamilies } from "./transfer";

export const miningAssessmentMarker = "data-mining-evidence-assessments-v3";
export const previousMiningAssessmentMarker =
  "data-mining-evidence-assessments-v2";
const version = "-evidence-v3-";
export const miningSections = [...foundations, ...models, ...applications];
export const isRevisedMiningQuestion = (id: string) => id.includes(version);
const guaranteedChart = new Set([
  "visualization",
  "generalization",
  "evaluation",
]);

export function miningBlueprint(previous: readonly Rule[]): Rule[] {
  const revised: Rule[] = [];
  for (const row of previous) {
    // Medium items ask for two supported interpretations rather than matches to stock prose.
    const kind =
      row.difficulty === "MEDIUM" ? "MULTIPLE_CHOICE" : "SINGLE_CHOICE";
    const existing = revised.find(
      (rule) =>
        rule.poolKey === row.poolKey &&
        rule.kind === kind &&
        rule.difficulty === row.difficulty &&
        rule.points === row.points,
    );
    if (existing) existing.count += row.count;
    else revised.push({ ...row, kind });
  }
  return revised;
}

export type MiningQuestion = BankQuestion & {
  lessonId: string;
  rationale: readonly [string, string];
  hasChart: boolean;
};

const familiesFor = (family: CaseFamily, difficulty: Rule["difficulty"]) => {
  const alternate = alternates.find(({ key }) => key === family.key);
  const transfer = transferFamilies.find(({ key }) => key === family.key);
  const forms = [family, transfer, alternate].filter(
    (form): form is CaseFamily => !!form,
  );
  if (difficulty !== "HARD" || !guaranteedChart.has(family.key)) return forms;
  return forms.filter((form) => "chart" in form.build(0).evidence);
};

export function miningQuestions(
  sessionId: string,
  rules: readonly Rule[],
): MiningQuestion[] {
  const examOffset = sessionId.endsWith("-midterm-v1")
    ? 8
    : sessionId.endsWith("-final-v1")
      ? 16
      : 0;
  return rules.flatMap(({ poolKey, difficulty, kind }) => {
    const family = miningSections.find(
      ({ key }) => "data-mining-" + key === poolKey,
    );
    if (!family || !poolKey)
      throw new Error("Invalid revised mining scope: " + poolKey);
    const subjects =
      difficulty === "EASY" ? [0] : difficulty === "MEDIUM" ? [1, 2] : [3];
    const families = familiesFor(family, difficulty);
    return subjects.flatMap((index) =>
      Array.from({ length: 25 }, (_, i) => {
        const form = families[(i + index) % families.length]!;
        const chartCase = form.build(i + examOffset + index * 7);
        const item = chartCase.items[index]!;
        const seed = i + examOffset + index;
        const order = item.options.map((_, j) => j);
        // Spread both positions of a correct pair rather than always keeping them adjacent.
        let rank = seed;
        for (let j = order.length - 1; j > 0; j--) {
          const k = rank % (j + 1);
          [order[j], order[k]] = [order[k]!, order[j]!];
          rank = Math.floor(rank / (j + 1));
        }
        const definition = (lang: 0 | 1) => ({
          options: order.map((j) => item.options[j]![lang]),
          correct: item.correct
            .map((j) => order.indexOf(j))
            .sort((a, b) => a - b),
        });
        return {
          id: sessionId + version + family.key + "-" + index + "-" + i,
          poolKey,
          difficulty,
          kind,
          lessonId: poolKey + "-" + form.lessons[index] + "-concept",
          hasChart: "chart" in chartCase.evidence,
          rationale: item.rationale,
          prompt: promptFor(chartCase, item, 0),
          promptVi: promptFor(chartCase, item, 1),
          definition: definition(0),
          definitionVi: definition(1),
        };
      }),
    );
  });
}
