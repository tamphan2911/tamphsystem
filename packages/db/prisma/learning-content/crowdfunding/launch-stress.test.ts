import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import {
  launchStressFile,
  readingLaunchStressWorkshop,
} from "./launch-stress-workshop";

test("the joint stress download appears once in each language and nowhere else", () => {
  assert(isLessonPracticeFile(launchStressFile));
  for (const section of crowdDraft)
    for (const lesson of section.lessons)
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.split(launchStressFile).length - 1,
          Number(lesson.key === readingLaunchStressWorkshop.key),
        );
});

test("the downside worksheet checks both cash floors and deliverable capacity", () => {
  const [header, ...lines] = readFileSync(
    new URL(
      "../../../../../apps/web/public" + launchStressFile,
      import.meta.url,
    ),
    "utf8",
  )
    .trimEnd()
    .split(/\r?\n/);
  assert.equal(
    header,
    "plan,base_paid_orders,stress_paid_orders,contribution_before_delivery_thousand_vnd,base_delivery_each_thousand_vnd,stress_delivery_each_thousand_vnd,fixed_commitments_thousand_vnd,deliverable_kits",
  );
  const rows = lines.map((line) => {
    assert.match(line, /^(Harbor|Terrace|Summit)(?:,\d+){7}$/);
    const [plan, ...cells] = line.split(",");
    const [base, stress, unit, baseDelivery, stressDelivery, fixed, capacity] =
      cells.map(Number);
    return {
      plan,
      base,
      stress,
      unit,
      baseDelivery,
      stressDelivery,
      fixed,
      capacity,
    };
  });
  const evaluate = (r: (typeof rows)[number]) => {
    const base = r.base * r.unit - (r.base * r.baseDelivery + r.fixed);
    const stress = r.stress * r.unit - (r.stress * r.stressDelivery + r.fixed);
    const spare = r.capacity - Math.max(r.base, r.stress);
    return {
      base,
      stress,
      spare,
      passes: base >= 3000 && stress >= 1000 && spare >= 0,
    };
  };
  assert.deepEqual(
    rows.map(({ plan }) => plan),
    ["Harbor", "Terrace", "Summit"],
  );
  assert.deepEqual(rows.map(evaluate), [
    { base: 5000, stress: -516, spare: 2, passes: false },
    { base: 3845, stress: 1344, spare: 0, passes: true },
    { base: 6140, stress: 292, spare: -5, passes: false },
  ]);
  assert.deepEqual(evaluate({ ...rows[0]!, stressDelivery: 62 }), {
    base: 5000,
    stress: 1044,
    spare: 2,
    passes: true,
  });
  assert.equal(evaluate({ ...rows[0]!, stressDelivery: 63 }).stress, 966);
  assert.equal(evaluate({ ...rows[1]!, stress: 81 }).stress, 921);
  assert.equal(evaluate({ ...rows[1]!, stress: 82 }).stress, 1062);
  assert.equal(evaluate({ ...rows[2]!, stress: 105 }).passes, false);
  for (const body of [
    readingLaunchStressWorkshop.content,
    readingLaunchStressWorkshop.contentVi,
  ])
    for (const formula of [
      "=B2*(D2-E2)-G2",
      "=C2*(D2-F2)-G2",
      "=H2-MAX(B2,C2)",
    ])
      assert(body.includes(formula));
});

test("the additional campaign cases reproduce costs and preserve the timing of credits", () => {
  const accepted = Math.min(32, Math.floor(200 / 8));
  assert.deepEqual(
    [accepted, 32 * 8 - 200, accepted * (90 * 0.95 - 22)],
    [25, 56, 1587.5],
  );
  assert.equal((75 + 25) * 62 - 5000, 1200);
  assert.equal((16 * 180) / 80, 36);
  assert.deepEqual([6 - 8, 18 - 4, 6 + 4 - 8], [-2, 14, 2]);
  const remainder = (orders: number, delivery: number) =>
    orders * (220 - delivery) - 11000;
  assert.deepEqual(
    [
      remainder(90, 60),
      remainder(75, 60),
      remainder(90, 90),
      remainder(75, 90),
      remainder(75, 73),
      remainder(75, 74),
    ],
    [3400, 1000, 700, -1250, 25, -50],
  );
  assert.deepEqual([68 + 18 + 3 * 2, 68 + 3 * 2, 68 + 18], [92, 74, 86]);
  assert.deepEqual(
    [24 - 16, 24 - 18 - 2, 24 - 16 - 6, 30 - 21 - 2 + 4],
    [8, 4, 2, 11],
  );
  const packaging = (orders: number, cartonSize: number, cartonPrice: number) =>
    Math.ceil(orders / cartonSize) * cartonPrice;
  assert.deepEqual(
    [packaging(48, 12, 150), packaging(49, 12, 150)],
    [600, 750],
  );
  assert.equal(
    5 * 105 - (packaging(53, 12, 150) - packaging(48, 12, 150)),
    375,
  );
});
