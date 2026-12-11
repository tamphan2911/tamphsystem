import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentBondCurrencyReview } from "../packages/db/prisma/learning-content/financial-investment/bond-currency-review";
import {
  bondCurveWorkshop,
  currencyHedgePractice,
} from "../packages/db/prisma/learning-content/financial-investment/bond-currency-workshops";
import { investmentBondCurrency } from "../packages/db/prisma/learning-content/financial-investment/bond-currency";
import {
  financialInvestmentId as id,
  investmentBondCurrencyId as unit,
  investmentBondCurrencyReadings as r,
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentBondCurrency,
  provisionFinancialInvestmentDraft,
  provisionInvestmentBondCurrency,
  provisionInvestmentDiversification,
  provisionInvestmentFactors,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

const earlier = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId,
];
const pct = (decimal: number) => (decimal * 100).toFixed(2) + "%";

test("six theory lessons precede the workshops and each reading placement is exact", () => {
  const module = buildInvestmentBondCurrency();
  const rows = module.sessions?.create;
  assert.ok(Array.isArray(rows));
  assert.equal(module.order, 5);
  assert.deepEqual(
    rows.map((x) => x.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(rows.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const urls = Object.values(r).map(([, u]) => u);
  const groups = courseReadings(id, [...earlier, unit]).groups;
  assert.equal(courseReadings(id, earlier).groups.length, 4);
  assert.deepEqual(
    groups
      .find((g) => g.id === "investment-bond-currency-readings")
      ?.items.map((x) => x.source),
    urls,
  );
  const expected = [[], ...urls.map((u) => [u]), [r.currency[1]], [], [], []];
  for (const [i, lesson] of investmentBondCurrency.lessons.entries()) {
    for (const content of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(content.match(/https:\/\/[^)]+/g) ?? [], expected[i]);
      assert.equal(
        readingBlocks(content).filter((x) => x.kind === "answer").length,
        i === 9 ? 7 : i === 7 || i === 8 ? 1 : 0,
      );
    }
  }
});

test("curve and spread losses, translation, forward proceeds and fee threshold reconcile", () => {
  const calc = (durations: number[], spread: number) => {
    const curve = -(durations[0]! * 0.0075 + durations[1]! * 0.0025);
    return [curve, -spread * 0.008, curve - spread * 0.008];
  };
  const actual = calc([2.7, 1.7], 2.4),
    policy = calc([1.2, 3.2], 1.8);
  assert.equal((2000 * (2.7 + 1.7)) / 10000, 0.88);
  assert.equal(pct(-0.005 * (1.2 + 3.2)), "-2.20%");
  assert.deepEqual(actual.map(pct), ["-2.45%", "-1.92%", "-4.37%"]);
  assert.deepEqual(policy.map(pct), ["-1.70%", "-1.44%", "-3.14%"]);
  assert.equal(pct(actual[2]! - policy[2]!), "-1.23%");
  assert.equal((-actual[2]! * 2000).toFixed(2), "87.40");
  assert.match(bondCurveWorkshop[0], /\*\*87\.40 million VND\*\*/);
  assert.match(bondCurveWorkshop[1], /\*\*−1,23 điểm phần trăm\*\*/);
  const usd = 100000,
    start = usd * 25000,
    endUsd = usd + 8000,
    fee = 5e6,
    f = 24900;
  for (const [i, s] of [24000, 26000].entries()) {
    const unhedged = endUsd * s;
    const payoff = usd * (f - s);
    const gross = unhedged + payoff;
    assert.equal(
      (unhedged / start).toFixed(6),
      ((1.08 * s) / 25000).toFixed(6),
    );
    assert.equal(gross, usd * f + (endUsd - usd) * s);
    assert.equal(pct(unhedged / start - 1), ["3.68%", "12.32%"][i]);
    assert.equal(pct(gross / start - 1), ["7.28%", "7.92%"][i]);
    const net = pct((gross - fee) / start - 1);
    assert.equal(net, ["7.08%", "7.72%"][i]);
    assert.ok(currencyHedgePractice[0].includes(net));
    assert.ok(currencyHedgePractice[1].includes(net.replace(".", ",")));
  }
  assert.equal(f - fee / usd, 24850);
  assert.equal(usd * (f - 24850) - fee, 0);
  assert.match(currencyHedgePractice[0], /\*\*24,850 VND per USD\*\*/);
  assert.match(currencyHedgePractice[1], /\*\*hòa vốn sau phí là 24\.850 đồng\/USD\*\*/);
});

test("100 bilingual bank items rotate and both stressed mandates and residual exposure signs are graded", () => {
  const { blueprint, questions, seconds } = investmentBondCurrencyReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const seen = new Set<string>();
  let pass = 0,
    fail = 0,
    over = 0,
    under = 0;
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.promptVi !== q.prompt && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const list of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    const keys =
      q.definition.correct?.map((c) => q.definition.options![c]) ?? [];
    const spread = q.prompt.match(/spreads rise (\d+) bp/);
    if (spread) {
      const effect = (-75 - 0.6 * Number(spread[1])) / 100;
      const good = effect >= -1.1;
      if (good) pass++;
      else fail++;
      assert.ok(
        keys.includes(
          `Active price effect (percentage points): ${effect.toFixed(2)}`,
        ),
      );
      assert.ok(
        keys.includes(
          `The active stress ${good ? "passes" : "breaches"} the limit`,
        ),
      );
    }
    const fx = q.prompt.match(
      /asset return is (-?\d+)% in USD, ending spot is (\d+)/,
    );
    if (fx) {
      const residual = 1000 * Number(fx[1]);
      if (residual < 0) over++;
      else under++;
      const proceeds = 24900 * 100000 + residual * Number(fx[2]) - 5e6;
      assert.ok(
        keys.includes(`Net hedged return: ${pct(proceeds / 2.5e9 - 1)}`),
        q.prompt,
      );
      assert.ok(keys.includes(`Residual exposure in USD: ${residual}`));
    }
  }
  assert.equal(pass + fail, 10);
  assert.ok(pass && fail);
  assert.equal(over + under, 10);
  assert.ok(over && under);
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
  "Unit 5 only appends to the intact private draft and preserves prior learning data",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback bond and currency rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentBondCurrency(tx), false);
            const user = await tx.user.create({
              data: {
                email: "financial-investment-bond-fx-fixture@example.test",
                passwordHash: "fixture",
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
            ])
              assert.equal(await step(tx), true);
            assert.equal(await provisionInvestmentBondCurrency(tx), false);
            assert.equal(await provisionInvestmentFactors(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentBondCurrency(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentFactorsId },
              data: { order: 5 },
            });
            assert.equal(await provisionInvestmentBondCurrency(tx), false);
            await tx.module.update({
              where: { id: investmentFactorsId },
              data: { order: 4 },
            });
            const lesson = await tx.session.update({
              where: { id: `${investmentFactorsId}-introduction` },
              data: { contentVi: "Phần mở đầu do giảng viên sửa." },
            });
            const ex = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${investmentFactorsId}-review` },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: ex.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi do giảng viên sửa." },
            });
            const e = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 33 },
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
                exerciseId: ex.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentBondCurrency(tx), true);
            assert.equal(await provisionInvestmentBondCurrency(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
            );
            assert.deepEqual(
              (
                await tx.module.findMany({
                  where: { courseId: id },
                  orderBy: { order: "asc" },
                  select: { id: true },
                })
              ).map((m) => m.id),
              [...earlier, unit],
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: `${unit}-review` } },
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
