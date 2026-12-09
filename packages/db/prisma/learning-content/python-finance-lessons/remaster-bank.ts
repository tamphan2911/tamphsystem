import { createHash } from "node:crypto";
import {
  hasRotationCapacity,
  slotKey,
  validRules,
  type BankQuestion,
  type Rule,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { ledgerCases, type LedgerKey } from "./remaster-cases";
import { ledgerFunction } from "./remaster";
import { py } from "./shared";

type QuestionCore = Pick<
  BankQuestion,
  "prompt" | "promptVi" | "definition" | "definitionVi"
>;
const versions = ["EASY", "MEDIUM", "HARD"] as const;
type Difficulty = (typeof versions)[number];

function questionsFor(key: LedgerKey, difficulty: Difficulty): QuestionCore[] {
  const plan = ledgerCases[key];
  const inputs = [...plan.cases.map(([input]) => input), ...bankInputs[key]];
  return plan.bugs.flatMap(([bad, reason], i) =>
    inputs.map((sample, j) => {
      const a = plan.bugs[(i + j + 1) % plan.bugs.length]!;
      const b = plan.bugs[(i + j + 2) % plan.bugs.length]!;
      const other = [a, b].filter(([source]) => source !== bad);
      if (other.length < 2)
        other.push(
          plan.bugs.find(
            ([source]) => source !== bad && source !== other[0]![0],
          )!,
        );
      const correct = (i + j) % 3;
      const all = difficulty === "EASY" ? plan.solution : bad;
      const codes = other.map(([source]) => source);
      if (difficulty === "EASY") codes[j % 2] = bad;
      codes.splice(correct, 0, all);
      const options = (lang: 0 | 1) => {
        if (difficulty !== "HARD") return ["A", "B", "C"];
        const labels = other.map(([, why]) => why[lang]);
        labels.splice(correct, 0, reason[lang]);
        return labels;
      };
      const prompt = (lang: 0 | 1) =>
        [
          plan.contract[lang],
          lang
            ? "Ví dụ về dữ liệu đầu vào (định dạng JSON):"
            : "Example input in JSON format:",
          py(`# data = ${JSON.stringify(sample)}`).trim(),
          difficulty === "EASY"
            ? lang
              ? "Hàm nào đáp ứng yêu cầu với mọi đầu vào hợp lệ, không chỉ dữ liệu mẫu?"
              : "Which function meets the contract for all valid inputs, not just the sample?"
            : difficulty === "MEDIUM"
              ? lang
                ? `Khi đọc mã, một bạn ghi nhận: “${reason[1]}” Nhận xét này nói về hàm nào?`
                : `A code review notes: “${reason[0]}” Which function has that problem?`
              : lang
                ? "Vì sao hàm này không đáp ứng yêu cầu? Hãy xét cả những đầu vào hợp lệ khác ngoài ví dụ."
                : "Why does this function fail the contract? Consider other valid inputs as well as the example.",
          difficulty === "HARD"
            ? ledgerFunction(bad)
            : codes
                .map((body, k) => `**${"ABC"[k]}**\n\n${ledgerFunction(body)}`)
                .join("\n\n"),
        ].join("\n\n");
      return {
        prompt: prompt(0),
        promptVi: prompt(1),
        definition: { options: options(0), correct: [correct] },
        definitionVi: { options: options(1), correct: [correct] },
      };
    }),
  );
}

const bankInputs: Record<LedgerKey, readonly unknown[]> = {
  setup: [
    [300, 70, 0],
    [100, 5, 3],
    [225, 0, 1],
    [99, 200, 130],
    [80, 25, 110],
  ],
  numbers: [
    ["4", "27150", "0"],
    ["8", "1639", "2"],
    ["5", "205", "3"],
    ["2", "9999", "1"],
    ["7", "2020", "5"],
  ],
  control: [
    [0, [0, 1]],
    [200, [10, 200, 201]],
    [20, [30, 30, 30]],
    [25, [25]],
    [1, [0, 0]],
  ],
  functions: [
    [80, 17, 4],
    [850, 45, 12],
    [55, 0, 6],
    [0, 32, 0],
    [45, 19, 1],
  ],
  strings: ["hn - 010", " HP - 0017 ", "q1-45", " Q2 - 400 ", "dn - 0"],
  lists: [
    [0, [25, 0, -15]],
    [10, [-20, 15]],
    [100, [0, 0]],
    [0, [-3, -2, -1]],
    [90, [15, -5]],
  ],
  files: [
    "account,amount,note\n0001,,Unknown",
    "account,amount,note\n0001,5,Sale\n0002,-5,Refund",
    "account,amount,note\n0007,550,Sale",
    'account,amount,note\n0020,0,"Reviewed, kept"\n0010,7,Sale',
    "account,amount,note\n12,,Unknown\n04,-7,Fee",
  ],
  tkinter: [
    [" 18 ", "0", "3"],
    ["120", "2.0", "4"],
    ["0", "0", "0"],
    ["2", "9", "-1"],
    ["oops", "10", "6"],
  ],
};

export function beginnerPythonBank(
  sessionId: string,
  previous: readonly Rule[],
  moduleById: ReadonlyMap<string, LedgerKey>,
  defaultModule: string,
) {
  const ids = new Map<string, string>();
  const blueprint = previous.map((rule) => {
    const module = rule.poolKey ?? defaultModule;
    if (!moduleById.has(module))
      throw new Error(`Unknown Python module: ${module}`);
    const poolKey = `${module}-ledger-v1`;
    // Scoped assessments require the original module ID; the current banks use
    // more specific question kinds than the retired short-response slots.
    const scope = rule.poolKey ? module : poolKey;
    ids.set(scope, module);
    return { ...rule, kind: "SINGLE_CHOICE" as const, poolKey: scope };
  });
  const questions: BankQuestion[] = [];
  const generated = new Set<string>();
  for (const rule of blueprint) {
    const slot = slotKey(rule);
    if (generated.has(slot)) continue;
    generated.add(slot);
    const key = moduleById.get(ids.get(rule.poolKey)!)!;
    const dedup = new Set<string>();
    for (const row of questionsFor(key, rule.difficulty)) {
      if (dedup.has(row.prompt)) continue;
      dedup.add(row.prompt);
      const id = createHash("sha256")
        .update(
          JSON.stringify([
            "beginner-python-ledger-v1",
            sessionId,
            slot,
            row.prompt,
          ]),
        )
        .digest("hex")
        .slice(0, 32);
      questions.push({
        ...row,
        id,
        poolKey: rule.poolKey,
        kind: rule.kind,
        difficulty: rule.difficulty,
      });
    }
  }
  if (!validRules(blueprint) || !hasRotationCapacity(blueprint, questions))
    throw new Error(`Incomplete Python code bank: ${sessionId}`);
  return { blueprint, questions };
}
