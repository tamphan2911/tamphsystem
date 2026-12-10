import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  procurementCalendarFile,
  readingLaunchProcurementWorkshop,
} from "./launch-procurement-workshop";

test("the new procurement calendar has one bilingual assignment", () => {
  assert(isLessonPracticeFile(procurementCalendarFile));
  for (const { lessons } of crowdDraft)
    for (const lesson of lessons)
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.includes(procurementCalendarFile),
          lesson.key === readingLaunchProcurementWorkshop.key,
        );
});

test("a positive remainder can still fail the deposit or delayed payout", () => {
  const url = new URL(
    "../../../../../apps/web/public" + procurementCalendarFile,
    import.meta.url,
  );
  const [header, ...lines] = readFileSync(url, "utf8").trimEnd().split(/\r?\n/);
  assert.equal(
    header,
    "plan,price_thousand_vnd,paid_orders,minimum_kits,unit_cost_thousand_vnd,shipping_per_order_thousand_vnd,deposit_thousand_vnd,capacity_kits",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(minimum_order|flexible_order)(?:,\d+){7}$/);
    const [id, ...input] = line.split(",");
    const [price, orders, min, unit, shipping, deposit, capacity] =
      input.map(Number);
    return { id, price, orders, min, unit, shipping, deposit, capacity };
  });
  const evaluate = (row: (typeof rows)[number], payoutDay = 8) => {
    const kits = Math.max(row.min, row.orders);
    assert(kits <= row.capacity && row.price * row.orders >= 45000);
    const gross = row.price * row.orders;
    const payout = (95 * gross) / 100;
    const supplier = kits * row.unit;
    const deliveryAndFixed = row.shipping * row.orders + 10000;
    assert(row.deposit <= supplier);
    const changes = [
      [2, -row.deposit],
      [10, row.deposit - supplier],
      [13, -deliveryAndFixed],
      [payoutDay, payout],
    ].sort(([dayA], [dayB]) => dayA - dayB);
    let balance = 7000;
    return {
      kits,
      result: payout - supplier - deliveryAndFixed,
      closes: changes.map(([day, change]) => [day, (balance += change)]),
    };
  };
  const [minimum, flexible] = rows;
  assert.deepEqual(evaluate(minimum!), {
    kits: 100,
    result: 3480,
    closes: [
      [2, -1200],
      [8, 42500],
      [10, 23700],
      [13, 10480],
    ],
  });
  assert.deepEqual(evaluate(flexible!), {
    kits: 88,
    result: 3090,
    closes: [
      [2, 1000],
      [8, 44890],
      [10, 23170],
      [13, 10090],
    ],
  });
  assert.deepEqual(evaluate(flexible!, 12).closes, [
    [2, 1000],
    [10, -20720],
    [12, 23170],
    [13, 10090],
  ]);
  assert.deepEqual(evaluate({ ...minimum!, deposit: 6500 }).closes, [
    [2, 500],
    [8, 44200],
    [10, 23700],
    [13, 10480],
  ]);
});

test("launch comparisons preserve input units, committed costs and distinct funding dates", () => {
  assert.equal(150 * 0.7 * 0.9, 94.5);
  assert.equal((150 * 0.7 * 0.82).toFixed(1), "86.1");
  assert.equal(Math.ceil(45000 / 500), 90);
  assert.deepEqual(
    [85 * 315, 86 * 315, 90 * 270, 84 * 315],
    [26775, 27090, 24300, 26460],
  );
  const payouts = (refund: number) =>
    [45 - refund - 45 * 0.05, (45 - refund) * 0.945 - 0.1].map((x) =>
      x.toFixed(3),
    );
  assert.deepEqual(payouts(5), ["37.750", "37.700"]);
  assert.deepEqual(payouts(8), ["34.750", "34.865"]);
  assert.equal((45 - 2.15 / 0.055).toFixed(2), "5.91");
  assert.deepEqual([28 + Math.min(12, 22 * 0.5), 32 - 28], [39, 4]);
  assert.deepEqual(
    [Math.floor(110 * 0.9), Math.floor(110 * 0.85), Math.ceil(96 / 0.85)],
    [99, 93, 113],
  );
  assert.equal(28 * 470 + 12 * 600 + 10 * 600, 26360);
  assert.equal(30 * 470 + 15 * 600 + 5 * 600, 26100);
  assert.equal(85 * 500 - 90 * 300 - 87 * 40, 12020);
});
