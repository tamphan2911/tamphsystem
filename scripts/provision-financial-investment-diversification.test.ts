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
import { investmentDiversification } from "../packages/db/prisma/learning-content/financial-investment/diversification";
import {
  covarianceWorkshop,
  frontierPractice,
} from "../packages/db/prisma/learning-content/financial-investment/diversification-workshops";
import { investmentDiversificationReview } from "../packages/db/prisma/learning-content/financial-investment/diversification-review";
import {
  financialInvestmentId as id,
  investmentDiversificationId as unitId,
  investmentDiversificationReadings as r,
  investmentPairedReturnsCsv as csv,
  investmentPolicyId,
  investmentReturnsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentDiversification,
  provisionFinancialInvestmentDraft,
  provisionInvestmentDiversification,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

test("five theory lessons precede both workshops and the CSV is linked only from its workbook task", () => {
  const built = buildInvestmentDiversification();
  const lessons = built.sessions?.create;
  assert.ok(Array.isArray(lessons));
  assert.equal(built.order, 3);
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
  const urls = Object.values(r).map(([, url]) => url);
  const assigned = courseReadings(id, [
    investmentPolicyId,
    investmentReturnsId,
    unitId,
  ]).groups.find((g) => g.id === "investment-diversification-readings");
  assert.deepEqual(
    assigned?.items.map((item) => item.source),
    urls,
  );
  assert.equal(
    courseReadings(id, [investmentPolicyId, investmentReturnsId]).groups.length,
    2,
  );
  for (const [i, lesson] of investmentDiversification.lessons.entries()) {
    for (const text of [lesson.content, lesson.contentVi]) {
      const links = [
        ...text.matchAll(/\]\(((?:https:\/\/|\/course-materials\/)[^)]+)\)/g),
      ].map((m) => m[1]);
      assert.deepEqual(
        links,
        i === 6 ? [csv] : urls[i - 1] ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((b) => b.kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

test("the dataset reproduces monthly covariance and the frontier both before and after stress", () => {
  const content = readFileSync(`apps/web/public${csv}`, "utf8")
    .trim()
    .split(/\r?\n/);
  assert.equal(
    content.shift(),
    "month,series_a_return_decimal,series_b_return_decimal",
  );
  const returns = content.map((line) => line.split(","));
  assert.deepEqual(
    returns.map(([month]) => month),
    ["2025-01", "2025-02", "2025-03", "2025-04"],
  );
  const a = returns.map((s) => Number(s[1])),
    b = returns.map((s) => Number(s[2]));
  const mean = (s: number[]) => s.reduce((ac, x) => ac + x, 0) / s.length;
  const cov = (x: number[], y: number[]) =>
    x.reduce((ac, u, i) => ac + (u - mean(x)) * (y[i]! - mean(y)), 0) /
    (x.length - 1);
  assert.equal(mean(a), 0.02);
  assert.equal(mean(b), 0.02);
  assert.equal(cov(a, b).toFixed(8), "-0.00106667");
  assert.equal(
    (cov(a, b) / Math.sqrt(cov(a, a) * cov(b, b))).toFixed(2),
    "-0.80",
  );
  const p = a.map((x, i) => 0.6 * x + 0.4 * b[i]!);
  assert.deepEqual(
    p.map((v) => (100 * v).toFixed(2)),
    ["-0.40", "0.40", "3.60", "4.40"],
  );
  assert.equal(cov(p, p).toFixed(8), "0.00055467");
  const zero = Math.sqrt(0.36 * cov(a, a) + 0.16 * cov(b, b));
  for (const [lang, workshop] of covarianceWorkshop.entries()) {
    const show = (v: number) =>
      (v * 100).toFixed(2).replace(".", lang ? "," : ".") + "%";
    assert.ok(workshop.includes(`**${show(Math.sqrt(cov(p, p)))}**`));
    assert.ok(workshop.includes(`**${show(zero)}**`));
  }
  const variance = (w: number, rho: number) =>
    0.0324 * w * w + 0.01 * (1 - w) ** 2 + 0.036 * rho * w * (1 - w);
  const baseGmv = (0.01 - 0.0018) / 0.0388,
    rawStress = (0.01 - 0.0144) / 0.0136;
  assert.equal((baseGmv * 100).toFixed(2), "21.13");
  assert.equal((rawStress * 100).toFixed(2), "-32.35");
  assert.ok(
    0.05 + 0.05 * baseGmv < 0.07 && variance(baseGmv, 0.1) < variance(0, 0.1),
  );
  const target = (0.07 - 0.05) / (0.1 - 0.05);
  assert.ok(Math.sqrt(variance(target, 0.1)) < 0.11);
  for (let i = 40; i <= 100; i++)
    assert.ok(Math.sqrt(variance(i / 100, 0.8)) > 0.11);
  for (const [lang, workshop] of frontierPractice.entries()) {
    const show = (v: number) =>
      (v * 100).toFixed(2).replace(".", lang ? "," : ".") + "%";
    for (const w of [0, baseGmv, 0.4, 0.5, 1]) {
      const tail = `| ${show(0.05 + 0.05 * w)} | ${show(Math.sqrt(variance(w, 0.1)))} | ${show(Math.sqrt(variance(w, 0.8)))} |`;
      assert.ok(
        workshop.split("\n").some((line) => line.endsWith(tail)),
        tail,
      );
    }
  }
});

test("100 bilingual items rotate, including both feasible and infeasible stressed mandates", () => {
  const { blueprint, questions, seconds } = investmentDiversificationReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const seen = new Set<string>();
  let pass = 0,
    fail = 0;
  for (const q of questions) {
    assert.equal(q.poolKey, unitId);
    assert.ok(q.promptVi && q.promptVi !== q.prompt && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const def of [q.definition, q.definitionVi]) {
      for (const list of [
        def.options,
        def.pairs?.map((p) => p.left),
        def.pairs?.map((p) => p.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    }
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const gm = q.prompt.match(
      /and correlation is (\d+\.\d+)\. Select the unrestricted/,
    );
    if (gm) {
      const c = 0.018 * Number(gm[1]),
        w = (0.01 - c) / (0.0424 - 2 * c);
      assert.ok(keys.includes(`Unrestricted weight: ${(100 * w).toFixed(2)}%`));
      assert.ok(
        keys.includes(
          `Allowed weight: ${(100 * Math.min(1, Math.max(0, w))).toFixed(2)}%`,
        ),
      );
    }
    const hit = q.prompt.match(
      /minimum expected return is (\d+\.\d+)% and volatility cap is (\d+)%/,
    );
    if (hit) {
      const w = (Number(hit[1]) - 5) / 5;
      const v = Math.hypot(0.18 * w + 0.08 * (1 - w), 0.06 * (1 - w));
      assert.ok(
        keys.includes(
          `Lowest target-compatible volatility: ${(100 * v).toFixed(2)}%`,
        ),
      );
      const feasible = v * 100 <= Number(hit[2]);
      if (feasible) pass++;
      else fail++;
      assert.ok(
        keys.some((s) =>
          s.startsWith(feasible ? "A feasible mix exists" : "No feasible mix"),
        ),
      );
    }
  }
  assert.equal(pass + fail, 10);
  assert.ok(pass > 0 && fail > 0);
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((s, q) => s + q.points, 0),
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
  "third unit requires exact ordered private predecessors and preserves saved records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rehearsal rollback");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentDiversification(tx), false);
            const user = await tx.user.create({
              data: {
                email: "investment-diversification-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionInvestmentDiversification(tx), false);
            assert.equal(await provisionInvestmentReturns(tx), true);
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentDiversification(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentReturnsId },
              data: { order: 3 },
            });
            assert.equal(await provisionInvestmentDiversification(tx), false);
            await tx.module.update({
              where: { id: investmentReturnsId },
              data: { order: 2 },
            });
            const lesson = await tx.session.update({
              where: { id: `${investmentReturnsId}-introduction` },
              data: { contentVi: "Bản bài giảng đã chỉnh sửa." },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${investmentReturnsId}-review` },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: exercise.sessionId } },
            });
            const question = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Câu hỏi đã sửa." },
            });
            const enroll = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 31 },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-04-01T08:00:00Z"),
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exercise.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: question.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentDiversification(tx), true);
            assert.equal(await provisionInvestmentDiversification(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
            );
            assert.deepEqual(
              await tx.module.findMany({
                where: { courseId: id },
                orderBy: { order: "asc" },
                select: { id: true, order: true },
              }),
              [investmentPolicyId, investmentReturnsId, unitId].map(
                (id, i) => ({ id, order: i + 1 }),
              ),
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: `${unitId}-review` } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: lesson.id } }),
              lesson,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: question.id },
              }),
              question,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enroll.id } }),
              enroll,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: done.id } }),
              done,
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
        (err) => err === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
