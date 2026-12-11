import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeControls } from "../packages/db/prisma/learning-content/derivatives-analysis/controls";
import { derivativeControlsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/controls-review";
import {
  hedgeLedgerWorkshop,
  fundingMemoPractice,
} from "../packages/db/prisma/learning-content/derivatives-analysis/controls-workshops";
import {
  derivativeMechanicsId as mechanics,
  derivativeHedgingId as hedge,
  derivativeForwardId as forward,
  derivativeSwapsId as swaps,
  derivativeOptionsId as options,
  derivativeBinomialId as binomial,
  derivativeBsmId as prior,
  derivativeControlsId as unit,
  derivativeControlsReadings as readings,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeControls,
  provisionDerivativesAnalysisDraft,
  provisionDerivativeHedging,
  provisionDerivativeForward,
  provisionDerivativeSwaps,
  provisionDerivativeOptions,
  provisionDerivativeBinomial,
  provisionDerivativeBsm,
  provisionDerivativeControls,
} from "./provision-derivatives-analysis";

const previous = [mechanics, hedge, forward, swaps, options, binomial, prior];

test("six theory lessons precede workshops, and readings and solutions stay in their intended sessions", () => {
  const module = buildDerivativeControls();
  const rows = module.sessions?.create;
  assert.ok(Array.isArray(rows));
  assert.equal(module.order, 8);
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
  const group = "derivative-controls-readings";
  assert.ok(
    !courseReadings(course, previous).groups.some((g) => g.id === group),
  );
  assert.deepEqual(
    courseReadings(course, [...previous, unit])
      .groups.find((g) => g.id === group)
      ?.items.map((i) => i.source),
    urls,
  );
  for (const [i, lesson] of derivativeControls.lessons.entries()) {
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

test("share liquidation and dated futures cash independently reconcile; no unfunded target is presented as feasible", () => {
  const prices = [100, 108, 94, 101];
  const stockLedger = (held: number[]) => {
    const target = [...held, 0];
    return target.reduce((cash, next, i) => {
      const trade = next - (target[i - 1] ?? 0);
      return cash - trade * prices[i]! - Math.abs(trade) * 0.05;
    }, 0);
  };
  const shortOption = 100 * (6 - Math.max(101 - 100, 0));
  const cashTarget = (64 - 50) * (108 + 0.05),
    opening = 50 * (100 + 0.05) - 600;
  const affordable = Math.floor(1500 / 108.05);
  assert.equal(affordable, 13);
  const ledgerValues = [
    stockLedger([50, 50, 50]) + shortOption,
    stockLedger([50, 64, 42]) + shortOption,
    stockLedger([50, 50 + affordable, 42]) + shortOption,
    opening,
    cashTarget,
    cashTarget - 1500,
    affordable * 108.05,
  ];
  const at = (n: number, mark: number) => 120 - 6 * n + (20 - mark) * 10 * n;
  const marks = [21, 19.5];
  assert.ok(at(12, marks[0]!) < 10 && at(12, marks[1]!) >= 10);
  const funded = [...Array(13).keys()]
    .filter((n) => marks.every((mark) => at(n, mark) >= 10))
    .at(-1)!;
  assert.equal(funded, 6);
  const proceeds = (n: number, spot: number) =>
    120 * spot + (20 - 18.5) * 10 * n - 0.2 * n;
  const fundingValues = [
    proceeds(12, 18),
    proceeds(funded, 18),
    2250 - proceeds(funded, 18),
    proceeds(funded, 17.5),
    2250 - proceeds(funded, 17.5),
  ];
  for (const [spot, n] of [
    [18, 7],
    [17.5, 11],
  ]) {
    assert.ok(proceeds(n! - 1, spot!) < 2250);
    assert.ok(proceeds(n!, spot!) >= 2250);
    assert.ok(at(n!, 21) < 10);
  }
  for (const lang of [0, 1] as const) {
    const f = (x: number, d = 2) =>
      new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      }).format(x);
    for (const x of ledgerValues)
      assert.ok(hedgeLedgerWorkshop[lang].includes(f(x)), String(x));
    for (const x of fundingValues)
      assert.ok(fundingMemoPractice[lang].includes(f(x)), String(x));
    for (const x of [10 - at(7, 21), 10 - at(11, 21)])
      assert.ok(fundingMemoPractice[lang].includes("**" + f(x, 0) + "**"));
  }
});

test("100 items rotate; every numerical solution is reconstructed independently from its displayed inputs", () => {
  const { questions, blueprint, seconds } = derivativeControlsReview();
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
  for (const q of questions) {
    assert.ok(q.promptVi && q.prompt !== q.promptVi);
    const en = q.definition,
      vi = q.definitionVi;
    assert.ok(vi);
    if (!("options" in en) || !("options" in vi)) continue;
    assert.equal(new Set(en.options).size, 4, q.prompt);
    assert.equal(new Set(vi.options).size, 4, q.promptVi);
    assert.deepEqual(en.correct, vi.correct);
    const order = (a: number, b: number) => a - b;
    const chosen = en.correct
      .map((i) => Number(en.options[i]!.split(": ").at(-1)))
      .sort(order);
    const chosenVi = vi.correct
      .map((i) => Number(vi.options[i]!.split(": ").at(-1)!.replace(",", ".")))
      .sort(order);
    const check = (...nums: number[]) => {
      verified++;
      assert.deepEqual(
        chosen,
        nums.map((x) => Number(x.toFixed(2))).sort(order),
        q.prompt,
      );
      assert.deepEqual(chosenVi, chosen, q.promptVi);
    };
    if (q.prompt.startsWith("Funding cap:")) {
      const [, c, r, m, v] = q.prompt
        .match(
          /cash (\d+), reserve (\d+), initial margin (\d+) and additional VM payment (\d+)/,
        )!
        .map(Number);
      let n = 0;
      while (c! - (n + 1) * m! - (n + 1) * v! >= r!) n++;
      check(n);
    }
    if (q.prompt.startsWith("Producer ledger:")) {
      const [, tonnes, spot, n, entry, close] = q.prompt
        .match(
          /sell (\d+) tonnes at (\d+\.\d+)\. Short (\d+) contracts of 10 tonnes, open (\d+\.\d+), close (\d+\.\d+)/,
        )!
        .map(Number);
      const cash = tonnes! * spot!,
        openNotional = n! * 10 * entry!,
        closeNotional = n! * 10 * close!;
      check(cash, cash + openNotional - closeNotional - n! * 0.2);
    }
    if (q.prompt.startsWith("Rebalance ledger:")) {
      const [, n, a, b, m] = q.prompt
        .match(
          /hold (\d+) shares before spot moves from (\d+) to (\d+)\. Then buy to reach (\d+)/,
        )!
        .map(Number);
      check(n! * b! - n! * a!, (m! - n!) * b! + (m! - n!) * 0.05);
    }
    if (q.prompt.startsWith("Margin path:")) {
      const [, n, e, m, f, c, im, r] = q.prompt
        .match(
          /short (\d+) contracts of 10 tonnes; entry (\d+\.\d+), day-1 mark (\d+\.\d+), close (\d+\.\d+)\. Start cash (\d+), initial margin (\d+) per contract, reserve (\d+)/,
        )!
        .map(Number);
      const vm1 = (e! - m!) * 10 * n!,
        vm2 = (m! - f!) * 10 * n!;
      check(vm1 + vm2, c! - n! * im! + vm1 - r!);
    }
    if (q.prompt.startsWith("Decision stress:")) {
      const [, b, t, v, ceil] = q.prompt
        .match(
          /receipts (\d+), target (\d+), additional net (\d+).*funded ceiling (\d+)/,
        )!
        .map(Number);
      let n = 0;
      while (b! + n * v! < t!) n++;
      check(n, t! - (b! + ceil! * v!));
    }
  }
  assert.equal(verified, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "only appends to the intact private seven-unit draft; edits and learner history are preserved",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback hedge controls rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeControls(tx), false);
            const u = await tx.user.create({
              data: {
                email: "controls-rehearsal@example.test",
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
              provisionDerivativeBinomial,
            ])
              assert.ok(await fn(tx));
            assert.equal(await provisionDerivativeControls(tx), false);
            assert.ok(await provisionDerivativeBsm(tx));
            await tx.module.update({
              where: { id: prior },
              data: { order: 8 },
            });
            assert.equal(await provisionDerivativeControls(tx), false);
            await tx.module.update({
              where: { id: prior },
              data: { order: 7 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeControls(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            const lesson = await tx.session.update({
              where: { id: prior + "-introduction" },
              data: { contentVi: "Ghi chú giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: course,
                userId: u.id,
                enrolledAt: new Date("2025-05-01T10:00:00Z"),
                progressPercentage: 70,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { sessionId: lesson.id, userId: u.id, readingSeconds: 99 },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                sessionId: lesson.id,
                userId: u.id,
                courseId: course,
                completedAt: new Date("2025-05-02T11:00:00Z"),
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
              data: { promptVi: "Câu hỏi đã điều chỉnh." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: u.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.ok(await provisionDerivativeControls(tx));
            assert.equal(await provisionDerivativeControls(tx), false);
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
                [binomial, 6, 11],
                [prior, 7, 11],
                [unit, 8, 11],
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
