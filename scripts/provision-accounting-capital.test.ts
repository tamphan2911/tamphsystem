import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  accountingCapital,
  capitalId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/capital";
import { accountingCapitalReview } from "../packages/db/prisma/learning-content/principles-of-accounting/capital-review";
import {
  fundingCase,
  machineCase,
} from "../packages/db/prisma/learning-content/principles-of-accounting/capital-workshops";
import {
  accountingCapitalReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingCapital,
  provisionAccountingAdjustments,
  provisionAccountingCapital,
  provisionAccountingCashReceivables,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingInventory,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("machine disposal and the financed quarter reproduce both bilingual workshop results", () => {
  const m = machineCase;
  const cost = m.invoice + m.freight + m.installation;
  const monthly = (cost - m.residual) / m.usefulMonths;
  const depreciation = monthly * m.soldAfter;
  const carrying = cost - depreciation;
  const loss = carrying - m.salePrice;
  assert.deepEqual(
    [cost, monthly, depreciation, carrying, loss],
    [108, 2, 36, 72, 5],
  );
  assert.equal(m.salePrice + depreciation + loss, cost);
  const f = fundingCase;
  const shareProceeds = f.commonStock + f.additionalCapital;
  const interest = f.loan * (f.interestPercent / 100) * (f.elapsedMonths / 12);
  const cash = f.openingCash + shareProceeds + f.loan - cost - m.upkeep;
  const earnings = -(m.upkeep + monthly * f.elapsedMonths + interest);
  const retained = f.openingRetained + earnings - f.dividends;
  const nextYear = f.principalPayments[0] + f.principalPayments[1];
  const later = f.principalPayments
    .slice(2)
    .reduce<number>((n, principal) => n + principal, 0);
  const liabilities = nextYear + later + interest + f.dividends;
  const equity = retained + shareProceeds;
  const assets = cash + cost - monthly * f.elapsedMonths;
  assert.equal(nextYear + later, f.loan);
  assert.deepEqual(
    [
      interest,
      nextYear,
      later,
      cash,
      earnings,
      retained,
      assets,
      liabilities,
      equity,
    ],
    [1.5, 20, 30, 19, -10.5, 5.5, 121, 55.5, 65.5],
  );
  assert.equal(assets, liabilities + equity);
  for (const field of ["content", "contentVi"] as const) {
    const format = (n: number) =>
      `**${String(n).replace(".", field === "contentVi" ? "," : ".")}**`;
    const machine = accountingCapital.lessons
      .find(({ key }) => key === "machine-workshop")!
      [field].split("::reading-answer")[1]!;
    const funding = accountingCapital.lessons
      .find(({ key }) => key === "funding-workshop")!
      [field].split("::reading-answer")[1]!;
    for (const n of [cost, monthly, depreciation, carrying, loss])
      assert.ok(machine.includes(format(n)));
    for (const n of [
      interest,
      nextYear,
      later,
      cash,
      retained,
      assets,
      liabilities,
      equity,
    ])
      assert.ok(funding.includes(format(n)));
  }
});

test("each accounting concept assigns a relevant reading before the two separate workshops", () => {
  const stored = buildAccountingCapital().sessions?.create;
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
      "LESSON_WORKSHOP",
      "LESSON_EXPLORATION",
      "EXERCISE_QUIZ",
    ],
  );
  assert.equal(stored.at(-1)?.assessmentKind, "SECTION_REVIEW");
  const links = [
    [],
    [book.cost],
    [book.depreciation],
    [book.liability, book.interest],
    [book.longDebt],
    [book.shares, book.dividends],
    [],
    [],
    [book.assetPractice, book.equityPractice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [i, lesson] of accountingCapital.lessons.entries()) {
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
        i === 6 || i === 7 ? 2 : i === 8 ? 5 : 0,
      );
    }
  }
});

test("the capital unit review supports ten nonrepeating bilingual forms", () => {
  const { blueprint, questions } = accountingCapitalReview();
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
        assert.ok(copy.correct?.every((i) => i >= 0 && i < 4));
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
  "append the capital unit once without changing earlier work or releasing the course",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting capital fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-capital-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, author.id);
            await provisionAccountingTransactions(tx);
            await provisionAccountingAdjustments(tx);
            await provisionAccountingClosing(tx);
            await provisionAccountingInventory(tx);
            assert.equal(await provisionAccountingCapital(tx), false);
            await provisionAccountingCashReceivables(tx);
            const edited = await tx.session.update({
              where: { id: `${accountingId}-cash-receivables-introduction` },
              data: { contentVi: "Giữ bài đã được chỉnh sửa." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 60,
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
            assert.equal(await provisionAccountingCapital(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingCapital(tx), true);
            assert.equal(await provisionAccountingCapital(tx), false);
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
            assert.equal(course.modules.length, 7);
            assert.equal(course.modules.at(-1)?.id, capitalId);
            assert.equal(course.modules.at(-1)?.sessions.length, 10);
            assert.equal(
              course.modules.at(-1)?.sessions.at(-1)?.learnBank?._count
                .questions,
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
