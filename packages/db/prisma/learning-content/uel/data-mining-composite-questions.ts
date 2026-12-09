import type { BankQuestion } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { miningCompositeFoundations } from "./data-mining-composite-foundations";
import { miningCompositeModels } from "./data-mining-composite-models";
import { miningCompositeTextWeb } from "./data-mining-composite-text-web";
import { p, type CompositeCases } from "./data-mining-composite-types";

const cases: CompositeCases = {
  ...miningCompositeFoundations,
  ...miningCompositeModels,
  ...miningCompositeTextWeb,
};

export function miningCompositeQuestion(stock: BankQuestion) {
  if (stock.kind !== "MATCHING" && stock.kind !== "MULTIPLE_CHOICE") return;
  const index = Number(stock.id.split("-").at(-1));
  const topics = cases[stock.poolKey?.replace(/^data-mining-/, "") ?? ""];
  if (!topics || !Number.isInteger(index) || index < 0 || index >= 24) return;
  const variant = Math.floor(index / 4);
  const topic = index % 4;
  if (stock.kind === "MATCHING") {
    const items = topics
      .filter((_, j) => j !== topic)
      .map((build) => build(variant));
    const pairs = (lang: 0 | 1) =>
      items.map(({ input, result }) => ({
        left: input[lang],
        right: result[lang],
      }));
    const instruction = p(
      "Match each independent case to the result supported by its own data and decision rule.",
      "Ghép từng tình huống độc lập với kết quả suy ra từ đúng dữ liệu và quy tắc của tình huống đó.",
    );
    return {
      prompt: instruction[0],
      promptVi: instruction[1],
      definition: { pairs: pairs(0) },
      definitionVi: { pairs: pairs(1) },
    };
  }
  const { input, result, check, errors } = topics[topic]!(variant);
  const positions = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ];
  const correct = positions[(variant + topic) % positions.length]!;
  const right = [result, check];
  const wrong = [...errors];
  const choices = [0, 1, 2, 3].map((i) =>
    correct.includes(i) ? right.shift()! : wrong.shift()!,
  );
  const ask = p(
    "Select the two statements supported by this case.",
    "Chọn hai nhận định được dữ kiện trong tình huống hỗ trợ.",
  );
  return {
    prompt: input[0] + "\n\n" + ask[0],
    promptVi: input[1] + "\n\n" + ask[1],
    definition: { options: choices.map(([en]) => en), correct },
    definitionVi: { options: choices.map(([, vi]) => vi), correct },
  };
}
