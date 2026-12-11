import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  projectRubricFor,
  projectSlotsFor,
  requiresProjectInstructor,
} from "../apps/web/sites/learn/lib/projectRules";
import { accountingCapstone } from "../packages/db/prisma/learning-content/principles-of-accounting/capstone";
import { accountingClosePacket as packet } from "../packages/db/prisma/learning-content/principles-of-accounting/capstone-data";
import {
  accountingExam,
  accountingExamId,
  accountingFinalScope,
  accountingMidtermScope,
} from "../packages/db/prisma/learning-content/principles-of-accounting/exams";
import { accountingId as id } from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  completeAccountingDraft,
  provisionAccountingAdjustments,
  provisionAccountingCapital,
  provisionAccountingCashFlow,
  provisionAccountingCashReceivables,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingInventory,
  provisionAccountingTransactions,
  releaseAccountingCourse,
} from "./provision-principles-of-accounting";

test("both exams contain ten separate bilingual forms with the required coverage", () => {
  const signatures = new Set<string>();
  for (const kind of ["MIDTERM", "FINAL"] as const) {
    const { blueprint, questions, seconds } = accountingExam(kind);
    const scope =
      kind === "MIDTERM" ? accountingMidtermScope : accountingFinalScope;
    assert.deepEqual(
      Array.from(new Set(blueprint.map(({ poolKey }) => poolKey))),
      scope,
    );
    assert.equal(seconds, kind === "MIDTERM" ? 2880 : 3840);
    assert.equal(questions.length, scope.length * 30);
    for (const {
      prompt,
      definition,
      definitionVi,
      promptVi,
      difficulty,
      kind: format,
    } of questions) {
      assert.ok(definitionVi && promptVi && promptVi !== prompt);
      const signature = JSON.stringify([
        prompt,
        definition.pairs?.map(({ left, right }) => [left, right]).sort(),
      ]);
      assert.ok(!signatures.has(signature), `${kind} ${difficulty} ${prompt}`);
      signatures.add(signature);
      for (const copy of [definition, definitionVi]) {
        if (format === "MATCHING") {
          assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
          assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
        } else {
          assert.equal(new Set(copy.options).size, 4);
          assert.equal(copy.correct?.length, 1);
        }
      }
      assert.deepEqual(definition.correct, definitionVi.correct);
    }
    const seen = new Set<string>();
    for (let i = 0; i < QUESTION_ROTATION; i++) {
      const draw = drawQuestions(
        blueprint,
        questions,
        seen,
        (values) => values,
      );
      assert.equal(draw.length, scope.length * 3);
      assert.equal(
        draw.reduce((sum, item) => sum + item.points, 0),
        scope.length * 6,
      );
      for (const { id: questionId, vi } of draw) {
        assert.ok(vi?.prompt && !seen.has(questionId));
        seen.add(questionId);
      }
    }
  }
});

