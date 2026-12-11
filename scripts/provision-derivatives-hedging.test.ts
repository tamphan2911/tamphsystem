import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeHedgingReview } from "../packages/db/prisma/learning-content/derivatives-analysis/hedging-review";
import {
  basisWorkshop,
  sizingPractice,
} from "../packages/db/prisma/learning-content/derivatives-analysis/hedging-workshops";
import { derivativeHedging } from "../packages/db/prisma/learning-content/derivatives-analysis/hedging";
import {
  derivativesAnalysisId as id,
  derivativeHedgingId as unit,
  derivativeHedgingReadings as readings,
  derivativeMechanicsId as previous,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeHedging,
  provisionDerivativeHedging,
  provisionDerivativesAnalysisDraft,
} from "./provision-derivatives-analysis";

test("hedge theory precedes practice, specified readings stay in their sessions, and solutions collapse", () => {
  const module = buildDerivativeHedging();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 2);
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
  const group = "derivative-hedging-readings";
  assert.equal(
    courseReadings(id, [previous]).groups.some((g) => g.id === group),
    false,
  );
  const items = courseReadings(id, [previous, unit]).groups.find(
    (g) => g.id === group,
  )?.items;
  assert.deepEqual(
    items?.map((item) => item.source),
    urls,
  );
  for (const [i, lesson] of derivativeHedging.lessons.entries()) {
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

const fmt = (value: number, decimals: number, lang: 0 | 1) =>
  new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

test("basis receipts, integer sizing and funding sensitivity reconcile to independent calculations", () => {
  const receipts = [];
  for (const [i, [spot, futures]] of [
    [1690, 1750],
    [2010, 2065],
  ].entries()) {
    for (const [j, n] of [0, 8, 12].entries()) {
      const physical = (120 * spot) / 100;
      const futuresCash = (10 * n * (1920 - futures)) / 100;
      const net = physical + futuresCash - n * 0.12;
      receipts.push(net);
      if (n === 12)
        assert.ok(
          Math.abs(
            1920 / 100 + (spot - futures) / 100 - (n * 0.12) / 120 - net / 120,
          ) < 1e-12,
        );
      for (const lang of [0, 1] as const)
        assert.ok(
          basisWorkshop[lang].includes(
            "| " + fmt(net, 2, lang) + " | " + fmt(net / 120, 3, lang) + " |",
          ),
          `${i} ${j} ${lang}`,
        );
    }
  }
  assert.deepEqual(
    [0, 1, 2].map((i) => (receipts[i + 3]! - receipts[i]!).toFixed(2)),
    ["384.00", "132.00", "6.00"],
  );
  const sd = (n: number, r: number) => {
    const spot = 125 * 1.8,
      futures = 10 * n * 1.5;
    return Math.hypot(spot - r * futures, Math.sqrt(1 - r * r) * futures);
  };
  const rank = (correlation: number, budget: number) =>
    Array.from({ length: 13 }, (_, n) => n)
      .filter((n) => 18 * n <= budget)
      .sort((a, b) => sd(a, correlation) - sd(b, correlation))[0];
  assert.equal(rank(0.65, 170), 9);
  assert.equal(rank(0.65, 180), 10);
  assert.equal(rank(0.35, 170), 5);
  for (const [n, r] of [
    [0, 0.65],
    [9, 0.65],
    [10, 0.65],
    [5, 0.35],
    [6, 0.35],
    [9, 0.35],
  ] as const)
    for (const lang of [0, 1] as const)
      assert.ok(sizingPractice[lang].includes(fmt(sd(n, r), 2, lang)));
  assert.match(sizingPractice[0], /leaving 8 million/);
  assert.match(sizingPractice[1], /còn dư 8 triệu/);
});

test("review rotates 100 bilingual questions, including both basis signs and both funding outcomes", () => {
  const { questions, blueprint, seconds } = derivativeHedgingReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const verified = {
    basisNegative: 0,
    basisPositive: 0,
    ratio: 0,
    binding: 0,
    slack: 0,
    roll: 0,
  };
  for (const q of questions) {
    assert.ok(q.promptVi && q.prompt !== q.promptVi && q.definitionVi);
    assert.equal(q.poolKey, unit);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi])
      for (const list of [
        d.options,
        d.pairs?.map((x) => x.left),
        d.pairs?.map((x) => x.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    const keys =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const check = (str: string) =>
      assert.ok(
        keys.includes(str),
        JSON.stringify({ str, keys, prompt: q.prompt }),
      );
    const price = q.prompt.match(/exit spot is 18\.2 and futures is (\d+\.\d)/);
    if (price) {
      const drift = (182 - Math.round(Number(price[1]) * 10)) / 10;
      verified[drift > 0 ? "basisPositive" : "basisNegative"]++;
      check("Closing basis (million VND/t): " + drift.toFixed(1));
      check("Effective price (million VND/t): " + (20 + drift).toFixed(1));
    }
    const ratio = q.prompt.match(/correlation is (\d+\.\d+)/);
    if (ratio) {
      verified.ratio++;
      const covariance = 2 * 1.25 * Number(ratio[1]);
      const h = covariance / 1.25 ** 2;
      check("Hedge ratio: " + h.toFixed(3));
      check("Theoretical contracts short: " + ((h * 110) / 10).toFixed(3));
    }
    const cap = q.prompt.match(/Cash is (\d+) million/);
    if (cap) {
      const funds = Number(cap[1]);
      const choices = Array.from({ length: 13 }, (_, n) => n).filter(
        (n) => n * 11 + n * 0.5 * 10 <= funds,
      );
      const n = choices.sort((a, b) => (a - 10.2) ** 2 - (b - 10.2) ** 2)[0]!;
      verified[n < 10 ? "binding" : "slack"]++;
      check("Selected whole contracts: " + n);
      check("Total cash needed (million VND): " + 16 * n);
    }
    const roll = q.prompt.match(
      /buy back near at (\d+\.\d).*buy back later at (\d+\.\d)/,
    );
    if (roll) {
      verified.roll++;
      const near = Number(roll[1]),
        later = Number(roll[2]);
      check(
        "Net P&L (million VND): " +
          ((20 - near) * 50 + (20.7 - later) * 50 - 2).toFixed(0),
      );
      check(
        "Later minus near at roll (million VND/t): " + (20.7 - near).toFixed(1),
      );
    }
  }
  assert.deepEqual(verified, {
    basisNegative: 7,
    basisPositive: 3,
    ratio: 10,
    binding: 6,
    slack: 4,
    roll: 10,
  });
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
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "the hedge unit appends only to the intact private draft and preserves existing records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback hedge rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeHedging(tx), false);
            const user = await tx.user.create({
              data: {
                email: "hedge-sizing-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            assert.equal(
              await provisionDerivativesAnalysisDraft(tx, user.id),
              true,
            );
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeHedging(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: previous },
              data: { order: 2 },
            });
            assert.equal(await provisionDerivativeHedging(tx), false);
            await tx.module.update({
              where: { id: previous },
              data: { order: 1 },
            });
            const lesson = await tx.session.update({
              where: { id: previous + "-introduction" },
              data: { contentVi: "Tài liệu giảng viên đã cập nhật." },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId: id, userId: user.id, progressPercentage: 36 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                userId: user.id,
                sessionId: lesson.id,
                completedAt: new Date("2025-07-01T10:00:00Z"),
              },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: previous + "-review" },
            });
            const old = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: exercise.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: old.id },
              data: { promptVi: "Câu hỏi riêng." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exercise.id,
                deadlineAt: new Date(),
                questions: [{ id: old.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionDerivativeHedging(tx), true);
            assert.equal(await provisionDerivativeHedging(tx), false);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id },
              include: {
                modules: { orderBy: { order: "asc" }, select: { id: true } },
              },
            });
            assert.equal(draft.isPublished, false);
            assert.deepEqual(
              draft.modules.map((m) => m.id),
              [previous, unit],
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
