import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { dataMiningModules } from "./data-mining";
import { miningWalkthroughUpdates } from "./data-mining-walkthroughs";
import stock from "./data-mining-walkthroughs-stock.json";

test("each interactive course walkthrough retains the registered lab and a worked answer", () => {
  const plans = miningWalkthroughUpdates();
  assert.deepEqual(plans.map(({ id }) => id).sort(), Object.keys(stock).sort());
  for (const { key } of dataMiningModules) {
    const unit = plans.find(({ id }) => id.endsWith(`uel-mining-${key}-lab`));
    assert.ok(unit);
    for (const text of [unit.content, unit.contentVi]) {
      assert.ok(text.includes(`::study-lab uel-mining-${key}\n\n`));
      assert.match(text, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.doesNotMatch(text, /python|\x60{3}/i);
    }
  }
});

test("students choose a threshold on validation and the frozen rule fails later staffing capacity", () => {
  const file = (name: string) =>
    readFileSync(
      new URL(
        "../../../../../apps/web/public/course-materials/practice/data-mining/" +
          name,
        import.meta.url,
      ),
      "utf8",
    )
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((line) => line.split(","));
  const score = (rows: string[][], threshold: number) => {
    const cells = [0, 0, 0, 0];
    for (const [, , p, y] of rows) {
      const index =
        Number(p) >= threshold ? (y === "1" ? 0 : 1) : y === "1" ? 2 : 3;
      cells[index]!++;
    }
    return {
      cells,
      reviews: cells[0]! + cells[1]!,
      cost: cells[1]! + 3 * cells[2]!,
    };
  };
  const march = file("release-validation.csv"),
    april = file("release-test.csv");
  assert.equal(new Set([...march, ...april].map((r) => r[0])).size, 24);
  assert.deepEqual(
    [0.8, 0.7, 0.6].map((t) => score(march, t)),
    [
      { cells: [1, 1, 4, 6], reviews: 2, cost: 13 },
      { cells: [3, 1, 2, 6], reviews: 4, cost: 7 },
      { cells: [3, 3, 2, 4], reviews: 6, cost: 9 },
    ],
  );
  assert.deepEqual(score(april, 0.7), {
    cells: [2, 3, 2, 5],
    reviews: 5,
    cost: 9,
  });
  assert.equal(score(april, Infinity).cost, 12);
  const plan = miningWalkthroughUpdates().find(({ id }) =>
    id.endsWith("-release-a-return-review-rule"),
  )!;
  assert.ok(
    readCompletionCheck(
      "completionCheck" in plan ? plan.completionCheck : undefined,
    ),
  );
  for (const text of [plan.content, plan.contentVi]) {
    assert.match(
      text,
      /release-validation\.csv[\s\S]+release-test\.csv[\s\S]+::reading-answer/,
    );
  }
  assert.match(plan.content, /April: \(2,3,2,5\), five reviews, cost 9/);
});
