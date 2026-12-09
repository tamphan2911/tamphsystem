import assert from "node:assert/strict";
import { test } from "node:test";
import { studyLab } from "../studios";
import { microStudios } from "../studios/economics";
import { studioNumber, studioSessions } from "../studios/model";
import {
  studioInterpretation,
  studioInterpretations,
  type MicroStudioId,
} from "./studio-interpretation";

const independentResults = {
  "micro-budget-time": [2 * 65, /130/, /130/],
  "micro-elastic-revenue": [
    Math.abs(-35 / 142.5 / (3 / 16.5)).toFixed(2),
    /1\.35/,
    /1,35/,
  ],
  "micro-budget-slack": [160 + 20 - 75 - 110, /shortfall of 5/, /thiếu 5/],
  "micro-marginal-product": [(112 - 108) / 2, /\/2 = 2/, /\/2 = 2/],
  "micro-avoidable-cost": [73 + 28, /= 101/, /= 101/],
  "micro-price-taking": [Math.ceil(130 / 22), /at least six/, /bán đủ sáu/],
  "micro-monopoly-repricing": [9 * 18 - 142 - 9 * 3, /falls by 7/, /giảm 7/],
  "micro-best-response": [32 - 3, /29/, /29/],
  "micro-labor-mrp": [5 * 18 - 6, /84/, /84/],
  "micro-externality": [88 - 61, /27/, /27/],
} satisfies Record<MicroStudioId, readonly [number | string, RegExp, RegExp]>;

test("every Microeconomics studio retains its original data and receives a bilingual decision case", () => {
  const studios = microStudios.flat();
  assert.equal(studios.length, 10);
  assert.deepEqual(
    Object.keys(studioInterpretations).sort(),
    studios.map(({ id }) => id).sort(),
  );
  for (const studio of studios) {
    const key = studio.id as MicroStudioId;
    const plan = studioInterpretations[key];
    const model = studyLab(key)!;
    assert.deepEqual(
      model.scenarios.map(({ value }) => value),
      plan.expected,
      key,
    );
    const stockCheck = studioSessions(studio).find(({ key }) =>
      key.endsWith("-practice"),
    )!;
    assert.ok("completionCheck" in stockCheck && stockCheck.completionCheck);
    const { correct, options, optionsVi } = stockCheck.completionCheck;
    for (const lang of [0, 1] as const) {
      const { lab, practice } = studioInterpretation(key, lang);
      const original = model.scenarios[2]!;
      assert.equal((lab.match(/::study-lab/g) ?? []).length, 1);
      assert.ok(lab.includes(`::study-lab ${key}`));
      assert.ok(practice.includes(original.label[lang]));
      for (const [label, amount] of original.inputs) {
        assert.ok(
          practice.includes(
            `${label[lang]}: **${studioNumber(amount, lang)}**`,
          ),
        );
      }
      assert.equal(
        (lang ? optionsVi : options)[correct],
        studioNumber(original.value, lang),
      );
      const [prompt, gated] = practice.split("::reading-answer");
      assert.ok(prompt?.includes(plan.task[lang]));
      assert.ok(!prompt?.includes(plan.answer[lang]));
      const answer = gated?.split("::end-reading-answer")[0]?.trim();
      assert.equal(answer, plan.answer[lang]);
      const [result, en, vi] = independentResults[key];
      assert.match(
        answer!,
        lang ? vi : en,
        `${key}: independent result ${result}`,
      );
    }
  }
});
