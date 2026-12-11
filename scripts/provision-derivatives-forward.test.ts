import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeForward } from "../packages/db/prisma/learning-content/derivatives-analysis/forward";
import { derivativeForwardReview } from "../packages/db/prisma/learning-content/derivatives-analysis/forward-review";
import {
  currencyPractice,
  forwardWorkshop,
} from "../packages/db/prisma/learning-content/derivatives-analysis/forward-workshops";
import {
  derivativeForwardId as unit,
  derivativeForwardReadings as readings,
  derivativeHedgingId as hedge,
  derivativeMechanicsId as mechanics,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeForward,
  provisionDerivativeForward,
  provisionDerivativeHedging,
  provisionDerivativesAnalysisDraft,
} from "./provision-derivatives-analysis";

test("the five theory sessions precede practice, with exactly assigned readings and collapsed solutions", () => {
  const module = buildDerivativeForward();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 3);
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
  const group = "derivative-forward-readings";
  assert.ok(
    !courseReadings(course, [mechanics, hedge]).groups.some(
      (g) => g.id === group,
    ),
  );
  const sources = courseReadings(course, [mechanics, hedge, unit])
    .groups.find((g) => g.id === group)
    ?.items.map((item) => item.source);
  assert.deepEqual(sources, urls);
  for (const [i, lesson] of derivativeForward.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 5 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter((block) => block.kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

test("both bilingual workshop answers reconcile underlying, funding, and delivery cash flows", () => {
  const stockAtJune = 3;
  const termDebt = ((100 - (stockAtJune * 98) / 100) * 100) / 96;
  const oldLong = ((termDebt - 97) * 96) / 100;
  const bidOffset = ((101.4 - 97) * 96) / 100;
  const buyAndCarryCost = ((100.3 - (stockAtJune * 98) / 100) * 100) / 96;
  const reverseProceeds = ((99.7 - (stockAtJune * 98) / 100) * 100) / 96;
  assert.ok(101.4 < buyAndCarryCost && 101.5 > buyAndCarryCost);
  assert.ok(101.8 > reverseProceeds);
  const usdAmount = 80_000;
  const usdPV = 100 / 103;
  const spot = 25_000;
  const vndPV = 100 / 107;
  const covered = (spot * usdPV) / vndPV;
  const mark = usdAmount * (spot * usdPV - 25_500 * vndPV);
  const upper = (25_030 / 1.027) * 1.074;
  const lower = (24_970 * 1.065) / 1.034;
  assert.ok(26_120 > covered && 26_120 < upper && 26_200 > lower);
  for (const i of [0, 1] as const) {
    const fmt = (x: number, d: number) =>
      new Intl.NumberFormat(i ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      }).format(x);
    for (const [value, digits] of [
      [termDebt, 4],
      [oldLong, 2],
      [bidOffset, 3],
      [101.4 - buyAndCarryCost, 4],
      [reverseProceeds - 101.8, 4],
      [101.5 - buyAndCarryCost, 4],
    ]) {
      assert.ok(
        forwardWorkshop[i].includes(fmt(value!, digits!).replace("-", "−")),
        String(value),
      );
    }
    for (const [value, digits] of [
      [covered, 2],
      [mark, 0],
      [26_200 * usdAmount, 0],
      [upper, 2],
      [lower, 2],
    ]) {
      assert.ok(
        currencyPractice[i].includes(fmt(value!, digits!)),
        String(value),
      );
    }
  }
});

test("100 bilingual questions rotate through ten forms, and computational keys agree with new cash-flow calculations", () => {
  const { seconds, questions, blueprint } = derivativeForwardReview();
  assert.equal(seconds, 32 * 60);
  assert.equal(questions.length, 100);
  assert.equal(new Set(questions.map((q) => q.id)).size, 100);
  const seen = new Set<string>();
  for (let rotation = 0; rotation < QUESTION_ROTATION; rotation++) {
    const form = drawQuestions(blueprint, questions, seen, (items) => items);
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
  let verified = 0;
  for (const question of questions) {
    assert.ok(question.promptVi && question.prompt !== question.promptVi);
    const en = question.definition;
    const vi = question.definitionVi;
    assert.ok(vi);
    if (!("options" in en) || !("options" in vi)) continue;
    assert.deepEqual(en.correct, vi.correct);
    for (const def of [en, vi]) assert.equal(new Set(def.options).size, 4);
    const correct = en.correct.map((i) => en.options[i]!);
    const check = (...x: number[]) => {
      verified++;
      assert.deepEqual(
        correct.map((s) => Number(s.split(": ").at(-1))).sort((a, b) => a - b),
        x.sort((a, b) => a - b),
        question.prompt,
      );
    };
    if (question.prompt.startsWith("A nominal ")) {
      const rate = Number(question.prompt.match(/^A nominal (\d+)%/)?.[1]);
      let balance = 100;
      for (let m = 0; m < 12; m++) balance += (balance * rate) / 1200;
      check(Number((balance - 100).toFixed(2)));
    }
    if (question.prompt.startsWith("Spot is ")) {
      const [, spot, dividend] = question.prompt
        .match(/^Spot is (\d+) VND\/share\. A known dividend of ([\d.]+)/)!
        .map(Number);
      const dividendLoan = (dividend! * 98) / 100;
      const remaining = spot! - dividendLoan;
      check(
        Number(dividendLoan.toFixed(2)),
        Number((remaining / 0.96).toFixed(2)),
      );
    }
    if (question.prompt.startsWith("An old long pays")) {
      const [, strike, delivery] = question.prompt
        .match(/K=(\d+).*trades at (\d+)/)!
        .map(Number);
      const net = delivery! - strike!;
      check(net, Number(((net * 95) / 100).toFixed(2)));
    }
    if (question.prompt.startsWith("No-income share")) {
      const [, sb, sa, fb, fa] =
        question.prompt.match(
          /bid\/ask ([\d.]+)\/([\d.]+); same-date forward bid\/ask ([\d.]+)\/(\d+\.\d{2})/,
        ) ?? [];
      check(
        Number((Number(fb) - (Number(sa) * 50) / 49).toFixed(2)),
        Number(((Number(sb) * 50) / 49 - Number(fa)).toFixed(2)),
      );
    }
    if (
      question.prompt.startsWith("Spot ") &&
      question.prompt.includes("per USD")
    ) {
      const [, spot, vnd, usd] = question.prompt
        .match(
          /^Spot (\d+) VND per USD; annual effective VND ([\d.]+)%, USD ([\d.]+)%/,
        )!
        .map(Number);
      const usdToday = 100 / (100 + usd!);
      const vndPaid = spot! * usdToday;
      check(
        Number(usdToday.toFixed(5)),
        Number((vndPaid * (1 + vnd! / 100)).toFixed(2)),
      );
    }
  }
  assert.equal(verified, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "Unit 3 only extends the correctly ordered private draft and preserves Unit 2 activity",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback forward rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeForward(tx), false);
            const user = await tx.user.create({
              data: {
                email: "forward-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            assert.equal(
              await provisionDerivativesAnalysisDraft(tx, user.id),
              true,
            );
            assert.equal(await provisionDerivativeForward(tx), false);
            assert.equal(await provisionDerivativeHedging(tx), true);
            await tx.module.update({
              where: { id: hedge },
              data: { order: 4 },
            });
            assert.equal(await provisionDerivativeForward(tx), false);
            await tx.module.update({
              where: { id: hedge },
              data: { order: 2 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeForward(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });

            const prior = await tx.session.update({
              where: { id: hedge + "-introduction" },
              data: { contentVi: "Ghi chú của giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: course,
                userId: user.id,
                progressPercentage: 41,
                enrolledAt: new Date("2025-06-03T12:00:00Z"),
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: course,
                userId: user.id,
                sessionId: prior.id,
                completedAt: new Date("2025-06-04T11:00:00Z"),
              },
            });
            const old = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: hedge + "-review" } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: old.id },
              data: { promptVi: "Câu hỏi do giảng viên thêm." },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: hedge + "-review" },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exercise.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionDerivativeForward(tx), true);
            assert.equal(await provisionDerivativeForward(tx), false);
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
                [unit, 3, 10],
              ],
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: unit + "-review" } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: prior.id } }),
              prior,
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
