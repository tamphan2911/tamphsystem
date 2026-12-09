import type { Rule } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import type { MacroChapterKey } from "./calculations";
import { macroPolicyItems, macroPolicySeed } from "./policy-bank";
import { macroPolicyCases } from "./policy-bank-cases";
import { macroReasoningCase } from "./policy-reasoning-cases";

export const macroCourseId = "macroeconomics-1";
const prefix = `${macroCourseId}-`;

export function macroPoolSection(id: string | null | undefined) {
  if (!id?.startsWith(prefix)) return;
  const key = id.slice(prefix.length);
  if (Object.hasOwn(macroPolicyCases, key)) return key as MacroChapterKey;
}

export function macroReasoningRevisions(
  sessionId: string,
  blueprint: readonly Rule[],
  section: MacroChapterKey,
) {
  const hard = blueprint.filter(
    ({ kind, difficulty, poolKey }) =>
      kind === "SINGLE_CHOICE" &&
      difficulty === "HARD" &&
      (!poolKey || macroPoolSection(poolKey)),
  );
  return macroPolicyItems(sessionId, hard, section).flatMap((stock) => {
    const variant = Number(stock.id.slice(stock.id.lastIndexOf("-") + 1));
    if (variant % 4 === 0) return [];
    const pool = macroPoolSection(stock.poolKey) ?? section;
    const seed = macroPolicySeed(sessionId, stock.difficulty, variant);
    const item = macroReasoningCase(pool, seed, variant);
    const offset = variant % item.options.length;
    const choices = [
      ...item.options.slice(offset),
      ...item.options.slice(0, offset),
    ];
    const correct = [(item.options.length - offset) % item.options.length];
    return [
      {
        stock,
        data: {
          prompt: item.prompt[0],
          promptVi: item.prompt[1],
          definition: { options: choices.map(([en]) => en), correct },
          definitionVi: { options: choices.map(([, vi]) => vi), correct },
        },
      },
    ];
  });
}
