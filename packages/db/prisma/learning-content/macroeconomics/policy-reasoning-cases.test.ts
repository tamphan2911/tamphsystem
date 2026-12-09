import assert from "node:assert/strict";
import { test } from "node:test";
import type { MacroChapterKey } from "./calculations";
import { macroPolicyCases } from "./policy-bank-cases";
import { macroReasoningCase } from "./policy-reasoning-cases";

const keys = Object.keys(macroPolicyCases) as MacroChapterKey[];

test("every chapter has four reasoning families and distinct bilingual prompts in each rotation", () => {
  for (const key of keys) {
    for (const offset of [54, 60, 69]) {
      const items = Array.from({ length: 24 }, (_, i) =>
        macroReasoningCase(key, offset + i, i),
      );
      for (const lang of [0, 1] as const) {
        assert.equal(new Set(items.map((q) => q.prompt[lang])).size, 24, key);
        assert.equal(
          new Set(items.slice(0, 4).map((q) => q.options[0][lang])).size,
          4,
          key,
        );
        for (const item of items) {
          assert.equal(new Set(item.options.map((q) => q[lang])).size, 3, key);
        }
      }
    }
  }
});

test("the worked choices agree with independently checked changes across all eight chapters", () => {
  const en = (key: MacroChapterKey, n: number) =>
    macroReasoningCase(key, 55, n).options[0][0];
  assert.match(en("overview", 1), /negative to positive/); // 498 to 514 vs 510 potential.
  assert.match(en("overview", 3), /widened from 16 to 22/);
  assert.match(en("measurement", 1), /both rise/); // 8/143 rises to 14/149; participation rises at fixed population.
  assert.match(en("measurement", 2), /148 million VND/); // 140 final bread + 8 brokerage.
  assert.match(en("measurement", 3), /CPI rises.*deflator does not rise/);
  assert.match(en("expenditure", 1), /−8/);
  assert.match(en("expenditure", 2), /5 out of 20/);
  assert.match(en("expenditure", 3), /48 in the first and 24 in the second/);
  assert.match(en("fiscal", 1), /worsens by 17 billion/); // 13 less revenue + 4 more transfers.
  assert.match(en("fiscal", 2), /Purchases add 268 and the transfer adds 201/);
  assert.match(en("fiscal", 3), /overall deficit is 6 billion/); // 12 interest less a 6 primary surplus.
  assert.match(en("money", 1), /loan asset and deposit liability both fall/);
  assert.match(en("money", 2), /rate rises/);
  assert.match(en("money", 3), /about 3% to −1%/);
  assert.match(en("islm", 2), /rises by 50 and i falls by 2.5/);
  assert.match(en("inflation", 1), /falls from 10.5% to 7.5%/);
  assert.match(en("inflation", 2), /falls by about 1.9%/);
  assert.match(en("inflation", 3), /closer to zero but still negative/);
  assert.match(en("open", 1), /sells 12 million USD/);
  assert.match(en("open", 2), /7-billion surplus to an 8-billion deficit/);
  assert.match(en("open", 3), /half a shirt, versus one shirt/);
});
