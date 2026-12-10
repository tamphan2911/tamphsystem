import assert from "node:assert/strict";
import { test } from "node:test";
import { assessmentPlacement } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  scoreAttempt,
  validRules,
  type Answers,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { statisticsCurriculum } from "../packages/db/prisma/learning-content/statistics/curriculum";
import {
  statisticsExam,
  statisticsMidtermScope,
  statisticsScope,
} from "../packages/db/prisma/learning-content/statistics/exams";

const midterm = statisticsExam("MIDTERM");
const final = statisticsExam("FINAL");
const idFor = (key: string) => `statistics-${key}`;

test("exam coverage agrees with actual instructional chapters and course placement", () => {
  const modules = statisticsCurriculum.map(([chapter]) => ({
    id: chapter.section.moduleId,
    sessions: chapter.lessons,
  }));
  assert.deepEqual(
    modules.map(({ id }) => id),
    statisticsScope.map(idFor),
  );
  const placement = assessmentPlacement(modules);
  assert.ok(placement);
  assert.equal(
    placement.midtermModuleId,
    "statistics-inference-for-categorical-data",
  );
  assert.equal(placement.finalModuleId, "statistics-simple-linear-regression");
  assert.deepEqual(placement.midtermScope, statisticsMidtermScope.map(idFor));
  assert.equal(placement.midtermPercent, 74);
  for (const [bank, keys] of [
    [midterm, statisticsMidtermScope],
    [final, statisticsScope],
  ] as const) {
    const pools = keys.map(idFor);
    assert.deepEqual(
      [...new Set(bank.questions.map(({ poolKey }) => poolKey))],
      pools,
    );
    for (const difficulty of ["EASY", "MEDIUM", "HARD"] as const) {
      assert.deepEqual(
        bank.blueprint
          .filter((rule) => rule.difficulty === difficulty)
          .map(({ poolKey }) => poolKey),
        pools,
      );
    }
  }
});

const signature = (question: BankQuestion) =>
  JSON.stringify([question.kind, question.prompt, question.definition]);

test("exam banks do not copy section review or chapter practice questions", () => {
  const reviewSignatures = new Set<string>();
  const practiceQuestions = new Set<string>();
  for (const [chapter, sectionReview] of statisticsCurriculum) {
    for (const q of sectionReview().questions)
      reviewSignatures.add(signature(q));
    for (const [text] of chapter.section.review) {
      for (const language of text) practiceQuestions.add(language);
    }
  }
  const midtermIds = new Set(midterm.questions.map(({ id }) => id));
  const midtermSignatures = new Set(midterm.questions.map(signature));
  for (const question of final.questions) {
    assert.ok(!midtermIds.has(question.id));
    assert.ok(!midtermSignatures.has(signature(question)));
  }
  for (const { questions } of [midterm, final]) {
    for (const question of questions) {
      assert.ok(question.promptVi && question.definitionVi);
      assert.ok(!reviewSignatures.has(signature(question)));
      assert.ok(
        !practiceQuestions.has(question.prompt) &&
          !practiceQuestions.has(question.promptVi),
      );
      for (const definition of [question.definition, question.definitionVi]) {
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
          assert.equal(new Set(definition.options).size, 4);
          assert.deepEqual(
            question.definition.correct,
            question.definitionVi.correct,
          );
        }
      }
    }
  }
});

for (const [name, bank, minutes, count] of [
  ["midterm", midterm, 48, 18],
  ["final", final, 64, 24],
] as const) {
  test(`Statistics ${name} supports ten private, scored, nonrepeating bilingual forms`, () => {
    const { blueprint, questions, seconds } = bank;
    assert.equal(seconds, 60 * minutes);
    assert.ok(validRules(blueprint));
    assert.ok(isProgressive(blueprint));
    assert.ok(hasRotationCapacity(blueprint, questions));
    const seen = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const attempt = drawQuestions(blueprint, questions, seen, (items) =>
        items.reverse(),
      );
      assert.equal(attempt.length, count);
      const answers: Answers = {};
      for (const q of attempt) {
        assert.ok(q.vi?.prompt && !seen.has(q.id));
        seen.add(q.id);
        answers[q.id] =
          q.kind === "MATCHING"
            ? Object.fromEntries(
                q.matchIds.map((id, index) => [String(index), id]),
              )
            : q.kind === "SINGLE_CHOICE"
              ? String(q.definition.correct![0])
              : q.definition.correct!.map(String);
      }
      assert.equal(scoreAttempt(attempt, answers, new Map()), 10);
      assert.equal(scoreAttempt(attempt, {}, new Map()), 0);
      assert.ok(
        publicQuestions(attempt).every(
          (q) => !("definition" in q) && !("matchIds" in q),
        ),
      );
    }
    assert.equal(seen.size, 10 * count);
  });
}
