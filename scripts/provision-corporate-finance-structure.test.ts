import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  corporateFinanceStructure,
  financeStructureId,
} from "../packages/db/prisma/learning-content/corporate-finance/financing-structure";
import { financeStructureReview } from "../packages/db/prisma/learning-content/corporate-finance/financing-structure-review";
import {
  fundingCase,
  payoutCase,
} from "../packages/db/prisma/learning-content/corporate-finance/financing-structure-workshops";
import {
  corporateFinanceId,
  financeStructureReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { financeValuationId } from "../packages/db/prisma/learning-content/corporate-finance/valuation";
import {
  buildCorporateFinanceStructure,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceRisk,
  provisionCorporateFinanceStructure,
  provisionCorporateFinanceTimeValue,
  provisionCorporateFinanceValuation,
} from "./provision-corporate-finance";

function verifyAnswers(key: string, values: string[]) {
  const lesson = corporateFinanceStructure.lessons.find(
    (row) => row.key === key,
  )!;
  for (const [locale, markdown] of [
    lesson.content,
    lesson.contentVi,
  ].entries()) {
    const answers = readingBlocks(markdown)
      .filter(({ kind }) => kind === "answer")
      .map(({ content }) => content)
      .join("\n");
    for (const value of values)
      assert.ok(
        answers.includes(locale ? value.replace(".", ",") : value),
        `${key} (${locale}): ${value}`,
      );
  }
}

test("EPS crosses at the calculated EBIT but weak-case cash fails to cover first debt service", () => {
  const {
    investment,
    sharePrice,
    debt,
    interestRate,
    taxRate,
    strongEbit,
    weakEbit,
    openingCash,
    weakCash,
    strongCash,
    principalDue,
    delayedReceipts,
  } = fundingCase;
  const interest = debt * interestRate;
  const shares = [
    investment / sharePrice,
    (investment - debt) / sharePrice,
  ] as const;
  const earnings = (ebit: number, withDebt: boolean) =>
    (ebit - Number(withDebt) * interest) * (1 - taxRate);
  const eps = (ebit: number, withDebt: boolean) =>
    earnings(ebit, withDebt) / shares[withDebt ? 1 : 0];
  assert.ok(eps(strongEbit, true) > eps(strongEbit, false));
  assert.ok(eps(weakEbit, true) < eps(weakEbit, false));
  const cross = (interest * shares[0]) / (shares[0] - shares[1]);
  assert.ok(Math.abs(eps(cross, true) - eps(cross, false)) < 1e-10);
  const service = interest + principalDue;
  assert.equal(service - (weakCash + openingCash), 6);
  assert.equal(service - (weakCash + openingCash - delayedReceipts), 13);
  assert.equal(strongCash + openingCash - service, 23);
  verifyAnswers("financing-workshop", [
    cross.toFixed(2),
    (weakEbit / interest).toFixed(2),
    ...[strongEbit, weakEbit].flatMap((ebit) =>
      [false, true].flatMap((withDebt) => [
        earnings(ebit, withDebt).toFixed(2),
        eps(ebit, withDebt).toFixed(4),
      ]),
    ),
  ]);
});

test("equal cash distributions reconcile, but overpaying transfers value even when EPS rises", () => {
  const {
    available,
    investment,
    mandatory,
    minimumCash,
    shares,
    equity,
    aboveFairPrice,
    profit,
    weakerAvailable,
  } = payoutCase;
  const payout = available - investment - mandatory - minimumCash;
  const fair = equity / shares;
  const residualEquity = equity - payout;
  const dividend = payout / shares;
  const afterDividend = residualEquity / shares;
  assert.equal(afterDividend + dividend, fair);
  const fairBought = payout / fair,
    dearBought = payout / aboveFairPrice;
  assert.equal(residualEquity / (shares - fairBought), fair);
  const dearAfter = residualEquity / (shares - dearBought);
  const lossToRemaining = (shares - dearBought) * (fair - dearAfter);
  assert.ok(
    Math.abs(lossToRemaining - (aboveFairPrice - fair) * dearBought) < 1e-9,
  );
  assert.equal(Math.round(lossToRemaining), 15);
  assert.ok(
    profit / (shares - dearBought) > profit / shares && dearAfter < fair,
  );
  assert.equal(weakerAvailable - investment - mandatory - minimumCash, 45);
  verifyAnswers(
    "payout-workshop",
    [
      fair,
      dividend,
      afterDividend,
      fairBought,
      dearBought,
      dearAfter,
      profit / shares,
      profit / (shares - dearBought),
    ].map((n) => n.toFixed(2)),
  );
});

test("financing theory, readings, and the workshop tables render before the timed review", () => {
  const links = [
    [],
    [book.raising],
    [book.rights],
    [book.leverage],
    [book.distress],
    [book.dividend],
    [book.repurchase],
    [],
    [],
    [book.practice],
  ];
  const sessions = buildCorporateFinanceStructure().sessions?.create;
  assert.ok(Array.isArray(sessions));
  assert.deepEqual(
    sessions.map(({ type }) => type),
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
  const parser = unified().use(remarkParse).use(remarkGfm);
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of corporateFinanceStructure.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, href]) => href),
      );
      const blocks = readingBlocks(body);
      assert.equal(
        blocks.filter(({ kind }) => kind === "answer").length,
        i === 7 || i === 8 ? 2 : i === 9 ? 5 : 0,
      );
      if (i === 7 || i === 8) {
        const tables = blocks.flatMap(({ content }) =>
          parser.parse(content).children.filter(({ type }) => type === "table"),
        );
        assert.equal(tables.length, i === 7 ? 2 : 1, `${lesson.key}: ${field}`);
      }
    }
  }
});

