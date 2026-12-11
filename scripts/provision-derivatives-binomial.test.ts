import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { derivativeBinomial } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial";
import { derivativeBinomialReview } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial-review";
import {
  replicationWorkshop,
  stoppingPractice,
} from "../packages/db/prisma/learning-content/derivatives-analysis/binomial-workshops";
import {
  derivativeMechanicsId as mechanics,
  derivativeHedgingId as hedge,
  derivativeForwardId as forward,
  derivativeSwapsId as swaps,
  derivativeOptionsId as prior,
  derivativeBinomialId as unit,
  derivativeBinomialReadings as readings,
  derivativesAnalysisId as course,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";
import {
  buildDerivativeBinomial,
  provisionDerivativesAnalysisDraft,
  provisionDerivativeHedging,
  provisionDerivativeForward,
  provisionDerivativeSwaps,
  provisionDerivativeOptions,
  provisionDerivativeBinomial,
} from "./provision-derivatives-analysis";

const previous = [mechanics, hedge, forward, swaps, prior];

test("six theory lessons precede practice and the readings and collapsed solutions are scoped to their lessons", () => {
  const module = buildDerivativeBinomial();
  const sessions = module.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(module.order, 6);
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
  const group = "derivative-binomial-readings";
  assert.ok(
    !courseReadings(course, previous).groups.some((g) => g.id === group),
  );
  assert.deepEqual(
    courseReadings(course, [...previous, unit])
      .groups.find((g) => g.id === group)
      ?.items.map((i) => i.source),
    urls,
  );
  for (const [i, lesson] of derivativeBinomial.lessons.entries()) {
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

test("replication and rollback reconcile both states, both exercise styles, and initial and conditional deltas", () => {
  const call = ((100 / 105) * 20 * 5) / 8;
  const stock = 50;
  const financing = (0 - 40) / 1.05;
  assert.ok(Math.abs(stock + financing - call) < 1e-10);
  assert.ok(Math.abs(60 + financing * 1.05 - 20) < 1e-10);
  assert.ok(Math.abs(40 + financing * 1.05) < 1e-10);
  const badReturn = 122;
  assert.deepEqual([badReturn - 120, badReturn - 80], [2, 42]);
  const q = 5 / 8;
  const euro = (2 * q * (1 - q) * 4 + (1 - q) ** 2 * 36) / 1.05 ** 2;
  const upContinue = (4 * (1 - q)) / 1.05;
  const downContinue = (q * 4 + (1 - q) * 36) / 1.05;
  assert.ok(upContinue > 0 && downContinue < 20);
  const amer = (q * upContinue + (1 - q) * 20) / 1.05;
  const delta = (upContinue - 20) / 40;
  const bank = (20 - 80 * delta) / 1.05;
  assert.ok(Math.abs(100 * delta + bank - amer) < 1e-10);
  assert.ok(Math.abs(120 * delta + 1.05 * bank - upContinue) < 1e-10);
  for (const lang of [0, 1] as const) {
    const f = (x: number, d: number) =>
      new Intl.NumberFormat(lang ? "vi-VN" : "en-US", {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
      })
        .format(x)
        .replace("-", "−");
    for (const [x, d] of [
      [call, 6],
      [financing, 6],
      [q, 3],
      [1.05, 2],
    ])
      assert.ok(replicationWorkshop[lang].includes(f(x!, d!)));
    for (const x of [
      euro,
      upContinue,
      downContinue,
      amer,
      amer - euro,
      delta,
      bank,
      -1 / 12,
      -1,
    ])
      assert.ok(stoppingPractice[lang].includes(f(x, 4)), String(x));
  }
});

test("100 questions rotate, with all 50 computational answers recomputed from the displayed English inputs and checked against Vietnamese keys", () => {
  const { questions, blueprint, seconds } = derivativeBinomialReview();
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
  let verified = 0;
  const round = (v: number) => Number(v.toFixed(4));
  for (const q of questions) {
    assert.ok(q.promptVi && q.prompt !== q.promptVi);
    const a = q.definition,
      b = q.definitionVi;
    assert.ok(b);
    if (!("options" in a) || !("options" in b)) continue;
    assert.equal(new Set(a.options).size, 4, q.prompt);
    assert.equal(new Set(b.options).size, 4, q.promptVi);
    assert.deepEqual(a.correct, b.correct);
    const chosen = a.correct
      .map((i) => Number(a.options[i]!.split(": ").at(-1)))
      .sort((l, r) => l - r);
    const chosenVi = b.correct
      .map((i) => Number(b.options[i]!.split(": ").at(-1)!.replace(",", ".")))
      .sort((l, r) => l - r);
    const check = (...values: number[]) => {
      verified++;
      assert.deepEqual(
        chosen,
        values.map(round).sort((l, r) => l - r),
        q.prompt,
      );
      assert.deepEqual(chosenVi, chosen, q.promptVi);
    };
    if (q.prompt.startsWith("Stock multipliers")) {
      const rate = Number(q.prompt.match(/return R=(\d+\.\d+)/)?.[1]);
      check((rate * 100 - 85) / 40);
    }
    if (q.prompt.startsWith("One-step call")) {
      const [, s, up, down, k] = q.prompt
        .match(/stock (\d+) now, tomorrow (\d+) or (\d+), strike (\d+)/)!
        .map(Number);
      const delta =
        (Math.max(0, up! - k!) - Math.max(0, down! - k!)) / (up! - down!);
      const claimValue =
        (Math.max(0, up! - k!) * (1.05 * s! - down!)) / (up! - down!) / 1.05;
      check(delta, claimValue - delta * s!);
    }
    if (q.prompt.startsWith("Two-step European put")) {
      const [, u, m, d, k] = q.prompt
        .match(/terminal stock ([\d.]+), ([\d.]+), ([\d.]+); K=(\d+)/)!
        .map(Number);
      const put = (s: number) => Math.max(0, k! - s);
      check(
        (((5 * put(u!) + 3 * put(m!)) / 8) * 20) / 21,
        (((5 * put(m!) + 3 * put(d!)) / 8) * 20) / 21,
      );
    }
    if (q.prompt.startsWith("American put on")) {
      const k = Number(q.prompt.match(/K=(\d+)/)?.[1]);
      const h = (s: number) => Math.max(0, k - s);
      const stateUp = 25 / 42,
        stateDown = 15 / 42;
      const aUp = Math.max(h(120), stateUp * h(144) + stateDown * h(96));
      const aDown = Math.max(h(80), stateUp * h(96) + stateDown * h(64));
      check(Math.max(h(100), stateUp * aUp + stateDown * aDown), aDown);
    }
    if (q.prompt.startsWith("Invalid one-step tree")) {
      const [, s, up, down, r] = q.prompt
        .match(/S=(\d+), next prices (\d+) and (\d+), R=(\d+\.\d+)/)!
        .map(Number);
      check(s! * r! - up!, s! * r! - down!);
    }
  }
  assert.equal(verified, 50);
});

const url = process.env.DERIVATIVES_ANALYSIS_TEST_DATABASE_URL;
test(
  "appends only to the five correctly ordered private units and preserves existing learner and instructor work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback binomial rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionDerivativeBinomial(tx), false);
            const u = await tx.user.create({
              data: {
                email: "binomial-rehearsal@example.test",
                passwordHash: "local only",
                roles: [],
              },
            });
            await provisionDerivativesAnalysisDraft(tx, u.id);
            await provisionDerivativeHedging(tx);
            await provisionDerivativeForward(tx);
            await provisionDerivativeSwaps(tx);
            assert.equal(await provisionDerivativeBinomial(tx), false);
            assert.ok(await provisionDerivativeOptions(tx));
            await tx.module.update({
              where: { id: prior },
              data: { order: 6 },
            });
            assert.equal(await provisionDerivativeBinomial(tx), false);
            await tx.module.update({
              where: { id: prior },
              data: { order: 5 },
            });
            await tx.course.update({
              where: { id: course },
              data: { isPublished: true },
            });
            assert.equal(await provisionDerivativeBinomial(tx), false);
            await tx.course.update({
              where: { id: course },
              data: { isPublished: false },
            });
            const lesson = await tx.session.update({
              where: { id: prior + "-introduction" },
              data: { contentVi: "Giảng viên sửa phần mở đầu." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: course,
                userId: u.id,
                enrolledAt: new Date("2025-01-01T10:00:00Z"),
                progressPercentage: 56,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { sessionId: lesson.id, userId: u.id, readingSeconds: 89 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                sessionId: lesson.id,
                userId: u.id,
                courseId: course,
                completedAt: new Date("2025-01-03T12:00:00Z"),
              },
            });
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: prior + "-review" },
            });
            const item = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: exam.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: item.id },
              data: { promptVi: "Câu hỏi của giảng viên." },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exam.id,
                userId: u.id,
                deadlineAt: new Date(),
                questions: [{ id: edited.id, prompt: edited.promptVi }],
              },
            });
            assert.ok(await provisionDerivativeBinomial(tx));
            assert.equal(await provisionDerivativeBinomial(tx), false);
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
                [prior, 5, 11],
                [unit, 6, 11],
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
