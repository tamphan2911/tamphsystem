import assert from "node:assert/strict";
import { test } from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  isProgressive,
  publicQuestions,
  QUESTION_ROTATION,
  scoreAttempt,
  type Answers,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { canvasReview } from "./canvas-review";
import { competitionReview } from "./competition-review";
import { discoveryReview } from "./discovery-review";
import { fintechDraft } from "./draft";
import { economicsReview } from "./economics-review";
import { ecosystemReview } from "./ecosystem-review";
import { fundingReview } from "./funding-review";
import {
  midtermCases,
  midtermEasy,
  midtermHard,
  midtermHardTransfer,
} from "./midterm-cases";
import {
  fintechMidterm,
  fintechSequence,
  validateFintechMidtermPlacement,
} from "./midterm";
import { fintechCourseId } from "./model";
import { riskReview } from "./risk-review";
import { underwritingReview } from "./underwriting-review";

test("midterm placement and blueprint cover the taught six sections only", () => {
  const exam = fintechMidterm();
  const taught = fintechSequence.slice(0, 6).map(({ id }) => id);
  assert.deepEqual(exam.scope, taught);
  assert.deepEqual(
    [...new Set(exam.blueprint.map(({ poolKey }) => poolKey))],
    taught,
  );
  assert.equal(exam.seconds, 48 * 60);
  assert.equal(exam.questions.length, 180);
  assert.equal(new Set(exam.questions.map(({ id }) => id)).size, 180);
  assert.ok(isProgressive(exam.blueprint));
  assert.ok(hasRotationCapacity(exam.blueprint, exam.questions));
});

test("release placement accepts the full 70 percent sequence and rejects an earlier boundary", () => {
  const plan = [17, 17, 17, 18, 18, 18, 22, 23];
  const completed = (counts: number[]) =>
    fintechSequence.map(({ id, sessions }, i) => ({
      id,
      sessions: Array.from({ length: counts[i]! }, () => sessions[0]!),
    }));
  const ready = validateFintechMidtermPlacement(completed(plan));
  assert.equal(ready.midtermModuleId, `${fintechCourseId}-funding`);
  assert.equal(ready.midtermPercent, 70);
  assert.deepEqual(ready.midtermScope, fintechMidterm().scope);
  const unfinished = completed([17, 17, 8, 9, 9, 12, 8, 11]);
  assert.equal(
    assessmentPlacement(unfinished)?.midtermModuleId,
    `${fintechCourseId}-economics`,
  );
  assert.throws(
    () => validateFintechMidtermPlacement(unfinished),
    /no longer match the taught sections/,
  );
});

