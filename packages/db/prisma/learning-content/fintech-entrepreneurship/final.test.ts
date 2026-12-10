import assert from "node:assert/strict";
import { test } from "node:test";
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
import { finalCases, finalEasy, finalHard } from "./final-cases";
import { fintechFinal } from "./final";
import { fundingReview } from "./funding-review";
import { fintechMidterm, fintechSequence } from "./midterm";
import { fintechCourseId } from "./model";
import { riskReview } from "./risk-review";
import { underwritingReview } from "./underwriting-review";

test("the cumulative final covers all eight sections across three difficulty levels", () => {
  const { id, blueprint, placement, seconds, questions } = fintechFinal();
  const ordered = fintechSequence.map(({ id }) => id);
  assert.equal(id, `${fintechCourseId}-final`);
  assert.equal(placement.finalModuleId, `${fintechCourseId}-risk`);
  assert.equal(seconds, 64 * 60);
  assert.equal(questions.length, 240);
  assert.deepEqual(
    [...new Set(blueprint.map(({ poolKey }) => poolKey))],
    ordered,
  );
  for (const id of ordered) {
    const slots = blueprint.filter(({ poolKey }) => poolKey === id);
    assert.deepEqual(
      slots.map(({ difficulty, count }) => [difficulty, count]),
      [
        ["EASY", 1],
        ["MEDIUM", 1],
        ["HARD", 1],
      ],
    );
    assert.equal(questions.filter(({ poolKey }) => poolKey === id).length, 30);
  }
  for (const suffix of ["underwriting", "risk"]) {
    const hard = blueprint.find(
      (q) =>
        q.poolKey === `${fintechCourseId}-${suffix}` && q.difficulty === "HARD",
    );
    assert.equal(
      hard?.kind,
      suffix === "underwriting" ? "MULTIPLE_CHOICE" : "MATCHING",
    );
  }
  assert.ok(isProgressive(blueprint));
  assert.ok(hasRotationCapacity(blueprint, questions));
});

