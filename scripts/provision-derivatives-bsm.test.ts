import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeBsm } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm";
import { derivativeBsmReview } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm-review";
import {
  pricingWorkshop,
  repricingPractice,
} from "../packages/db/prisma/learning-content/derivatives-analysis/bsm-workshops";
import {
  derivativeMechanicsId as mechanics,
  derivativeHedgingId as hedge,
  derivativeForwardId as forward,
  derivativeSwapsId as swaps,
  derivativeOptionsId as options,
  derivativeBinomialId as prior,
  derivativeBsmId as unit,
  derivativeBsmReadings as readings,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeBsm,
  provisionDerivativesAnalysisDraft,
  provisionDerivativeHedging,
  provisionDerivativeForward,
  provisionDerivativeSwaps,
  provisionDerivativeOptions,
  provisionDerivativeBinomial,
  provisionDerivativeBsm,
} from "./provision-derivatives-analysis";

const previous = [mechanics, hedge, forward, swaps, options, prior];
test("six foundations precede practice, and every reading and solution stays in its intended session", () => {
  const module = buildDerivativeBsm();
  const rows = module.sessions?.create;
  assert.ok(Array.isArray(rows));
  assert.equal(module.order, 7);
  assert.deepEqual(
    rows.map((s) => s.type),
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
  const urls = Object.values(readings).map(([, url]) => url);
  const group = "derivative-bsm-readings";
  assert.ok(
    !courseReadings(course, previous).groups.some((g) => g.id === group),
  );
  assert.deepEqual(
    courseReadings(course, [...previous, unit])
      .groups.find((g) => g.id === group)
      ?.items.map((i) => i.source),
    urls,
  );
  for (const [i, lesson] of derivativeBsm.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 6 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((b) => b.kind === "answer").length,
        i === 9 ? 8 : i === 7 || i === 8 ? 1 : 0,
      );
    }
  }
});

const phi = (x: number) => Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI);
const norm = (x: number) => {
  const n = 256,
    step = x / n;
  let sum = phi(0) + phi(x);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * phi(i * step);
  return 0.5 + (sum * step) / 3;
};
const bsm = (s: number, sigma: number, t: number) => {
  const d1 =
    (Math.log(s / 100) + (0.04 + (sigma * sigma) / 2) * t) /
    (sigma * Math.sqrt(t));
  const d2 = d1 - sigma * Math.sqrt(t),
    df = Math.exp(-0.04 * t);
  return {
    d1,
    d2,
    df,
    c: s * norm(d1) - 100 * df * norm(d2),
    p: 100 * df * norm(-d2) - s * norm(-d1),
    delta: norm(d1),
    gamma: phi(d1) / (s * sigma * Math.sqrt(t)),
    vega: s * phi(d1) * Math.sqrt(t),
    theta: (-s * phi(d1) * sigma) / (2 * Math.sqrt(t)) - 4 * df * norm(d2),
  };
};
test("independent normal integration reproduces both prices, IV brackets, quote-side bounds and shock residuals", () => {
  const base = bsm(100, 0.2, 0.5),
    a = bsm(102, 0.21, 0.5 - 5 / 365),
    b = bsm(112, 0.3, 0.5 - 15 / 365);
  const [aEstimate, bEstimate] = [
    [2, 0.01, 5],
    [12, 0.1, 15],
  ].map(
    ([spot, vol, days]) =>
      base.delta * spot! +
      (base.gamma * spot! ** 2) / 2 +
      base.vega * vol! +
      (base.theta * days!) / 365,
  );
  const changeA = a.c - base.c,
    changeB = b.c - base.c;
  assert.ok(Math.abs(base.c - base.p - (100 - 100 * base.df)) < 1e-9);
  assert.ok(100 - 100 * base.df > 1.7);
  assert.ok(bsm(100, 0.2497, 0.5).c < 8 && bsm(100, 0.2498, 0.5).c > 8);
  assert.ok(bsm(100, 0.2504, 0.5).c < 8.02 && bsm(100, 0.2505, 0.5).c > 8.02);
  assert.ok(Math.abs(changeB - bEstimate!) > Math.abs(changeA - aEstimate!));
  assert.deepEqual(
    [Math.round(200 * base.delta), Math.round(200 * b.delta)],
    [117, 155],
  );
  for (const lang of [0, 1] as const) {
    const f = (x: number, d: number) =>
      new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      })
        .format(x)
        .replace("-", "−");
    for (const [x, d] of [
      [base.d1, 8],
      [base.d2, 8],
      [base.df, 8],
      [base.c, 6],
      [base.p, 6],
      [100 - 100 * base.df, 6],
    ])
      assert.ok(pricingWorkshop[lang].includes(f(x!, d!)), String(x));
    for (const vol of [0.2, 0.2497, 0.2498, 0.25, 0.2504, 0.2505, 0.3])
      assert.ok(pricingWorkshop[lang].includes(f(bsm(100, vol, 0.5).c, 6)));
    for (const x of [
      a.c,
      b.c,
      changeA,
      changeB,
      aEstimate!,
      bEstimate!,
      changeA - aEstimate!,
      changeB - bEstimate!,
    ])
      assert.ok(repricingPractice[lang].includes(f(x, 4)), String(x));
    for (const x of [base.delta, base.gamma, base.vega, base.theta])
      assert.ok(repricingPractice[lang].includes(f(x, 8)));
  }
});

