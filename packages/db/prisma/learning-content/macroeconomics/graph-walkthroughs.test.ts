import assert from "node:assert/strict";
import { test } from "node:test";
import { economicsModels } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { macroLabs } from "./activities";
import {
  macroGraphPlans,
  macroGraphWalkthrough,
  type MacroGraphKey,
} from "./graph-walkthroughs";

const keys = Object.keys(macroGraphPlans) as MacroGraphKey[];

test("each original Macroeconomics slider lab has a walkthrough with three valid scenarios", () => {
  const inherited = Object.values(macroLabs).flat();
  assert.deepEqual(
    keys.map((key) => `lab-${key}`).sort(),
    inherited.map(({ key }) => key).sort(),
  );
  for (const key of keys) {
    const m = economicsModels[key];
    const [min, max, initial] = m.slider;
    const step = m.slider.length > 3 ? m.slider[3]! : 1;
    const { samples, columns } = macroGraphPlans[key];
    assert.equal(samples.length, 3);
    assert.equal(samples[0]![0], initial);
    for (const [control, ...expected] of samples) {
      assert.ok(
        control >= min && control <= max && (control - min) % step === 0,
        key,
      );
      assert.equal(columns.length, expected.length + 1, key);
      const { values } = m.sample(control);
      assert.equal(values.length, expected.length, key);
      values.forEach(([, value], i) =>
        assert.ok(
          Math.abs(value - expected[i]!) < 1e-8,
          `${key}: slider ${control}, actual ${value}, expected ${expected[i]}`,
        ),
      );
    }
  }
});

test("the reading parser renders the graph, worked example, and hidden answer separately in both languages", () => {
  for (const key of keys) {
    const plan = macroGraphPlans[key];
    for (const lang of [0, 1] as const) {
      const text = macroGraphWalkthrough(key, lang);
      const blocks = readingBlocks(text);
      assert.deepEqual(
        blocks
          .filter(({ kind }) => kind === "directive")
          .map(({ content }) => content),
        [`::economics-lab ${key}`],
      );
      assert.deepEqual(
        blocks
          .filter(({ kind }) => kind === "answer")
          .map(({ content }) => content.trim()),
        [plan.attempt[1][lang]],
      );
      const prose = blocks
        .filter(({ kind }) => kind === "text")
        .map(({ content }) => content)
        .join("\n");
      assert.ok(prose.includes(plan.predict[lang]));
      assert.ok(prose.includes(plan.work[lang]));
      assert.ok(prose.includes(plan.attempt[0][lang]));
      assert.ok(!prose.includes(plan.attempt[1][lang]));
    }
  }
});

test("out-of-graph comparisons match independent calculations", () => {
  assert.equal(((80 * 1.75) / (80 * 2)) * 100, 87.5);
  assert.equal(400 - (90 + 0.75 * 400), 10);
  assert.equal((400 - 130 / 0.35).toFixed(2), "28.57");
  assert.equal(11 - 0.05 * 80, 7);
  assert.ok((10 - 6) / 0.015 < (10 + 2) / 0.035);
  assert.equal((6 - 0.6 * (8 - 5) + 2).toFixed(1), "6.2");
  assert.equal((55 - 25) / 0.5 - (75 - 55) / 0.5, 20);
});
