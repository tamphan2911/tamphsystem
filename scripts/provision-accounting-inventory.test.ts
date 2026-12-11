import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  drawQuestions,
  QUESTION_ROTATION,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { inventoryStock } from "../packages/db/prisma/learning-content/principles-of-accounting/inventory-workshop";
import {
  accountingInventory,
  inventoryId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/inventory";
import { accountingInventoryReview } from "../packages/db/prisma/learning-content/principles-of-accounting/inventory-review";
import {
  accountingInventoryReadings as book,
  accountingId,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";
import {
  buildAccountingInventory,
  provisionAccountingAdjustments,
  provisionAccountingClosing,
  provisionAccountingDraft,
  provisionAccountingInventory,
  provisionAccountingTransactions,
} from "./provision-principles-of-accounting";

test("inventory workshop recomputes FIFO and both averages from the dated transactions", () => {
  const {
    opening,
    firstPurchase,
    firstSale,
    secondPurchase,
    secondSale,
    customerReturn,
    count,
  } = inventoryStock;
  const incoming =
    firstPurchase.units * firstPurchase.price + firstPurchase.inboundFreight;
  const firstUnitCost = incoming / firstPurchase.units;
  const availableUnits =
    opening.units + firstPurchase.units + secondPurchase.units;
  const availableCost =
    opening.units * opening.cost +
    incoming +
    secondPurchase.units * secondPurchase.price;
  const netUnits = firstSale.units + secondSale.units - customerReturn.units;
  const netSales =
    firstSale.units * firstSale.price +
    secondSale.units * secondSale.price -
    customerReturn.units * customerReturn.price;
  assert.equal(availableUnits - netUnits, count);
  const fifoFirst =
    opening.units * opening.cost +
    (firstSale.units - opening.units) * firstUnitCost;
  const leftFirstLot = firstPurchase.units - (firstSale.units - opening.units);
  assert.ok(
    leftFirstLot >= secondSale.units,
    "full second sale uses the first purchase layer",
  );
  const fifo =
    fifoFirst + (secondSale.units - customerReturn.units) * firstUnitCost;
  const periodic = (availableCost / availableUnits) * netUnits;
  const startUnits = opening.units + firstPurchase.units;
  const startCost = opening.units * opening.cost + incoming;
  const movingFirst = firstSale.units * (startCost / startUnits);
  const movingRate =
    (startCost - movingFirst + secondPurchase.units * secondPurchase.price) /
    (startUnits - firstSale.units + secondPurchase.units);
  const moving =
    movingFirst + (secondSale.units - customerReturn.units) * movingRate;
  assert.deepEqual(
    { availableCost, netSales, fifo, periodic, moving },
    {
      availableCost: 930,
      netSales: 790,
      fifo: 410,
      periodic: 527,
      moving: 475,
    },
  );
  const task = accountingInventory.lessons.find(
    ({ key }) => key === "july-inventory-workshop",
  )!;
  for (const body of [task.content, task.contentVi]) {
    const solved = body.split("::reading-answer")[1]!;
    for (const cost of [fifo, periodic, moving])
      assert.ok(
        solved.includes(
          `| ${cost} | ${availableCost - cost} | ${netSales - cost} |`,
        ),
      );
  }
  const practiceSales = (8 - 1) * 40;
  const practiceFifo = 6 * 15 + (8 - 6 - 1) * 25;
  assert.equal(
    ((100 * (practiceSales - practiceFifo)) / practiceSales).toFixed(1),
    "58.9",
  );
});

test("the bilingual unit teaches in order and assigns only related textbook passages", () => {
  const stored = buildAccountingInventory().sessions?.create;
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
    [book.commerce],
    [book.systems],
    [book.purchases, book.sales],
    [book.assumptions, book.periodic],
    [book.perpetual],
    [],
    [book.practice],
  ];
  for (const field of ["content", "contentVi"] as const) {
    for (const [index, lesson] of accountingInventory.lessons.entries()) {
      const body = lesson[field];
      assert.deepEqual(
        body.match(/https:\/\/[^)]+/g) ?? [],
        links[index]!.map(([, url]) => url),
      );
      assert.equal(
        [
          ...body.matchAll(
            /::reading-answer\s+[\s\S]*?\s+::end-reading-answer/g,
          ),
        ].length,
        index === 6 ? 2 : index === 7 ? 5 : 0,
      );
    }
  }
});

test("inventory review supports ten nonrepeating bilingual forms with valid answer keys", () => {
  const { blueprint, questions } = accountingInventoryReview();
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
  "append inventory once after closing without changing existing progress or publishing",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const client = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback accounting inventory fixture");
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "accounting-inventory-fixture@example.test",
                passwordHash: "test fixture",
                roles: [],
              },
            });
            await provisionAccountingDraft(tx, author.id);
            await provisionAccountingTransactions(tx);
            await provisionAccountingAdjustments(tx);
            assert.equal(await provisionAccountingInventory(tx), false);
            await provisionAccountingClosing(tx);
            const edited = await tx.session.update({
              where: { id: `${accountingId}-closing-introduction` },
              data: { contentVi: "Bản đã chỉnh sửa được giữ nguyên." },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: author.id,
                courseId: accountingId,
                progressPercentage: 40,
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
            assert.equal(await provisionAccountingInventory(tx), false);
            await tx.course.update({
              where: { id: accountingId },
              data: { isPublished: false },
            });
            assert.equal(await provisionAccountingInventory(tx), true);
            assert.equal(await provisionAccountingInventory(tx), false);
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
              await tx.session.findUnique({ where: { id: edited.id } }),
              edited,
            );
            const draft = await tx.course.findUniqueOrThrow({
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
            assert.equal(draft.isPublished, false);
            assert.equal(draft.modules.length, 5);
            assert.equal(draft.modules.at(-1)?.id, inventoryId);
            assert.equal(draft.modules.at(-1)?.sessions.length, 9);
            assert.equal(
              draft.modules.at(-1)?.sessions.at(-1)?.learnBank?._count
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
