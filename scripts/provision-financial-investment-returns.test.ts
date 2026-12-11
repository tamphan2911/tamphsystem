import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentReturnReview } from "../packages/db/prisma/learning-content/financial-investment/return-review";
import {
  allocationPractice,
  returnsWorkshop,
} from "../packages/db/prisma/learning-content/financial-investment/return-workshops";
import { investmentReturns } from "../packages/db/prisma/learning-content/financial-investment/returns";
import {
  financialInvestmentId,
  investmentPolicyId,
  investmentReturnsId,
  investmentReturnReadings as r,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentReturns,
  provisionFinancialInvestmentDraft,
  provisionInvestmentReturns,
} from "./provision-financial-investment";

test("unit two adds five ordered theory lessons and links only the relevant sources", () => {
  const scope = buildInvestmentReturns();
  const sessions = scope.sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.equal(scope.order, 2);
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
  assert.equal(
    courseReadings(financialInvestmentId, [investmentPolicyId]).groups.length,
    1,
  );
  const group = courseReadings(financialInvestmentId, [
    investmentPolicyId,
    investmentReturnsId,
  ]).groups.find(({ id }) => id === "investment-return-readings");
  assert.deepEqual(
    group?.items.map(({ source }) => source),
    Object.values(r).map(([, href]) => href),
  );
  const expected = [
    [],
    [r.holding],
    [r.compounding],
    [r.probabilities],
    [r.allocation],
    [r.allocation],
    [],
    [],
    [r.practice],
  ];
  for (const [i, lesson] of investmentReturns.lessons.entries()) {
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)]+/g) ?? [],
        expected[i]?.map(([, href]) => href),
      );
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

test("nominal, compounded and real returns and constrained weights match both workshops", () => {
  const first = (115 - 100 + 5) / 100,
    second = (95 - 115 + 2.75) / 115;
  const linked = (1 + first) * (1 + second);
  assert.equal((100 * (linked - 1)).toFixed(2), "2.00");
  assert.equal((50 * (first + second)).toFixed(2), "2.50");
  assert.equal((100 * (Math.sqrt(linked) - 1)).toFixed(2), "1.00");
  assert.equal((100 * (linked / (1.04 * 1.03) - 1)).toFixed(2), "-4.78");
  assert.match(returnsWorkshop[0], /\*\*−4\.78%\*\*/);
  assert.match(returnsWorkshop[1], /\*\*−4,78%\*\*/);
  const states = [0.2, 0.08, -0.12];
  const calculate = (probs: number[]) => {
    const mean = probs.reduce((sum, p, i) => sum + p * states[i]!, 0);
    const variance = probs.reduce(
      (sum, p, i) => sum + p * (states[i]! - mean) ** 2,
      0,
    );
    const y = [4, 2].map((a) =>
      Math.min(0.65, Math.max(0, (mean - 0.03) / (variance * a))),
    );
    return { mean, variance, y };
  };
  const base = calculate([0.25, 0.5, 0.25]),
    shifted = calculate([0.2, 0.5, 0.3]);
  assert.equal(base.mean.toFixed(4), "0.0600");
  assert.equal(base.variance.toFixed(6), "0.013200");
  assert.equal(shifted.mean.toFixed(4), "0.0440");
  assert.equal(shifted.variance.toFixed(6), "0.013584");
  assert.deepEqual(
    shifted.y.map((y) => (100 * y).toFixed(2)),
    ["25.77", "51.53"],
  );
  const rows = base.y.map(
    (y, i) =>
      [
        i === 0 ? "P" : "Q",
        y,
        (1 - y) * 1000,
        100 * (0.03 + y * (base.mean - 0.03)),
        100 * y * Math.sqrt(base.variance),
      ] as const,
  );
  for (const [name, y, cash, mean, vol] of rows) {
    const fmt = (n: number) => n.toFixed(2);
    const row = `| ${fmt(100 * y)}% | ${fmt(cash)} | ${fmt(mean)}% | ${fmt(vol)}% |`;
    assert.ok(
      allocationPractice[0]
        .split("\n")
        .some((s) => s.startsWith(`| ${name} |`) && s.endsWith(row)),
    );
    assert.ok(
      allocationPractice[1]
        .split("\n")
        .some(
          (s) =>
            s.startsWith(`| ${name} |`) && s.endsWith(row.replace(/\./g, ",")),
        ),
    );
  }
});

