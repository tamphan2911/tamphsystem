import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  accountingResidual,
  growthStep,
  steadyCapital,
  type GrowthInputs,
} from "./growth-model";
import { macroTwoGrowth } from "./growth";
import { macroTwoPractice } from "./model";

const inputs = { saving: 0.25, depreciation: 0.05, productivity: 1 };
const round = (n: number) => Number(n.toFixed(2));
const path = macroTwoPractice + "/growth-scenarios.csv";
const run = (capital: number, settings: GrowthInputs, years: number) => {
  for (let i = 0; i < years; i++)
    capital = growthStep(capital, settings).nextCapital;
  return [
    capital,
    growthStep(capital, settings).output,
    steadyCapital(settings),
    growthStep(steadyCapital(settings), settings).output,
  ];
};

test("growth accounting and capital replacement reproduce the worked comparisons", () => {
  assert.equal(round(accountingResidual(5, 6, 2, 0.4)), 1.4);
  assert.equal(round(accountingResidual(5, 6, 3, 0.4)), 0.8);
  assert.equal(round(accountingResidual(4, 5, 1, 0.3)), 1.8);
  assert.equal(round(growthStep(16, inputs).nextCapital), 16.2);
  assert.equal(round(growthStep(36, inputs).nextCapital), 35.7);
  assert.equal(
    round(growthStep(16, { ...inputs, depreciation: 0.075 }).nextCapital),
    15.8,
  );
  const higher = { ...inputs, saving: 0.3 };
  assert.equal(round(growthStep(25, higher).consumption), 3.5);
  assert.equal(
    round(growthStep(steadyCapital(higher), higher).consumption),
    4.2,
  );
});

test("growth workshop separates initial capital from structural differences", () => {
  assert.ok(isLessonPracticeFile(path));
  const data = new URL(
    "../../../../../apps/web/public" + path,
    import.meta.url,
  );
  const results = Object.fromEntries(
    readFileSync(data, "utf8")
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((row) => {
        const [name, ...values] = row.split(",");
        const [capital, saving, depreciation, productivity, years] = values.map(
          Number,
        ) as [number, number, number, number, number];
        return [
          name,
          run(capital, { saving, depreciation, productivity }, years),
        ];
      }),
  );
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(results).map(([name, row]) => [name, row.map(round)]),
    ),
    {
      "lower-start": [17.83, 4.22, 25, 5],
      "higher-start": [33.36, 5.78, 25, 5],
      "lower-productivity": [16, 3.2, 16, 3.2],
      "higher-saving": [19.76, 4.45, 36, 6],
    },
  );
  assert.equal(
    round(results["higher-start"]![1]! - results["lower-start"]![1]!),
    1.55,
  );
  assert.deepEqual(
    run(16, { ...inputs, productivity: 0.8, saving: 0.3 }, 10).map(round),
    [17.46, 3.34, 23.04, 3.84],
  );
  assert.equal(macroTwoGrowth.lessons.length, 4);
  for (const lesson of macroTwoGrowth.lessons) {
    assert.ok(lesson.completionCheck);
    for (const body of [lesson.content, lesson.contentVi]) {
      assert.equal(body.includes(path), lesson.type === "LESSON_WORKSHOP");
      assert.match(body, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(body, /https:\/\/(?:books\.core-econ\.org|ocw\.mit\.edu)\//);
    }
  }
});
