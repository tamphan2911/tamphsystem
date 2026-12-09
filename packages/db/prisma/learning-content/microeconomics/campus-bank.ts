import {
  hasRotationCapacity,
  isProgressive,
  slotKey,
  type BankQuestion,
  type Definition,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  appliedResult,
  campusModels,
  type AppliedCase,
} from "./campus-assessment-cases";
import { campus, campusCheckPrompt, type CampusSection } from "./campus-cases";
import type { LocalText } from "./types";
import { microVietnamese } from "./wording";

const p = (en: string, vi: string): LocalText => [en, vi];
const labels = [0, 1] as const;
const fingerprint = (q: BankQuestion) =>
  JSON.stringify([q.prompt, q.definition]);

function choose(item: AppliedCase, numeric: boolean, offset: number) {
  const options = numeric
    ? [item.value, ...item.distractors].map((value) =>
        appliedResult(item, value),
      )
    : [
        item.reason,
        item.trap,
        p(
          "The result cannot be compared because the amounts all use the same units.",
          "Không thể so kết quả vì mọi số liệu đều dùng cùng một đơn vị.",
        ),
      ];
  return labels.map((lang): Definition => ({
    options: [0, 1, 2].map((i) => options[(i + offset) % 3]![lang]),
    correct: [(3 - offset) % 3],
  }));
}

export function campusBank(
  sessionId: string,
  previous: Rule[],
  section: CampusSection,
  underlying: readonly BankQuestion[],
) {
  const bank = campusQuestions(sessionId, previous, section, underlying);
  if (
    !hasRotationCapacity(bank.blueprint, bank.questions) ||
    !isProgressive(bank.blueprint)
  )
    throw new Error("Incomplete microeconomics bank: " + sessionId);
  return bank;
}

