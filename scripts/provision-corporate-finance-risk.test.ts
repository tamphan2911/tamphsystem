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
import { financeBudgetId } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting";
import {
  corporateFinanceRisk,
  financeRiskId,
} from "../packages/db/prisma/learning-content/corporate-finance/project-risk";
import { financeRiskReview } from "../packages/db/prisma/learning-content/corporate-finance/project-risk-review";
import {
  returnsCase,
  uncertaintyCase,
} from "../packages/db/prisma/learning-content/corporate-finance/project-risk-workshops";
import {
  corporateFinanceId,
  financeRiskReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import {
  buildCorporateFinanceRisk,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceRisk,
  provisionCorporateFinanceTimeValue,
} from "./provision-corporate-finance";

function verifyCopy(key: string, expected: string[]) {
  const lesson = corporateFinanceRisk.lessons.find((row) => row.key === key)!;
  for (const [locale, body] of [lesson.content, lesson.contentVi].entries()) {
    const solution = readingBlocks(body)
      .filter(({ kind }) => kind === "answer")
      .map(({ content }) => content)
      .join("\n");
    for (const value of expected)
      assert.ok(
        solution.includes(locale ? value.replace(".", ",") : value),
        `${key} (${locale}): ${value}`,
      );
  }
}

test("reproduce the downturn, financial threshold and independent expected-value check", () => {
  const { initialCost, years, fixedCost, discount, cases } = uncertaintyCase;
  const factor = Array.from(
    { length: years },
    (_, i) => 1 / (1 + discount) ** (i + 1),
  ).reduce((a, b) => a + b);
  const cash = (units: number, price: number, unitCost: number) =>
    units * price - units * unitCost - fixedCost;
  const npv = (annualCash: number) => annualCash * factor - initialCost;
  const values = cases.map(({ units, price, unitCost }) =>
    npv(cash(units, price, unitCost)),
  );
  assert.deepEqual(
    values.map((n) => n.toFixed(2)),
    ["-40.58", "21.90", "57.31"],
  );
  const [weak, base] = cases;
  const volumeCash = cash(weak.units, base.price, base.unitCost);
  const baseCash = cash(base.units, base.price, base.unitCost);
  const margin = base.price - base.unitCost;
  const cashBreakEven = fixedCost / margin;
  const bookBreakEven = (fixedCost + initialCost / years) / margin;
  const financial = (fixedCost + initialCost / factor) / margin;
  assert.ok(Math.abs(cash(cashBreakEven, base.price, base.unitCost)) < 1e-10);
  assert.ok(
    Math.abs(
      cash(bookBreakEven, base.price, base.unitCost) - initialCost / years,
    ) < 1e-10,
  );
  assert.ok(npv(cash(Math.floor(financial), base.price, base.unitCost)) < 0);
  assert.ok(npv(cash(Math.ceil(financial), base.price, base.unitCost)) > 0);
  const leverage = 1 + fixedCost / baseCash;
  assert.ok(
    Math.abs(
      volumeCash / baseCash - 1 - leverage * (weak.units / base.units - 1),
    ) < 1e-10,
  );
  const expected = cases.reduce(
    (s, row, i) => s + row.probability * values[i]!,
    0,
  );
  assert.equal(expected.toFixed(2), "15.13");
  assert.equal(
    cases.reduce((s, row, i) => s + (values[i]! < 0 ? row.probability : 0), 0),
    0.25,
  );
  verifyCopy(
    "project-uncertainty-workshop",
    [
      ...values,
      npv(volumeCash),
      bookBreakEven,
      financial,
      leverage,
      expected,
    ].map((n) => n.toFixed(2).replace("-", "−")),
  );
});

test("portfolio state returns give the same beta as the weighted asset betas", () => {
  const { states, weightA, riskFree } = returnsCase;
  const exp = (series: number[]) =>
    series.reduce((sum, v, i) => sum + v * states[i]!.probability, 0);
  const covariance = (x: number[], y: number[]) =>
    exp(x.map((v, i) => v * y[i]!)) - exp(x) * exp(y);
  const market = states.map((s) => s.market);
  const a = states.map((s) => s.a),
    b = states.map((s) => s.b);
  const beta = (x: number[]) =>
    covariance(x, market) / covariance(market, market);
  const mix = (weight: number) =>
    a.map((v, i) => weight * v + (1 - weight) * b[i]!);
  const portfolio = mix(weightA);
  assert.deepEqual(
    portfolio.map((r) => (r * 100).toFixed(2)),
    ["2.50", "6.00", "9.50"],
  );
  assert.ok(
    Math.abs(beta(portfolio) - (weightA * beta(a) + (1 - weightA) * beta(b))) <
      1e-10,
  );
  const sd = Math.sqrt(covariance(portfolio, portfolio));
  assert.ok(
    sd < Math.sqrt(covariance(a, a)) && sd > Math.sqrt(covariance(b, b)),
  );
  const required = riskFree + beta(portfolio) * (exp(market) - riskFree);
  assert.equal((required * 100).toFixed(2), "5.75");
  assert.ok(portfolio.every((r) => r > 0));
  assert.ok(Math.abs(exp(mix(0.5)) - exp(portfolio)) < 1e-10);
  assert.equal(beta(mix(0.5)).toFixed(2), "0.75");
  assert.equal(
    states
      .filter((_, i) => mix(0.5)[i]! < 0)
      .reduce((sum, row) => sum + row.probability, 0),
    0.25,
  );
  verifyCopy("portfolio-risk-workshop", [
    (sd * 100).toFixed(2),
    beta(portfolio).toFixed(4),
    (required * 100).toFixed(2),
    "0.75",
    "25%",
  ]);
});

test("theory, selected readings and tables render before the timed review", () => {
  const links = [
    [],
    [book.scenarios],
    [book.breakEven],
    [book.leverage],
    [book.returns, book.probability],
    [book.portfolio],
    [book.capm],
    [],
    [],
    [book.practice],
  ];
  const sessions = buildCorporateFinanceRisk().sessions?.create;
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
    for (const [i, lesson] of corporateFinanceRisk.lessons.entries()) {
      const markdown = lesson[field];
      assert.deepEqual(
        markdown.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, url]) => url),
      );
      const blocks = readingBlocks(markdown);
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

test("the risk bank rotates ten unique bilingual forms with valid options and matches", () => {
  const { blueprint, questions } = financeRiskReview();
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
  "append only as the fourth private unit and preserve earlier edits and progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback risk fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceRisk(tx), false);
            const author = await tx.user.create({
              data: {
                email: "finance-project-risk-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            await provisionCorporateFinanceDraft(tx, author.id);
            await provisionCorporateFinanceTimeValue(tx);
            assert.equal(await provisionCorporateFinanceRisk(tx), false);
            await provisionCorporateFinanceBudget(tx);
            const edited = await tx.session.update({
              where: { id: `${financeBudgetId}-introduction` },
              data: { contentVi: "Nội dung do giảng viên sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 45,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                sessionId: edited.id,
              },
            });
            const authored = await tx.learnBankQuestion.findFirstOrThrow({
              where: { bank: { sessionId: `${financeBudgetId}-review` } },
            });
            const existingQuestion = await tx.learnBankQuestion.update({
              where: { id: authored.id },
              data: { promptVi: "Câu hỏi do giảng viên sửa." },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceRisk(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: financeBudgetId },
              data: { order: 4 },
            });
            assert.equal(await provisionCorporateFinanceRisk(tx), false);
            await tx.module.update({
              where: { id: financeBudgetId },
              data: { order: 3 },
            });
            assert.equal(await provisionCorporateFinanceRisk(tx), true);
            assert.equal(await provisionCorporateFinanceRisk(tx), false);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: existingQuestion.id },
              }),
              existingQuestion,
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
              where: { id: financeRiskId },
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
            assert.equal(unit.order, 4);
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
