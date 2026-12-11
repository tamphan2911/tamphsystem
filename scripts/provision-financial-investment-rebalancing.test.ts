import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentRebalancingReview } from "../packages/db/prisma/learning-content/financial-investment/rebalancing-review";
import {
  flowPractice,
  rebalanceWorkshop,
} from "../packages/db/prisma/learning-content/financial-investment/rebalancing-workshops";
import { investmentRebalancing } from "../packages/db/prisma/learning-content/financial-investment/rebalancing";
import {
  financialInvestmentId as id,
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentPolicyId,
  investmentRebalancingId as unit,
  investmentRebalancingReadings as readings,
  investmentReturnsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentRebalancing,
  provisionFinancialInvestmentDraft,
  provisionInvestmentBondCurrency,
  provisionInvestmentDiversification,
  provisionInvestmentFactors,
  provisionInvestmentRebalancing,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

const earlier = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentBondCurrencyId,
];
const groupId = "investment-rebalancing-readings";

test("five bilingual theory lessons precede two workshops with only matching readings and collapsed solutions", () => {
  const module = buildInvestmentRebalancing();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 6);
  assert.deepEqual(
    sessions.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const urls = Object.values(readings).map(([, url]) => url);
  assert.equal(
    courseReadings(id, earlier).groups.some((g) => g.id === groupId),
    false,
  );
  assert.deepEqual(
    courseReadings(id, [...earlier, unit])
      .groups.find((g) => g.id === groupId)
      ?.items.map((x) => x.source),
    urls,
  );
  for (const [i, lesson] of investmentRebalancing.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 5 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((x) => x.kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

// Solve against cash and ending value independently of the closed form used in the lessons.
function reset(equity: number, weight: number, nav = 1000) {
  const fee = 0.0025;
  let low = 0,
    high = equity;
  for (let i = 0; i < 55; i++) {
    const mid = (high + low) / 2;
    const buy = (mid - mid * fee) / (1 + fee);
    if ((equity - mid) / (nav - (mid + buy) * fee) > weight) low = mid;
    else high = mid;
  }
  const sale = high;
  const buy = (sale - sale * fee) / (1 + fee);
  const fees = (sale + buy) * fee;
  return {
    sale,
    buy,
    fees,
    cash: sale - sale * fee - buy - buy * fee,
    ending: nav - fees,
    turnover: ((sale + buy) * 100) / nav,
  };
}

test("workshop numerics reconcile settlement, NAV, caps and buy shortfall", () => {
  function bilingual(text: readonly [string, string], value: string) {
    assert.ok(text[0].includes(value), value);
    assert.ok(
      text[1].includes(
        value.replaceAll(",", "_").replaceAll(".", ",").replaceAll("_", "."),
      ),
      value,
    );
  }
  for (const w of [0.6, 0.55]) {
    const { sale, buy, fees, cash, ending, turnover } = reset(650, w);
    assert.ok(Math.abs(cash) < 1e-10);
    assert.ok(Math.abs((650 - sale) / ending - w) < 1e-12);
    assert.ok(Math.abs(650 - sale + 350 + buy - ending) < 1e-10);
    assert.equal(turnover <= 12, w === 0.6);
    assert.equal(turnover / 2 <= 12, true);
    for (const x of [sale, buy, fees, ending])
      bilingual(rebalanceWorkshop, x.toFixed(6));
    bilingual(rebalanceWorkshop, turnover.toFixed(4) + "%");
  }
  const buy = 100 / 1.0025;
  const ending = 1000 + buy;
  assert.equal(buy + 0.0025 * buy, 100);
  bilingual(flowPractice, buy.toFixed(4));
  bilingual(flowPractice, (65000 / ending).toFixed(2) + "%");
  const minimum = Math.ceil((650 / 0.6 - 1000) * 1.0025 * 1e6);
  assert.equal(minimum, 83541667);
  bilingual(flowPractice, minimum.toLocaleString("en-US"));
  const shortfall =
    ((40200 - 40000) * 4000 + (40500 - 40000) * 1000 + 100000) / 1e6;
  assert.equal(shortfall, 1.4);
  bilingual(flowPractice, shortfall.toFixed(2));
});

test("graded variants rotate, and both cap decisions and signed sale opportunity costs are correct", () => {
  const { blueprint, questions, seconds } = investmentRebalancingReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const outcomes = {
    turnoverPass: 0,
    turnoverFail: 0,
    depositPass: 0,
    depositFail: 0,
    positive: 0,
    negative: 0,
  };
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.promptVi !== q.prompt && q.definitionVi);
    assert.deepEqual(q.definitionVi.correct, q.definition.correct);
    for (const d of [q.definition, q.definitionVi]) {
      for (const list of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    }
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const cap = q.prompt.match(
      /Stocks are (\d+) million VND in a 1,000 million account/,
    );
    const deposit = q.prompt.match(/settled contribution of (\d+) million VND/);
    const execution = q.prompt.match(
      /cutoff mark for unfilled shares is ([\d,]+)/,
    );
    if (cap) {
      const { turnover } = reset(Number(cap[1]), 0.6);
      const pass = turnover <= 12;
      outcomes[pass ? "turnoverPass" : "turnoverFail"]++;
      assert.ok(keys.includes(`Gross two-way traded: ${turnover.toFixed(3)}%`));
      assert.ok(
        keys.includes(
          `The reset ${pass ? "meets" : "exceeds"} the 12% trading cap`,
        ),
      );
    }
    if (deposit) {
      const cash = Number(deposit[1]);
      const pass = cash >= (650 / 0.6 - 1000) * 1.0025;
      outcomes[pass ? "depositPass" : "depositFail"]++;
      assert.ok(
        keys.includes(
          `Settled deposit is ${pass ? "enough" : "too small"} to cure the breach`,
        ),
      );
    }
    if (execution) {
      const mark = Number(execution[1]!.replaceAll(",", ""));
      const opportunity = (40000 - mark) / 1000;
      outcomes[opportunity > 0 ? "positive" : "negative"]++;
      assert.ok(
        keys.includes(`Unfilled cost (million VND): ${opportunity.toFixed(2)}`),
      );
      assert.ok(
        keys.includes(
          `Total cost (million VND): ${(opportunity + 0.9).toFixed(2)}`,
        ),
      );
    }
  }
  assert.deepEqual(outcomes, {
    turnoverPass: 6,
    turnoverFail: 4,
    depositPass: 6,
    depositFail: 4,
    positive: 5,
    negative: 5,
  });
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((sum, q) => sum + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "the sixth unit only appends to an intact private sequence and leaves existing student and instructor records unchanged",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback rebalancing rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentRebalancing(tx), false);
            const user = await tx.user.create({
              data: {
                email: "investment-rebalancing-fixture@example.test",
                passwordHash: "local fixture only",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            for (const step of [
              provisionInvestmentReturns,
              provisionInvestmentDiversification,
              provisionInvestmentFactors,
            ])
              assert.equal(await step(tx), true);
            assert.equal(await provisionInvestmentRebalancing(tx), false);
            assert.equal(await provisionInvestmentBondCurrency(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentRebalancing(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentBondCurrencyId },
              data: { order: 8 },
            });
            assert.equal(await provisionInvestmentRebalancing(tx), false);
            await tx.module.update({
              where: { id: investmentBondCurrencyId },
              data: { order: 5 },
            });
            const lesson = await tx.session.update({
              where: { id: investmentBondCurrencyId + "-introduction" },
              data: { contentVi: "Nội dung cũ đã chỉnh." },
            });
            const previous = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: investmentBondCurrencyId + "-review" },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: previous.sessionId } },
            });
            const question = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi cũ đã chỉnh." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 24 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-07-01T10:00:00Z"),
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: previous.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: question.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentRebalancing(tx), true);
            assert.equal(await provisionInvestmentRebalancing(tx), false);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id },
              include: {
                modules: { orderBy: { order: "asc" }, select: { id: true } },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.deepEqual(
              draft.modules.map((m) => m.id),
              [...earlier, unit],
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: unit + "-review" } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: lesson.id } }),
              lesson,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({ where: { id: q.id } }),
              question,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
