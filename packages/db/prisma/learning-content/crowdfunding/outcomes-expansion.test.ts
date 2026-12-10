import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { readingFigureCatalog } from "../lesson-figures";
import { crowdDraft } from "./index";
import {
  readingOutcomesBudgetWorkshop,
  reviewPolicyCostsFile,
} from "./outcomes-budget-workshop";
import {
  calibrationSource,
  readingOutcomesCalibration,
} from "./outcomes-calibration";

test("the additional outcomes download and reading link are assigned only where used", () => {
  assert(isLessonPracticeFile(reviewPolicyCostsFile));
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi]) {
        assert.equal(
          body.includes(reviewPolicyCostsFile),
          lesson.key === readingOutcomesBudgetWorkshop.key,
        );
        assert.equal(
          body.includes(calibrationSource),
          lesson.key === readingOutcomesCalibration.key,
        );
      }
    }
  }
});

test("the more valuable validation rule underperforms the baseline on test without being retuned", () => {
  const url = new URL(
    "../../../../../apps/web/public" + reviewPolicyCostsFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(url, "utf8").trimEnd().split(/\r?\n/);
  assert.equal(
    header,
    "cohort,policy,eligible_loans,verified_late,flagged,flagged_late,cost_per_contact_thousand_vnd,contact_capacity",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(validation|test),(baseline|new_score)(?:,\d+){6}$/);
    const [cohort, policy, ...fields] = line.split(",");
    const [eligible, late, flagged, hit, price, cap] = fields.map(Number);
    assert(
      eligible >= late && eligible >= flagged && flagged >= hit && late >= hit,
    );
    return { cohort, policy, eligible, late, flagged, hit, price, cap };
  });
  const net = ({ hit, price, flagged }: (typeof rows)[number], value: number) =>
    hit * value - price * flagged;
  const feasible = rows.filter(
    (r) => r.cohort === "validation" && r.flagged <= r.cap,
  );
  const choice = feasible.sort((a, b) => net(b, 110) - net(a, 110))[0]!;
  assert.equal(choice.policy, "new_score");
  assert.deepEqual(
    rows.map((row) => net(row, 110)),
    [470, 540, 360, 210],
  );
  const later = rows.filter(({ cohort }) => cohort === "test");
  assert.equal(later.find(({ policy }) => policy === choice.policy)!.hit, 15);
  assert.equal(later[1]!.hit / later[1]!.late, 15 / 24);
  assert.equal(later[1]!.hit / later[1]!.flagged, 15 / 36);
  assert.deepEqual(
    later.map((r) => net(r, 150)),
    [840, 810],
  );
  assert.equal(net(later[0]!, 160), net(later[1]!, 160));
  assert(later[1]!.flagged > 30);
  for (const body of [
    readingOutcomesBudgetWorkshop.content,
    readingOutcomesBudgetWorkshop.contentVi,
  ]) {
    for (const value of ["470", "540", "360", "210", "840", "810", "160"])
      assert(body.includes(value));
  }
});

test("worked evidence distinguishes fixed follow-up, calibration, base rates and mix changes", () => {
  const rate = (n: number, d: number) => (n * 100) / d;
  assert.deepEqual(
    [rate(18, 20), rate(20, 40), rate(30, 40), rate(21, 28)],
    [90, 50, 75, 75],
  );
  assert.equal(rate(16, 21).toFixed(1), "76.2");
  const bands = [
    [40, 10, 6],
    [30, 30, 6],
    [10, 60, 5],
  ];
  assert.deepEqual(
    readingFigureCatalog["crowd-risk-calibration"].panels[0]!.plot.frames[0]!.points!.map(({ at }) => at),
    bands.map(([n, predicted, observed]) => [predicted, rate(observed, n)]),
  );
  for (const body of [readingOutcomesCalibration.content, readingOutcomesCalibration.contentVi])
    assert(body.split("\n").includes("::reading-figure crowd-risk-calibration"));
  assert.deepEqual(
    bands.map(([n, p, observed]) => [(n * p) / 100, rate(observed, n)]),
    [
      [4, 15],
      [9, 20],
      [6, 50],
    ],
  );
  assert.deepEqual(
    [30 / 46, 15 / 33, 45 / 59].map((ratio) => (ratio * 100).toFixed(1)),
    ["65.2", "45.5", "76.3"],
  );
  assert.equal(78 - 70, rate(41, 50) - rate(37, 50));
  assert.equal(Number((0.8 * 8 + 0.2 * 20).toFixed(1)), 10.4);
  assert.equal(0.8 * 5 + 0.2 * 25, 9);
  const weights = (memberships: string[]) => {
    const pairs = new Map<string, number>();
    for (const projects of memberships)
      for (let a = 0; a < projects.length; a++)
        for (let b = a + 1; b < projects.length; b++) {
          const pair = projects[a]! + projects[b]!;
          pairs.set(pair, (pairs.get(pair) ?? 0) + 1);
        }
    return pairs;
  };
  assert.equal(weights(["ABCD", "AB", "C"]).size, 6);
  assert.equal(
    [...weights(["ABCD", "AB", "C"]).values()].reduce((sum, w) => sum + w, 0),
    7,
  );
  assert.deepEqual(
    [...weights(["ABCD", "AB", "C", "BCD"])]
      .filter(([, w]) => w >= 2)
      .map(([pair]) => pair),
    ["AB", "BC", "BD", "CD"],
  );
  assert.equal(weights(["AB", "C", "BCD"]).size, 4);
});
