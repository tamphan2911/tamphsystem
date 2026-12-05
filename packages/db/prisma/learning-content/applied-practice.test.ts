import assert from "node:assert/strict";
import test from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  QUESTION_ROTATION,
  scoreAttempt,
  type Answers,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  focusedBlueprint,
  moduleBlueprint,
  practiceBank,
  practiceLessons,
} from "./applied-practice";
import { dataSciencePractice } from "./data-science-practice-units";
import { financePractice } from "./finance-practice-units";

for (const unit of [...financePractice, ...dataSciencePractice]) {
  test(`${unit.key}: bilingual examples, labs, and ten unique draws per assessment`, () => {
    const lessons = practiceLessons(unit);
    assert.equal(lessons.length, 3);
    for (const lesson of lessons) {
      assert(lesson.titleVi?.trim() && lesson.contentVi?.trim());
      assert(lesson.content?.includes("##"));
    }
    const tests = lessons[2]!.completionTests;
    assert(Array.isArray(tests) && tests.length === 3);
    for (const scope of ["focus", "review"] as const) {
      const rules = scope === "focus" ? focusedBlueprint : moduleBlueprint;
      assert(isProgressive(rules));
      const pool = practiceBank(unit, scope).map(({ key, ...row }) => ({
        id: key,
        ...row,
      }));
      assert(hasRotationCapacity(rules, pool));
      assert.equal(
        new Set(
          pool.map((row) => JSON.stringify([row.prompt, row.definition.pairs])),
        ).size,
        pool.length,
      );
      for (const question of pool) {
        assert(question.promptVi?.trim() && question.definitionVi);
        assert.deepEqual(
          question.definition.options,
          question.definitionVi.options,
        );
        if (question.definition.pairs) {
          assert.equal(
            new Set(question.definition.pairs.map(({ right }) => right)).size,
            3,
          );
        }
      }
      const history: string[][] = [];
      for (let attempt = 0; attempt < QUESTION_ROTATION + 3; attempt++) {
        const recent = new Set(history.slice(-(QUESTION_ROTATION - 1)).flat());
        const drawn = drawQuestions(rules, pool, recent, (items) => items);
        assert(drawn.every(({ id, vi }) => !recent.has(id) && vi));
        const answers: Answers = Object.fromEntries(
          drawn.map((question) => {
            const d = question.definition;
            const answer =
              (d.correct &&
                (question.kind === "MULTIPLE_CHOICE"
                  ? d.correct.map(String)
                  : String(d.correct[0]))) ||
              d.accepted?.[0] ||
              Object.fromEntries(
                question.matchIds.map((id, index) => [index, id]),
              );
            return [question.id, answer];
          }),
        );
        assert.equal(scoreAttempt(drawn, answers), 10);
        history.push(drawn.map(({ id }) => id));
      }
    }
  });
}
