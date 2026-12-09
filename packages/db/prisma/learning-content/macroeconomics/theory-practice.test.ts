import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { buildMacroeconomics } from "./index";
import {
  expandMacroTheory,
  macroTheoryPractice,
  type MacroTheoryKey,
} from "./theory-practice";

test("all ten theory extensions preserve the original explanation and place the new solution behind a reveal", () => {
  const sessions = new Map(
    buildMacroeconomics().flatMap(({ key, sequence }) =>
      sequence.map((session) => [key + "-" + session.key, session]),
    ),
  );
  assert.equal(Object.keys(macroTheoryPractice).length, 10);
  for (const key of Object.keys(macroTheoryPractice) as MacroTheoryKey[]) {
    const session = sessions.get(key);
    assert.equal(session?.type, "LESSON_TEXT", key);
    for (const lang of [0, 1] as const) {
      const original = lang ? session!.contentVi : session!.content;
      const updated = expandMacroTheory(key, original, lang);
      assert.ok(updated.startsWith(original + "\n\n"), key);
      const [task, solution] = macroTheoryPractice[key];
      const blocks = readingBlocks(updated);
      assert.deepEqual(
        blocks.filter((b) => b.kind === "answer").map((b) => b.content.trim()),
        [solution[lang]],
        key,
      );
      assert.ok(
        blocks
          .filter((b) => b.kind === "text")
          .some((b) => b.content.includes(task[lang])),
        key,
      );
      assert.ok(
        !blocks
          .filter((b) => b.kind === "text")
          .some((b) => b.content.includes(solution[lang])),
        key,
      );
    }
  }
});

test("worked values match the changed assumptions and stated units", () => {
  const includes = (key: MacroTheoryKey, fragment: string) =>
    assert.ok(
      macroTheoryPractice[key][1][0].includes(fragment),
      `${key}: ${fragment}`,
    );
  includes(
    "overview-potential",
    (100 * (970 / 1030 - 1)).toFixed(2).replace("-", "−") + "%",
  );
  includes("expenditure-multiplier", "account for " + (80 - (20 + 15 + 11.25)));
  includes("expenditure-thrift", "= " + (50 + 55) / 0.2);
  includes("fiscal-leakages", "improve by 30 − 10 = " + (30 - 0.2 * 50));
  includes("fiscal-target", "cut of " + (500 - 440 - 2 * 20) / 1.6);
  includes("money-multiplier", "= " + 110 * (1.3 / 0.4));
  includes("islm-crowding", 360 - 20 * 4.5 + " at 4.5%");
  includes(
    "inflation-redistribution",
    ((106 / 1.02) * 1.05).toFixed(2) + " nominal",
  );
  includes("inflation-unemployment-types", "do not divide all 200 workers");
  includes("open-regimes", "= " + (480 - 300) + " million");
});
