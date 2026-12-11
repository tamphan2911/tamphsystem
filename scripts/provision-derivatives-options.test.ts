import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeOptions } from "../packages/db/prisma/learning-content/derivatives-analysis/options";
import { derivativeOptionsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/options-review";
import {
  payoffPractice,
  parityWorkshop,
} from "../packages/db/prisma/learning-content/derivatives-analysis/options-workshops";
import {
  derivativeMechanicsId as mechanics,
  derivativeHedgingId as hedge,
  derivativeForwardId as forward,
  derivativeSwapsId as swaps,
  derivativeOptionsId as unit,
  derivativeOptionsReadings as readings,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeOptions,
  provisionDerivativesAnalysisDraft,
  provisionDerivativeHedging,
  provisionDerivativeForward,
  provisionDerivativeSwaps,
  provisionDerivativeOptions,
} from "./provision-derivatives-analysis";

test("six separate theory sessions precede practice and links stay on their assigned sessions", () => {
  const module = buildDerivativeOptions();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 5);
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
  const group = "derivative-option-readings";
  assert.ok(
    !courseReadings(course, [mechanics, hedge, forward, swaps]).groups.some(
      (g) => g.id === group,
    ),
  );
  assert.deepEqual(
    courseReadings(course, [mechanics, hedge, forward, swaps, unit])
      .groups.find((g) => g.id === group)
      ?.items.map((item) => item.source),
    urls,
  );
  for (const [i, lesson] of derivativeOptions.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const content of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        content.match(/https:\/\/[^)\s]+/g) ?? [],
        i >= 1 && i <= 6 ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(content).filter((b) => b.kind === "answer").length,
        i === 9 ? 8 : i === 7 || i === 8 ? 1 : 0,
      );
    }
  }
});

test("expiry and parity solutions reconcile all price states, cash signs and execution costs", () => {
  const prices = [80, 100, 103, 108, 125];
  const direct = (stock: number, kind: "call" | "put") =>
    kind === "call"
      ? stock > 100
        ? stock - 100
        : 0
      : stock < 100
        ? 100 - stock
        : 0;
  const paid = 6,
    put = 4;
  for (const stock of prices) {
    const c = direct(stock, "call"),
      p = direct(stock, "put");
    assert.equal(stock + p, c + 100);
    const signed = (value: number) =>
      value === 0 ? "0" : value > 0 ? "+" + value : "−" + Math.abs(value);
    const cells = [
      [c, c - paid],
      [-c, paid - c],
      [p, p - put],
      [-p, put - p],
    ].map((pair) => pair.map(signed).join(" / "));
    for (const body of payoffPractice)
      assert.ok(
        body.includes("| " + [stock, ...cells].join(" | ") + " |"),
        stock + " " + cells.join(","),
      );
  }
  for (const price of [80, 125]) {
    const p = direct(price, "put"),
      c = direct(price, "call");
    assert.equal(price + p - c - 100, 0);
    const row = [
      price,
      price - 100,
      price + p,
      price + p - 104,
      price - c,
      price - c - 94,
    ];
    const signed = (v: number) => (v === 0 ? "0" : v < 0 ? "−" + -v : "+" + v);
    for (const body of payoffPractice)
      assert.ok(
        body.includes(
          "| " +
            [
              price,
              row[0] + " / " + signed(row[1]!),
              row[2] + " / " + signed(row[3]!),
              row[4] + " / " + signed(row[5]!),
            ].join(" | ") +
            " |",
        ),
      );
  }
  const cost = 10020 + 455,
    longShort = 895 + 9600 - cost,
    reverse = 9980 + 430 - 920 - 9600,
    revised = 865 + 9600 - cost;
  const midpoint = (865 + 920) / 2 + 9600 - (9980 + 10020 + 430 + 455) / 2;
  for (const lang of [0, 1] as const) {
    const f = (v: number, d: number) =>
      new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
        signDisplay: "exceptZero",
      })
        .format(v)
        .replace("-", "−");
    for (const v of [longShort, reverse, revised])
      assert.ok(parityWorkshop[lang].includes(f(v / 100, 2)));
    assert.ok(parityWorkshop[lang].includes(f(midpoint / 100, 2).slice(1)));
    assert.ok(
      payoffPractice[lang].includes(f((125 - 100 - 6) * 2 * 50, 0).slice(1)),
    );
    assert.ok(payoffPractice[lang].includes(f(100 + 6 / 0.96, 2).slice(1)));
  }
});

