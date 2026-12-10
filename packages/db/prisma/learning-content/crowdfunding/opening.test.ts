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
import { campaignCash, campaignExample } from "./campaign-cash";
import { readingLaunchWorkshop } from "./launch-workshop";
import { crowdPractice } from "./model";
import { crowdOpening } from "./opening";
import { crowdOpeningReview } from "./opening-review";
import { readingSettlementLedger, settlementEvents } from "./settlement-ledger";

test("the opening has original bilingual standalone lessons and an isolated workshop attachment", () => {
  const { lessons } = crowdOpening;
  const url = crowdPractice + "/workshop-campaigns.csv";
  assert(isLessonPracticeFile(url));
  assert.equal(lessons.length, 31);
  assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
  assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
  assert.equal(lessons.at(-1)?.type, "LESSON_WORKSHOP");
  for (const lesson of lessons) {
    assert(lesson.content && lesson.contentVi);
    assert.notEqual(lesson.title, lesson.titleVi);
    for (const content of [lesson.content, lesson.contentVi]) {
      assert.equal(
        content.includes(url),
        lesson.key === readingLaunchWorkshop.key,
      );
      if (lesson.type !== "LESSON_INTRODUCTION")
        assert(content.includes("::reading-answer"), lesson.key);
    }
    const links = (text: string) =>
      [...text.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
    assert.deepEqual(links(lesson.content), links(lesson.contentVi));
  }
});

test("the settlement ledger counts transfers once and excludes future refunds", () => {
  const ending = (cutoff: number) => {
    let platform = 0;
    let workshop = 0;
    for (const { day, type, amount } of settlementEvents) {
      if (day > cutoff) continue;
      const value = Math.round(amount * 100);
      if (type === "settlement") platform += value;
      if (type === "fee" || type === "refund" || type === "payout")
        platform -= value;
      if (type === "payout") workshop += value;
    }
    return [platform / 100, workshop / 100];
  };
  assert.deepEqual(ending(0), [0, 0]);
  assert.deepEqual(ending(5), [3.1, 30]);
  assert.deepEqual(ending(6), [2.1, 30]);
  assert(readingSettlementLedger.content.includes("2.1 million"));
  assert(readingSettlementLedger.contentVi.includes("2,1 triệu"));
});

test("the spreadsheet cases reproduce their launch flags, settled cash and stress outcomes", () => {
  const fixture = new URL(
    "../../../../../apps/web/public" +
      crowdPractice +
      "/workshop-campaigns.csv",
    import.meta.url,
  );
  const lines = readFileSync(fixture, "utf8").trimEnd().split(/\r?\n/);
  assert(
    lines.every((line) => /^[a-z0-9_.,]+$/.test(line)),
    "Fixture uses only unquoted ASCII fields",
  );
  const rows = lines.map((line) => line.split(","));
  assert(rows.every((row) => row.length === 8));
  const [header, ...cases] = rows;
  assert.deepEqual(header, [
    "case",
    "batch_size",
    "goal_million_vnd",
    "pledged_million_vnd",
    "failed_million_vnd",
    "fee_percent",
    "unit_cost_million_vnd",
    "fixed_cost_million_vnd",
  ]);
  const result = cases.map(([key, ...values]) => {
    const [rewards, goal, pledged, failed, feePercent, unitCost, fixedCost] =
      values.map(Number);
    const inputs = {
      pledged,
      failed,
      feePercent,
      rewards,
      unitCost,
      fixedCost,
    };
    if (key === "baseline") assert.deepEqual(inputs, campaignExample);
    const launch = pledged >= goal;
    const calculate = (change: number) =>
      launch
        ? campaignCash({ ...inputs, unitCost: unitCost + change })
        : {
            collected: 0,
            fees: 0,
            fulfillment: 0,
            cash: 0,
          };
    const base = calculate(0);
    return [
      key,
      launch,
      base.collected,
      base.fees.toFixed(2),
      base.fulfillment.toFixed(2),
      base.cash.toFixed(2),
      calculate(0.01).cash.toFixed(2),
    ];
  });
  assert.deepEqual(result, [
    ["baseline", true, 114, "5.70", "113.00", "-4.70", "-5.90"],
    ["smaller_batch", true, 105, "5.25", "99.20", "0.55", "-0.35"],
    ["more_interest", true, 152, "7.60", "143.45", "0.95", "-0.60"],
    ["below_target", false, 0, "0.00", "0.00", "0.00", "0.00"],
  ]);
  const balances = (outflows: number[]) =>
    outflows.reduce<number[]>(
      (soFar, value) => [...soFar, soFar.at(-1)! + value],
      [8],
    );
  assert.deepEqual(balances([-20, 100, -78]), [8, -12, 88, 10]);
  assert.deepEqual(balances([100, -20, -78]), [8, 108, 88, 10]);
  assert.deepEqual(balances([-8, 100, -12, -78]), [8, 0, 100, 88, 10]);
});

test("the opening review supports ten fresh bilingual draws without exposing answers", () => {
  const { blueprint, questions, seconds } = crowdOpeningReview();
  assert(validRules(blueprint) && isProgressive(blueprint));
  assert(hasRotationCapacity(blueprint, questions));
  assert.equal(seconds, 1920);
  assert.equal(new Set(questions.map(({ id }) => id)).size, 135);
  for (const q of questions) {
    assert(q.promptVi && q.definitionVi);
    assert(!q.prompt.includes("course-materials"));
    if (q.kind === "MATCHING") {
      for (const d of [q.definition, q.definitionVi]) {
        assert.equal(new Set(d.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(d.pairs?.map(({ right }) => right)).size, 3);
      }
    } else {
      assert.equal(q.definition.options?.length, 4);
      assert.equal(q.definitionVi.options?.length, 4);
      assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    }
  }
  const used = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const draw = drawQuestions(blueprint, questions, used, (items) =>
      i % 2 ? [...items].reverse() : items,
    );
    assert.equal(draw.length, 10);
    const answers: Answers = {};
    for (const q of draw) {
      assert(!used.has(q.id));
      used.add(q.id);
      answers[q.id] =
        q.kind === "MATCHING"
          ? Object.fromEntries(
              q.matchIds.map((id, index) => [String(index), id]),
            )
          : q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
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
