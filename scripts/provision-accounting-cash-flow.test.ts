import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  accountingCashFlow,
  cashFlowId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/cash-flow";
import { flowCase } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-flow-workshop";
import { accountingCashFlowReview } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-flow-review";
import {
  accountingCashFlowReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingCashFlow,
  provisionAccountingAdjustments,
  provisionAccountingCapital,
  provisionAccountingCashFlow,
  provisionAccountingCashReceivables,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingInventory,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("the wholesale cash statement reconciles from both methods and both balance sheets", () => {
  const { opening: o, closing: c, income, investing, financing } = flowCase;
  for (const b of [o, c]) {
    assert.equal(
      b.cash + b.receivables + b.inventory + b.equipment - b.depreciation,
      b.payables + b.wagesPayable + b.debt + b.equity,
    );
  }
  const ar = c.receivables - o.receivables,
    inventory = c.inventory - o.inventory,
    ap = c.payables - o.payables,
    wages = c.wagesPayable - o.wagesPayable;
  const profit =
    income.sales -
    income.costOfSales -
    income.wages -
    income.depreciation +
    income.disposalGain;
  const direct =
    income.sales -
    ar -
    (income.costOfSales + inventory - ap) -
    (income.wages - wages);
  const indirect =
    profit +
    income.depreciation -
    income.disposalGain -
    ar -
    inventory +
    ap +
    wages;
  const cfi = investing.disposalCash - investing.cashPurchase;
  const cff =
    financing.newCashLoan - financing.principalRepaid - financing.dividendsPaid;
  assert.deepEqual(
    [profit, direct, indirect, cfi, cff, o.cash + direct + cfi + cff],
    [52, 53, 53, -20, 3, 76],
  );
  assert.equal(c.cash, o.cash + direct + cfi + cff);
  assert.equal(
    c.equipment,
    o.equipment +
      investing.cashPurchase +
      investing.notePurchase -
      investing.disposalCost,
  );
  assert.equal(
    c.depreciation,
    o.depreciation + income.depreciation - investing.disposalDepreciation,
  );
  assert.equal(
    c.debt,
    o.debt +
      financing.newCashLoan -
      financing.principalRepaid +
      investing.notePurchase,
  );
  assert.equal(c.equity, o.equity + profit - financing.dividendsPaid);
  const liability = c.payables + c.wagesPayable + c.currentDebt;
  const ratios = [
    (c.cash + c.receivables + c.inventory) / liability,
    (c.cash + c.receivables) / liability,
  ].map((n) => n.toFixed(2));
  assert.deepEqual(ratios, ["2.49", "1.69"]);
  const growth = (
    (100 * (income.sales - income.costOfSales)) /
    income.sales
  ).toFixed(1);
  assert.equal(growth, "43.2");
  for (const field of ["content", "contentVi"] as const) {
    const sol =
      accountingCashFlow.lessons[6]![field].split("::reading-answer")[1]!;
    for (const value of ["53", "−20", "3", "76", ...ratios, `${growth}%`])
      assert.ok(
        sol.includes(
          `**${value.replace(".", field === "contentVi" ? "," : ".")}**`,
        ),
      );
  }
});

test("the final section's theory, readings, worked case and review are sequenced in both languages", () => {
  const stored = buildAccountingCashFlow().sessions?.create;
  assert.ok(Array.isArray(stored));
  assert.deepEqual(
    stored.map(({ type }) => type),
    [
      "LESSON_INTRODUCTION",
      "LESSON_TEXT",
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
  const links = [
    [],
    [book.purpose],
    [book.categories],
    [book.indirect],
    [book.direct],
    [book.ratios],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of accountingCashFlow.lessons.entries()) {
      assert.deepEqual(
        lesson[field].match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, href]) => href),
      );
      assert.equal(
        [
          ...lesson[field].matchAll(
            /::reading-answer\s+[\s\S]*?\s+::end-reading-answer/g,
          ),
        ].length,
        i === 6 ? 2 : i === 7 ? 5 : 0,
      );
    }
  }
});

test("cash-flow review gives ten separate bilingual attempts and parallel answer keys", () => {
  const { blueprint, questions } = accountingCashFlowReview();
  for (const {
    definition,
    definitionVi,
    prompt,
    promptVi,
    kind,
  } of questions) {
    assert.ok(definitionVi && promptVi && promptVi !== prompt);
    for (const version of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(version.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(version.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(version.options).size, 4);
        assert.equal(
          new Set(version.correct).size,
          kind === "SINGLE_CHOICE" ? 1 : 2,
        );
        assert.ok(version.correct?.every((i) => i >= 0 && i < 4));
      }
    }
    assert.deepEqual(definition.correct, definitionVi.correct);
  }
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const draw = drawQuestions(blueprint, questions, seen, (values) => values);
    assert.equal(draw.length, 10);
    for (const { id, vi } of draw) {
      assert.ok(vi?.prompt && !seen.has(id));
      seen.add(id);
    }
  }
});

const url = process.env.ACCOUNTING_TEST_DATABASE_URL;
test(
  "appending the eighth unit preserves the draft and determines the correct exam boundary",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting cash flow fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-flow-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, author.id);
            await provisionAccountingTransactions(tx);
            await provisionAccountingAdjustments(tx);
            await provisionAccountingClosing(tx);
            await provisionAccountingInventory(tx);
            await provisionAccountingCashReceivables(tx);
            assert.equal(await provisionAccountingCashFlow(tx), false);
            await provisionAccountingCapital(tx);
            const edited = await tx.session.update({
              where: { id: `${accountingId}-capital-introduction` },
              data: { contentVi: "Giữ bản sửa đã lưu." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 73,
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
            assert.equal(await provisionAccountingCashFlow(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingCashFlow(tx), true);
            assert.equal(await provisionAccountingCashFlow(tx), false);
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
            const sequence = await courseSequence(tx, accountingId);
            assert.equal(sequence.length, 8);
            assert.equal(sequence.at(-1)?.id, cashFlowId);
            assert.equal(sequence.at(-1)?.sessions.length, 9);
            const placement = assessmentPlacement(sequence);
            assert.equal(
              placement?.midtermModuleId,
              `${accountingId}-cash-receivables`,
            );
            assert.equal(placement?.midtermPercent, 72);
            assert.equal(placement?.finalModuleId, cashFlowId);
            assert.equal(
              sequence
                .flatMap(({ sessions }) => sessions)
                .filter(({ assessmentKind }) => assessmentKind).length,
              8,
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