export function campusQuestions(
  sessionId: string,
  previous: Rule[],
  section: CampusSection,
  underlying: readonly BankQuestion[],
) {
  // Numeric entries are retained in the archived attempts. New draws use
  // reasoned choices or matching with the same total points and time limit.
  const blueprint = previous.map((slot) => ({
    ...slot,
    kind: slot.kind === "SHORT_ANSWER" ? ("SINGLE_CHOICE" as const) : slot.kind,
  }));
  const questions: BankQuestion[] = [];
  const used = new Set<string>();
  for (const slot of blueprint) {
    const key = (slot.poolKey?.replace(/^microeconomics-/, "") ??
      section) as CampusSection;
    const models = campusModels[key];
    const bankSlot = slotKey(slot);
    if (used.has(bankSlot)) continue;
    used.add(bankSlot);
    const matching = slot.kind === "MATCHING";
    const hard = slot.difficulty === "HARD";
    const fresh: BankQuestion[] = [];
    for (let variant = 0; variant < 24; variant++) {
      const scenario = (offset: number) =>
        models[(variant + offset) % models.length]!(
          1 +
            variant * 2 +
            offset +
            (hard ? 17 : slot.difficulty === "MEDIUM" ? 7 : 0) +
            (sessionId.includes("midterm")
              ? 49
              : sessionId.includes("final")
                ? 97
                : 0),
        );
      const item = scenario(0);
      let prompt: string[];
      let definitions: Definition[];
      if (matching) {
        const cases = [item, scenario(3), scenario(6)];
        if (
          new Set(cases.map((c) => appliedResult(c, c.value)[0])).size <
          cases.length
        )
          continue;
        const matchReason =
          hard && new Set(cases.map(({ reason }) => reason[0])).size === 3;
        prompt = labels.map((lang) =>
          [
            matchReason
              ? lang
                ? "Ghép ba tình huống với cách giải thích phù hợp nhất."
                : "Match each case to the most relevant explanation."
              : lang
                ? "Ghép ba tình huống với kết quả tương ứng. Làm tròn ở bước cuối nếu cần."
                : "Match each of the three cases to its result. Round at the end if necessary.",
            ...cases.map(
              (c, i) =>
                ["A", "B", "C"][i] +
                ". " +
                c.inputs[lang] +
                " " +
                (matchReason ? c.reasonAsk : c.ask)[lang],
            ),
          ].join("\n\n"),
        );
        definitions = labels.map((lang) => ({
          pairs: cases.map((c, i) => ({
            left: ["A", "B", "C"][i]!,
            right: matchReason
              ? c.reason[lang]
              : appliedResult(c, c.value)[lang],
          })),
        }));
      } else if (slot.kind === "MULTIPLE_CHOICE") {
        const distractor = item.distractors.find(
          (value) =>
            appliedResult(item, value)[0] !==
            appliedResult(item, item.value)[0],
        )!;
        const choices = [
          appliedResult(item, item.value),
          item.reason,
          appliedResult(item, distractor),
          item.trap,
        ];
        prompt = labels.map(
          (lang) =>
            item.inputs[lang] +
            "\n\n" +
            item.ask[lang] +
            " " +
            item.reasonAsk[lang] +
            p(
              " Select exactly two choices: the result and its interpretation.",
              " Chọn đúng hai ý: kết quả và cách giải thích.",
            )[lang],
        );
        const offset = variant % choices.length;
        definitions = labels.map((lang) => ({
          options: [0, 1, 2, 3].map((i) => choices[(i + offset) % 4]![lang]),
          correct: [0, 1].map((i) => (i + 4 - offset) % 4),
        }));
      } else {
        prompt = labels.map(
          (lang) =>
            item.inputs[lang] +
            "\n\n" +
            (hard ? item.reasonAsk[lang] : item.ask[lang]),
        );
        definitions = choose(item, !hard, variant % 3);
        if (new Set(definitions[0]?.options).size !== 3) continue;
      }
      fresh.push({
        id:
          sessionId +
          "-campus-v2-" +
          bankSlot.replaceAll(":", "-") +
          "-" +
          variant,
        poolKey: slot.poolKey,
        kind: slot.kind,
        difficulty: slot.difficulty,
        prompt: prompt[0]!,
        promptVi: prompt[1]!,
        definition: definitions[0]!,
        definitionVi: definitions[1]!,
      });
    }
    if (hard && !matching && slot.kind === "SINGLE_CHOICE") {
      const w = campus[key];
      fresh.push({
        id:
          sessionId +
          "-campus-v2-" +
          bankSlot.replaceAll(":", "-") +
          "-transfer",
        poolKey: slot.poolKey,
        kind: slot.kind,
        difficulty: slot.difficulty,
        prompt: campusCheckPrompt(key, 0),
        promptVi: campusCheckPrompt(key, 1),
        definition: { options: w.options.map(([en]) => en), correct: [0] },
        definitionVi: { options: w.options.map(([, vi]) => vi), correct: [0] },
      });
    }
    // Retain breadth (capital, point elasticity, discrimination, etc.) via
    // revised stock cases, in addition to the new campus examples.
    const stock = underlying.filter(
      (q) =>
        slotKey(q) === bankSlot ||
        (q.kind === "SHORT_ANSWER" &&
          slot.kind === "SINGLE_CHOICE" &&
          slotKey({ ...q, kind: "SINGLE_CHOICE" }) === bankSlot),
    );
    const signatures = new Set<string>();
    questions.push(
      ...[
        ...fresh,
        ...stock.map((q) => ({
          ...q,
          id: q.id + "-clear-v2",
          ...(q.kind === "SHORT_ANSWER"
            ? numericChoice(q)
            : {
                promptVi: microVietnamese(q.promptVi ?? ""),
                definitionVi: {
                  ...q.definitionVi,
                  ...(q.definitionVi?.options && {
                    options: q.definitionVi.options.map(microVietnamese),
                  }),
                  ...(q.definitionVi?.pairs && {
                    pairs: q.definitionVi.pairs.map(({ left, right }) => ({
                      left: microVietnamese(left),
                      right: microVietnamese(right),
                    })),
                  }),
                },
              }),
        })),
      ].filter((q) => {
        const signature = fingerprint(q);
        if (signatures.has(signature)) return false;
        signatures.add(signature);
        return true;
      }),
    );
  }
  return { blueprint, questions };
}

function numericChoice(question: BankQuestion): Partial<BankQuestion> {
  const raw = question.definition.accepted?.[0];
  if (!raw) throw new Error("Missing exact answer: " + question.id);
  const correct = Number(raw.replace("−", "-").replace(",", "."));
  if (!Number.isFinite(correct))
    throw new Error("Non-numeric answer: " + question.id);
  const values = [correct, correct + 1, correct - 2];
  const offset = [...question.id].reduce((n, c) => n + c.charCodeAt(0), 0) % 3;
  const definition = (lang: 0 | 1): Definition => ({
    options: [0, 1, 2].map((i) =>
      values[(offset + i) % 3]!.toLocaleString(lang ? "vi-VN" : "en-US", {
        maximumFractionDigits: 2,
        useGrouping: false,
      }),
    ),
    correct: [(3 - offset) % 3],
  });
  return {
    kind: "SINGLE_CHOICE",
    prompt: question.prompt.split("\n\nEnter the number only")[0]!,
    promptVi: microVietnamese(
      question.promptVi?.split("\n\nChỉ nhập số")[0] ?? "",
    ),
    definition: definition(0),
    definitionVi: definition(1),
  };
}
