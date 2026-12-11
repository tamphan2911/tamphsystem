import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  juneBeforeAdjustments,
  juneAdjustments,
} from "../packages/db/prisma/learning-content/principles-of-accounting/adjustment-workshop";
import {
  accountingAdjustments,
  adjustmentsId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/adjustments";
import { accountingAdjustmentsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/adjustments-review";
import {
  accountingAdjustmentReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import { juneJournal } from "../packages/db/prisma/learning-content/principles-of-accounting/transaction-workshop";
import {
  buildAccountingAdjustments,
  provisionAccountingAdjustments,
  provisionAccountingDraft,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("adjustments start at the expanded Chapter 3 ledger and keep cash apart from income", () => {
  const expanded = Object.fromEntries(
    Object.keys(juneBeforeAdjustments).map((account) => [account, 0]),
  );
  for (const { entries } of juneJournal)
    for (const [account, value] of entries) expanded[account]! += value;
  expanded.insurance = 6;
  expanded.deposit! -= 6;
  assert.deepEqual(expanded, juneBeforeAdjustments);
  const final = { ...juneBeforeAdjustments };
  for (const { lines } of juneAdjustments) {
    assert.equal(
      lines.map(([, amount]) => amount).reduce<number>((a, b) => a + b, 0),
      0,
    );
    for (const [account, amount] of lines) final[account] += amount;
  }
  assert.deepEqual(final, {
    cash: 24,
    receivable: 10,
    insurance: 5,
    equipment: 18,
    accumulated: -0.5,
    payable: -7,
    deposit: -7,
    wagesPayable: -2,
    capital: -30,
    revenue: -16,
    rent: 2,
    insuranceExpense: 1,
    wageExpense: 2,
    depreciation: 0.5,
  });
  const columnTotals = (balances: Record<string, number>) =>
    Object.values(balances).reduce<[number, number]>(
      ([dr, cr], value) => (value > 0 ? [dr + value, cr] : [dr, cr - value]),
      [0, 0],
    );
  assert.deepEqual(columnTotals(expanded), [56, 56]);
  assert.deepEqual(columnTotals(final), [62.5, 62.5]);
  assert.equal(
    -final.revenue -
      final.rent -
      final.insuranceExpense -
      final.wageExpense -
      final.depreciation,
    10.5,
  );
  assert.equal(final.equipment + final.accumulated, 17.5);
  assert.equal(final.cash, expanded.cash);
});

test("assigned readings and solutions follow the adjusted trial balance teaching path", () => {
  const stored = buildAccountingAdjustments().sessions?.create;
  assert.ok(Array.isArray(stored));
  assert.deepEqual(
    stored.map(({ type }) => type),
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
  assert.equal(stored.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const readings = [
    [],
    [book.cutOff],
    [book.types],
    [book.posting],
    [book.balance],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of accountingAdjustments.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        readings[i]!.map(([, href]) => href),
      );
      const solutions = [
        ...body.matchAll(
          /::reading-answer\s+([\s\S]*?)\s+::end-reading-answer/g,
        ),
      ];
      assert.equal(solutions.length, i === 5 ? 2 : i === 6 ? 5 : 0);
      if (i === 5) {
        for (const amount of [62.5, 10.5, 17.5, 24, 7]) {
          const formatted = String(amount).replace(
            ".",
            field === "contentVi" ? "," : ".",
          );
          assert.ok(solutions[0]![1]!.includes(`**${formatted}**`));
        }
        assert.ok(solutions[1]![1]!.includes("5 − 3 − 1 = **1**"));
      }
    }
  }
});

test("the bilingual review retains answer-key parity and ten non-repeating forms", () => {
  const { blueprint, questions } = accountingAdjustmentsReview();
  for (const {
    definition,
    definitionVi,
    prompt,
    promptVi,
    kind,
  } of questions) {
    assert.ok(definitionVi && promptVi && promptVi !== prompt);
    for (const shape of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(shape.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(shape.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(shape.options).size, 4);
        assert.equal(shape.correct?.length, kind === "SINGLE_CHOICE" ? 1 : 2);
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
  "Chapter 4 requires the ordered private draft and preserves earlier progress and content",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback adjustment fixtures");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-adjustments-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            assert.equal(await provisionAccountingDraft(tx, author.id), true);
            assert.equal(await provisionAccountingAdjustments(tx), false);
            assert.equal(await provisionAccountingTransactions(tx), true);
            const previousModule = `${accountingId}-transactions`;
            const edited = await tx.session.update({
              where: { id: `${previousModule}-introduction` },
              data: { contentVi: "Giữ nội dung đã sửa." },
            });
            const learner = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 37,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                sessionId: edited.id,
              },
            });
            await tx.module.update({
              where: { id: previousModule },
              data: { order: 3 },
            });
            assert.equal(await provisionAccountingAdjustments(tx), false);
            await tx.module.update({
              where: { id: previousModule },
              data: { order: 2 },
            });
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: true },
            });
            assert.equal(await provisionAccountingAdjustments(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingAdjustments(tx), true);
            assert.equal(await provisionAccountingAdjustments(tx), false);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: learner.id } }),
              learner,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            const module = await tx.module.findUniqueOrThrow({
              where: { id: adjustmentsId },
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
            assert.equal(module.order, 3);
            assert.equal(module.sessions.length, 8);
            assert.equal(
              module.sessions.at(-1)?.learnBank?._count.questions,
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
