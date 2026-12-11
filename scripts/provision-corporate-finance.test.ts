import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  corporateFinanceFoundations,
  corporateFinanceFoundationsId,
} from "../packages/db/prisma/learning-content/corporate-finance/foundations";
import { corporateFinanceFoundationsReview } from "../packages/db/prisma/learning-content/corporate-finance/foundations-review";
import { packagingCase as c } from "../packages/db/prisma/learning-content/corporate-finance/foundations-workshop";
import {
  corporateFinanceId,
  financeFoundationsReadings as book,
} from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import {
  buildCorporateFinanceFoundations,
  provisionCorporateFinanceDraft,
} from "./provision-corporate-finance";

test("both descriptions reconcile profit, working capital, the two cash measures and delayed receipts", () => {
  const working =
    c.closingReceivables +
    c.closingStock -
    c.closingPayables -
    (c.openingReceivables + c.openingStock - c.openingPayables);
  const operatingProfit = c.ebit - c.normalizedTax;
  const netIncome = c.ebit - c.actualTax - c.interestPaid;
  const cfo = netIncome + c.depreciation - working;
  const fcff =
    operatingProfit + c.depreciation - working - c.netEquipmentSpending;
  const lenders = c.interestPaid + c.debtRepaid - c.debtReceived;
  const shareholders = c.dividends + c.buybacks - c.shareProceeds;
  const cashChange =
    cfo -
    c.netEquipmentSpending +
    c.debtReceived -
    c.debtRepaid -
    c.dividends -
    c.buybacks +
    c.shareProceeds;
  assert.deepEqual(
    [
      operatingProfit,
      netIncome,
      working,
      cfo,
      fcff,
      lenders,
      shareholders,
      cashChange,
    ],
    [96, 87, 11, 96, 53, -6, 59, 0],
  );
  assert.equal(
    fcff,
    cfo -
      c.netEquipmentSpending +
      c.interestPaid +
      c.actualTax -
      c.normalizedTax,
  );
  assert.equal(fcff - lenders - shareholders, cashChange);
  assert.equal(fcff - 6, 47);
  assert.equal(fcff - 6 - lenders - shareholders, -6);
  assert.equal(75 - 15 + 12 - 30 - (9 - 4 - 3), 40);
  assert.equal(75 - 15 + 12 - 30 - (9 + 4 - 3), 32);
  for (const field of ["content", "contentVi"] as const) {
    const body = corporateFinanceFoundations.lessons[5]![field];
    const [exercise, worked, practice] = body.split("::reading-answer");
    assert.ok(exercise && !exercise.includes("**53**"));
    for (const n of [96, 87, 11, 53, 59, 0, 47])
      assert.ok(worked?.includes(`**${n}**`));
    assert.ok(practice?.includes("**40**") && practice.includes("**32**"));
  }
});

test("ordered theory assigns focused, open readings and keeps all practice solutions collapsed", () => {
  const stored = buildCorporateFinanceFoundations().sessions?.create;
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
  const links = [
    [],
    [book.decisions],
    [book.cashStatement],
    [book.workingCapital],
    [book.firmCash],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of corporateFinanceFoundations.lessons.entries()) {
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
        i === 5 ? 2 : i === 6 ? 5 : 0,
      );
    }
  }
});

test("the course foundations support ten non-repeating bilingual forms", () => {
  const { blueprint, questions } = corporateFinanceFoundationsReview();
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

const url = process.env.CORPORATE_FINANCE_TEST_DATABASE_URL;
test(
  "provisioning creates only the private draft and preserves edits and progress on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Corporate Finance fixtures");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(await provisionCorporateFinanceDraft(tx), false);
            const author = await tx.user.create({
              data: {
                email: "corporate-finance-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            assert.equal(
              await provisionCorporateFinanceDraft(tx, author.id),
              true,
            );
            const edited = await tx.session.update({
              where: { id: `${corporateFinanceFoundationsId}-introduction` },
              data: { contentVi: "Giữ bản đã biên tập." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                progressPercentage: 15,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: corporateFinanceId,
                userId: author.id,
                sessionId: edited.id,
              },
            });
            assert.equal(
              await provisionCorporateFinanceDraft(tx, author.id),
              false,
            );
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
              where: { id: corporateFinanceId },
              include: {
                enrollmentCodes: true,
                modules: {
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
            assert.equal(course.level, "INTERMEDIATE");
            assert.equal(course.enrollmentCodes.length, 0);
            assert.equal(course.modules.length, 1);
            assert.equal(course.modules[0]!.sessions.length, 8);
            assert.equal(
              course.modules[0]!.sessions.at(-1)?.learnBank?._count.questions,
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
