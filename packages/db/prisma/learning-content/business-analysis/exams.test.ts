import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  type Answers,
  type BankQuestion,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { businessExamRows, examQuestions } from "./exam-scenarios";
import { businessExam, businessExamPlacement, businessSequence } from "./exams";
import { businessDraft } from "./index";

const signature = ({ kind, prompt, definition }: BankQuestion) =>
  JSON.stringify([kind, prompt, definition]);

test("midterm stops at the selected teaching boundary and final covers every section", () => {
  const midterm = businessExam("MIDTERM");
  const final = businessExam("FINAL");
  const pools = (bank: typeof midterm) => [
    ...new Set(bank.blueprint.map(({ poolKey }) => poolKey)),
  ];
  const courseIds = businessSequence.map(({ id }) => id);
  const through = courseIds.indexOf(businessExamPlacement.midtermModuleId);
  assert(through > 0 && through < courseIds.length - 1);
  assert.deepEqual(pools(midterm), courseIds.slice(0, through + 1));
  assert.deepEqual(pools(final), courseIds);
  assert.equal(businessExamPlacement.finalModuleId, courseIds.at(-1));
  assert(midterm.seconds >= 32 * 60);
  assert(final.seconds > midterm.seconds);
});

test("ten full bilingual draws per exam contain separate material and don't leak answers", () => {
  const reviews = businessDraft.flatMap(({ review }) => review().questions);
  const incompatible = new Set(reviews.map(signature));
  const usedIds = new Set(reviews.map(({ id }) => id));
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const { blueprint, questions } = businessExam(kind);
    const meta =
      kind === "MIDTERM"
        ? [/^Case M\d|^Depot handover:/, /^Ca M\d|^Bàn giao tại kho:/]
        : [
            /^Case F\d|^Night shelter access:/,
            /^Ca F\d|^Tiếp nhận tại nơi lưu trú ban đêm:/,
          ];
    assert(isProgressive(blueprint));
    assert(hasRotationCapacity(blueprint, questions));
    for (const question of questions) {
      assert(!usedIds.has(question.id), question.id);
      usedIds.add(question.id);
      const content = signature(question);
      assert(!incompatible.has(content), content);
      incompatible.add(content);
      assert.match(question.prompt, meta[0]!);
      assert.match(question.promptVi ?? "", meta[1]!);
      for (const definition of [question.definition, question.definitionVi]) {
        assert(definition);
        if (question.kind === "MATCHING") {
          assert.equal(
            new Set(definition.pairs?.map(({ left }) => left)).size,
            3,
          );
          assert.equal(
            new Set(definition.pairs?.map(({ right }) => right)).size,
            3,
          );
        } else {
          assert.equal(new Set(definition.options).size, 4, content);
        }
      }
    }
    const history = new Set<string>();
    const count = blueprint.reduce((sum, rule) => sum + rule.count, 0);
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(blueprint, questions, history, (items) =>
        i % 2 ? items.toReversed() : items,
      );
      assert.equal(draw.length, count);
      const answers: Answers = {};
      for (const question of draw) {
        assert(question.vi && !history.has(question.id));
        history.add(question.id);
        answers[question.id] =
          question.kind === "MATCHING"
            ? Object.fromEntries(
                question.matchIds.map((id, n) => [String(n), id]),
              )
            : question.kind === "SINGLE_CHOICE"
              ? String(question.definition.correct![0])
              : question.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(draw, answers), 10);
      assert.equal(scoreAttempt(draw, {}), 0);
      assert(
        publicQuestions(draw).every(
          (q) => !("definition" in q || "matchIds" in q),
        ),
      );
    }
    assert.equal(history.size, questions.length);
  }
});

test("scenario counts reconcile and calculation choices agree with the given units", () => {
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    for (const row of businessExamRows(kind)) {
      const { checked, n, extra, late } = row;
      const closing = extra + n - checked - late;
      assert(closing >= 0);
      assert.equal(
        examQuestions.enterprise.easy(row).correct[0]![0],
        closing + " requests",
      );
      const incremental = n + extra - checked;
      assert.equal(
        examQuestions.feasibility.easy(row).correct[0]![0],
        incremental + " million VND",
      );
      const effort = n + 2 * checked + 2 * extra;
      assert.equal(
        examQuestions.planning.easy(row).correct[0]![0],
        effort + " person-minutes",
      );
      const prompt = examQuestions.prototyping.hard(row).prompt[0];
      const observed = Number(prompt.match(/(\d+) additional attempts/)?.[1]);
      assert(observed > 0 && checked + observed < n);
    }
  }
});
