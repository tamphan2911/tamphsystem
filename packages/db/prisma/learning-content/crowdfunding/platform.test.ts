import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  validRules,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crowdDraft } from "./index";
import { crowdPractice } from "./model";
import { platformCaseSources, readingPlatformCases } from "./platform-cases";
import { crowdPlatform } from "./platform";
import {
  predictionMarketSource,
  readingPlatformMechanisms,
} from "./platform-mechanisms";
import { crowdPlatformReview } from "./platform-review";
import { readingPlatformWorkshop } from "./platform-workshop";

const pilotFile = crowdPractice + "/marketplace-cohorts.csv";

test("the platform draft keeps stable bilingual sessions and restricts the pilot fixture to its workshop", () => {
  const sections = crowdDraft.map(({ key, lessons }) => ({
    key,
    count: lessons.length,
  }));
  assert.deepEqual(sections, [
    { key: "crowd-financing-models", count: 23 },
    { key: "platforms-and-matching", count: 25 },
    { key: "lending-and-investment", count: 26 },
    { key: "governance-and-controls", count: 24 },
    { key: "outcomes-and-network-evidence", count: 24 },
  ]);
  assert(isLessonPracticeFile(pilotFile));
  const ids = new Set<string>();
  const links = (text: string) =>
    [...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const { key, lessons } of crowdDraft) {
    assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
    for (const lesson of lessons) {
      const id = key + ":" + lesson.key;
      assert(!ids.has(id));
      ids.add(id);
      assert(lesson.title && lesson.titleVi);
      assert(
        lesson.content &&
          lesson.contentVi &&
          lesson.content !== lesson.contentVi,
      );
      assert.deepEqual(links(lesson.content), links(lesson.contentVi), id);
      assert.equal(
        links(lesson.content).includes(predictionMarketSource),
        lesson.key === readingPlatformMechanisms.key,
      );
      assert.equal(
        links(lesson.content).includes(pilotFile),
        lesson.key === readingPlatformWorkshop.key,
      );
      for (const source of platformCaseSources) {
        assert.equal(
          links(lesson.content).includes(source),
          lesson.key === readingPlatformCases.key,
        );
      }
    }
  }
  assert.equal(crowdPlatform.lessons.at(-1)?.type, "LESSON_WORKSHOP");
});

test("Foundry's four pilots reproduce each outcome at its own denominator", () => {
  const fixture = new URL(
    "../../../../../apps/web/public" + pilotFile,
    import.meta.url,
  );
  const lines = readFileSync(fixture, "utf8").trimEnd().split(/\r?\n/);
  assert(lines.every((line) => /^[a-z0-9_,]+$/.test(line)));
  const [header, ...data] = lines.map((line) => line.split(","));
  assert.deepEqual(header, [
    "pilot",
    "eligible_projects",
    "matched_projects",
    "eligible_backer_searches",
    "matched_backer_searches",
    "matched_orders",
    "settled_orders",
    "paid_out_orders",
  ]);
  const pct = (n: number, d: number) => ((100 * n) / d).toFixed(2);
  assert.deepEqual(
    data.map(([label, ...cells]) => {
      assert.equal(cells.length, 7);
      const [projects, linked, searches, successful, orders, settled, paid] =
        cells.map(Number);
      assert(
        projects >= linked &&
          searches >= successful &&
          orders >= settled &&
          settled >= paid,
      );
      return [
        label,
        pct(linked, projects),
        pct(successful, searches),
        pct(settled, orders),
        pct(paid, settled),
      ];
    }),
    [
      ["baseline", "60.00", "40.00", "75.00", "83.33"],
      ["more_workshops", "48.00", "48.00", "69.83", "83.95"],
      ["more_backers", "80.00", "32.00", "71.55", "84.34"],
      ["checkout_fix", "60.00", "40.00", "93.75", "72.22"],
    ],
  );
  assert.equal(pct(70, 150), "46.67");
  assert.equal(pct(70, 250), "28.00");
  assert.equal(pct(90, 250), "36.00");
  assert.equal(pct(60 + 50 * (60 / 200), 150), "50.00");
  const fees = [0, 20_000, 60_000].map((backerFee) => {
    const bill = 1_000_000 + backerFee;
    const proceeds = 1_000_000 - (80_000 - backerFee);
    return [bill, proceeds, bill - proceeds];
  });
  assert.deepEqual(fees, [
    [1_000_000, 920_000, 80_000],
    [1_020_000, 940_000, 80_000],
    [1_060_000, 980_000, 80_000],
  ]);
});

test("a compatible allocation and a later payment are not interchangeable events", () => {
  const orders = [
    { id: "K01", match: 1, settle: 2, payout: 4 },
    { id: "K02", match: 1, settle: 5, payout: null },
    { id: "K03", match: 2, settle: 3, payout: 6 },
  ];
  const countsAt = (day: number) =>
    ["match", "settle", "payout"].map(
      (stage) =>
        orders.filter((o) => {
          const time = o[stage as "match" | "settle" | "payout"];
          return time !== null && time <= day;
        }).length,
    );
  assert.deepEqual(countsAt(4), [3, 2, 1]);
  assert.deepEqual(countsAt(5), [3, 3, 1]);
  const accept = { U: ["basic"], V: ["basic", "travel"], W: ["travel"] };
  const allocate = (order: (keyof typeof accept)[], slots: string[]) =>
    order.flatMap((id) => {
      const i = slots.findIndex((slot) => accept[id].includes(slot));
      return i === -1 ? [] : [[id, slots.splice(i, 1)[0]]];
    });
  assert.deepEqual(allocate(["V", "U"], ["basic", "travel"]), [["V", "basic"]]);
  assert.deepEqual(allocate(["U", "V"], ["basic", "travel"]), [
    ["U", "basic"],
    ["V", "travel"],
  ]);
  assert.equal(
    allocate(["U", "W", "V"], ["basic", "basic", "travel"]).length,
    3,
  );
});

test("platform review draws ten disjoint attempts with bilingual public questions and stable grading", () => {
  const bank = crowdPlatformReview();
  assert(validRules(bank.blueprint) && isProgressive(bank.blueprint));
  assert(hasRotationCapacity(bank.blueprint, bank.questions));
  assert.equal(bank.questions.length, 125);
  assert.equal(
    bank.questions.filter((q) => q.kind === "SINGLE_CHOICE").length,
    25,
  );
  assert.equal(bank.seconds, 1920);
  const openingIds = new Set(
    crowdDraft[0].review().questions.map(({ id }) => id),
  );
  const used = new Set<string>();
  for (let attempt = 0; attempt < 10; attempt++) {
    const draw = drawQuestions(bank.blueprint, bank.questions, used, (xs) =>
      attempt % 2 ? [...xs].reverse() : xs,
    );
    assert.equal(draw.length, 10);
    const answers: Answers = {};
    for (const q of draw) {
      assert(!openingIds.has(q.id));
      assert(!used.has(q.id));
      used.add(q.id);
      if (q.kind === "MATCHING") {
        answers[q.id] = Object.fromEntries(
          q.matchIds.map((id, i) => [String(i), id]),
        );
      } else {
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
