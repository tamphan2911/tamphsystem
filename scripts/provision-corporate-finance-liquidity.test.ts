import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { assessmentPlacement } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { financeStructureId } from "../packages/db/prisma/learning-content/corporate-finance/financing-structure";
import {
  corporateFinanceLiquidity,
  financeLiquidityId,
} from "../packages/db/prisma/learning-content/corporate-finance/liquidity";
import { financeLiquidityReview } from "../packages/db/prisma/learning-content/corporate-finance/liquidity-review";
import {
  cashCase,
  growthCase,
} from "../packages/db/prisma/learning-content/corporate-finance/liquidity-workshops";
import {
  corporateFinanceId,
  financeLiquidityReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { financeValuationId } from "../packages/db/prisma/learning-content/corporate-finance/valuation";
import {
  buildCorporateFinanceBudget,
  buildCorporateFinanceFoundations,
  buildCorporateFinanceLiquidity,
  buildCorporateFinanceRisk,
  buildCorporateFinanceStructure,
  buildCorporateFinanceTimeValue,
  buildCorporateFinanceValuation,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceLiquidity,
  provisionCorporateFinanceRisk,
  provisionCorporateFinanceStructure,
  provisionCorporateFinanceTimeValue,
  provisionCorporateFinanceValuation,
} from "./provision-corporate-finance";

const fixed = (n: number) => n.toFixed(2);

function verifyAnswers(key: string, values: string[]) {
  const lesson = corporateFinanceLiquidity.lessons.find(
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

test("capacity and payout assumptions reconcile to the balance-sheet financing gaps", () => {
  const {
    baseSales,
    nextSales,
    operatingCurrent,
    netEquipment,
    tradePayables,
    debt,
    commonCapital,
    retained,
    margin,
    dividends,
    expansion,
    addedDividend,
  } = growthCase;
  assert.equal(
    operatingCurrent + netEquipment,
    tradePayables + debt + commonCapital + retained,
  );
  const addedAssets = (operatingCurrent * (nextSales - baseSales)) / baseSales;
  const newTradeFunding = (tradePayables * (nextSales - baseSales)) / baseSales;
  const addedRetained = nextSales * margin - dividends;
  const spare = addedAssets - newTradeFunding - addedRetained;
  const expand = spare + expansion;
  const payout = expand + addedDividend;
  assert.deepEqual([spare, expand, payout], [-32.5, 37.5, 47.5]);
  verifyAnswers("growth-workshop", [
    "−" + fixed(-spare),
    fixed(expand),
    fixed(payout),
    fixed(tradePayables + newTradeFunding),
  ]);
});

test("cash collections, payments, debt rollforward and reserve shortfall reconcile", () => {
  const {
    openingCash,
    reserve,
    limit,
    monthlyRate,
    sameMonthCollection,
    priorSales,
    priorPurchases,
    delayedReceipt,
    months,
  } = cashCase;
  function budget(late: number) {
    let opening = Number(openingCash),
      debt = 0;
    return months.map(({ sales, purchases, otherCash, equipment }, i) => {
      const previous = months[i - 1];
      const collections =
        sameMonthCollection * sales +
        (1 - sameMonthCollection) * (previous?.sales ?? priorSales) +
        [0, -late, late][i]!;
      const payables = previous?.purchases ?? priorPurchases;
      const interest = debt * monthlyRate;
      const unfunded =
        opening + collections - payables - otherCash - equipment - interest;
      const netDraw =
        unfunded < reserve
          ? Math.min(limit - debt, reserve - unfunded)
          : -Math.min(debt, unfunded - reserve);
      const ending = unfunded + netDraw;
      const nextDebt = debt + netDraw;
      assert.ok(nextDebt >= 0 && nextDebt <= limit + 1e-9);
      assert.ok(
        Math.abs(
          ending -
            nextDebt -
            (opening -
              debt +
              collections -
              payables -
              otherCash -
              equipment -
              interest),
        ) < 1e-9,
      );
      opening = ending;
      debt = nextDebt;
      return {
        collections,
        payables,
        interest,
        unfunded,
        netDraw,
        ending,
        debt,
      };
    });
  }
  const base = budget(0);
  assert.deepEqual(
    base.map((row) => Math.round(row.collections)),
    [112, 144, 172],
  );
  assert.deepEqual(
    base.map((row) => row.payables),
    [70, 92, 110],
  );
  assert.deepEqual(
    base.map(({ interest, unfunded, netDraw, ending, debt }) =>
      [interest, unfunded, netDraw, ending, debt].map(fixed),
    ),
    [
      ["0.00", "24.00", "1.00", "25.00", "1.00"],
      ["0.01", "-7.01", "32.01", "25.00", "33.01"],
      ["0.33", "32.67", "-7.67", "25.00", "25.34"],
    ],
  );
  const stressed = budget(delayedReceipt)[1]!;
  assert.deepEqual(
    [stressed.netDraw, stressed.ending, reserve - stressed.ending].map(fixed),
    ["44.00", "18.99", "6.01"],
  );
  assert.equal(stressed.debt, limit);
  verifyAnswers("cash-budget-workshop", [
    fixed(limit - base[1]!.debt),
    fixed(base[2]!.debt),
    "−" + fixed(-stressed.unfunded),
    fixed(stressed.netDraw),
    fixed(stressed.ending),
    fixed(reserve - stressed.ending),
  ]);
});

test("liquidity theory and focused readings precede both solution-backed workshops and the review", () => {
  const links = [
    [],
    [book.forecast],
    [book.cycle],
    [book.budget],
    [book.credit],
    [book.receivables, book.inventory],
    [book.financing],
    [],
    [],
    [book.practice],
  ];
  const sessions = buildCorporateFinanceLiquidity().sessions?.create;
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
    for (const [i, lesson] of corporateFinanceLiquidity.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, href]) => href),
      );
      const blocks = readingBlocks(body);
      assert.equal(
        blocks.filter((block) => block.kind === "answer").length,
        i === 7 || i === 8 ? 2 : i === 9 ? 5 : 0,
      );
      if (i === 7 || i === 8) {
        const tables = blocks.flatMap(({ content }) =>
          parser.parse(content).children.filter(({ type }) => type === "table"),
        );
        assert.equal(tables.length, i === 7 ? 1 : 2, `${lesson.key}: ${field}`);
      }
    }
  }
});

