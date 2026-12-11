import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  accountingCashReceivables,
  cashReceivablesId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/cash-receivables";
import { accountingCashReceivablesReview } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-receivables-review";
import {
  reconciliationCase,
  beforeAllowance,
  receivableAging,
} from "../packages/db/prisma/learning-content/principles-of-accounting/cash-workshops";
import {
  accountingCashReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingCashReceivables,
  provisionAccountingAdjustments,
  provisionAccountingCashReceivables,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingInventory,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("cash balances and receivable estimates reproduce both workshop solutions", () => {
  const c = reconciliationCase;
  const fixed = (n: number) => Math.round(n * 10) / 10;
  const bank = fixed(c.bank + c.depositInTransit - c.notCleared);
  const books = fixed(
    c.book + c.customerTransfer - c.bankFee - c.returnedCustomerPayment,
  );
  assert.equal(bank, 122.2);
  assert.equal(books, bank);
  assert.equal(fixed(c.customerTransfer - c.returnedCustomerPayment), 7.5);
  const loss = receivableAging.map(
    ({ balance, risk }) => (balance * risk) / 100,
  );
  assert.deepEqual(loss, [1.2, 1.6, 3, 4]);
  const target = fixed(loss.reduce((sum, n) => sum + n, 0));
  const expense = fixed(target - beforeAllowance);
  const gross = receivableAging.reduce<number>(
    (sum, { balance }) => sum + balance,
    0,
  );
  const net = fixed(gross - target);
  assert.deepEqual([target, expense, net], [9.8, 6.6, 180.2]);
  assert.equal(fixed(gross - 2.5 - (target - 2.5)), net);
  assert.equal(5 - -1, 6);
  for (const field of ["content", "contentVi"] as const) {
    const sought = (n: number) =>
      `**${String(n).replace(".", field === "contentVi" ? "," : ".")}**`;
    const bankSolution =
      accountingCashReceivables.lessons[5]![field].split(
        "::reading-answer",
      )[1]!;
    assert.equal(bankSolution.split(sought(bank)).length, 3);
    const allowanceSolution =
      accountingCashReceivables.lessons[6]![field].split(
        "::reading-answer",
      )[1]!;
    for (const n of [target, expense, net])
      assert.ok(allowanceSolution.includes(sought(n)));
  }
});

test("bank and allowance theory precede two separate workshops with bilingual collapsed solutions", () => {
  const built = buildAccountingCashReceivables().sessions?.create;
  assert.ok(Array.isArray(built));
  assert.deepEqual(
    built.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_TEXT",
      "LESSON_WORKSHOP",
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  const links = [
    [],
    [book.controls, book.roles],
    [book.reconciliation],
    [book.allowance],
    [book.allowance],
    [],
    [],
    [book.bankPractice, book.allowancePractice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of accountingCashReceivables.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, href]) => href),
      );
      assert.equal(
        [
          ...body.matchAll(
            /::reading-answer\s+[\s\S]*?\s+::end-reading-answer/g,
          ),
        ].length,
        i === 5 || i === 6 ? 2 : i === 7 ? 5 : 0,
      );
    }
  }
  assert.equal(built.at(-1)?.assessmentKind, "SECTION_REVIEW");
});

test("the cash and receivables review supports ten distinct bilingual draws", () => {
  const { blueprint, questions } = accountingCashReceivablesReview();
  for (const {
    definition,
    definitionVi,
    prompt,
    promptVi,
    kind,
  } of questions) {
    assert.ok(definitionVi && promptVi && promptVi !== prompt);
    for (const copy of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(copy.options).size, 4);
        assert.equal(
          new Set(copy.correct).size,
          kind === "SINGLE_CHOICE" ? 1 : 2,
        );
        assert.ok(copy.correct?.every((i) => i >= 0 && i < 4));
      }
    }
    assert.deepEqual(definition.correct, definitionVi.correct);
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
  "add the sixth unit only to the ordered, unpublished draft and preserve existing work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting cash fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-cash-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, author.id);
            await provisionAccountingTransactions(tx);
            await provisionAccountingAdjustments(tx);
            await provisionAccountingClosing(tx);
            assert.equal(await provisionAccountingCashReceivables(tx), false);
            await provisionAccountingInventory(tx);
            const edited = await tx.session.update({
              where: { id: `${accountingId}-inventory-introduction` },
              data: { contentVi: "Giữ bản hiệu chỉnh của giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 55,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                sessionId: edited.id,
              },
            });
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: true },
            });
            assert.equal(await provisionAccountingCashReceivables(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingCashReceivables(tx), true);
            assert.equal(await provisionAccountingCashReceivables(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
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
            const course = await tx.course.findUniqueOrThrow({
              where: { id: accountingId },
              include: {
                modules: {
                  orderBy: { order: "asc" },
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
            assert.equal(course.modules.length, 6);
            assert.equal(course.modules.at(-1)?.id, cashReceivablesId);
            assert.equal(course.modules.at(-1)?.sessions.length, 9);
            assert.equal(
              course.modules.at(-1)?.sessions.at(-1)?.learnBank?._count
                .questions,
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