test("financing review has 100 bilingual items and ten non-repeating forms", () => {
  const { blueprint, questions } = financeStructureReview();
  assert.equal(questions.length, 100);
  for (const {
    definition,
    definitionVi,
    kind,
    prompt,
    promptVi,
  } of questions) {
    assert.ok(definitionVi && promptVi && promptVi !== prompt);
    assert.deepEqual(definition.correct, definitionVi.correct);
    for (const copy of [definition, definitionVi]) {
      if (kind === "MATCHING") {
        assert.equal(new Set(copy.pairs?.map(({ left }) => left)).size, 3);
        assert.equal(new Set(copy.pairs?.map(({ right }) => right)).size, 3);
      } else {
        assert.equal(new Set(copy.options).size, 4, prompt);
        assert.equal(
          new Set(copy.correct).size,
          kind === "SINGLE_CHOICE" ? 1 : 2,
        );
      }
    }
  }
  const seen = new Set<string>();
  for (let i = 0; i < QUESTION_ROTATION; i++) {
    const drawn = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(drawn.length, 10);
    for (const item of drawn) {
      assert.ok(item.vi?.prompt && !seen.has(item.id));
      seen.add(item.id);
    }
  }
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append financing as unit six only in the private draft and retain prior records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback financing fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceStructure(tx), false);
            const author = await tx.user.create({
              data: {
                email: "finance-structure-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            await provisionCorporateFinanceTimeValue(tx);
            await provisionCorporateFinanceBudget(tx);
            await provisionCorporateFinanceRisk(tx);
            assert.equal(await provisionCorporateFinanceStructure(tx), false);
            await provisionCorporateFinanceValuation(tx);
            const edited = await tx.session.update({
              where: { id: `${financeValuationId}-introduction` },
              data: { contentVi: "Nội dung do giảng viên đã chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 55,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                sessionId: edited.id,
              },
            });
            const question = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: `${financeValuationId}-review` } },
            });
            const editedQuestion = await tx.learnBankQuestion.update({
              where: { id: question.id },
              data: { promptVi: "Câu hỏi đã chỉnh sửa." },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceStructure(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: financeValuationId },
              data: { order: 6 },
            });
            assert.equal(await provisionCorporateFinanceStructure(tx), false);
            await tx.module.update({
              where: { id: financeValuationId },
              data: { order: 5 },
            });
            assert.equal(await provisionCorporateFinanceStructure(tx), true);
            assert.equal(await provisionCorporateFinanceStructure(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: editedQuestion.id },
              }),
              editedQuestion,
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
            const unit = await tx.module.findUniqueOrThrow({
              where: { id: financeStructureId },
              include: {
                course: { select: { isPublished: true } },
                sessions: {
                  orderBy: { order: "asc" },
                  include: {
                    learnExercise: true,
                    learnBank: {
                      include: { _count: { select: { questions: true } } },
                    },
                  },
                },
              },
            });
            assert.equal(unit.order, 6);
            assert.equal(unit.course.isPublished, false);
            assert.equal(unit.sessions.length, 11);
            assert.equal(unit.sessions.at(-1)?.learnExercise?.seconds, 32 * 60);
            assert.equal(
              unit.sessions.at(-1)?.learnBank?._count.questions,
              100,
            );
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