test("review rotates 100 bilingual questions and grades cash caps, compounding and variance correctly", () => {
  const { blueprint, questions, seconds } = investmentReturnReview();
  assert.equal(seconds, 1920);
  assert.equal(questions.length, 100);
  const actual = new Set<string>();
  for (const q of questions) {
    assert.equal(q.poolKey, investmentReturnsId);
    assert.ok(q.promptVi && q.prompt !== q.promptVi && q.definitionVi);
    assert.deepEqual(q.definition.correct, q.definitionVi.correct);
    for (const d of [q.definition, q.definitionVi]) {
      for (const list of [
        d.options,
        d.pairs?.map((p) => p.left),
        d.pairs?.map((p) => p.right),
      ])
        if (list) assert.equal(new Set(list).size, list.length, q.prompt);
    }
  }
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, actual, (rows) => rows);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((total, q) => total + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !actual.has(q.id));
      actual.add(q.id);
    }
  }
  assert.equal(actual.size, 100);
  for (const q of questions) {
    const correct =
      q.definition.correct?.map((i) => q.definition.options![i]) ?? [];
    const y = q.prompt.match(/A=(\d+\.\d+)/);
    if (y) {
      const raw = 4 / Number(y[1]);
      assert.ok(
        correct.includes(
          `Unconstrained risky weight: ${(100 * raw).toFixed(2)}%`,
        ),
      );
      assert.ok(
        correct.includes(
          `Chosen risky weight: ${Math.min(60, 100 * raw).toFixed(2)}%`,
        ),
      );
    }
    const states = q.prompt.match(/return −10% or (\d+)%/);
    if (states) {
      const up = Number(states[1]);
      assert.ok(
        correct.includes(`Expected return: ${((up - 10) / 2).toFixed(2)}%`),
      );
      assert.ok(
        correct.includes(
          `Variance using decimal returns: ${((up + 10) ** 2 / 40000).toFixed(4)}`,
        ),
      );
    }
    const compound = q.prompt.match(
      /Two equal-length periods have returns (\d+)%/,
    );
    if (compound)
      assert.ok(
        correct.includes(
          `Linked return: ${(0.9 * Number(compound[1]) - 10).toFixed(2)}%`,
        ),
      );
  }
  assert.equal(
    questions.filter((q) =>
      q.prompt.includes("the mandate requires at least 40% cash"),
    ).length,
    10,
  );
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "unit two requires the private predecessor and preserves all existing learning records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback return unit rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionInvestmentReturns(tx), false);
            const user = await tx.user.create({
              data: {
                email: "investment-returns-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            const id = financialInvestmentId;
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            await tx.course.update({
              where: { id },
              data: { isPublished: true },
            });
            assert.equal(await provisionInvestmentReturns(tx), false);
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: investmentPolicyId },
              data: { order: 3 },
            });
            assert.equal(await provisionInvestmentReturns(tx), false);
            await tx.module.update({
              where: { id: investmentPolicyId },
              data: { order: 1 },
            });
            const intro = await tx.session.update({
              where: { id: `${investmentPolicyId}-introduction` },
              data: { contentVi: "Giảng viên đã chỉnh phần mở đầu." },
            });
            const prior = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${investmentPolicyId}-review` },
            });
            const q = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: prior.sessionId } },
            });
            const edited = await tx.learnBankQuestion.update({
              where: { id: q.id },
              data: { promptVi: "Đã sửa câu hỏi." },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: user.id, courseId: id, progressPercentage: 25 },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: id,
                sessionId: intro.id,
                completedAt: new Date("2025-02-01T08:00:00Z"),
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: prior.id,
                deadlineAt: new Date(),
                questions: [{ id: q.id, prompt: edited.promptVi }],
              },
            });
            assert.equal(await provisionInvestmentReturns(tx), true);
            assert.equal(await provisionInvestmentReturns(tx), false);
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
              [investmentPolicyId, investmentReturnsId],
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { sessionId: `${investmentReturnsId}-review` } },
              }),
              100,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: intro.id } }),
              intro,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({ where: { id: q.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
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
        (e) => e === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
