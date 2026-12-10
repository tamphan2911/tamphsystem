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
import { crowdLending } from "./lending";
import { crowdLendingReview } from "./lending-review";
import { lendingFile, readingLendingWorkshop } from "./lending-workshop";

test("lending fixtures stay with the relevant bilingual workshop", () => {
  assert(isLessonPracticeFile(lendingFile));
  assert.equal(crowdLending.lessons.length, 10);
  assert.equal(crowdLending.lessons.at(-1)?.type, "LESSON_WORKSHOP");
  for (const { lessons } of crowdDraft) {
    for (const lesson of lessons) {
      for (const body of [lesson.content, lesson.contentVi])
        assert.equal(
          body.includes(lendingFile),
          lesson.key === readingLendingWorkshop.key,
        );
    }
  }
});

test("the loan worksheet reconciles full precision expected and stressed cash", () => {
  const csv = readFileSync(
    new URL("../../../../../apps/web/public" + lendingFile, import.meta.url),
    "utf8",
  );
  const lines = csv.trimEnd().split(/\r?\n/);
  assert(lines.every((line) => /^[a-zA-Z0-9_.,]+$/.test(line)));
  const [header, ...rows] = lines.map((line) => line.split(","));
  assert.deepEqual(header, [
    "loan",
    "principal_million_vnd",
    "full_net_million_vnd",
    "default_net_million_vnd",
    "default_percent",
    "customer_group",
  ]);
  const data = rows.map(([id, principal, full, recovery, percent, group]) => ({
    id,
    principal: Number(principal),
    full: Number(full),
    recovery: Number(recovery),
    percent: Number(percent),
    group,
  }));
  assert.equal(new Set(data.map((r) => r.id)).size, 4);
  const expected = (full: number, recovery: number, percent: number) =>
    (full * (100 - percent) + recovery * percent) / 100;
  const total = (values: number[]) => values.reduce((a, b) => a + b, 0);
  const base = total(data.map((r) => expected(r.full, r.recovery, r.percent)));
  assert.equal(base.toFixed(3), "106.656");
  const initial = total(data.map((r) => r.principal));
  assert.equal(initial, 100);
  assert.equal(((base / initial - 1) * 100).toFixed(2), "6.66");
  assert.equal(
    total(data.filter((r) => r.group === "shared").map((r) => r.principal)),
    70,
  );
  const stress = total(
    data.map((r) => (r.group === "shared" ? r.recovery : r.full)),
  );
  assert.equal(stress.toFixed(2), "70.40");
  assert.equal((initial - stress).toFixed(2), "29.60");
  const revised = total(
    data.map((r) =>
      expected(r.full, r.recovery, r.id === "L01" ? 10 : r.percent),
    ),
  );
  assert.equal(revised.toFixed(2), "105.26");
  for (const [body, values] of [
    [readingLendingWorkshop.content, ["106.66", "105.26", "70.40"]],
    [readingLendingWorkshop.contentVi, ["106,66", "105,26", "70,40"]],
  ] as const) {
    for (const value of values) assert(body.includes(value));
    assert(body.includes('=IF(F2="shared",D2,C2)'));
  }
  assert.equal(expected(110, 40, 10), 103);
  assert.equal(expected(110, 55, 8), 105.6);
  assert.deepEqual([97 - 100 + 3, -112 + 110 + 2], [0, 0]);
  assert.equal(((112 / 97 - 1) * 100).toFixed(2), "15.46");
  assert.equal(125 * (20 / 1250), 2);
});

test("equal principal installments reduce total interest but require more cash initially", () => {
  const payments = (principal: number, amortizing: boolean) =>
    [0, 1, 2].map((i) => {
      const principalPaid = amortizing
        ? principal / 3
        : i === 2
          ? principal
          : 0;
      const opening = amortizing ? principal - i * principalPaid : principal;
      return [principalPaid, opening / 100];
    });
  const totals = (timeline: number[][]) =>
    timeline.map(([principal, interest]) => (principal + interest).toFixed(2));
  assert.deepEqual(totals(payments(60, false)), ["0.60", "0.60", "60.60"]);
  assert.deepEqual(totals(payments(60, true)), ["20.60", "20.40", "20.20"]);
  assert.deepEqual(totals(payments(90, true)), ["30.90", "30.60", "30.30"]);
  assert.equal((30.9 - 27).toFixed(2), "3.90");
});

test("the independent lending bank supports ten non-repeating draws in both languages", () => {
  const { blueprint, questions, seconds } = crowdLendingReview();
  assert(validRules(blueprint) && isProgressive(blueprint));
  assert(hasRotationCapacity(blueprint, questions));
  assert.equal(questions.length, 100);
  assert.equal(seconds, 1920);
  const others = new Set(
    crowdDraft
      .slice(0, 2)
      .flatMap(({ review }) => review().questions.map((q) => q.id)),
  );
  const used = new Set<string>();
  for (let attempt = 0; attempt < 10; attempt++) {
    const draw = drawQuestions(blueprint, questions, used, (items) =>
      attempt % 2 ? [...items].reverse() : items,
    );
    const answers: Answers = {};
    assert.equal(draw.length, 10);
    for (const { id, kind, matchIds, definition, vi } of draw) {
      assert(!used.has(id) && !others.has(id) && vi);
      used.add(id);
      answers[id] =
        kind === "MATCHING"
          ? Object.fromEntries(matchIds.map((value, i) => [String(i), value]))
          : kind === "SINGLE_CHOICE"
            ? String(definition.correct![0])
            : definition.correct!.map(String);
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
