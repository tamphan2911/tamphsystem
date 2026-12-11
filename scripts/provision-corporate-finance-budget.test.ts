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
  corporateFinanceBudget,
  financeBudgetId,
} from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting";
import { financeBudgetReview } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting-review";
import {
  projectOffers,
  replacementCase,
} from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting-workshops";
import {
  corporateFinanceId,
  financeBudgetReadings as book,
  financeFoundationsReadings,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { financeTimeValueId } from "../packages/db/prisma/learning-content/corporate-finance/time-value";
import {
  buildCorporateFinanceBudget,
  provisionCorporateFinanceBudget,
  provisionCorporateFinanceDraft,
  provisionCorporateFinanceTimeValue,
} from "./provision-corporate-finance";

const npv = (rate: number, timeline: readonly number[]) =>
  timeline.reduce((sum, flow, t) => sum + flow / Math.pow(1 + rate, t), 0);
const fixed = (n: number) => n.toFixed(2);
const verifyAmounts = (key: string, amounts: string[]) => {
  const lesson = corporateFinanceBudget.lessons.find((row) => row.key === key)!;
  for (const [language, body] of [lesson.content, lesson.contentVi].entries()) {
    const answers = readingBlocks(body)
      .filter(({ kind }) => kind === "answer")
      .map(({ content }) => content)
      .join("\n");
    for (const amount of amounts)
      assert.ok(
        answers.includes(language ? amount.replace(".", ",") : amount),
        `${key} (${language}): ${amount}`,
      );
  }
};

test("exclusive investments cross at 10%, with neither standalone NPV zero", () => {
  const { early, late, rates } = projectOffers;
  const values = rates.map((rate) => [npv(rate, early), npv(rate, late)]);
  assert.deepEqual(
    values.map((row) => row.map(fixed)),
    [
      ["23.70", "28.61"],
      ["21.82", "21.82"],
      ["17.39", "6.35"],
    ],
  );
  const difference = late.map((flow, index) => flow - early[index]!);
  assert.ok(Math.abs(npv(0.1, difference)) < 1e-9);
  assert.ok(Math.abs(npv(0.4, early)) < 1e-9);
  const lateIrr = Math.sqrt(-late[2] / late[0]) - 1;
  assert.ok(Math.abs(npv(lateIrr, late)) < 1e-9);
  verifyAmounts("project-choice-workshop", [
    ...new Set(values.flat().map(fixed)),
    fixed(lateIrr * 100) + "%",
  ]);
  assert.ok(Math.abs(npv(0.1, [-100, 230, -132])) < 1e-9);
  assert.ok(Math.abs(npv(0.2, [-100, 230, -132])) < 1e-9);
});

test("full Keep and Replace timelines agree with the incremental solution", () => {
  const {
    old,
    new: fresh,
    years,
    hurdle,
    purchase,
    yearlyCostBeforeDepreciation: [keepCost, newCost],
    tax,
    workingCapital,
  } = replacementCase;
  const sale = (price: number, basis: number) => price - tax * (price - basis);
  const running = (cost: number, dep: number) => -cost + tax * (cost + dep);
  const keep = [
    0,
    ...Array.from(
      { length: years },
      (_, i) =>
        running(keepCost, old.annualDep) +
        (i + 1 === years
          ? sale(old.saleAtEnd, old.basisNow - years * old.annualDep)
          : 0),
    ),
  ];
  const change = [
    -purchase + sale(old.saleNow, old.basisNow) - workingCapital,
    ...Array.from(
      { length: years },
      (_, i) =>
        running(newCost, fresh.annualDep) +
        (i + 1 === years
          ? sale(fresh.saleAtEnd, purchase - years * fresh.annualDep) +
            workingCapital
          : 0),
    ),
  ];
  const flows = change.map((flow, i) => flow - keep[i]!);
  assert.deepEqual(flows.map(fixed), ["-152.80", "58.40", "58.40", "90.40"]);
  const base = npv(hurdle, flows);
  assert.ok(Math.abs(base - (npv(hurdle, change) - npv(hurdle, keep))) < 1e-9);
  assert.equal(fixed(base), "16.47");
  const withCleanup = [...flows.slice(0, -1), flows.at(-1)! - 14];
  assert.equal(fixed(npv(hurdle, withCleanup)), "5.96");
  verifyAmounts("replacement-workshop", [
    "−152.80",
    "39.60",
    "58.40",
    "19.60",
    "90.40",
    fixed(base),
    fixed(npv(hurdle, withCleanup)),
  ]);
});

test("theory, matched readings and renderable tables precede the review in both languages", () => {
  const expectedLinks = [
    [],
    [book.npv],
    [book.payback],
    [book.irr],
    [book.choices],
    [book.incremental],
    [financeFoundationsReadings.firmCash],
    [],
    [],
    [book.practice],
  ];
  const sessions = buildCorporateFinanceBudget().sessions?.create;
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
    for (const [i, lesson] of corporateFinanceBudget.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        expectedLinks[i]!.map(([, href]) => href),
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
        assert.equal(tables.length, i === 7 ? 2 : 1);
      }
    }
  }
});

