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
import { readingHeadings } from "../reading-structure";
import { businessEnterprise } from "./enterprise";
import { baPractice } from "./model";
import { businessProfession } from "./profession";
import { professionReview } from "./profession-review";

const download = baPractice + "/receipt-evidence.csv";

test("the draft teaches definitions and method before cases in both languages", () => {
  const modules = [businessProfession, businessEnterprise];
  assert.deepEqual(
    modules.map(({ lessons }) => lessons.length),
    [12, 6],
  );
  for (const { lessons } of modules) {
    assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
    assert.equal(new Set(lessons.map(({ key }) => key)).size, lessons.length);
    for (const lesson of lessons.slice(1)) {
      assert("completionCheck" in lesson && lesson.completionCheck);
      const links = (body: string) =>
        [...body.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]);
      assert.deepEqual(
        links(lesson.content),
        links(lesson.contentVi),
        lesson.key,
      );
      for (const [lang, body] of [lesson.content, lesson.contentVi].entries()) {
        const sections = Object.values(readingHeadings).map((labels) =>
          body.indexOf("## " + labels[lang]!),
        );
        assert.equal(sections[0], 0, lesson.key);
        assert(
          sections.every((pos, i) => !i || pos > sections[i - 1]!),
          lesson.key,
        );
        const reference = body.indexOf("[Source]");
        if (reference >= 0)
          assert(
            sections[1]! < reference && reference < sections[2]!,
            lesson.key,
          );
        assert(body.indexOf("::reading-answer") > sections.at(-1)!, lesson.key);
        assert(body.endsWith("::end-reading-answer"), lesson.key);
        assert.equal(
          links(body).includes(download),
          lesson.key === "audit-receipt-evidence-in-a-worksheet",
        );
      }
    }
  }
});

test("the receipt worksheet reconciles both reported cohorts and the independent counter comparison", () => {
  assert(isLessonPracticeFile(download));
  const rows = readFileSync(
    new URL("../../../../../apps/web/public" + download, import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.equal(
    rows.shift(),
    "claim_id,cohort,channel,eligible,observed_two_workdays,repeat_inquiries,incomplete_forwarded",
  );
  assert(
    rows.every((row) =>
      /^R\d{3},(baseline|pilot),(counter|email),[01],[01],\d+,[01]$/.test(row),
    ),
  );
  const evidence = rows.map((row) => row.split(","));
  assert.equal(new Set(evidence.map(([id]) => id)).size, evidence.length);
  function metrics(cohort: string, channel?: string) {
    const all = evidence.filter(
      (row) => row[1] === cohort && (!channel || row[2] === channel),
    );
    const selected = all.filter((row) => row[3] === "1" && row[4] === "1");
    return [
      all.length,
      selected.length,
      selected.filter((row) => Number(row[5]) > 0).length,
      selected.reduce((total, row) => total + Number(row[5]), 0),
      selected.filter((row) => row[6] === "1").length,
    ];
  }
  assert.deepEqual(metrics("baseline"), [8, 6, 2, 3, 1]);
  assert.deepEqual(metrics("pilot"), [10, 8, 1, 2, 2]);
  assert.deepEqual(metrics("baseline", "counter"), [4, 3, 1, 2, 1]);
  assert.deepEqual(metrics("pilot", "counter"), [5, 4, 1, 2, 2]);
});

test("enterprise examples distinguish active effort, waiting and a mandatory control", () => {
  const elapsed = (minutes: readonly number[]) =>
    minutes.reduce((sum, n) => sum + n, 0);
  assert.equal(elapsed([6, 54, 9]), 69);
  assert.equal(elapsed([6, 9]), 15);
  const options = [
    { minutes: [8, 36, 10], retainsCheck: true },
    { minutes: [4, 36, 13], retainsCheck: true },
    { minutes: [8, 18, 10], retainsCheck: true },
    { minutes: [4, 0, 10], retainsCheck: false },
  ];
  assert.deepEqual(
    options.map(({ minutes }) => elapsed(minutes)),
    [54, 53, 36, 14],
  );
  assert.deepEqual(
    options.map(
      ({ minutes, retainsCheck }) => retainsCheck && elapsed(minutes) <= 40,
    ),
    [false, false, true, false],
  );
  assert.equal(elapsed([8, 24, 10]), 42);
  assert.equal(Math.ceil(0.9 * 80) - 54, 18);
});

test("the Business Analysis section bank rotates ten distinct bilingual draws", () => {
  const { blueprint, questions, seconds } = professionReview();
  assert.equal(questions.length, 100);
  assert.equal(seconds, 32 * 60);
  assert(isProgressive(blueprint));
  assert(hasRotationCapacity(blueprint, questions));
  const history = new Set<string>();
  for (let i = 0; i < 10; i++) {
    const draw = drawQuestions(blueprint, questions, history, (items) =>
      i % 2 ? items.toReversed() : items,
    );
    assert.equal(draw.length, 10);
    const answers: Answers = {};
    for (const question of draw) {
      assert(question.vi && !history.has(question.id), question.id);
      history.add(question.id);
      if (question.kind === "MATCHING") {
        answers[question.id] = Object.fromEntries(
          question.matchIds.map((id, index) => [String(index), id]),
        );
      } else {
        assert.equal(new Set(question.vi.options).size, 4);
        answers[question.id] =
          question.kind === "SINGLE_CHOICE"
            ? String(question.definition.correct![0])
            : question.definition.correct!.map(String);
      }
    }
    assert.equal(scoreAttempt(draw, answers), 10);
    assert(
      publicQuestions(draw).every(
        (q) => !("correct" in q) && !("definition" in q),
      ),
    );
  }
  assert.equal(history.size, 100);
});
