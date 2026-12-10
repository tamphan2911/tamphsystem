import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import { crowdOutcomes } from "./outcomes";
import { readingOutcomesMetrics, volumeSource } from "./outcomes-metrics";
import { readingOutcomesMissing } from "./outcomes-missing";
import { policySource, readingOutcomesPolicy } from "./outcomes-policy";
import {
  readingOutcomesPrediction,
  thresholdSource,
} from "./outcomes-prediction";
import { crowdOutcomesReview } from "./outcomes-review";
import {
  readingOutcomesWorkshop,
  reviewCohortsFile,
} from "./outcomes-workshop";

const ratio = (n: number, d: number, digits = 0) =>
  ((n * 100) / d).toFixed(digits);

test("outcomes supports matched bilingual reading and workshop attachments without unrelated links", () => {
  assert(isLessonPracticeFile(reviewCohortsFile));
  const sourceOwners = [
    [reviewCohortsFile, readingOutcomesWorkshop],
    [volumeSource, readingOutcomesMetrics],
    [policySource, readingOutcomesPolicy],
    [thresholdSource, readingOutcomesPrediction],
  ] as const;
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const [link, owner] of sourceOwners) {
        for (const body of [lesson.content, lesson.contentVi])
          assert.equal(body.includes(link), lesson.key === owner.key);
      }
    }
  }
});

test("a precommitted cutoff and capacity produce different eligible and selected counts", () => {
  const fixture = new URL(
    "../../../../../apps/web/public" + reviewCohortsFile,
    import.meta.url,
  );
  const lines = readFileSync(fixture, "utf8").trimEnd().split(/\r?\n/);
  assert.equal(lines.shift(), "loan,cohort,channel,risk_score,late");
  const entries = lines.map((line) => {
    assert.match(
      line,
      /^[VT]\d{2},(validation|test),(referral|open),\d{2},[01]$/,
    );
    const [id, cohort, channel, score, late] = line.split(",");
    return { id, cohort, channel, score: Number(score), late: late === "1" };
  });
  assert.equal(new Set(entries.map((r) => r.id)).size, 24);
  const validation = entries.filter((r) => r.cohort === "validation");
  const future = entries.filter((r) => r.cohort === "test");
  assert.equal(validation.length, 12);
  assert.equal(future.length, 12);
  const eligible = (rows: typeof entries, cutoff: number) =>
    rows.filter((r) => r.score >= cutoff);
  assert.deepEqual(
    [60, 80].map((cutoff) => eligible(validation, cutoff).length),
    [6, 3],
  );
  const chosen = [60, 80].find(
    (cutoff) => eligible(validation, cutoff).length <= 4,
  );
  assert.equal(chosen, 80);
  assert.equal(eligible(future, chosen).length, 5);
  const select = (rows: typeof entries, slots: number) =>
    eligible(rows, chosen)
      .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
      .slice(0, slots);
  const confusion = (rows: typeof entries, selected: typeof entries) => {
    const late = rows.filter((r) => r.late).length;
    const tp = selected.filter((r) => r.late).length;
    return [
      tp,
      selected.length - tp,
      late - tp,
      rows.length - late - selected.length + tp,
    ];
  };
  assert.deepEqual(confusion(validation, select(validation, 4)), [2, 1, 3, 6]);
  const selected = select([...future].reverse(), 4);
  assert.deepEqual(
    selected.map((r) => r.id),
    ["T01", "T02", "T03", "T04"],
  );
  assert.deepEqual(confusion(future, selected), [2, 2, 3, 5]);
  assert.equal(select(future, 5).at(-1)?.id, "T05");
  assert.deepEqual(confusion(future, select(future, 5)), [3, 2, 2, 5]);
  assert.deepEqual(
    ["open", "referral"].map((channel) => {
      const inChannel = (r: (typeof entries)[number]) => r.channel === channel;
      const rows = future.filter(inChannel);
      const picked = selected.filter(inChannel);
      return [rows.length, picked.length, ...confusion(rows, picked)];
    }),
    [
      [6, 2, 1, 1, 1, 3],
      [6, 2, 1, 1, 2, 2],
    ],
  );
});

test("network overlap, observation coverage and difference in changes reproduce the reading cases", () => {
  const union = (a: string[], b: string[]) => new Set([...a, ...b]);
  const shared = (a: string[], b: string[]) => a.filter((s) => b.includes(s));
  const a = ["P", "Q"];
  const b = ["P", "R"];
  const c = ["R", "S"];
  assert.deepEqual([shared(a, b).length, union(a, b).size], [1, 3]);
  assert.deepEqual(
    [shared([...b, "S"], c).length, union([...b, "S"], c).size],
    [2, 3],
  );
  assert.equal(ratio(5, 7, 1), "71.4");
  assert.deepEqual(
    [18, 8].map((known) => ratio(known, 20)),
    ["90", "40"],
  );
  assert.deepEqual([20 - 18 + 2, 20 - 8 + 3], [4, 15]);
  const contrast = (
    before: number,
    after: number,
    comparisonBefore: number,
    comparisonAfter: number,
  ) => after - before - (comparisonAfter - comparisonBefore);
  assert.deepEqual(
    [
      contrast(32, 40, 42, 50),
      contrast(40, 56, 50, 56),
      contrast(35, 52, 45, 53),
    ],
    [0, 10, 9],
  );
});

test("outcomes review rotates ten bilingual attempts and keeps student payloads free of solutions", () => {
  const bank = crowdOutcomesReview();
  assert(
    isProgressive(bank.blueprint) &&
      hasRotationCapacity(bank.blueprint, bank.questions),
  );
  assert.equal(bank.questions.length, 120);
  assert.equal(bank.seconds, 1920);
  const others = new Set(
    crowdDraft
      .filter(({ key }) => key !== crowdOutcomes.key)
      .flatMap(({ review }) => review().questions.map(({ id }) => id)),
  );
  const used = new Set<string>();
  for (let n = 0; n < 10; n++) {
    const draw = drawQuestions(bank.blueprint, bank.questions, used, (items) =>
      n % 2 ? [...items].reverse() : items,
    );
    assert.equal(draw.length, 10);
    const answers: Answers = {};
    for (const q of draw) {
      assert(!used.has(q.id) && !others.has(q.id) && q.vi);
      used.add(q.id);
      if (q.kind === "MATCHING") {
        answers[q.id] = Object.fromEntries(
          q.matchIds.map((id, i) => [String(i), id]),
        );
      } else {
        assert.equal(new Set(q.definition.options).size, 4);
        assert.equal(new Set(q.vi.options).size, 4);
        answers[q.id] =
          q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
      }
    }
    assert.equal(scoreAttempt(draw, answers), 10);
    assert.equal(scoreAttempt(draw, {}), 0);
    assert(
      publicQuestions(draw).every(
        (q) => q.vi && !("definition" in q) && !("correct" in q),
      ),
    );
  }
  assert.equal(used.size, 100);
});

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