test("capital budgeting has bilingual, independently keyed items and ten non-repeating draws", () => {
  const { blueprint, questions } = financeBudgetReview();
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
    for (const item of draw) {
      assert.ok(item.vi?.prompt && !seen.has(item.id));
      seen.add(item.id);
    }
  }
});

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "append the capital budgeting unit only after ordered prerequisites; leave existing records untouched",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback capital budgeting fixtures");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceBudget(tx), false);
            const student = await tx.user.create({
              data: {
                email: "finance-budget-fixture@example.test",
                passwordHash: "fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionCorporateFinanceDraft(tx, student.id),
              true,
            );
            assert.equal(await provisionCorporateFinanceBudget(tx), false);
            assert.equal(await provisionCorporateFinanceTimeValue(tx), true);
            const edited = await tx.session.update({
              where: { id: `${financeTimeValueId}-introduction` },
              data: { contentVi: "Giữ nội dung do giảng viên biên tập." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: student.id,
                progressPercentage: 25,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: student.id,
                sessionId: edited.id,
              },
            });
            const before = await tx.module.findMany({
              where: { courseId: corporateFinanceId },
              orderBy: { order: "asc" },
              include: {
                sessions: {
                  include: {
                    learnBank: {
                      include: { questions: { orderBy: { id: "asc" } } },
                    },
                  },
                  orderBy: { order: "asc" },
                },
              },
            });
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCorporateFinanceBudget(tx), false);
            await tx.course.update({
              where: { id: corporateFinanceId },
              data: { isPublished: false },
            });
            await tx.module.update({
              where: { id: financeTimeValueId },
              data: { order: 3 },
            });
            assert.equal(await provisionCorporateFinanceBudget(tx), false);
            await tx.module.update({
              where: { id: financeTimeValueId },
              data: { order: 2 },
            });
            assert.equal(await provisionCorporateFinanceBudget(tx), true);
            assert.equal(await provisionCorporateFinanceBudget(tx), false);
            assert.deepEqual(
              await tx.module.findMany({
                where: {
                  courseId: corporateFinanceId,
                  id: { not: financeBudgetId },
                },
                orderBy: { order: "asc" },
                include: {
                  sessions: {
                    include: {
                      learnBank: {
                        include: { questions: { orderBy: { id: "asc" } } },
                      },
                    },
                    orderBy: { order: "asc" },
                  },
                },
              }),
              before,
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
            const created = await tx.module.findUniqueOrThrow({
              where: { id: financeBudgetId },
              include: {
                course: true,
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
            assert.equal(created.course.isPublished, false);
            assert.equal(created.order, 3);
            assert.equal(created.sessions.length, 11);
            assert.equal(
              created.sessions.at(-1)?.learnExercise?.seconds,
              32 * 60,
            );
            assert.equal(
              created.sessions.at(-1)?.learnBank?._count.questions,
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
