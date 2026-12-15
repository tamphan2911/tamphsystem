import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentPolicyReview } from "../packages/db/prisma/learning-content/financial-investment/policy-review";
import { investmentPolicy } from "../packages/db/prisma/learning-content/financial-investment/policy";
import {
  financialInvestmentId,
  investmentPolicyId,
  investmentPolicyReadings,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";
import {
  buildInvestmentPolicy,
  provisionFinancialInvestmentDraft,
} from "./provision-financial-investment";

test("theory precedes practice and only the five assigned lessons link to outside support", () => {
  const lessons = buildInvestmentPolicy().sessions?.create;
  assert.ok(Array.isArray(lessons));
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
  const urls = Object.values(investmentPolicyReadings).map(([, url]) => url);
  const sidebar = courseReadings(financialInvestmentId, [investmentPolicyId]);
  assert.equal(sidebar.book?.title, "Total Portfolio Management");
  assert.ok(sidebar.groups[0]?.items.every((item) => String(item.pdf).includes("investment-elkamhi-")));
  for (const [i, lesson] of investmentPolicy.lessons.entries()) {
    assert.notEqual(lesson.content, lesson.contentVi);
    for (const text of [lesson.content, lesson.contentVi]) {
      assert.deepEqual(
        text.match(/https:\/\/[^)]+/g) ?? [],
        urls[i - 1] ? [urls[i - 1]] : [],
      );
      assert.equal(
        readingBlocks(text).filter(({ kind }) => kind === "answer").length,
        i === 8 ? 7 : i === 6 || i === 7 ? 1 : 0,
      );
    }
  }
});

test("cash, return, stress and benchmark workshop results reconcile in both languages", () => {
  const weighted = (weights: number[], returns: number[]) =>
    weights.reduce((sum, weight, i) => sum + weight * returns[i]!, 0) / 100;
  const a = [35, 45, 20],
    b = [55, 35, 10];
  for (const [weights, cash, expected, stress] of [
    [a, 240, 6.0, -8.1],
    [b, 120, 7.0, -11.3],
  ] as const) {
    assert.equal((1200 * weights[2]!) / 100, cash);
    assert.equal(weighted(weights, [9, 5, 3]).toFixed(2), expected.toFixed(2));
    assert.equal(weighted(weights, [-18, -4, 0]).toFixed(2), stress.toFixed(2));
  }
  assert.equal(weighted(a, [8, 2.5, 1]), 4.125);
  assert.equal((4.6 - weighted(a, [8, 2.5, 1])).toFixed(3), "0.475");
  const workshop = investmentPolicy.lessons.find(
    (s) => s.key === "policy-workshop",
  )!;
  assert.match(workshop.content, /\*\*4\.125%\*\*/);
  assert.match(workshop.contentVi, /\*\*4,125%\*\*/);
  const practice = investmentPolicy.lessons.find(
    (s) => s.key === "policy-practice",
  )!;
  const candidates = [
    [45, 35, 20],
    [35, 55, 10],
    [35, 45, 20],
  ];
  for (const [i, w] of candidates.entries()) {
    const cash = (1000 * w[2]!) / 100;
    const ret = weighted(w, [10, 5, 2]);
    const stress = weighted(w, [-20, -5, 0]);
    assert.equal(cash >= 140 && ret >= 6.3 && stress >= -10, false);
    const key = ["K", "L", "M"][i];
    assert.ok(
      practice.content.includes(
        `| ${key} | ${cash} | ${ret.toFixed(2)}% | −${(-stress).toFixed(2)}% |`,
      ),
    );
    assert.ok(
      practice.contentVi.includes(
        `| ${key} | ${cash} | ${ret.toFixed(2).replace(".", ",")}% | −${(-stress).toFixed(2).replace(".", ",")}% |`,
      ),
    );
  }
  assert.equal((6.3 - weighted(candidates[2]!, [10, 5, 2])).toFixed(2), "0.15");
  assert.equal(220 - (1000 * candidates[2]![2]!) / 100, 20);
});

test("100 distinct bilingual review items form ten balanced, non-repeating attempts", () => {
  const { blueprint, questions, seconds } = investmentPolicyReview();
  assert.equal(questions.length, 100);
  assert.equal(seconds, 32 * 60);
  const seen = new Set<string>();
  for (const q of questions) {
    assert.equal(q.poolKey, investmentPolicyId);
    assert.ok(q.promptVi && q.promptVi !== q.prompt);
    assert.ok(q.definitionVi);
    for (const d of [q.definition, q.definitionVi!]) {
      for (const values of [
        d.options,
        d.pairs?.map((p) => p.left),
        d.pairs?.map((p) => p.right),
      ])
        if (values) assert.equal(new Set(values).size, values.length, q.prompt);
    }
    assert.deepEqual(q.definitionVi.correct, q.definition.correct);
  }
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(form.length, 10);
    assert.equal(
      form.reduce((total, q) => total + q.points, 0),
      22,
    );
    for (const q of form) {
      assert.ok(q.vi && !seen.has(q.id));
      seen.add(q.id);
    }
  }
  assert.equal(seen.size, questions.length);
  const answers = (prefix: string) => {
    const q = questions.find((row) => row.prompt.startsWith(prefix));
    assert.ok(q, prefix);
    return q.definition
      .correct!.map((n) => q.definition.options![n])
      .join(" / ");
  };
  assert.equal(answers("A grant of 110 million"), "33 million VND");
  assert.match(answers("A portfolio earns 6%"), /3\.92%/);
  assert.match(answers("The one-quarter policy weights are 32%"), /4\.88%/);
  assert.match(
    answers("A 1,000 million VND fund is considering 46%"),
    /6\.91%.*10\.84%|10\.84%.*6\.91%/,
  );
  assert.match(
    answers("The approved VND total-return benchmark earns 4.25%"),
    /−0\.25 points/,
  );
});

const url = process.env.FINANCIAL_INVESTMENT_TEST_DATABASE_URL;
test(
  "opening provision creates only a private course and never replaces stored work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback investment policy rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionFinancialInvestmentDraft(tx), false);
            const user = await tx.user.create({
              data: {
                email: "financial-investment-test@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              true,
            );
            const course = await tx.course.findUniqueOrThrow({
              where: { id: financialInvestmentId },
              include: {
                modules: {
                  include: { sessions: { orderBy: { order: "asc" } } },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.level, "ADVANCED");
            assert.equal(course.modules.length, 1);
            assert.equal(course.modules[0]?.sessions.length, 10);
            const first = await tx.session.update({
              where: { id: course.modules[0]!.sessions[0]!.id },
              data: { contentVi: "Bản đã sửa của giảng viên." },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${investmentPolicyId}-review` },
            });
            const question = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: exercise.sessionId } },
            });
            const revised = await tx.learnBankQuestion.update({
              where: { id: question.id },
              data: { promptVi: "Câu hỏi đã chỉnh." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: course.id,
                progressPercentage: 10,
              },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: course.id,
                sessionId: first.id,
                completedAt: new Date("2025-04-01T09:00:00Z"),
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: user.id,
                deadlineAt: new Date(),
                questions: [{ id: question.id, prompt: revised.promptVi }],
              },
            });
            assert.equal(
              await provisionFinancialInvestmentDraft(tx, user.id),
              false,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: first.id } }),
              first,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: question.id },
              }),
              revised,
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
        (err) => err === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