test("the capstone reconciles the full close and the changed receipt allocation", () => {
  const { opening: o, ledger: l, bank: b, adjustment: a } = packet;
  assert.equal(
    o.cash +
      o.receivables +
      o.inventory +
      o.equipment -
      o.accumulatedDepreciation,
    o.tradePayables + o.debt + o.capital,
  );
  const before =
    o.cash +
    l.collected -
    l.suppliersPaid -
    l.wagesPaid -
    l.machinePurchase -
    l.principalRepaid +
    l.loanReceived -
    l.drawings;
  const balance = before + b.transfer - b.fee;
  const profit =
    l.sales - l.issuedCost - l.wagesPaid - a.wages - a.depreciation - b.fee;
  const equity = o.capital + profit - l.drawings;
  const operating =
    l.collected + b.transfer - l.suppliersPaid - l.wagesPaid - b.fee;
  assert.equal(balance, b.balance + b.depositInTransit - b.paymentInTransit);
  assert.equal(
    balance,
    o.cash +
      operating -
      l.machinePurchase -
      l.principalRepaid +
      l.loanReceived -
      l.drawings,
  );
  const receivables = o.receivables + l.sales - l.collected - b.transfer;
  const inventory = o.inventory + l.purchased - l.issuedCost;
  const payables = o.tradePayables + l.purchased - l.suppliersPaid;
  const debt = o.debt + l.loanReceived - l.principalRepaid;
  const equipment =
    o.equipment +
    l.machinePurchase -
    o.accumulatedDepreciation -
    a.depreciation;
  assert.equal(
    operating,
    profit +
      a.depreciation -
      (receivables - o.receivables) -
      (inventory - o.inventory) +
      (payables - o.tradePayables) +
      a.wages,
  );
  const currentDebt = payables + a.wages + a.currentPrincipal;
  const base = {
    assets: balance + receivables + inventory + equipment,
    debt: payables + a.wages + debt,
    receivables,
    currentDebt,
    quick: (balance + receivables) / currentDebt,
  };
  const alternative = {
    assets: base.assets + b.transfer,
    debt: base.debt + b.transfer,
    receivables: receivables + b.transfer,
    currentDebt: currentDebt + b.transfer,
    quick: (balance + receivables + b.transfer) / (currentDebt + b.transfer),
  };
  assert.deepEqual(
    [before, balance, profit, equity, operating, base.assets, base.debt],
    [29, 35, 21, 117, 14, 198, 81],
  );
  assert.equal(base.assets - base.debt, equity);
  assert.equal(alternative.assets - alternative.debt, equity);
  assert.notEqual(base.quick, alternative.quick);
  assert.equal(
    operating,
    profit +
      a.depreciation -
      (alternative.receivables - o.receivables) -
      (inventory - o.inventory) +
      (payables - o.tradePayables) +
      a.wages +
      b.transfer,
  );
  for (const content of [
    accountingCapstone.content,
    accountingCapstone.contentVi,
  ]) {
    assert.match(content, /B04/);
    assert.equal([...content.matchAll(/::reading-answer/g)].length, 1);
  }
  assert.ok(requiresProjectInstructor(accountingCapstone.id));
  assert.deepEqual(
    projectSlotsFor(accountingCapstone.id).map(({ extension, maxMB }) => [
      extension,
      maxMB,
    ]),
    [
      ["pdf", 4],
      ["pdf", 8],
    ],
  );
  assert.equal(projectRubricFor(accountingCapstone.id).length, 5);
});

const url = process.env.ACCOUNTING_TEST_DATABASE_URL;
test(
  "draft gates and release preserve existing learning records and respect later unpublish",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting release rehearsal");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const teacher = await tx.user.create({
              data: {
                email: "accounting-release-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, teacher.id);
            assert.equal(await completeAccountingDraft(tx), false);
            assert.equal(await releaseAccountingCourse(tx), false);
            for (const step of [
              provisionAccountingTransactions,
              provisionAccountingAdjustments,
              provisionAccountingClosing,
              provisionAccountingInventory,
              provisionAccountingCashReceivables,
              provisionAccountingCapital,
              provisionAccountingCashFlow,
            ])
              assert.equal(await step(tx), true);
            const first = await tx.session.update({
              where: { id: `${id}-foundations-introduction` },
              data: { titleVi: "Phần mở đầu đã biên tập" },
            });
            const progress = await tx.enrollment.create({
              data: {
                userId: teacher.id,
                courseId: id,
                progressPercentage: 51,
              },
            });
            const completed = await tx.sessionCompletion.create({
              data: { userId: teacher.id, courseId: id, sessionId: first.id },
            });
            assert.equal(await completeAccountingDraft(tx), true);
            assert.equal(await completeAccountingDraft(tx), false);
            await validateCourseAssessments(tx, id);
            const sequence = await courseSequence(tx, id);
            assert.equal(sequence.length, 8);
            assert.equal(
              sequence[5]!.sessions.at(-1)?.id,
              accountingExamId("MIDTERM"),
            );
            assert.deepEqual(
              sequence
                .at(-1)
                ?.sessions.slice(-2)
                .map(({ id }) => id),
              [accountingExamId("FINAL"), accountingCapstone.id],
            );
            assert.equal(
              sequence.flatMap(({ sessions }) => sessions).length,
            72,
            );
            assert.equal(await releaseAccountingCourse(tx), true);
            assert.equal(await releaseAccountingCourse(tx), false);
            const released = await tx.course.findUniqueOrThrow({
              where: { id },
              include: { enrollmentCodes: true },
            });
            assert.equal(released.isPublished, true);
            assert.equal(released.enrollmentCodes.length, 1);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: first.id } }),
              first,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: progress.id } }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completed.id },
              }),
              completed,
            );
            await tx.course.update({
              where: { id },
              data: { isPublished: false },
            });
            assert.equal(await releaseAccountingCourse(tx), false);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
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
