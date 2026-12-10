import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  checkoutCapacityFile,
  readingCheckoutCapacity,
} from "./platform-capacity-workshop";
import {
  marketplaceExperimentSource,
  readingPlatformExperiments,
} from "./platform-experiments";

test("the new marketplace links are confined to the lessons that assign them", () => {
  assert(isLessonPracticeFile(checkoutCapacityFile));
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi]) {
        assert.equal(
          body.includes(checkoutCapacityFile),
          lesson.key === readingCheckoutCapacity.key,
        );
        assert.equal(
          body.includes(marketplaceExperimentSource),
          lesson.key === readingPlatformExperiments.key,
        );
      }
    }
  }
});

test("the throughput worksheet enforces service and spending independently", () => {
  const path = new URL(
    "../../../../../apps/web/public" + checkoutCapacityFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(path, "utf8")
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "flow,attempts,settled,fee_per_settlement_thousand_vnd,cost_per_attempt_thousand_vnd,cost_per_settlement_thousand_vnd,opening_payout_queue,payout_capacity",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(base|fast|fast_staffed|economy)(?:,\d+){7}$/);
    const [id, ...cells] = line.split(",");
    const [
      attempts,
      settled,
      fee,
      attemptCost,
      settledCost,
      opening,
      capacity,
    ] = cells.map(Number);
    assert(attempts > 0 && settled <= attempts);
    return {
      id,
      attempts,
      settled,
      fee,
      attemptCost,
      settledCost,
      opening,
      capacity,
    };
  });
  const score = (
    row: (typeof rows)[number],
    extra = row.id === "fast_staffed" ? 160 : 0,
  ) => {
    const {
      attempts,
      settled,
      fee,
      attemptCost,
      settledCost,
      opening,
      capacity,
    } = row;
    const rate = (settled * 100) / attempts;
    const money =
      settled * (fee - settledCost) - attempts * attemptCost - extra;
    const waiting = opening + settled - Math.min(capacity, opening + settled);
    return [rate, money, waiting, rate >= 75 && money >= 900 && waiting <= 10];
  };
  assert.deepEqual(
    rows.map((r) => score(r)),
    [
      [70, 1032, 9, false],
      [80, 1128, 21, false],
      [80, 968, 4, true],
      [75, 1260, 15, false],
    ],
  );
  assert.deepEqual(score(rows[2]!, 250), [80, 878, 4, false]);
  assert.deepEqual(score({ ...rows[3]!, capacity: 91 }, 120), [
    75,
    1140,
    9,
    true,
  ]);
  for (const body of [
    readingCheckoutCapacity.content,
    readingCheckoutCapacity.contentVi,
  ]) {
    for (const result of ["968", "878", "172"]) assert(body.includes(result));
  }
});

test("per-order rates, unique supply, record keys and waiting stocks answer separate questions", () => {
  const percent = (n: number, d: number) => (100 * n) / d;
  assert.deepEqual(
    [percent(60, 80), percent(32, 40), percent(60, 100), percent(32, 100)],
    [75, 80, 60, 32],
  );
  assert.deepEqual(
    [36 + 28 - 12, 28 - 12, 40 + 32 - 22, 40 + 32 - 20],
    [52, 16, 50, 52],
  );
  const contribution = (n: number, fee: number, attemptCost: number) =>
    n * (fee - 10) - 100 * attemptCost;
  assert.deepEqual(
    [
      contribution(75, 28, 4),
      contribution(80, 33, 9),
      contribution(81, 33, 9),
      contribution(80, 33, 8),
    ],
    [950, 940, 963, 1040],
  );
  assert.deepEqual(
    [percent(42, 60), percent(18, 60), percent(42 + 18, 120)],
    [70, 30, 50],
  );
  const simulate = (cap: number) => {
    let waiting = 18;
    return [10, 16, 20].map((incoming) => {
      waiting += incoming;
      waiting -= Math.min(waiting, cap);
      return waiting;
    });
  };
  assert.deepEqual(simulate(12), [16, 20, 28]);
  assert.deepEqual(simulate(16), [12, 12, 16]);
  const raw = [
    ["O31", "A51", 0],
    ["O31", "A52", 460],
    ["O31", "A52", 460],
    ["O32", "A53", 820],
    ["O33", "A54", 0],
  ] as const;
  const attempts = [...new Map(raw.map((event) => [event[1], event])).values()];
  const settlements = attempts.filter((event) => event[2] !== 0);
  assert.deepEqual(
    [
      attempts.length,
      new Set(attempts.map((r) => r[0])).size,
      settlements.length,
    ],
    [4, 3, 2],
  );
  assert.equal(
    settlements.reduce((sum, event) => sum + event[2], 0),
    1280,
  );
});