test("100 questions rotate, and all 50 computational answers are derived again from displayed inputs", () => {
  const { questions, blueprint, seconds } = derivativeBsmReview();
  assert.equal(questions.length, 100);
  assert.equal(seconds, 1920);
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (x) => x);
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
  let checked = 0;
  const round = (x: number) => Number(x.toFixed(4));
  for (const q of questions) {
    assert.ok(q.promptVi && q.prompt !== q.promptVi);
    const en = q.definition,
      vi = q.definitionVi;
    assert.ok(vi);
    if (!("options" in en) || !("options" in vi)) continue;
    assert.equal(new Set(en.options).size, 4, q.prompt);
    assert.equal(new Set(vi.options).size, 4, q.promptVi);
    assert.deepEqual(en.correct, vi.correct);
    const target = en.correct.map((i) => en.options[i]!.split(": ").at(-1)!);
    const translated = vi.correct.map((i) =>
      vi.options[i]!.split(": ").at(-1)!,
    );
    const check = (...expected: number[]) => {
      checked++;
      const order = (a: number, b: number) => a - b;
      assert.deepEqual(
        target.map(Number).sort(order),
        expected.map(round).sort(order),
        q.prompt,
      );
      assert.deepEqual(
        translated.map((s) => Number(s.replace(",", "."))).sort(order),
        target.map(Number).sort(order),
        q.promptVi,
      );
    };
    if (q.prompt.startsWith("Only volatility moves")) {
      const [, a, b, vega] = q.prompt
        .match(/from (\d+)% to (\d+)%.*volatility is (\d+)/)!
        .map(Number);
      check((vega! * (b! - a!)) / 100);
    }
    if (q.prompt.startsWith("Formula drill")) {
      const [, s, k, d, n1, n2] = q.prompt
        .match(
          /S=(\d+), K=(\d+), discount factor ([\d.]+), N\(d1\)=([\d.]+), N\(d2\)=(\d+\.\d+)/,
        )!
        .map(Number);
      const call = s! * n1! - k! * d! * n2!;
      const put = k! * d! * (1 - n2!) - s! * (1 - n1!);
      assert.ok(call > s! - k! * d! && put > 0);
      check(call, put);
    }
    if (q.prompt.startsWith("A desk writes")) {
      const [, c, m, d1, d2] = q.prompt
        .match(
          /writes (\d+) contracts of (\d+) shares.*delta of ([\d.]+) initially and ([\d.]+) after/,
        )!
        .map(Number);
      const n = c! * m!;
      check(n * d1!, n * d2! - n * d1!);
    }
    if (q.prompt.startsWith("Shock ledger")) {
      const [, d, g, v, t, s, vol, days, full] = q.prompt
        .match(
          /delta ([\d.]+), gamma ([\d.]+), raw vega (\d+), annual calendar theta (-[\d.]+)\. Spot rises (\d+), volatility rises (\d+) percentage points, (\d+) Actual\/365 days pass\. Full change (\d+\.\d+)/,
        )!
        .map(Number);
      const estimate =
        s! * (d! + (g! * s!) / 2) + (v! * vol!) / 100 + (t! * days!) / 365;
      check(estimate, full! - estimate);
    }
    if (q.prompt.startsWith("IV bracket check")) {
      const [, a, b, c, d, e, f, g, h, bid, ask] = q.prompt
        .match(
          /trials (\d+), (\d+), (\d+), (\d+)% give increasing model call prices ([\d.]+), ([\d.]+), ([\d.]+), (\d+\.\d+)\. Bid ([\d.]+), ask (\d+\.\d+)/,
        )!
        .map(Number);
      const vol = [a, b, c, d],
        prices = [e!, f!, g!, h!];
      const interval = (x: number) => {
        const hi = prices.findIndex((p) => p > x);
        return vol[hi - 1] + "–" + vol[hi] + "%";
      };
      checked++;
      assert.deepEqual(
        target.sort(),
        [interval(bid!), interval(ask!)].sort(),
        q.prompt,
      );
      assert.deepEqual(translated.sort(), target, q.promptVi);
    }
  }
  assert.equal(checked, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "only appends to the intact private six-unit draft; edits, dated progress and attempts are unchanged",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback BSM rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeBsm(tx), false);
            const u = await tx.user.create({
              data: {
                email: "bsm-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            await provisionDerivativesAnalysisDraft(tx, u.id);
            for (const fn of [
              provisionDerivativeHedging,
              provisionDerivativeForward,
              provisionDerivativeSwaps,
              provisionDerivativeOptions,
            ])
              assert.ok(await fn(tx));
            assert.equal(await provisionDerivativeBsm(tx), false);
            assert.ok(await provisionDerivativeBinomial(tx));
            await tx.module.update({
              where: { id: prior },
              data: { order: 7 },
            });
            assert.equal(await provisionDerivativeBsm(tx), false);
            await tx.module.update({
              where: { id: prior },
              data: { order: 6 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeBsm(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            const lesson = await tx.session.update({
              where: { id: prior + "-introduction" },
              data: { contentVi: "Ghi chú mới của giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: course,
                userId: u.id,
                enrolledAt: new Date("2025-03-01T10:00:00Z"),
                progressPercentage: 65,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { sessionId: lesson.id, userId: u.id, readingSeconds: 93 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId: lesson.id,
                userId: u.id,
                courseId: course,
                completedAt: new Date("2025-03-04T11:00:00Z"),
              },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: prior + "-review" },
            });
            const item = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: exercise.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: item.id },
              data: { promptVi: "Đề đã sửa." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: u.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.ok(await provisionDerivativeBsm(tx));
            assert.equal(await provisionDerivativeBsm(tx), false);
            const row = await tx.course.findUniqueOrThrow({
              where: { id: course },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: { _count: { select: { sessions: true } } },
                },
              },
            });
            assert.equal(row.isPublished, false);
            assert.deepEqual(
              row.modules.map((m) => [m.id, m.order, m._count.sessions]),
              [
                [mechanics, 1, 10],
                [hedge, 2, 10],
                [forward, 3, 10],
                [swaps, 4, 11],
                [options, 5, 11],
                [prior, 6, 11],
                [unit, 7, 11],
              ],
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
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: u.id, sessionId: lesson.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: edited.id },
              }),
              edited,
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
