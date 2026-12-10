import assert from "node:assert/strict";
import { test } from "node:test";
import { readingOutcomesMetrics, volumeSource } from "./outcomes-metrics";
import { readingOutcomesMissing } from "./outcomes-missing";

const ratio = (n: number, d: number, digits = 0) =>
  ((n * 100) / d).toFixed(digits);

test("volume, funded count, funding rate and delivery are not interchangeable", () => {
  const quarters = [
    { launches: 40, funded: 24, volume: 480, delivered: 18 },
    { launches: 60, funded: 30, volume: 750, delivered: 21 },
    { launches: 75, funded: 36, volume: 1080, delivered: 27 },
  ];
  assert.deepEqual(
    quarters.map(({ launches, funded, volume, delivered }) => [
      ratio(funded, launches),
      volume / funded,
      ratio(delivered, funded),
      ratio(delivered, launches),
    ]),
    [
      ["60", 20, "75", "45"],
      ["50", 25, "70", "35"],
      ["48", 30, "75", "36"],
    ],
  );
  const growth = quarters.slice(1).map(({ volume }, i) => {
    const before = quarters[i]!.volume;
    return ratio(volume - before, before, 2);
  });
  assert.deepEqual(growth, ["56.25", "44.00"]);
  assert.equal(ratio(21, 30 - 4, 1), "80.8");
  const { content, contentVi } = readingOutcomesMetrics;
  assert(content.includes("56.25%") && contentVi.includes("56,25%"));
  assert(content.includes("80.8%") && contentVi.includes("80,8%"));
  for (const body of [content, contentVi]) {
    assert(body.includes(volumeSource));
    for (const value of ["44%", "48%", "75%", "36%"])
      assert(body.includes(value));
  }
});

test("missing outcomes stay in the full-cohort denominator and permit ranking reversals", () => {
  const cases = [
    { due: 20, timely: 12, late: 3, unknown: 5 },
    { due: 20, timely: 14, late: 5, unknown: 1 },
    { due: 20, timely: 14, late: 4, unknown: 2 },
    { due: 30, timely: 18, late: 6, unknown: 6 },
  ];
  const outputs = cases.map(({ due, timely, late, unknown }) => {
    assert.equal(timely + late + unknown, due);
    const compatible = Array.from(
      { length: unknown + 1 },
      (_, extraOnTime) => ((timely + extraOnTime) * 100) / due,
    );
    return [
      ratio(timely + late, due),
      ratio(timely, timely + late, 1),
      Math.min(...compatible),
      Math.max(...compatible),
    ] as const;
  });
  assert.deepEqual(outputs, [
    ["75", "80.0", 60, 85],
    ["95", "73.7", 70, 75],
    ["90", "77.8", 70, 80],
    ["80", "75.0", 60, 80],
  ]);
  const [, , lowReferral, highReferral] = outputs[0]!;
  const [, , lowOpen, highOpen] = outputs[1]!;
  assert(lowReferral < highOpen && lowOpen < highReferral);
  for (const body of [
    readingOutcomesMissing.content,
    readingOutcomesMissing.contentVi,
  ]) {
    for (const value of ["60%", "85%", "70%", "75%", "80%"])
      assert(body.includes(value));
    assert(!body.includes(volumeSource));
  }
});
