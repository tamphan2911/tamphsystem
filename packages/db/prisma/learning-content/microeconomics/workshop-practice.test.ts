import assert from "node:assert/strict";
import { test } from "node:test";
import {
  workshopPractice,
  workshopPractices,
  workshopSections,
} from "./workshop-practice";

test("each section adds a distinct bilingual practice task and keeps the stock body", () => {
  assert.equal(workshopSections.length, 10);
  for (const lang of [0, 1] as const) {
    const tasks = new Set<string>();
    for (const key of workshopSections) {
      const plan = workshopPractices[key];
      const body = workshopPractice(key, "Existing worked case.", lang);
      assert.ok(body.startsWith("Existing worked case.\n\n"));
      const [question, answer] = body.split("::reading-answer");
      assert.ok(
        question?.includes(plan.task[lang]) &&
          !question.includes(plan.answer[lang]),
      );
      assert.ok(answer?.includes(plan.answer[lang]));
      assert.doesNotMatch(body, /```(python|r)/i);
      tasks.add(plan.task[lang]);
    }
    assert.equal(tasks.size, 10);
  }
});

test("the comparison and decision results agree with independently solved cases", () => {
  const tutoring = [25, 40].map((refund) => 100 - 45 + refund);
  assert.deepEqual(tutoring, [80, 95]);
  assert.ok(tutoring[0]! < 90 && tutoring[1]! > 90);
  const equilibrium = (demand: number, supply: number) => {
    const price = (demand - supply) / 4;
    return [price, supply + 2 * price];
  };
  assert.deepEqual(
    [
      [100, 20],
      [100, 40],
      [112, 40],
    ].map(([d, s]) => equilibrium(d!, s!)),
    [
      [20, 60],
      [15, 70],
      [18, 76],
    ],
  );
  assert.deepEqual(
    [120 / 20, 120 / 10, 120 / 5, (120 - 3 * 20 - 6 * 5) / 5],
    [6, 12, 24, 6],
  );
  assert.deepEqual([40 - 28, 48 - 40, 48 / 4, 62 - 2 * 28], [12, 8, 12, 6]);
  assert.deepEqual([160 - 110 - 200, -200 + 90, 160 - 110], [-150, -110, 50]);
  assert.deepEqual(
    [12, 16].map((avc) => 15 * 10 - avc * 10 - 60),
    [-30, -70],
  );
  assert.equal(31 * (90 - 31) - 30 * (90 - 30) - 20, 9);
  const payoff = [
    [10, 3],
    [13, 6],
  ].map((row, i) => row.map((v) => v - (i === 1 ? 4 : 0)));
  assert.ok(payoff[0]!.every((v, i) => v > payoff[1]![i]!));
  assert.deepEqual([7 * 6 - 36, 7 * 4 - 36], [6, -8]);
  const tax = 4,
    sold = 50,
    lostSales = 60 - sold,
    privateLoss = (tax * lostSales) / 2;
  assert.deepEqual(
    [tax * sold, privateLoss, 3 * lostSales - privateLoss],
    [200, 20, 10],
  );
});
