import {
  hasRotationCapacity,
  isProgressive,
  slotKey,
  type BankQuestion,
  type Definition,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { localizedNumber, macroPolicyCases } from "./policy-bank-cases";
import type { MacroChapterKey } from "./calculations";
import { macroVietnamese } from "./wording";

const locales = [0, 1] as const;

export const macroPolicySeed = (
  sessionId: string,
  difficulty: Rule["difficulty"],
  variant: number,
) =>
  variant +
  1 +
  (difficulty === "HARD" ? 53 : difficulty === "MEDIUM" ? 27 : 0) +
  (sessionId.endsWith("checkpoint")
    ? 6
    : sessionId.endsWith("practice")
      ? 15
      : 0);

export function macroPolicyItems(
  sessionId: string,
  rules: readonly Rule[],
  section: MacroChapterKey,
) {
  const questions: BankQuestion[] = [];
  const drawSlots = new Map(rules.map((rule) => [slotKey(rule), rule]));
  for (const [slot, rule] of drawSlots) {
    const key = (rule.poolKey?.replace(/^macroeconomics-1-/, "") ??
      section) as MacroChapterKey;
    const pilot = macroPolicyCases[key];
    if (!pilot)
      throw new Error("Unrecognized Macroeconomics I question pool " + key);
    if (rule.kind === "MATCHING") continue;
    for (let variant = 0; variant < 24; variant++) {
      const seed = macroPolicySeed(sessionId, rule.difficulty, variant);
      const item = pilot(seed);
      const hard = rule.difficulty === "HARD";
      const multi = rule.kind === "MULTIPLE_CHOICE";
      const render = (number: number, lang: 0 | 1) =>
        localizedNumber(number, lang) +
        (item.unit[lang] === "%" ? "%" : " " + item.unit[lang]);
      const definitions = locales.map((lang) => {
        const correctNumber = render(item.right, lang);
        const wrongs = item.wrong.map((n) => render(n, lang));
        const choices = multi
          ? [
              correctNumber,
              item.reasoning[0][lang],
              wrongs[0]!,
              item.reasoning[1][lang],
            ]
          : hard
            ? item.reasoning.map((choice) => choice[lang])
            : [correctNumber, ...wrongs];
        const offset = variant % choices.length;
        return {
          options: [...choices.slice(offset), ...choices.slice(0, offset)],
          correct: (multi ? [0, 1] : [0]).map(
            (i) => (i - offset + choices.length) % choices.length,
          ),
        };
      });
      if (
        definitions.some(
          ({ options }) => new Set(options).size !== options.length,
        )
      )
        continue;
      const body = (lang: 0 | 1) =>
        [
          item.data[lang],
          hard ? item.why[lang] : item.ask[lang],
          multi
            ? item.why[lang] +
              " " +
              (lang
                ? "Chọn đúng hai ý: kết quả và lời giải thích."
                : "Select exactly two choices: the result and its explanation.")
            : "",
        ]
          .filter(Boolean)
          .join("\n\n");
      questions.push({
        id:
          sessionId + "-policy-v2-" + slot.replaceAll(":", "-") + "-" + variant,
        poolKey: rule.poolKey,
        kind: rule.kind,
        difficulty: rule.difficulty,
        prompt: body(0),
        promptVi: body(1),
        definition: definitions[0]!,
        definitionVi: definitions[1]!,
      });
    }
  }
  return questions;
}

export function macroPolicyBank(
  sessionId: string,
  blueprint: Rule[],
  section: MacroChapterKey,
  stock: readonly BankQuestion[],
) {
  const rules = blueprint.map((rule) =>
    rule.kind === "SHORT_ANSWER"
      ? { ...rule, kind: "SINGLE_CHOICE" as const }
      : rule,
  );
  const questions = macroPolicyItems(sessionId, rules, section);
  const original = new Map(
    rules.map((rule, index) => [slotKey(blueprint[index]!), rule]),
  );
  for (const question of stock) {
    const rule = original.get(slotKey(question));
    if (!rule) continue;
    const base = {
      ...question,
      id: question.id + "-explain-v2",
      kind: rule.kind,
    };
    if (question.kind === "SHORT_ANSWER") {
      const raw = question.definition.accepted?.[0];
      if (!raw) throw new Error("Missing numeric key for " + question.id);
      const value = Number(raw.replace("−", "-").replace(",", "."));
      if (!Number.isFinite(value))
        throw new Error("Invalid numeric key for " + question.id);
      const options = [value, value + 2, value - 1];
      const offset =
        [...question.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 3;
      const definition = (lang: 0 | 1): Definition => ({
        options: [0, 1, 2].map((i) =>
          localizedNumber(options[(i + offset) % 3]!, lang),
        ),
        correct: [(3 - offset) % 3],
      });
      questions.push({
        ...base,
        prompt: question.prompt.split("\n\nEnter the number only")[0]!,
        promptVi: macroVietnamese(
          question.promptVi?.split("\n\nChỉ nhập số")[0] ?? "",
        ),
        definition: definition(0),
        definitionVi: definition(1),
      });
    } else {
      questions.push({
        ...base,
        promptVi: macroVietnamese(question.promptVi ?? ""),
        definitionVi: {
          ...question.definitionVi,
          ...(question.definitionVi?.options && {
            options: question.definitionVi.options.map(macroVietnamese),
          }),
          ...(question.definitionVi?.pairs && {
            pairs: question.definitionVi.pairs.map(({ left, right }) => ({
              left: macroVietnamese(left),
              right: macroVietnamese(right),
            })),
          }),
        },
      });
    }
  }
  if (!hasRotationCapacity(rules, questions) || !isProgressive(rules))
    throw new Error(
      "Macroeconomics I assessment does not support rotation: " + sessionId,
    );
  return { rules, questions };
}
