import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentPerformanceReview } from "../packages/db/prisma/learning-content/financial-investment/performance-review";
import {
  attributionPractice,
  flowWorkshop,
} from "../packages/db/prisma/learning-content/financial-investment/performance-workshops";
import { investmentPerformance } from "../packages/db/prisma/learning-content/financial-investment/performance";
import {
  financialInvestmentId as id,
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentPerformanceId as unit,
  investmentPerformanceReadings as readings,
  investmentPolicyId,
  investmentRebalancingId,
  investmentReturnsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentPerformance,
  provisionFinancialInvestmentDraft,
  provisionInvestmentBondCurrency,
  provisionInvestmentDiversification,
  provisionInvestmentFactors,
  provisionInvestmentPerformance,
  provisionInvestmentRebalancing,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

const earlier = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentBondCurrencyId,
  investmentRebalancingId,
];
const groupId = "investment-performance-readings";

test("the performance unit keeps definition and method before application in both languages", () => {
  const module = buildInvestmentPerformance();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 7);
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
  for (const [i, lesson] of investmentPerformance.lessons.entries()) {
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

const pct = (value: number, precision = 2) =>
  (100 * value).toFixed(precision) + "%";
const report = (copy: readonly [string, string], text: string) => {
  assert.ok(copy[0].includes(text), text);
  assert.ok(copy[1].includes(text.replace(".", ",")), text);
};

// Reprice the flows to solve numerically instead of duplicating the lesson's quadratic.
function mwr(end: number) {
  let lower = 0.5,
    upper = 1.5;
  const pv = (z: number) => end / z ** 2 - 500 / z - 1000;
  for (let i = 0; i < 60; i++) {
    const z = (lower + upper) / 2;
    if (pv(z) > 0) lower = z;
    else upper = z;
  }
  const growth = (lower + upper) / 2;
  assert.ok(Math.abs(pv(growth)) < 1e-9);
  return { period: growth - 1, whole: growth ** 2 - 1 };
}

test("cash flows, fee reversal and Brinson–Fachler workshops reconcile independently", () => {
  const gross = (1100 / 1000) * (1520 / 1600) - 1;
  const net = (1100 / 1000) * (1512 / 1600) - 1;
  assert.ok(gross > 0.042 && net < 0.042);
  for (const v of [
    pct(gross),
    pct(net),
    pct(mwr(1520).period, 4),
    pct(mwr(1520).whole, 4),
    pct(mwr(1512).whole, 4),
    pct(20 / 1250),
  ])
    report(flowWorkshop, v);
  const p = [0.65, 0.35],
    b = [0.55, 0.45],
    r = [0.1, 0.01],
    rb = [0.08, 0.02];
  const dot = (xs: number[], ys: number[]) =>
    xs.reduce((sum, x, i) => sum + x * ys[i]!, 0);
  const benchmark = dot(b, rb),
    actual = dot(p, r);
  const substituteWeights = dot(p, rb),
    substituteReturns = dot(b, r);
  const allocation = substituteWeights - benchmark,
    selection = substituteReturns - benchmark;
  const interaction = actual - benchmark - allocation - selection;
  assert.ok(
    Math.abs(
      p.reduce((sum, w, i) => sum + (w - b[i]!) * (rb[i]! - benchmark), 0) -
        allocation,
    ) < 1e-12,
  );
  assert.ok(
    Math.abs(
      actual -
        0.002 -
        benchmark -
        (allocation + selection + interaction - 0.002),
    ) < 1e-12,
  );
  for (const v of [
    pct(actual),
    pct(benchmark),
    pct(actual - 0.002),
    "+1.35",
    "+0.60",
    "+0.65",
    "+0.30",
    "−0.45",
  ])
    report(attributionPractice, v);
});

test("all ten forms rotate uniquely and applied keys reproduce both benchmark outcomes", () => {
  const { blueprint, questions, seconds } = investmentPerformanceReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const totals = {
    mwr: 0,
    dietz: 0,
    positive: 0,
    negative: 0,
    attribution: 0,
    appraisal: 0,
  };
  const answer = (options: string[], value: string) =>
    assert.ok(options.includes(value), JSON.stringify({ options, value }));
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.prompt !== q.promptVi && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const set of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (set) assert.equal(new Set(set).size, set.length, q.prompt);
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const investor = q.prompt.match(/End value is (\d+) million/);
    const dietz = q.prompt.match(/finishes at (\d+) million/);
    const fee = q.prompt.match(/reports ([\d.]+)% total return/);
    const brinson = q.prompt.match(/Actual stock return is (\d+)%/);
    const sharpe = q.prompt.match(/mean portfolio return ([\d.]+)%/);
    if (investor) {
      totals.mwr++;
      const end = Number(investor[1]);
      answer(keys, `Whole-period MWR: ${pct(mwr(end).whole, 3)}`);
    }
    if (dietz) {
      totals.dietz++;
      const end = Number(dietz[1]);
      answer(keys, `Modified Dietz: ${pct((end - 1500) / 1250)}`);
    }
    if (fee) {
      const active = Math.round(Number(fee[1]) * 100) - 70 - 510;
      totals[active > 0 ? "positive" : "negative"]++;
      answer(keys, `Net active return (points): ${(active / 100).toFixed(2)}`);
    }
    if (brinson) {
      totals.attribution++;
      const stock = Number(brinson[1]);
      const projectAtBenchmarkWeights = 55 * stock + 45;
      const actual = 65 * stock + 35;
      answer(
        keys,
        `Net active return (points): ${((actual - 530 - 20) / 100).toFixed(2)}`,
      );
      answer(
        keys,
        `Pure selection (points): ${((projectAtBenchmarkWeights - 530) / 100).toFixed(2)}`,
      );
    }
    if (sharpe) {
      totals.appraisal++;
      const earned = Number(sharpe[1]);
      answer(keys, `Monthly Sharpe: ${((earned - 0.3) / 3).toFixed(3)}`);
      answer(
        keys,
        `Monthly information ratio: ${((earned - 0.9) / 1.5).toFixed(3)}`,
      );
    }
  }
  assert.deepEqual(totals, {
    mwr: 5,
    dietz: 5,
    positive: 5,
    negative: 5,
    attribution: 10,
    appraisal: 10,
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
  "the seventh unit only appends to the intact private sequence and leaves earlier activity untouched",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback performance rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentPerformance(tx), false);
            const user = await tx.user.create({
              data: {
                email: "investment-performance-rehearsal@example.test",
                passwordHash: "local only",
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
              provisionInvestmentBondCurrency,
            ])
              assert.equal(await step(tx), true);
            assert.equal(await provisionInvestmentPerformance(tx), false);
            assert.equal(await provisionInvestmentRebalancing(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentPerformance(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentRebalancingId },
              data: { order: 10 },
            });
            assert.equal(await provisionInvestmentPerformance(tx), false);
            await tx.module.update({
              where: { id: investmentRebalancingId },
              data: { order: 6 },
            });
            const lesson = await tx.session.update({
              where: { id: investmentRebalancingId + "-introduction" },
              data: { contentVi: "Bài mở đầu đã chỉnh." },
            });
            const prev = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: investmentRebalancingId + "-review" },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: prev.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const e = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 61 },
            });
            const c = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-07-01T10:00:00Z"),
              },
            });
            const a = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: prev.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentPerformance(tx), true);
            assert.equal(await provisionInvestmentPerformance(tx), false);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id },
              include: {
                modules: { orderBy: { order: "asc" }, select: { id: true } },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.deepEqual(
              draft.modules.map((x) => x.id),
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
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: e.id } }),
              e,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: c.id } }),
              c,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({ where: { id: a.id } }),
              a,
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
