import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeSwaps } from "../packages/db/prisma/learning-content/derivatives-analysis/swaps";
import { derivativeSwapsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/swaps-review";
import {
  currencySwapPractice,
  swapCashWorkshop,
} from "../packages/db/prisma/learning-content/derivatives-analysis/swaps-workshops";
import {
  derivativeForwardId as prior,
  derivativeHedgingId as hedge,
  derivativeMechanicsId as mechanics,
  derivativeSwapsId as unit,
  derivativeSwapsReadings as readings,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeSwaps,
  provisionDerivativeForward,
  provisionDerivativeHedging,
  provisionDerivativesAnalysisDraft,
  provisionDerivativeSwaps,
} from "./provision-derivatives-analysis";

test("theory precedes practice, readings are scoped, and eight self-check solutions are separate", () => {
  const module = buildDerivativeSwaps();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 4);
  assert.deepEqual(
    sessions.map((s) => s.type),
    [
      "LESSON_INTRODUCTION",
      ...Array(6).fill("LESSON_TEXT"),
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const urls = Object.values(readings).map(([, url]) => url);
  const group = "derivative-swaps-readings";
  assert.ok(
    !courseReadings(course, [mechanics, hedge, prior]).groups.some(
      (g) => g.id === group,
    ),
  );
  const sources = courseReadings(course, [mechanics, hedge, prior, unit])
    .groups.find((g) => g.id === group)
    ?.items.map((item) => item.source);
  assert.deepEqual(sources, urls);
  for (const [i, lesson] of derivativeSwaps.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 6 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((block) => block.kind === "answer").length,
        i === 9 ? 8 : i === 7 || i === 8 ? 1 : 0,
      );
    }
  }
});

test("workshop ledgers, old marks and funding cutoffs reconcile independently in both locales", () => {
  const base = [
    [50, 991],
    [57, 981],
    [69, 968],
    [74, 952],
  ] as const;
  const shock = [
    [50, 991],
    [68, 974],
    [80, 953],
    [85, 930],
  ] as const;
  const recalc = (rows: typeof base | typeof shock) => {
    const cash = rows.map(([rate]) => (rate - 61) * 25);
    const pv = cash.reduce((s, v, i) => s + (v * rows[i]![1]) / 1000, 0);
    const fair =
      rows.reduce((s, [l, d]) => s + l * d, 0) /
      rows.reduce((s, [, d]) => s + d, 0) /
      10;
    return { cash, pv, fair };
  };
  const original = recalc(base),
    changed = recalc(shock);
  assert.equal(original.cash[0], changed.cash[0]);
  assert.equal(-changed.cash[0]! - 250, 25);
  const interest = (50 + 12) * 25;
  const combined = interest - original.cash[0]!;
  const usdReceipt = 1_000_000 * (1 + 0.04 / 2);
  const vndPay = 25_000 * (1 + 0.07 / 2);
  const uPV = 20_000 * 0.982 + usdReceipt * 0.958;
  const vPV = 875 * 0.973 + vndPay * 0.941;
  const usdBridge = 1_015_000 - 995_000;
  const values = [
    [
      [original.pv, 3],
      [changed.pv, 3],
      [original.fair, 5],
      [changed.fair, 5],
      [combined, 0],
      [-original.cash[0]! - 250, 0],
    ],
    [
      [usdReceipt, 0],
      [vndPay, 0],
      [uPV, 0],
      [vPV, 2],
      [uPV * 0.0256 - vPV, 2],
      [uPV * 0.0245 - vPV, 2],
      [(vPV * 1_000_000) / uPV, 2],
      [vndPay - 25_500, 0],
      [usdBridge, 0],
      [usdReceipt - usdBridge, 0],
      [usdReceipt - 1_015_000, 0],
    ],
  ];
  for (const lang of [0, 1] as const) {
    const fmt = (x: number, d: number) =>
      new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      })
        .format(x)
        .replace("-", "−");
    for (const [i, content] of [
      swapCashWorkshop[lang],
      currencySwapPractice[lang],
    ].entries()) {
      for (const [v, d] of values[i]!)
        assert.ok(content.includes(fmt(v!, d!)), String(v));
    }
  }
});

