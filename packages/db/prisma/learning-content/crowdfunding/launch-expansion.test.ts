import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  readingLaunchReservationWorkshop,
  reservationFile,
} from "./launch-reservation-workshop";
import {
  readingLaunchTierCapacity,
  rewardChapterSource,
} from "./launch-tier-capacity";

test("new reward reading and worksheet attach only the evidence each actually uses", () => {
  assert(isLessonPracticeFile(reservationFile));
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi]) {
        assert.equal(
          body.includes(reservationFile),
          lesson.key === readingLaunchReservationWorkshop.key,
        );
        assert.equal(
          body.includes(rewardChapterSource),
          lesson.key === readingLaunchTierCapacity.key,
        );
      }
    }
  }
});

test("a cash-positive mix can exceed the number of kits available by the deadline", () => {
  const url = new URL(
    "../../../../../apps/web/public" + reservationFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(url, "utf8").trimEnd().split(/\r?\n/);
  assert.equal(
    header,
    "tier,kits_per_order,price_thousand_vnd,shipping_thousand_vnd,proposed_orders",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(single|pair|triple),\d+,\d+,\d+,\d+$/);
    const [tier, ...input] = line.split(",");
    const [kits, price, shipping, orders] = input.map(Number);
    return { tier, kits, price, shipping, orders };
  });
  assert.deepEqual(
    rows.map((r) => r.tier),
    ["single", "pair", "triple"],
  );
  const perOrder = (r: (typeof rows)[number], productionCost: number) =>
    (r.price * 95) / 100 - r.kits * productionCost - r.shipping;
  assert.deepEqual(
    rows.map((r) => perOrder(r, 290)),
    [135.5, 181, 238],
  );
  const metrics = (counts: number[], cost: number) => [
    rows.reduce((total, r, i) => total + r.kits * counts[i]!, 0),
    rows.reduce(
      (total, r, i) => total + perOrder(r, cost) * counts[i]!,
      -10500,
    ),
  ];
  assert.deepEqual(
    metrics(
      rows.map((r) => r.orders),
      290,
    ),
    [104, 961],
  );
  assert.deepEqual(metrics([50, 16, 6], 290), [100, 599]);
  assert.deepEqual(metrics([50, 16, 6], 300), [100, -401]);
  assert.deepEqual(metrics([50, 18, 4], 290), [98, 485]);
  for (const body of [
    readingLaunchReservationWorkshop.content,
    readingLaunchReservationWorkshop.contentVi,
  ]) {
    for (const value of ["104", "961", "599", "401", "485"])
      assert(body.includes(value));
  }
});

test("reproduce the launch examples for unit capacity, cost recovery and cash timing", () => {
  const capacity = (limit: number, singles: number) =>
    Math.floor((limit - singles) / 2);
  const margin = (singles: number, pairs: number) =>
    122 * singles + 169 * pairs;
  assert.deepEqual(
    [capacity(100, 60), capacity(95, 60), capacity(100, 54)],
    [20, 17, 23],
  );
  assert.deepEqual(
    [margin(60, 20), margin(60, 17), margin(54, 23)],
    [10700, 10193, 10475],
  );
  assert.deepEqual(
    [30 + 24 - 18 - 36, 24 - 18, 36 - 30, 36 - 34],
    [0, 6, 6, 2],
  );
  const replacementLimit = (money: number, cost: number, slots: number) =>
    Math.min(Math.floor(money / cost), slots);
  assert.deepEqual(
    [replacementLimit(450, 42, 10), replacementLimit(320, 45, 8)],
    [10, 7],
  );
  assert.equal(12 * 42 - 450, 54);
  const deliveryCost = (remote: number) => (100 - remote) * 30 + remote * 90;
  assert.deepEqual(
    [20, 35, 25, 30, 31].map(deliveryCost),
    [4200, 5100, 4500, 4800, 4860],
  );
  assert.deepEqual(
    [Math.ceil(9800 / 150), Math.ceil(9500 / 150), Math.ceil(9800 / 159.4)],
    [66, 64, 62],
  );
  assert.equal(9800 - 64 * 150, 200);
  const balances = (cashFlows: number[]) => {
    let running = 0;
    return cashFlows.map((flow) => (running += flow));
  };
  assert.deepEqual(balances([8, -24, 30, -27, 20]), [8, -16, 14, -13, 7]);
  assert.deepEqual(balances([8, -6, 30, -18, -27, 20]), [8, 2, 32, 14, -13, 7]);
  assert.deepEqual(balances([8, -24, 30, 20, -27]), [8, -16, 14, 34, 7]);
});
