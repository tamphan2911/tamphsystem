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
import { financeRiskId } from "../packages/db/prisma/learning-content/corporate-finance/project-risk";
import {
  corporateFinanceId,
  financeValuationReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import {
  corporateFinanceValuation,
  financeValuationId,
} from "../packages/db/prisma/learning-content/corporate-finance/valuation";
import { financeValuationReview } from "../packages/db/prisma/learning-content/corporate-finance/valuation-review";
import {
  hurdleCase,
  operatingValueCase,
} from "../packages/db/prisma/learning-content/corporate-finance/valuation-workshops";
import {
  buildCorporateFinanceValuation,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceRisk,
  provisionCorporateFinanceTimeValue,
  provisionCorporateFinanceValuation,
} from "./provision-corporate-finance";

const fixed = (x: number) => x.toFixed(2);
const presentValue = (future: readonly number[], rate: number) =>
  future.reduce((sum, value, i) => sum + value / (1 + rate) ** (i + 1), 0);

function answersInclude(key: string, values: string[]) {
  const lesson = corporateFinanceValuation.lessons.find(
    (row) => row.key === key,
  )!;
  for (const [locale, markdown] of [
    lesson.content,
    lesson.contentVi,
  ].entries()) {
    const answers = readingBlocks(markdown)
      .filter((block) => block.kind === "answer")
      .map((block) => block.content)
      .join("\n");
    for (const value of values)
      assert.ok(
        answers.includes(locale ? value.replace(".", ",") : value),
        `${key} (${locale}): ${value}`,
      );
  }
}

test("project and company discount rates produce opposite decisions using the same flows", () => {
  const { riskFree, premium, tax, firm, project, issueFee } = hurdleCase;
  const equity = (beta: number) => riskFree + beta * premium;
  const afterTax = (cost: number) => cost * (1 - tax);
  const firmWacc =
    (firm.marketDebt * afterTax(firm.costOfDebt) +
      firm.marketEquity * equity(firm.equityBeta)) /
    (firm.marketDebt + firm.marketEquity);
  const projectWacc =
    project.debtWeight * afterTax(project.costOfDebt) +
    (1 - project.debtWeight) * equity(project.equityBeta);
  const pv = [firmWacc, projectWacc].map((rate) =>
    presentValue(project.receipts, rate),
  );
  assert.deepEqual(pv.map(fixed), ["133.56", "124.49"]);
  const [firmNpv, projectNpv] = pv.map((value) => value - project.outlay);
  assert.ok(firmNpv! > 0 && projectNpv! < 0);
  const gross = project.outlay / (1 - issueFee);
  assert.ok(Math.abs(gross - gross * issueFee - project.outlay) < 1e-10);
  answersInclude("hurdle-workshop", [
    ...[
      firmWacc,
      projectWacc,
      equity(firm.equityBeta),
      equity(project.equityBeta),
      afterTax(firm.costOfDebt),
      afterTax(project.costOfDebt),
    ].map((rate) => fixed(rate * 100) + "%"),
    ...pv.map(fixed),
    `+${fixed(firmNpv!)}`,
    `−${fixed(-projectNpv!)}`,
    fixed(gross),
    fixed(gross * issueFee),
  ]);
});

test("dated operating cash and an explicit growth series reconcile equity values and terminal share", () => {
  const { forecast, excessCash, debt, growth, lowerGrowth, rate, higherRate } =
    operatingValueCase;
  const value = (r: number, g: number) => {
    const tail = (forecast[1] * (1 + g)) / (r - g);
    const tailPV = tail / (1 + r) ** forecast.length;
    const firm = presentValue(forecast, r) + tailPV;
    const explicitTail = Array.from(
      { length: 600 },
      (_, i) => forecast[1] * (1 + g) ** (i + 1),
    );
    assert.ok(
      Math.abs(firm - presentValue([...forecast, ...explicitTail], r)) < 1e-8,
    );
    return { tail, tailPV, firm, equity: firm + excessCash - debt };
  };
  const base = value(rate, growth),
    changedRate = value(higherRate, growth),
    changedGrowth = value(rate, lowerGrowth);
  assert.deepEqual(
    [base, changedRate, changedGrowth].map(({ equity }) => fixed(equity)),
    ["367.32", "313.09", "316.60"],
  );
  answersInclude("operating-value-workshop", [
    fixed(forecast[1] * (1 + growth)),
    ...[
      base.tail,
      base.tailPV,
      base.firm,
      base.equity,
      changedRate.firm,
      changedRate.equity,
      changedGrowth.tail,
      changedGrowth.firm,
      changedGrowth.equity,
    ].map(fixed),
    fixed((base.tailPV / base.firm) * 100) + "%",
  ]);
});

test("valuation theory, focused reading and two solution-backed applications come before the review", () => {
  const links = [
    [],
    [book.debt],
    [book.costs, book.dividends],
    [book.wacc],
    [book.hurdle],
    [book.bridge],
    [book.terminal],
    [],
    [],
    [book.practice],
  ];
  const sessions = buildCorporateFinanceValuation().sessions?.create;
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
    for (const [i, lesson] of corporateFinanceValuation.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, url]) => url),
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
        assert.equal(tables.length, 1, `${lesson.key}: ${field}`);
      }
    }
  }
});

test("valuation has 100 bilingual items with usable options and ten non-repeating draws", () => {
  const { blueprint, questions } = financeValuationReview();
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
    const draw = drawQuestions(blueprint, questions, seen, (items) => items);
    assert.equal(draw.length, 10);
    for (const { id, vi } of draw) {
      assert.ok(vi?.prompt && !seen.has(id));
      seen.add(id);
    }
  }
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append only as the fifth private unit without rewriting progress or content",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback valuation fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceValuation(tx), false);
            const author = await tx.user.create({
              data: {
                email: "finance-valuation-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            await provisionCorporateFinanceTimeValue(tx);
            await provisionCorporateFinanceBudget(tx);
            assert.equal(await provisionCorporateFinanceValuation(tx), false);
            await provisionCorporateFinanceRisk(tx);
            const edited = await tx.session.update({
              where: { id: `${financeRiskId}-introduction` },
              data: { contentVi: "Phần đã được giảng viên biên tập." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 50,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                sessionId: edited.id,
              },
            });
            const stock = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: `${financeRiskId}-review` } },
            });
            const editedQuestion = await tx.learnBankQuestion.update({
              where: { id: stock.id },
              data: { promptVi: "Câu hỏi đã chỉnh sửa." },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceValuation(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: financeRiskId },
              data: { order: 5 },
            });
            assert.equal(await provisionCorporateFinanceValuation(tx), false);
            await tx.module.update({
              where: { id: financeRiskId },
              data: { order: 4 },
            });
            assert.equal(await provisionCorporateFinanceValuation(tx), true);
            assert.equal(await provisionCorporateFinanceValuation(tx), false);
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
              where: { id: financeValuationId },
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
            assert.equal(unit.order, 5);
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
