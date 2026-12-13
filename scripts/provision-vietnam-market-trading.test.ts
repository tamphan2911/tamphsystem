import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { vietnamMarketUnits } from "../packages/db/prisma/learning-content/vietnam-securities-markets/products";
import { vietnamMarketCourseId as courseId } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";
import {
  hgiFirstDay,
  hgiFirstTradingNotice,
  listedTradingAppendix,
  upcomTradingRules,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/trading-rule-comparison";
import {
  provisionVietnamMarketOrderBook,
  provisionVietnamMarketTradingDetail,
} from "./provision-vietnam-securities-markets";

const detailId = courseId + "-trading-order-book";
const openingId = courseId + "-trading-introduction";
const priorityId = courseId + "-trading-priority";

test("the order book renders as a lesson block in both languages", () => {
  const lesson = vietnamMarketUnits
    .flatMap(({ lessons }) => lessons)
    .find(({ id }) => id === priorityId)!;
  for (const body of [lesson.content, lesson.contentVi]) {
    assert.equal(
      readingBlocks(body).filter(
        ({ kind, content }) =>
          kind === "directive" && content === "::vietnam-order-book",
      ).length,
      1,
    );
  }
});

test("the trading lesson compares ordinary and first-day rules and reproduces HGI's first-day pricing checks", () => {
  const detail = vietnamMarketUnits
    .flatMap((m) => m.lessons)
    .find((lesson) => lesson.id === detailId)!;
  assert.equal(hgiFirstDay.rawCeiling, 84_840);
  assert.equal(hgiFirstDay.rawFloor, 36_360);
  assert.equal(hgiFirstDay.ceiling, 84_800);
  assert.equal(hgiFirstDay.floor, 36_400);
  assert.equal(hgiFirstDay.grossLimit, 12_760_000);
  assert.equal(hgiFirstDay.move.toFixed(2), "5.28");

  for (const body of [detail.content, detail.contentVi]) {
    assert.match(body, /\| HOSE \| HNX \| UPCoM \|/);
    assert.match(body, /\| 14:45–15:00 \| — \| PLO \| LO \|/);
    assert.match(body, /\| ±7% \| ±10% \| ±15% \|/);
    assert.match(body, /\| ±20% \| ±30% \| ±40% \|/);
    assert.match(body, /84[,.]800/);
    assert.match(body, /36[,.]400/);
    assert.ok(body.includes(hgiFirstTradingNotice));
    assert.ok(
      body.includes(listedTradingAppendix) && body.includes(upcomTradingRules),
    );
    assert.equal(
      readingBlocks(body).filter((block) => block.kind === "answer").length,
      1,
    );
  }
});

const database = process.env.LEARN_TRADING_TEST_DATABASE;
test(
  "existing lesson edits, assessment banks and progress survive the idempotent rollout",
  { skip: !database },
  async () => {
    const prisma = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const detail = await tx.session.findUniqueOrThrow({
              where: { id: detailId },
            });
            const priority = await tx.session.findUniqueOrThrow({
              where: { id: priorityId },
            });
            const instructorEdit = {
              content: "Original instructor notes.",
              contentVi: "Ghi chú ban đầu.",
            };
            await tx.session.update({
              where: { id: priorityId },
              data: instructorEdit,
            });
            assert.equal(await provisionVietnamMarketOrderBook(tx), true);
            assert.equal(await provisionVietnamMarketOrderBook(tx), false);
            const withLab = await tx.session.findUniqueOrThrow({
              where: { id: priorityId },
            });
            assert.equal(
              withLab.content,
              instructorEdit.content + "\n\n::vietnam-order-book",
            );
            assert.equal(
              withLab.contentVi,
              instructorEdit.contentVi + "\n\n::vietnam-order-book",
            );
            assert.equal(withLab.order, priority.order);
            const course = await tx.course.findUniqueOrThrow({
              where: { id: courseId },
            });
            const custom = {
              content: "Instructor's English notes.",
              contentVi: "Ghi chú đã sửa của giảng viên.",
            };
            await tx.session.update({ where: { id: detailId }, data: custom });
            const completionKey = {
              userId: course.authorId,
              sessionId: detailId,
            };
            const completion = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: completionKey },
              create: { ...completionKey, courseId, method: "READING_TIME" },
              update: {},
            });
            const assessmentId = courseId + "-trading-review";
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: assessmentId },
              include: { questions: { orderBy: { id: "asc" } } },
            });
            assert.equal(await provisionVietnamMarketTradingDetail(tx), true);
            assert.equal(await provisionVietnamMarketTradingDetail(tx), false);
            const updated = await tx.session.findUniqueOrThrow({
              where: { id: detailId },
            });
            assert.ok(updated.content?.startsWith(custom.content));
            assert.ok(updated.contentVi?.startsWith(custom.contentVi));
            assert.match(updated.content ?? "", /VND 84,800/);
            assert.match(updated.contentVi ?? "", /84\.800 đồng/);
            assert.equal(updated.order, detail.order);
            const opening = await tx.session.findUniqueOrThrow({
              where: { id: openingId },
            });
            assert.equal(
              opening.content?.split(listedTradingAppendix).length,
              2,
            );
            assert.equal(opening.contentVi?.split(upcomTradingRules).length, 2);
            assert.deepEqual(
              await tx.sessionCompletion.findUniqueOrThrow({
                where: { userId_sessionId: completionKey },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnTestBank.findUniqueOrThrow({
                where: { sessionId: assessmentId },
                include: { questions: { orderBy: { id: "asc" } } },
              }),
              bank,
            );
            throw rollback;
          },
          { timeout: 20_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
