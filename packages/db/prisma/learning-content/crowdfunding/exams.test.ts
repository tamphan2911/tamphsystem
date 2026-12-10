import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { crowdExam, crowdExamPlacement, crowdSequence } from "./exams";
import { crowdDraft } from "./index";

test("midterm covers three sections at 63%; final covers all five", () => {
  assert.equal(crowdExamPlacement.midtermPercent, 63);
  assert.deepEqual(
    crowdExamPlacement.midtermScope,
    crowdSequence.slice(0, 3).map((m) => m.id),
  );
  assert.equal(crowdExamPlacement.finalModuleId, crowdSequence.at(-1)?.id);
});

test("midterm and final have distinct complete bilingual draws with all intended sections", () => {
  const used = new Set(
    crowdDraft.flatMap(({ review }) => review().questions.map((q) => q.id)),
  );
  const variants = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const bank = crowdExam(kind);
    assert(
      isProgressive(bank.blueprint) &&
        hasRotationCapacity(bank.blueprint, bank.questions),
    );
    assert.equal(bank.seconds, kind === "MIDTERM" ? 1920 : 2700);
    assert.equal(bank.questions.length, kind === "MIDTERM" ? 105 : 175);
    const previous = crowdExam(kind, { legacy: true }).questions;
    const byId = new Map(bank.questions.map((q) => [q.id, q]));
    for (const q of previous) assert.deepEqual(byId.get(q.id), q);
    const moduleIds =
      kind === "MIDTERM"
        ? crowdExamPlacement.midtermScope
        : crowdSequence.map((m) => m.id);
    const history = new Set<string>();
    for (const q of bank.questions) {
      const signature = JSON.stringify([q.poolKey, q.prompt, q.definition]);
      assert(!variants.has(signature), q.id);
      variants.add(signature);
      assert(!used.has(q.id), q.id);
      used.add(q.id);
      assert(q.promptVi && q.definitionVi);
      if (q.kind !== "MATCHING") {
        assert.equal(new Set(q.definition.options).size, 4);
        assert.equal(new Set(q.definitionVi.options).size, 4);
      }
    }
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(
        bank.blueprint,
        bank.questions,
        history,
        (items) => (i % 2 ? [...items].reverse() : items),
      );
      assert.equal(draw.length, moduleIds.length * 3);
      const answers: Answers = {};
      for (const q of draw) {
        assert(!history.has(q.id) && q.vi);
        history.add(q.id);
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
          (q) => !("definition" in q) && !("correct" in q),
        ),
      );
    }
    assert.equal(history.size, moduleIds.length * 30);
  }
});
