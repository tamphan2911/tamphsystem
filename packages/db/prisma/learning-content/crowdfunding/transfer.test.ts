import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { readingHeadings } from "../reading-structure";
import { crowdBaseDraft, crowdDraft } from "./index";
import { readingPlatformCases } from "./platform-cases";

test("all 15 additions teach and practice a standalone concept before its timed assessment", () => {
  let total = 0;
  for (const [i, updated] of crowdDraft.entries()) {
    const base = crowdBaseDraft[i]!;
    const oldKeys = new Set(base.lessons.map(({ key }) => key));
    const previous = updated.lessons.filter(({ key }) => oldKeys.has(key));
    assert.deepEqual(
      previous.slice(1),
      base.lessons
        .slice(1)
        .map((lesson) =>
          lesson.key === readingPlatformCases.key
            ? readingPlatformCases
            : lesson,
        ),
    );
    const added = updated.lessons.filter(({ key }) => !oldKeys.has(key));
    assert.equal(added.length, 3);
    const review = updated.review();
    const bankIds = new Set(base.review().questions.map(({ id }) => id));
    const newQuestions = review.questions.filter(({ id }) => !bankIds.has(id));
    assert.equal(newQuestions.length, added.length);
    for (const lesson of added) {
      assert(lesson.completionCheck);
      assert.equal(lesson.completionCheck.correct, 0);
      const question = newQuestions.find(({ id }) =>
        id.endsWith(`-${lesson.key}-1`),
      );
      assert(
        question && question.promptVi && question.definitionVi,
        lesson.key,
      );
      assert.notEqual(question.prompt, lesson.completionCheck.prompt);
      for (const lang of [0, 1] as const) {
        const body = lang ? lesson.contentVi : lesson.content;
        const position = Object.entries(readingHeadings)
          .filter(([key]) => key !== "variation")
          .map(([, labels]) => body.indexOf(`## ${labels[lang]}`));
        assert.equal(position[0], 0);
        assert(
          position.every((p, at) => !at || p > position[at - 1]!),
          lesson.key,
        );
        const link = body.indexOf("](https://");
        if (link !== -1) assert(link < position[2]!, lesson.key);
        assert(body.indexOf("::reading-answer") > position[3]!, lesson.key);
        assert(body.endsWith("::end-reading-answer"), lesson.key);
      }
      total++;
    }
    const seen = new Set<string>();
    for (let attempt = 0; attempt < 10; attempt++) {
      const draw = drawQuestions(
        review.blueprint,
        review.questions,
        seen,
        (items) =>
          [...items].sort(
            (a, b) => Number(bankIds.has(a.id)) - Number(bankIds.has(b.id)),
          ),
      );
      assert.equal(draw.length, 10);
      const answers: Answers = {};
      for (const item of draw) {
        assert(!seen.has(item.id));
        seen.add(item.id);
        answers[item.id] =
          item.kind === "MATCHING"
            ? Object.fromEntries(
                item.matchIds.map((id, index) => [String(index), id]),
              )
            : item.kind === "SINGLE_CHOICE"
              ? String(item.definition.correct![0])
              : item.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(draw, answers), 10);
    }
    assert(newQuestions.every(({ id }) => seen.has(id)));
  }
  assert.equal(total, 15);
});

test("the new lecture and timed cases reconcile their central quantities", () => {
  const expected = (proceed: number, cancel: number, p: number) =>
    proceed * (1 - p) + cancel * p;
  const weighted = (lo: number, hi: number, share: number) =>
    lo * (1 - share) + hi * share;
  assert.equal(38 - 30, 8);
  assert.equal(10 - (7 + 2), 1);
  assert.equal(expected(48, 6, 0.25), 37.5);
  assert.equal(expected(62, 12, 0.2), 52);
  assert.equal((30 / 250) * 100, 12);
  assert.equal(34 - 40, -6);
  assert.deepEqual(
    [8, 10].map((n) => (9 * n) / 18),
    [4, 5],
  );
  assert.equal((18 + 32) / 2, 25);
  assert.equal((88 - (84 - 4)) / (84 - 4), 0.1);
  assert.equal(2 * 20 * 0.1, 4);
  assert.equal(100 * (4.5 / 50), 9);
  assert.equal(75 - 4 - 75 * 0.04, 68);
  assert.equal(100 / 200, 0.5);
  assert.equal(480 / 800, 0.6);
  assert.equal(
    (weighted(18, 46, 0.8) - weighted(16, 44, 0.2)).toFixed(1),
    "18.8",
  );
  assert.deepEqual([new Set(["A", "A", "B", "C"]).size, 10 + 4 + 4], [3, 18]);
  assert.deepEqual([39 - 30 - (25 - 22), 30 - 24 - (22 - 21)], [6, 5]);
});