test("the 100 bilingual items are gradeable across ten forms, with quantitative keys verified against displayed inputs", () => {
  const { seconds, questions, blueprint } = derivativeSwapsReview();
  assert.equal(seconds, 32 * 60);
  assert.equal(questions.length, 100);
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (v) => v);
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
  let verified = 0;
  for (const q of questions) {
    assert.notEqual(q.prompt, q.promptVi);
    assert.ok(q.definitionVi);
    const en = q.definition,
      vi = q.definitionVi;
    if (!("options" in en) || !("options" in vi)) continue;
    assert.equal(new Set(en.options).size, 4, q.id);
    assert.equal(new Set(vi.options).size, 4, q.id);
    assert.deepEqual(en.correct, vi.correct);
    const got = en.correct
      .map((i) => Number(en.options[i]!.split(": ").at(-1)))
      .sort((a, b) => a - b);
    const check = (...numbers: number[]) => {
      verified++;
      assert.deepEqual(
        got,
        numbers.sort((a, b) => a - b),
        q.prompt,
      );
    };
    const priced = (label: string, exact: number) => {
      const answer =
        en.options[en.correct.find((i) => en.options[i]?.startsWith(label))!];
      assert.ok(answer, q.prompt);
      assert.ok(
        Math.abs(Number(answer.split(": ").at(-1)) - exact) <= 0.005 + 1e-8,
        q.prompt,
      );
    };
    const round = (v: number, n = 2) =>
      Number((v + Math.sign(v) * 1e-10).toFixed(n));
    const percent = [...q.prompt.matchAll(/([\d.]+)%/g)].map((m) =>
      Number(m[1]),
    );
    if (q.prompt.startsWith("A fixed payer has notional")) {
      const n = Number(q.prompt.match(/notional (\d+) billion/)?.[1]);
      const [k, l] = percent;
      check(round((n * 250 * (l! - k!)) / 100));
    }
    if (q.prompt.startsWith("A matched 100bn VND loan")) {
      const margin = Number(q.prompt.match(/plus ([\d.]+) percentage/)?.[1]),
        k = percent[1]!;
      check(round(250 * k + 250 * margin), round(k + margin));
    }
    if (q.prompt.startsWith("A 100bn VND fixed payer")) {
      const [k, l, next] = percent as [number, number, number];
      const floating = l * 99 + next * 95;
      const fixed = k * (99 + 95);
      check(round(floating / 194, 4), round(5 * (floating - fixed)));
    }
    if (q.prompt.startsWith("A 50bn VND fixed payer")) {
      const [k, l, next] = percent as [number, number, number];
      const firstCash = (50_000 / 4) * ((l - k) / 100),
        secondCash = (50_000 / 4) * ((next - k) / 100);
      // At an exact half cent, either adjacent two-decimal value is valid.
      verified++;
      priced("Next swap cash", firstCash);
      priced("Old payer mark", (98 * firstCash + 95 * secondCash) / 100);
    }
    if (q.prompt.startsWith("One half-year remains")) {
      const [, usd, vnd, spot] =
        q.prompt.match(
          /Receive (\d+) thousand USD.*pay (\d+) million VND.*spot (\d+) VND/,
        ) ?? [];
      const usdFlow = Number(usd) + Number(usd) * 0.02;
      const out = Number(vnd) + Number(vnd) * 0.035;
      check(
        round(usdFlow),
        round((usdFlow * Number(spot) * 98) / 100_000 - (out * 96) / 100),
      );
    }
  }
  assert.equal(verified, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "the swap unit only extends the ordered private draft and does not rewrite earlier sessions or records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback swap rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeSwaps(tx), false);
            const user = await tx.user.create({
              data: {
                email: "swaps-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            assert.equal(
              await provisionDerivativesAnalysisDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionDerivativeHedging(tx), true);
            assert.equal(await provisionDerivativeSwaps(tx), false);
            assert.equal(await provisionDerivativeForward(tx), true);
            await tx.module.update({
              where: { id: prior },
              data: { order: 4 },
            });
            assert.equal(await provisionDerivativeSwaps(tx), false);
            await tx.module.update({
              where: { id: prior },
              data: { order: 3 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeSwaps(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            const lesson = await tx.session.update({
              where: { id: prior + "-introduction" },
              data: { contentVi: "Nội dung do giảng viên sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: course,
                progressPercentage: 42,
                enrolledAt: new Date("2025-06-01T10:00:00Z"),
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: lesson.id,
                readingSeconds: 114,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: course,
                sessionId: lesson.id,
                completedAt: new Date("2025-06-02T11:00:00Z"),
              },
            });
            const originalItem = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: prior + "-review" } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: originalItem.id },
              data: { promptVi: "Bài riêng của giảng viên." },
            });
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: prior + "-review" },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionDerivativeSwaps(tx), true);
            assert.equal(await provisionDerivativeSwaps(tx), false);
            const result = await tx.course.findUniqueOrThrow({
              where: { id: course },
              include: {
                modules: {
                  orderBy: { order: "asc" },
                  include: { _count: { select: { sessions: true } } },
                },
              },
            });
            assert.equal(result.isPublished, false);
            assert.deepEqual(
              result.modules.map((m) => [m.id, m.order, m._count.sessions]),
              [
                [mechanics, 1, 10],
                [hedge, 2, 10],
                [prior, 3, 10],
                [unit, 4, 11],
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
                  userId_sessionId: { userId: user.id, sessionId: lesson.id },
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
