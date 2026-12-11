import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { accountingFoundationsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/foundations-review";
import {
  accountingFoundations,
  foundationsId,
  foundationsWorkedRows,
} from "../packages/db/prisma/learning-content/principles-of-accounting/foundations";
import {
  accountingFoundationsReadings,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingFoundations,
  provisionAccountingDraft,
} from "./provision-principles-of-accounting";

test("foundations puts the assigned textbook passages and checks in the teaching order", () => {
  const lessons = buildAccountingFoundations().sessions?.create;
  assert.ok(Array.isArray(lessons));
  assert.deepEqual(
    lessons.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(lessons.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const book = accountingFoundationsReadings;
  const assigned = [
    [book.purpose, book.roles],
    [book.statements],
    [book.elements],
    [book.preparation],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, sources] of assigned.entries()) {
      const body = accountingFoundations.lessons[i + 1]![field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        sources.map((source) => source[1]),
      );
      if (i >= 4) {
        const answerBlocks = [
          ...body.matchAll(
            /::reading-answer\s+([\s\S]*?)\s+::end-reading-answer/g,
          ),
        ];
        assert.equal(answerBlocks.length, i === 4 ? 2 : 5);
        assert.ok(answerBlocks.every(([, answer]) => answer!.length > 75));
      }
    }
  }
});

test("the March case balances for every event and the two localizations report the reconciled results", () => {
  let assets = 0,
    liabilities = 0,
    profit = 0,
    equity = 0,
    cash = 0;
  const flows = { operating: 0, investing: 0, financing: 0 };
  for (const [
    ,
    ,
    money,
    receivable,
    equipment,
    prepaid,
    wages,
    loan,
    netIncome,
    contribution,
    withdrawal,
    activity,
  ] of foundationsWorkedRows) {
    assert.equal(
      money + receivable + equipment + prepaid,
      wages + loan + netIncome + contribution + withdrawal,
    );
    assets += money + receivable + equipment + prepaid;
    liabilities += wages + loan;
    profit += netIncome;
    equity += netIncome + contribution + withdrawal;
    cash += money;
    if (activity) flows[activity] += money;
    else assert.equal(money, 0);
  }
  assert.deepEqual(
    { assets, liabilities, profit, equity, cash, ...flows },
    {
      assets: 69,
      liabilities: 22,
      profit: 12,
      equity: 47,
      cash: 45,
      operating: 5,
      investing: -15,
      financing: 55,
    },
  );
  for (const body of [
    accountingFoundations.lessons[5]!.content,
    accountingFoundations.lessons[5]!.contentVi,
  ]) {
    const solved = body
      .split("::reading-answer")[1]!
      .split("::end-reading-answer")[0]!;
    for (const value of [
      assets,
      liabilities,
      profit,
      equity,
      cash,
      flows.operating,
      flows.financing,
    ]) {
      assert.ok(
        solved.includes(`**${value}**`),
        `missing solution value ${value}`,
      );
    }
    assert.match(solved, /12 − 5 \+ 2 − 4 = 5/);
  }
});

test("chapter review draws ten distinct bilingual forms with equivalent answer keys", () => {
  const { blueprint, questions, seconds } = accountingFoundationsReview();
  assert.equal(seconds, 1920);
  for (const question of questions) {
    assert.ok(question.promptVi && question.promptVi !== question.prompt);
    assert.ok(question.definitionVi);
    const { correct, options, pairs } = question.definition;
    const translated = question.definitionVi;
    if (pairs) {
      assert.equal(pairs.length, 3);
      assert.equal(new Set(pairs.map(({ right }) => right)).size, 3);
      assert.equal(
        new Set(translated.pairs?.map(({ right }) => right)).size,
        3,
      );
    } else {
      assert.equal(new Set(options).size, 4);
      assert.equal(new Set(translated.options).size, 4);
      assert.equal(correct?.length, question.kind === "SINGLE_CHOICE" ? 1 : 2);
      assert.deepEqual(translated.correct, correct);
    }
  }
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (rows) => rows);
    assert.equal(form.length, 10);
    for (const question of form) {
      assert.ok(!seen.has(question.id));
      assert.ok(question.vi?.prompt);
      seen.add(question.id);
    }
  }
});

const url = process.env.ACCOUNTING_TEST_DATABASE_URL;
test(
  "draft provisioning leaves existing course work, enrollments and completions unchanged",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting fixtures");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-provision-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            assert.equal(await provisionAccountingDraft(tx), false);
            assert.equal(await provisionAccountingDraft(tx, author.id), true);
            const first = await tx.session.update({
              where: { id: `${foundationsId}-introduction` },
              data: { contentVi: "Nội dung giảng viên đã sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: accountingId,
                userId: author.id,
                progressPercentage: 15,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: accountingId,
                userId: author.id,
                sessionId: first.id,
              },
            });
            assert.equal(await provisionAccountingDraft(tx, author.id), false);
            const course = await tx.course.findUniqueOrThrow({
              where: { id: accountingId },
              include: {
                enrollmentCodes: true,
                enrollments: true,
                completions: true,
                modules: {
                  include: {
                    sessions: {
                      orderBy: { order: "asc" },
                      include: {
                        learnBank: {
                          include: { _count: { select: { questions: true } } },
                        },
                      },
                    },
                  },
                },
              },
            });
            assert.equal(course.isPublished, false);
            assert.equal(course.level, "BASIC");
            assert.equal(course.enrollmentCodes.length, 0);
            assert.deepEqual(course.enrollments, [enrollment]);
            assert.deepEqual(course.completions, [completion]);
            assert.equal(course.modules.length, 1);
            assert.equal(course.modules[0]!.sessions.length, 8);
            assert.equal(
              course.modules[0]!.sessions[0]!.contentVi,
              first.contentVi,
            );
            assert.equal(
              course.modules[0]!.sessions.at(-1)?.learnBank?._count.questions,
              100,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
