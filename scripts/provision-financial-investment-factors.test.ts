import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentFactors } from "../packages/db/prisma/learning-content/financial-investment/factors";
import { investmentFactorReview } from "../packages/db/prisma/learning-content/financial-investment/factor-review";
import {
  factorBetaWorkshop,
  factorStressPractice,
} from "../packages/db/prisma/learning-content/financial-investment/factor-workshops";
import {
  financialInvestmentId as id,
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
  investmentFactorsId as unit,
  investmentFactorReadings as r,
  investmentFactorReturnsCsv as csv,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentFactors,
  provisionFinancialInvestmentDraft,
  provisionInvestmentDiversification,
  provisionInvestmentFactors,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

const predecessors = [
  investmentPolicyId,
  investmentReturnsId,
  investmentDiversificationId,
];
const average = (x: number[]) => x.reduce((s, n) => s + n, 0) / x.length;
const cov = (x: number[], y: number[]) =>
  x.reduce((s, n, i) => s + (n - average(x)) * (y[i]! - average(y)), 0) /
  (x.length - 1);
const pct = (n: number, digits = 2) => (n * 100).toFixed(digits) + "%";

test("factor theory precedes practice and each companion and CSV appears only where needed", () => {
  const built = buildInvestmentFactors(),
    lessons = built.sessions?.create;
  assert.ok(Array.isArray(lessons));
  assert.equal(built.order, 4);
  assert.deepEqual(
    lessons.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(5).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(lessons.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const urls = Object.values(r).map(([, href]) => href);
  const groups = courseReadings(id, [...predecessors, unit]).groups;
  assert.equal(courseReadings(id, predecessors).groups.length, 3);
  assert.deepEqual(
    groups
      .find((g) => g.id === "investment-factor-readings")
      ?.items.map((x) => x.source),
    urls,
  );
  for (const [i, lesson] of investmentFactors.lessons.entries()) {
    for (const text of [lesson.content, lesson.contentVi]) {
      const links = [
        ...text.matchAll(/\]\(((?:https:\/\/|\/course-materials\/)[^)]+)\)/g),
      ].map((m) => m[1]);
      assert.deepEqual(
        links,
        i === 6 ? [csv] : urls[i - 1] ? [urls[i - 1]] : [],
      );
      const answers = readingBlocks(text).filter((x) => x.kind === "answer");
      assert.equal(answers.length, i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0);
    }
  }
});

test("CSV reproduces the paired regressions and factor shocks reconcile to the active return", () => {
  const source = readFileSync(`apps/web/public${csv}`, "utf8")
    .trim()
    .split(/\r?\n/);
  assert.equal(
    source.shift(),
    "month,cash_total_return_decimal,market_total_return_decimal,benchmark_total_return_decimal,portfolio_total_return_decimal",
  );
  const rows = source.map((line) => line.split(","));
  assert.deepEqual(
    rows.map(([month]) => month),
    ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06"],
  );
  const total = rows.map((row) => row.slice(1).map(Number));
  const m = total.map(([cash, market]) => market! - cash!);
  const y = [2, 3].map((column) => total.map((row) => row[column]! - row[0]!));
  assert.equal(cov(m, m).toFixed(4), "0.0014");
  for (const values of y) {
    const beta = cov(values, m) / cov(m, m);
    assert.equal(cov(values, m).toFixed(5), "0.00112");
    assert.equal(beta.toFixed(2), "0.80");
    assert.equal(pct(average(values) - beta * average(m)), "0.10%");
  }
  const active = total.map((row) => row[3]! - row[2]!);
  assert.ok(Math.abs(average(active)) < 1e-12);
  assert.equal(pct(Math.sqrt(cov(active, active)), 4), "0.4733%");
  assert.match(factorBetaWorkshop[0], /\*\*0\.4733%\*\*/);
  assert.match(factorBetaWorkshop[1], /\*\*0,4733%\*\*/);
  const shock = (w: number[]) => {
    return w.reduce(
      (s, x, i) =>
        s +
        x * (-0.08 * [1.35, 0.85, 0.45][i]! + 0.06 * [0.2, 0.65, -0.15][i]!),
      0,
    );
  };
  const actual = shock([0.4, 0.35, 0.25]),
    policy = shock([0.3, 0.4, 0.3]),
    revised = shock([0.35, 0.35, 0.3]);
  assert.equal(pct(actual), "-5.98%");
  assert.equal(pct(policy), "-5.39%");
  assert.equal(pct(revised, 3), "-5.725%");
  assert.equal(pct(actual - policy), "-0.59%");
  assert.equal(pct(revised - policy, 3), "-0.335%");
  assert.ok(actual - policy < -0.005 && revised - policy >= -0.005);
  assert.match(factorStressPractice[0], /\*\*−0\.335 points\*\*/);
  assert.match(factorStressPractice[1], /\*\*0,335 điểm phần trăm\*\*/);
});

test("the 100-question bank rotates without repetition and grades both stress outcomes", () => {
  const { blueprint, questions, seconds } = investmentFactorReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const seen = new Set<string>();
  let passes = 0,
    failures = 0;
  for (const q of questions) {
    assert.equal(q.poolKey, unit);
    assert.ok(q.promptVi && q.promptVi !== q.prompt && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const list of [
        d.options,
        d.pairs?.map((p) => p.left),
        d.pairs?.map((p) => p.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    const key =
      q.definition.correct?.map((n) => q.definition.options![n]) ?? [];
    const s = q.prompt.match(
      /loadings are ([\d.]+) to market and (-?[\d.]+) to USD/,
    );
    if (s) {
      const effect = -8 * Number(s[1]) + 6 * Number(s[2]);
      assert.ok(
        key.includes(
          `Active shock effect (percentage points): ${effect.toFixed(2)}`,
        ),
      );
      const meets = effect >= -1.5;
      if (meets) passes++;
      else failures++;
      assert.ok(
        key.includes(
          `The specified stress limit is ${meets ? "met" : "breached"}`,
        ),
      );
    }
    const tracking = q.prompt.match(
      /percentage points, are (-?[\d.]+), ([\d.]+), ([\d.]+)\./,
    );
    if (tracking) {
      const vals = tracking.slice(1).map(Number),
        vol = Math.sqrt(cov(vals, vals));
      assert.ok(key.includes(`Monthly tracking error: ${vol.toFixed(2)}%`));
      assert.ok(
        key.includes(
          `Monthly information ratio: ${(average(vals) / vol).toFixed(2)}`,
        ),
      );
    }
  }
  assert.equal(passes + failures, 10);
  assert.ok(passes && failures);
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((s, q) => s + q.points, 0),
      22,
    );
    for (const item of form) {
      assert.ok(item.vi && !seen.has(item.id));
      seen.add(item.id);
    }
  }
  assert.equal(seen.size, 100);
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "Unit 4 appends once to the exact private sequence without replacing saved records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback factor rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentFactors(tx), false);
            const user = await tx.user.create({
              data: {
                email: "financial-investment-factor-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionInvestmentReturns(tx), true);
            assert.equal(await provisionInvestmentFactors(tx), false);
            assert.equal(await provisionInvestmentDiversification(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentFactors(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentDiversificationId },
              data: { order: 4 },
            });
            assert.equal(await provisionInvestmentFactors(tx), false);
            await tx.module.update({
              where: { id: investmentDiversificationId },
              data: { order: 3 },
            });
            const lesson = await tx.session.update({
              where: { id: `${investmentDiversificationId}-introduction` },
              data: { contentVi: "Giảng viên đã sửa bài." },
            });
            const ex = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${investmentDiversificationId}-review` },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: ex.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const e = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 27 },
            });
            const c = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-06-11T10:00:00Z"),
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
            assert.equal(await provisionInvestmentFactors(tx), true);
            assert.equal(await provisionInvestmentFactors(tx), false);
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
              [...predecessors, unit],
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
