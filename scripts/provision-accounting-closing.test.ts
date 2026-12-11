import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  juneClosingEntries,
  juneClosingInputs,
} from "../packages/db/prisma/learning-content/principles-of-accounting/closing-workshop";
import {
  accountingClosing,
  closingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/closing";
import { accountingClosingReview } from "../packages/db/prisma/learning-content/principles-of-accounting/closing-review";
import {
  accountingClosingReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingClosing,
  provisionAccountingAdjustments,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("the reports and closing entries reconcile without changing any continuing balance except capital", () => {
  const {
    revenue,
    rent,
    insuranceExpense,
    wageExpense,
    depreciation,
    capital,
    cash,
    receivable,
    equipment,
    insurance,
    accumulated,
    payable,
    deposit,
    wagesPayable,
  } = juneClosingInputs;
  const profit =
    -revenue - rent - insuranceExpense - wageExpense - depreciation;
  const assets = cash + receivable + equipment + insurance + accumulated;
  const liabilities = -(payable + deposit + wagesPayable);
  assert.deepEqual(
    { profit, assets, liabilities },
    { profit: 10.5, assets: 56.5, liabilities: 16 },
  );
  assert.equal(assets - liabilities, Math.abs(capital) + profit);
  const final = { ...juneClosingInputs, summary: 0 };
  for (const entry of juneClosingEntries) {
    assert.equal(
      entry.reduce<number>((sum, [, value]) => sum + value, 0),
      0,
    );
    for (const [account, amount] of entry) final[account] += amount;
  }
  assert.deepEqual(final, {
    ...juneClosingInputs,
    capital: -40.5,
    revenue: 0,
    rent: 0,
    insuranceExpense: 0,
    wageExpense: 0,
    depreciation: 0,
    summary: 0,
  });
  const sides = Object.values(final).reduce<[number, number]>(
    ([d, c], n) => (n > 0 ? [d + n, c] : [d, c - n]),
    [0, 0],
  );
  assert.deepEqual(sides, [57, 57]);
  assert.equal(20 + (7 - 9 - 2) - 3, 13);
});

test("students see the theory, relevant publisher links and tasks before the collapsed answers", () => {
  const stored = buildAccountingClosing().sessions?.create;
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
    [book.statements],
    [book.entries],
    [book.entries],
    [book.trial, book.cycle],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of accountingClosing.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[i]!.map(([, url]) => url),
      );
      const solutions = [
        ...body.matchAll(
          /::reading-answer\s+([\s\S]*?)\s+::end-reading-answer/g,
        ),
      ];
      assert.equal(solutions.length, i === 5 ? 2 : i === 6 ? 5 : 0);
      if (i === 5) {
        for (const value of [10.5, 40.5, 56.5, 57, 24])
          assert.ok(
            solutions[0]![1]!.includes(
              `**${String(value).replace(".", field === "contentVi" ? "," : ".")}**`,
            ),
          );
        assert.ok(solutions[1]![1]!.includes("20 − 4 − 3"));
      }
    }
  }
});

test("the closing review has valid bilingual keys and supports ten distinct ten-question draws", () => {
  const { blueprint, questions } = accountingClosingReview();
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
        assert.ok(copy.correct?.every((idx) => idx >= 0 && idx < 4));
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
  "only append to the three-unit ordered draft; preserve writes and do not move publication or assessment gates",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting closing fixtures");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-closing-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, author.id);
            await provisionAccountingTransactions(tx);
            assert.equal(await provisionAccountingClosing(tx), false);
            await provisionAccountingAdjustments(tx);
            const first = await tx.session.update({
              where: { id: `${accountingId}-adjustments-introduction` },
              data: { contentVi: "Giữ bản sửa của giảng viên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 35,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                sessionId: first.id,
              },
            });
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: true },
            });
            assert.equal(await provisionAccountingClosing(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingClosing(tx), true);
            assert.equal(await provisionAccountingClosing(tx), false);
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
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: first.id } }),
              first,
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
            assert.equal(course.modules.length, 4);
            assert.equal(course.modules.at(-1)?.id, closingId);
            assert.equal(course.modules.at(-1)?.sessions.length, 8);
            assert.equal(
              course.modules.at(-1)?.sessions.at(-1)?.learnBank?._count
                .questions,
              100,
            );
            assert.deepEqual(
              course.modules.flatMap(({ sessions }) =>
                sessions.flatMap(({ assessmentKind }) =>
                  assessmentKind ? [assessmentKind] : [],
                ),
              ),
              Array(4).fill("SECTION_REVIEW"),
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