test("liquidity review rotates 100 valid bilingual items without repeats over ten forms", () => {
  const { blueprint, questions } = financeLiquidityReview();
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

test("the final teaching sequence places the future midterm after valuation", () => {
  const modules = [
    buildCorporateFinanceFoundations,
    buildCorporateFinanceTimeValue,
    buildCorporateFinanceBudget,
    buildCorporateFinanceRisk,
    buildCorporateFinanceValuation,
    buildCorporateFinanceStructure,
    buildCorporateFinanceLiquidity,
  ].map((build) => {
    const unit = build();
    const sessions = unit.sessions?.create;
    assert.ok(unit.id && Array.isArray(sessions));
    return {
      id: unit.id,
      sessions: sessions.map((session) => ({
        id: session.id,
        type: session.type!,
        assessmentKind: session.assessmentKind,
      })),
    };
  });
  const placement = assessmentPlacement(modules);
  assert.ok(placement);
  assert.equal(placement.midtermModuleId, financeValuationId);
  assert.equal(placement.midtermScope.length, 5);
  assert.equal(placement.midtermPercent, 69);
  assert.equal(placement.finalModuleId, financeLiquidityId);
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append liquidity only after the six private units and preserve prior content and progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback liquidity fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceLiquidity(tx), false);
            const author = await tx.user.create({
              data: {
                email: "finance-liquidity-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            await provisionCorporateFinanceTimeValue(tx);
            await provisionCorporateFinanceBudget(tx);
            await provisionCorporateFinanceRisk(tx);
            await provisionCorporateFinanceValuation(tx);
            assert.equal(await provisionCorporateFinanceLiquidity(tx), false);
            await provisionCorporateFinanceStructure(tx);
            const edited = await tx.session.update({
              where: { id: `${financeStructureId}-introduction` },
              data: { contentVi: "Giữ nội dung do giảng viên sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 59,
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
              where: { bank: { sessionId: `${financeStructureId}-review` } },
            });
            const editedQuestion = await tx.learnBankQuestion.update({
              where: { id: question.id },
              data: { promptVi: "Câu hỏi do giảng viên đã sửa." },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceLiquidity(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: financeStructureId },
              data: { order: 7 },
            });
            assert.equal(await provisionCorporateFinanceLiquidity(tx), false);
            await tx.module.update({
              where: { id: financeStructureId },
              data: { order: 6 },
            });
            assert.equal(await provisionCorporateFinanceLiquidity(tx), true);
            assert.equal(await provisionCorporateFinanceLiquidity(tx), false);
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
              where: { id: financeLiquidityId },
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
            assert.equal(unit.order, 7);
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