test("the repair-pilot bank does not reuse lesson checks or section-review questions", () => {
  const exam = fintechMidterm();
  const reviews = [
    ecosystemReview,
    competitionReview,
    discoveryReview,
    canvasReview,
    economicsReview,
    fundingReview,
    underwritingReview,
    riskReview,
  ].flatMap(({ questions }) => questions);
  const ex = fintechDraft.flatMap(({ lessons }) =>
    lessons.map(({ completionCheck }) => completionCheck),
  );
  const existing = new Set(
    [...reviews, ...ex].flatMap((q) => [q?.prompt, q?.promptVi]),
  );
  for (const q of exam.questions) {
    assert.ok(q.promptVi && q.definitionVi);
    assert.ok(!existing.has(q.prompt) && !existing.has(q.promptVi));
    if (q.kind === "MATCHING") {
      assert.match(q.prompt, /^Repair-service payment pilot:/);
      assert.match(q.promptVi, /^Đợt thử thanh toán cho dịch vụ sửa chữa:/);
      for (const { pairs } of [q.definition, q.definitionVi]) {
        assert.equal(new Set(pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(pairs?.map(({ right }) => right)).size, 3);
      }
    } else {
      assert.match(q.prompt, /^Repair pilot M\d+:/);
      assert.match(q.promptVi, /^Đợt thử dịch vụ sửa chữa M\d+:/);
      assert.deepEqual(q.definition.correct, q.definitionVi.correct);
      assert.equal(
        q.definition.correct?.length,
        q.kind === "SINGLE_CHOICE" ? 1 : 2,
      );
      for (const { options } of [q.definition, q.definitionVi])
        assert.equal(new Set(options).size, 4);
    }
  }
});

test("ten non-repeating 18-question midterm forms score consistently without exposing keys", () => {
  const { blueprint, questions } = fintechMidterm();
  const history = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const draw = drawQuestions(blueprint, questions, history, (values) =>
      i % 2 ? [...values].reverse() : values,
    );
    assert.equal(draw.length, 18);
    assert.equal(
      draw.reduce((total, q) => total + q.points, 0),
      36,
    );
    const answers: Answers = {};
    for (const q of draw) {
      assert.ok(!history.has(q.id) && q.vi?.prompt);
      history.add(q.id);
      answers[q.id] =
        q.kind === "MATCHING"
          ? Object.fromEntries(
              q.matchIds.map((id, index) => [String(index), id]),
            )
          : q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
      if (q.kind === "MATCHING")
        assert.deepEqual(
          q.right.map(({ id }) => id),
          q.vi.right.map(({ id }) => id),
        );
    }
    assert.equal(scoreAttempt(draw, answers), 10);
    assert.equal(scoreAttempt(draw, {}), 0);
    for (const publicQuestion of publicQuestions(draw)) {
      assert.ok(
        !("definition" in publicQuestion) && !("matchIds" in publicQuestion),
      );
      assert.ok(
        publicQuestion.vi &&
          !("definition" in publicQuestion.vi) &&
          !("matchIds" in publicQuestion.vi),
      );
    }
  }
  assert.equal(history.size, questions.length);
});

test("scenario answers preserve event denominators, currency units and inclusive thresholds", () => {
  const scenarios = new Set<string>();
  for (const row of midtermCases) {
    assert.ok(
      row.contact > row.demo &&
        row.demo > row.matched &&
        row.matched > row.paid,
    );
    assert.equal(
      midtermEasy.ecosystem(row).correct[0]?.[0],
      `${row.matched} verified payouts.`,
    );
    assert.equal(
      midtermEasy.competition(row).correct[0]?.[0],
      `${row.receipts - row.fixed} million VND.`,
    );
    assert.equal(
      midtermEasy.discovery(row).correct[0]?.[0],
      `${row.matched}/${row.demo}.`,
    );
    assert.equal(
      midtermEasy.economics(row).correct[0]?.[1],
      `${row.price - row.variable} nghìn đồng.`,
    );
    assert.equal(
      midtermEasy.funding(row).correct[0]?.[0],
      `${row.early} million VND.`,
    );
    const rate = row.matched / row.demo;
    const answer = midtermEasy.canvas(row).correct[0]?.[0];
    assert.match(answer ?? "", rate >= 0.6 ? /^It passes:/ : /^It fails:/);
    scenarios.add(rate > 0.6 ? "above" : rate === 0.6 ? "equal" : "below");
    const finance = midtermHard.economics(row).correct;
    assert.equal(
      finance[0]?.[0],
      `Closing cash: ${row.early + row.repaid - row.fixed} million VND.`,
    );
    assert.equal(
      finance[1]?.[0],
      `Receivables to collect: ${row.receipts - row.repaid} million VND.`,
    );
    assert.ok(row.early > row.repaid);
    assert.equal(
      midtermHardTransfer.competition(row).correct[0]?.[0],
      `The current monthly bill is ${Math.max(row.early, row.repaid)} million VND.`,
    );
    assert.equal(
      midtermHardTransfer.ecosystem(row).correct[0]?.[0],
      `Net verified cash is ${row.early - row.fees} million VND.`,
    );
    const contribution = row.price - row.variable;
    const breakeven = midtermHardTransfer.economics(row).correct;
    for (const [i, fixed] of [row.fixed, row.fixed + row.fees].entries()) {
      const count = Number(breakeven[i]?.[0].match(/: (\d+) shops/)?.[1]);
      assert.ok(count * contribution >= fixed * 1000);
      assert.ok((count - 1) * contribution < fixed * 1000);
    }
  }
  assert.deepEqual([...scenarios].sort(), ["above", "below", "equal"]);
});
