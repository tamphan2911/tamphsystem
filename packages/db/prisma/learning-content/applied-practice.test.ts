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
  reviseAppliedQuestion,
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
        assert(question.prompt.includes("```python"));
        assert(question.promptVi.includes("```python"));
        assert.deepEqual(
          question.definition.options,
          question.definitionVi.options,
        );
        if (question.definition.pairs) {
          assert.equal(
            new Set(question.definition.pairs.map(({ right }) => right)).size,
            3,
          );
          assert(
            question.definition.pairs.every(({ left }) =>
              unit.vars.every((name) => left.includes(`${name} = `)),
            ),
          );
          assert.deepEqual(
            question.definition.pairs,
            question.definitionVi.pairs,
          );
        }
        if (question.kind === "SHORT_ANSWER") {
          assert.match(question.prompt, /Give the result, not a script\./);
          assert(!question.prompt.startsWith(unit.labGoal[0]));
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

test("updates generated matching scenarios without changing keys or custom prompts", () => {
  const unit = financePractice[0]!;
  const code = unit.stages[2].code;
  const definition = { pairs: [{ left: "100, 20, 4", right: "113" }] };
  const row = {
    kind: "MATCHING" as const,
    prompt: `Match each input tuple (opening, deposit, debit) with its output. Reset the variables for each case.\n\n${code}`,
    promptVi: `Ghép mỗi bộ đầu vào (opening, deposit, debit) với kết quả. Đặt lại các biến ở mỗi trường hợp.\n\n${code}`,
    definition,
    definitionVi: definition,
  };
  const updated = reviseAppliedQuestion(unit, row);
  assert.deepEqual(updated?.definition.pairs, [
    { left: "opening = 100; deposit = 20; debit = 4", right: "113" },
  ]);
  assert.equal(
    reviseAppliedQuestion(unit, {
      ...row,
      prompt: "A custom matching scenario",
    }),
    null,
  );
});