test("the cooperative final does not reuse question IDs, quick checks, review prompts or midterm material", () => {
  const { questions } = fintechFinal();
  const previous = [
    ecosystemReview,
    competitionReview,
    discoveryReview,
    canvasReview,
    economicsReview,
    fundingReview,
    underwritingReview,
    riskReview,
    fintechMidterm(),
  ].flatMap(({ questions }) => questions);
  const checks = fintechDraft.flatMap(({ lessons }) =>
    lessons.map(({ completionCheck }) => completionCheck),
  );
  const previousPrompts = new Set(
    [...previous, ...checks].flatMap((q) => [q?.prompt, q?.promptVi]),
  );
  const knownIds = new Set(previous.map(({ id }) => id));
  const previousMatchSets = new Set(
    previous
      .filter(({ kind }) => kind === "MATCHING")
      .flatMap(({ definition, definitionVi }) =>
        [definition.pairs, definitionVi?.pairs].map((pairs) =>
          JSON.stringify(pairs),
        ),
      ),
  );
  for (const q of questions) {
    assert.ok(!knownIds.has(q.id));
    knownIds.add(q.id);
    assert.ok(q.promptVi && q.definitionVi);
    assert.ok(
      !previousPrompts.has(q.prompt) && !previousPrompts.has(q.promptVi),
    );
    if (q.kind === "MATCHING") {
      assert.match(q.prompt, /^Cold-storage portfolio and payments:/);
      assert.match(q.promptVi, /^Thanh toán và danh mục tín dụng kho lạnh:/);
      for (const { pairs } of [q.definition, q.definitionVi]) {
        assert.equal(new Set(pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(pairs?.map(({ right }) => right)).size, 3);
        assert.ok(!previousMatchSets.has(JSON.stringify(pairs)));
      }
    } else {
      assert.match(q.prompt, /^Cold-storage cooperative F\d+:/);
      assert.match(q.promptVi, /^Hợp tác xã kho lạnh F\d+:/);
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

test("ten 24-question final forms draw and score in both locales without exposing the key", () => {
  const { blueprint, questions } = fintechFinal();
  const history = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const draw = drawQuestions(blueprint, questions, history, (values) =>
      i % 2 ? [...values].reverse() : values,
    );
    assert.equal(draw.length, 24);
    assert.equal(
      draw.reduce((sum, item) => sum + item.points, 0),
      48,
    );
    const answers: Answers = {};
    for (const q of draw) {
      assert.ok(q.vi?.prompt && q.vi.prompt !== q.prompt && !history.has(q.id));
      history.add(q.id);
      if (q.kind === "MATCHING") {
        assert.deepEqual(
          q.right.map(({ id }) => id),
          q.vi.right.map(({ id }) => id),
        );
        answers[q.id] = Object.fromEntries(
          q.matchIds.map((id, index) => [String(index), id]),
        );
      } else {
        assert.equal(q.vi.options.length, 4);
        answers[q.id] =
          q.kind === "SINGLE_CHOICE"
            ? String(q.definition.correct![0])
            : q.definition.correct!.map(String);
      }
    }
    assert.equal(scoreAttempt(draw, answers), 10);
    assert.equal(scoreAttempt(draw, {}), 0);
    for (const q of publicQuestions(draw)) {
      assert.ok(!("definition" in q) && !("matchIds" in q));
      assert.ok(q.vi && !("definition" in q.vi) && !("matchIds" in q.vi));
    }
  }
  assert.equal(history.size, questions.length);
});

test("the final scenario math handles cash timing, denominator changes and inclusive credit limits", () => {
  const outcomes = new Set<string>();
  for (const [i, row] of finalCases.entries()) {
    assert.ok(
      row.invited > row.started &&
        row.started > row.independent &&
        row.independent > row.prepaid,
    );
    assert.equal(
      finalEasy.discovery(row, i).correct[0]?.[0],
      `${row.independent}/${row.started}.`,
    );
    assert.equal(
      finalEasy.risk(row, i).correct[0]?.[0],
      `${row.prepaid}/${row.independent}.`,
    );
    assert.equal(
      finalEasy.funding(row, i).correct[0]?.[1],
      `${row.laterTranche - row.platformFee} triệu đồng.`,
    );
    const [financeFirst, financeSecond] = finalHard.economics(row, i).correct;
    const [creditFirst, creditSecond] = finalHard.underwriting(row, i).correct;
    if (i < 5) {
      assert.ok(row.expected - row.received > row.platformFee);
      const contribution = row.monthlyPrice - row.unitCost - row.unitSupport;
      assert.equal(
        financeFirst?.[0],
        `Contribution is ${contribution} thousand VND per site.`,
      );
      const n = Number(
        financeSecond?.[0].match(/At least (\d+) paying sites/)?.[1],
      );
      assert.ok(
        n * contribution >= row.fixed * 1000 &&
          (n - 1) * contribution < row.fixed * 1000,
      );
      const ratio = row.cashBeforeDebt / row.scheduledDebt;
      outcomes.add(ratio < 1.2 ? "below" : ratio === 1.2 ? "equal" : "above");
      assert.equal(
        creditFirst?.[0],
        `The capacity ratio uses ${row.cashBeforeDebt}/${row.scheduledDebt}.`,
      );
      assert.match(
        creditSecond?.[0] ?? "",
        ratio >= 1.2 ? /^Forward to independent review/ : /^Do not advance/,
      );
    } else {
      const closing = row.cashBeforeDebt - row.scheduledDebt;
      assert.ok(closing < 12 && closing + row.laterTranche > 12);
      assert.equal(
        financeFirst?.[0],
        `This week's floor is missed by ${12 - closing} million VND.`,
      );
      assert.equal(
        financeSecond?.[0],
        `With no bridge, next week's closing balance is ${closing + row.laterTranche} million VND.`,
      );
      assert.ok(row.linked / row.outstanding < 0.33);
      assert.ok(row.linked / (row.outstanding - row.elsewhereRepayment) > 0.33);
      assert.equal(
        creditFirst?.[0],
        `Current concentration is ${row.linked}/${row.outstanding - row.elsewhereRepayment}.`,
      );
      assert.match(creditSecond?.[0] ?? "", /already exceeds the cap/);
    }
  }
  assert.deepEqual([...outcomes].sort(), ["above", "below", "equal"]);
});
