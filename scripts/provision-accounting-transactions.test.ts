import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  accountingTransactionReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  accountingTransactions,
  transactionsId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/transactions";
import { accountingTransactionsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/transactions-review";
import { juneJournal } from "../packages/db/prisma/learning-content/principles-of-accounting/transaction-workshop";
import {
  buildAccountingTransactions,
  provisionAccountingDraft,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("the June journal reconciles to the ledger and distinguishes totals from a wrong-account error", () => {
  const balances: Record<string, number> = {};
  let gross = 0;
  for (const { date, entries } of juneJournal) {
    assert.equal(
      entries.reduce((sum, [, value]) => sum + value, 0),
      0,
      date,
    );
    for (const [account, value] of entries) {
      balances[account] = (balances[account] ?? 0) + value;
      if (value > 0) gross += value;
    }
  }
  const columns = (values: Record<string, number>) =>
    Object.values(values).reduce<[number, number]>(
      ([dr, cr], x) => (x > 0 ? [dr + x, cr] : [dr, cr - x]),
      [0, 0],
    );
  assert.deepEqual(balances, {
    cash: 24,
    receivable: 6,
    equipment: 18,
    payable: -7,
    deposit: -3,
    capital: -30,
    revenue: -10,
    rent: 2,
  });
  assert.equal(gross, 72);
  assert.deepEqual(columns(balances), [50, 50]);
  assert.deepEqual(
    columns({ ...balances, deposit: 0, revenue: -13 }),
    [50, 50],
  );
  assert.deepEqual(
    columns({ cash: 15, receivable: 7, rent: 3, capital: -16, revenue: -9 }),
    [25, 25],
  );
  assert.deepEqual(
    columns({ cash: 15, receivable: 7, rent: -3, capital: -16, revenue: -9 }),
    [22, 28],
  );
});

test("four theory lessons precede the original workshop; relevant readings and solution boundaries match across languages", () => {
  const module = buildAccountingTransactions();
  const sessions = module.sessions?.create;
  assert.equal(module.order, 2);
  assert.ok(Array.isArray(sessions));
  assert.deepEqual(
    sessions.map(({ type }) => type),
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
  assert.equal(sessions.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const readings = [
    [],
    [book.equation],
    [book.cycle, book.analysis],
    [book.journal],
    [book.trial],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [index, lesson] of accountingTransactions.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        readings[index]!.map(([, href]) => href),
      );
      const answers = [
        ...body.matchAll(
          /::reading-answer\s+([\s\S]*?)\s+::end-reading-answer/g,
        ),
      ];
      assert.equal(answers.length, index === 5 ? 2 : index === 6 ? 5 : 0);
      if (index === 5) {
        assert.match(answers[0]![1]!, /\*\*50\*\*/);
        assert.match(answers[1]![1]!, /22[^\n]+28/);
      }
    }
  }
});

test("the review supports ten non-repeating forms with complete, unambiguous keys in both languages", () => {
  const { blueprint, questions } = accountingTransactionsReview();
  for (const {
    definition,
    definitionVi,
    kind,
    prompt,
    promptVi,
  } of questions) {
    assert.ok(promptVi && promptVi !== prompt && definitionVi);
    if (kind === "MATCHING") {
      for (const shape of [definition, definitionVi]) {
        assert.equal(new Set(shape.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(shape.pairs?.map(({ right }) => right)).size, 3);
      }
    } else {
      assert.equal(new Set(definition.options).size, 4);
      assert.equal(new Set(definitionVi.options).size, 4);
      assert.equal(
        definition.correct?.length,
        kind === "SINGLE_CHOICE" ? 1 : 2,
      );
      assert.deepEqual(definition.correct, definitionVi.correct);
    }
  }
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const form = drawQuestions(blueprint, questions, seen, (values) => values);
    assert.equal(form.length, 10);
    for (const { id, vi } of form) {
      assert.ok(vi?.prompt && !seen.has(id));
      seen.add(id);
    }
  }
});

const url = process.env.ACCOUNTING_TEST_DATABASE_URL;
test(
  "append to an existing draft once; preserve instructor changes and enrollment, and do not append to a published course",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting transactions fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(await provisionAccountingTransactions(tx), false);
            const author = await tx.user.create({
              data: {
                email: "accounting-transactions-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            assert.equal(await provisionAccountingDraft(tx, author.id), true);
            const intro = await tx.session.update({
              where: { id: `${accountingId}-foundations-introduction` },
              data: { contentVi: "Nội dung giữ nguyên khi thêm phần mới." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: accountingId,
                userId: author.id,
                progressPercentage: 25,
              },
            });
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: true },
            });
            assert.equal(await provisionAccountingTransactions(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingTransactions(tx), true);
            assert.equal(await provisionAccountingTransactions(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: intro.id } }),
              intro,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            const stored = await tx.module.findUniqueOrThrow({
              where: { id: transactionsId },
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
            });
            assert.equal(stored.order, 2);
            assert.equal(stored.sessions.length, 8);
            assert.equal(
              stored.sessions.at(-1)?.learnBank?._count.questions,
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
