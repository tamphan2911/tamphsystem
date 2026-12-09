import assert from "node:assert/strict";
import { test } from "node:test";
import { economicsModels } from "../../../../../apps/web/sites/learn/lib/economicsModels";
import {
  graphKeys,
  graphWalkthrough,
  graphWalkthroughs,
} from "./graph-walkthroughs";

test("all 18 predictions align with the live graph and slider step", () => {
  assert.equal(graphKeys.length, 6);
  for (const key of graphKeys) {
    const plan = graphWalkthroughs[key];
    const graph = economicsModels[plan.model];
    const [min, max, initial, step = 1] = graph.slider;
    assert.equal(plan.cases[0][0], initial, key);
    for (const [setting, expected] of plan.cases) {
      assert.ok(setting >= min && setting <= max);
      assert.equal((setting - min) % step, 0);
      const values = graph.sample(setting).values.map(([, value]) => value);
      assert.deepEqual(
        plan.model === "firm-cost" ? values.slice(0, 1) : values,
        expected,
        key,
      );
      assert.equal(plan.columns.length, expected.length + 1, key);
    }
  }
});

test("worked tables and independent questions render in both languages without leaking the answer", () => {
  for (const key of graphKeys) {
    const plan = graphWalkthroughs[key];
    for (const lang of [0, 1] as const) {
      const body = graphWalkthrough(key, lang);
      assert.equal(body.split(`::economics-lab ${plan.model}`).length, 2);
      assert.equal(body.match(/^\|.*\|$/gm)?.length, 4);
      const [question, answer] = body.split("::reading-answer");
      assert.ok(question?.includes(plan.task[lang]));
      assert.ok(!question.includes(plan.answer[lang]));
      assert.ok(answer?.includes(plan.answer[lang]));
      assert.ok(body.endsWith("::end-reading-answer"));
    }
  }
});

test("new policy and decision examples calculate from graph coordinates, not the original checks", () => {
  const market = economicsModels.market.sample(70);
  const fixedPrice = 50;
  const buyerQuantity =
    (fixedPrice - market.curves[0]![1]) / market.curves[0]![2];
  const sellerQuantity =
    (fixedPrice - market.curves[1]![1]) / market.curves[1]![2];
  assert.deepEqual(
    [buyerQuantity, sellerQuantity, sellerQuantity - buyerQuantity],
    [40, 60, 20],
  );

  const [[, monopolyQuantity], [, monopolyPrice], [, competitiveQuantity]] =
    economicsModels.monopoly.sample(40).values;
  assert.equal(
    ((competitiveQuantity - monopolyQuantity) * (monopolyPrice - 40)) / 2,
    312.5,
  );

  const quantity = economicsModels["firm-cost"].sample(25).point![0];
  const profit = 25 * quantity - 350 - 250;
  assert.ok(profit > -250 && profit - 200 < -250);
  assert.deepEqual(
    [
      [14, 12],
      [15, 12],
      [12, 10],
    ].map(([m, t]) => 80 - 4 * m! - 2 * t!),
    [0, -4, 12],
  );
});