test("the rotation covers all 100 bilingual items and displayed numeric questions match independently derived keys", () => {
  const { questions, blueprint, seconds } = derivativeOptionsReview();
  assert.equal(questions.length, 100);
  assert.equal(seconds, 1920);
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (x) => x);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((a, q) => a + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, 100);
  let verified = 0;
  const round = (x: number) => Number(x.toFixed(2));
  for (const q of questions) {
    assert.ok(q.promptVi && q.prompt !== q.promptVi);
    const en = q.definition,
      vi = q.definitionVi;
    assert.ok(vi);
    if (!("options" in en) || !("options" in vi)) continue;
    assert.equal(
      new Set(en.options.map((x) => x.replace("-0.00", "0.00"))).size,
      4,
      q.prompt,
    );
    assert.equal(
      new Set(vi.options.map((x) => x.replace("-0,00", "0,00"))).size,
      4,
      q.promptVi,
    );
    assert.deepEqual(en.correct, vi.correct);
    const key = en.correct
      .map((i) => Number(en.options[i]!.split(": ").at(-1)))
      .sort((a, b) => a - b);
    const keyVi = vi.correct
      .map((i) => Number(vi.options[i]!.split(": ").at(-1)!.replace(",", ".")))
      .sort((a, b) => a - b);
    const check = (...expected: number[]) => {
      verified++;
      assert.deepEqual(
        key,
        expected.sort((a, b) => a - b),
        q.id,
      );
      assert.deepEqual(keyVi, key, q.id);
    };
    if (q.prompt.startsWith("A long call has K=")) {
      const [, k, spot, premium, count, units] = q.prompt
        .match(
          /K=(\d+), expiry share price (\d+), per-share premium ([\d.]+)\. You own (\d+) contracts of (\d+) shares/,
        )!
        .map(Number);
      check(((spot! > k! ? spot! - k! : 0) - premium!) * count! * units!);
    }
    if (q.prompt.startsWith("Non-dividend stock spot")) {
      const [, s, k] = q.prompt
        .match(/S=(\d+), matched European strike K=(\d+)/)!
        .map(Number);
      const pv = (k! * 24) / 25;
      check(round(pv), round(s! > pv ? s! - pv : 0));
    }
    if (q.prompt.startsWith("Buy one share at")) {
      const [, stock, k, p, expiry] = q.prompt
        .match(
          /share at (\d+).*K=(\d+) for ([\d.]+)\. Expiry share price (\d+)/,
        )!
        .map(Number);
      const covered = expiry! + (expiry! < k! ? k! - expiry! : 0);
      check(covered, covered - stock! - p!);
    }
    if (q.prompt.startsWith("European matched options")) {
      const [, s, k, i, c] = q.prompt
        .match(/S=(\d+), K=(\d+),.*PV ([\d.]+), and C=(\d+)/)!
        .map(Number);
      const strikePV = k! - k! * 0.04;
      check(round(s! - i! - strikePV), round(c! + i! + strikePV - s!));
    }
    if (q.prompt.startsWith("Matched European options")) {
      const cents = (x: string) => Math.round(Number(x) * 100);
      const [, sb, sa, pb, pa, cb, ca, bond] = q.prompt
        .match(
          /stock ([\d.]+)\/([\d.]+), put ([\d.]+)\/([\d.]+), call ([\d.]+)\/([\d.]+)\. Borrow or invest ([\d.]+)/,
        )!
        .map(cents);
      check((bond! + cb! - sa! - pa!) / 100, (sb! + pb! - ca! - bond!) / 100);
    }
  }
  assert.equal(verified, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "appends only to the four correctly ordered private units and preserves an older exercise and progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback options rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const u = await tx.user.create({
              data: {
                email: "option-rights-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            assert.equal(await provisionDerivativeOptions(tx), false);
            await provisionDerivativesAnalysisDraft(tx, u.id);
            await provisionDerivativeHedging(tx);
            await provisionDerivativeForward(tx);
            assert.equal(await provisionDerivativeOptions(tx), false);
            assert.ok(await provisionDerivativeSwaps(tx));
            await tx.module.update({
              where: { id: swaps },
              data: { order: 5 },
            });
            assert.equal(await provisionDerivativeOptions(tx), false);
            await tx.module.update({
              where: { id: swaps },
              data: { order: 4 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeOptions(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            const lesson = await tx.session.update({
              where: { id: swaps + "-introduction" },
              data: { contentVi: "Bài đã được giảng viên chỉnh." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: u.id,
                courseId: course,
                enrolledAt: new Date("2025-01-01T10:00:00Z"),
                progressPercentage: 51,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { sessionId: lesson.id, userId: u.id, readingSeconds: 85 },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                sessionId: lesson.id,
                userId: u.id,
                courseId: course,
                completedAt: new Date("2025-01-02T12:00:00Z"),
              },
            });
            const old = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: swaps + "-review" },
            });
            const bankItem = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: old.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: bankItem.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: u.id,
                exerciseId: old.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.ok(await provisionDerivativeOptions(tx));
            assert.equal(await provisionDerivativeOptions(tx), false);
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
                [forward, 3, 10],
                [swaps, 4, 11],
                [unit, 5, 11],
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
              await tx.sessionCompletion.findUnique({ where: { id: done.id } }),
              done,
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
