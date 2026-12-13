import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { securitiesTechnicalOpeningId } from "../packages/db/prisma/learning-content/securities-analysis/curriculum";
import { securitiesExamId } from "../packages/db/prisma/learning-content/securities-analysis/exams";
import {
  securitiesAnalysisId as courseId,
  securityClaimsId,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";
import {
  couponPrice,
  fptBars,
  fptExDate,
  fptValuation,
  priceIndicators,
} from "../packages/db/prisma/learning-content/securities-analysis/vietnam-data";
import {
  provisionSecuritiesVietnam,
  securitiesVietnamLessons,
} from "./provision-securities-vietnam";

test("dated FPT bars support the exercises, with no forward data in the indicators", () => {
  assert.equal(fptBars.length, 90);
  assert.equal(fptBars[0]?.day, "2025-02-04");
  assert.equal(fptBars.at(-1)?.day, "2025-06-13");
  assert.equal(
    fptBars.find((row) => row.day === fptValuation.date)!.close * 1000,
    fptValuation.close,
  );
  assert(fptBars.some(({ day }) => day === fptExDate));
  fptBars.forEach((bar, i) => {
    assert(
      bar.low <= Math.min(bar.open, bar.close) &&
        bar.high >= Math.max(bar.open, bar.close),
    );
    assert(Number.isInteger(bar.volume) && bar.volume > 0);
    assert(!i || fptBars[i - 1]!.day < bar.day);
  });
  const left = fptBars.findIndex(({ day }) => day === "2025-02-27");
  const right = fptBars.findIndex(({ day }) => day === "2025-03-06");
  for (const i of [left, right]) {
    assert(
      [-2, -1, 1, 2].every((j) => fptBars[i]!.high > fptBars[i + j]!.high),
    );
  }
  const trough = Math.min(
    ...fptBars.slice(left + 1, right).map(({ low }) => low),
  );
  assert.equal(trough, 139);
  assert.equal(
    fptBars.slice(right + 3).find(({ close }) => close < trough)?.day,
    "2025-03-11",
  );

  const full = priceIndicators(fptBars);
  for (const length of [0, 10, 14, 19, 20, 26, 33, 34, 56]) {
    const partial = priceIndicators(fptBars.slice(0, length));
    for (const key of Object.keys(full) as (keyof typeof full)[]) {
      assert.deepEqual(partial[key], full[key].slice(0, length));
    }
  }
  assert.equal(
    full.rsi.findIndex((item) => item != null),
    14,
  );
  assert.equal(
    full.signal.findIndex((item) => item != null),
    33,
  );
  assert.equal(couponPrice(0.0283, 10).toFixed(2), "100.00");
  assert.equal(couponPrice(0.056, 2, 56, 1000).toFixed(2), "1000.00");
  assert(couponPrice(0.075, 2, 56, 1000) < couponPrice(0.065, 2, 56, 1000));
});

test("each new lesson has bilingual content, equivalent controls, and a check", () => {
  assert.equal(new Set(securitiesVietnamLessons.map(({ id }) => id)).size, 12);
  assert(
    securitiesVietnamLessons.some(
      ({ id }) => id === securitiesTechnicalOpeningId,
    ),
  );
  for (const lesson of securitiesVietnamLessons) {
    assert(lesson.title.length > 10 && lesson.titleVi.length > 10);
    const en = readingBlocks(lesson.content);
    const vi = readingBlocks(lesson.contentVi);
    assert.deepEqual(
      en.map(({ kind }) => kind),
      vi.map(({ kind }) => kind),
    );
    assert.deepEqual(
      en.filter(({ kind }) => kind === "directive"),
      vi.filter(({ kind }) => kind === "directive"),
    );
    assert.equal(
      lesson.completionCheck.options.length,
      lesson.completionCheck.optionsVi.length,
    );
    if (lesson.id.includes("-technical-"))
      assert(en.some(({ kind }) => kind === "answer"));
  }
});

const url = process.env.LEARN_SECURITIES_VIETNAM_DATABASE_URL;
test(
  "add lessons idempotently without overwriting edited lessons, bank items or learner records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, courseId);
            assert(before.length);
            const stock = before[0]!.sessions[0]!.id;
            assert(
              !securitiesVietnamLessons.some(({ id }) => id === stock),
              "Use a database with the previous release",
            );
            await tx.session.update({
              where: { id: stock },
              data: { content: "Instructor notes" },
            });
            const user = await tx.user.create({
              data: {
                email: "securities-audit@example.test",
                passwordHash: "not-used",
                roles: ["STUDENT"],
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: user.id, courseId },
            });
            const completion = await tx.sessionCompletion.create({
              data: { userId: user.id, courseId, sessionId: stock },
            });
            const exam = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: securitiesExamId("MIDTERM") },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exam.id,
                deadlineAt: new Date(),
                questions: [{ id: "saved" }],
              },
            });
            const review = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: securityClaimsId + "-review" },
              include: { questions: { orderBy: { id: "asc" } } },
            });

            assert.equal(await provisionSecuritiesVietnam(tx), true);
            assert.equal(await provisionSecuritiesVietnam(tx), false);
            const after = await courseSequence(tx, courseId);
            assert.equal(
              after.flatMap(({ sessions }) => sessions).length -
                before.flatMap(({ sessions }) => sessions).length,
              12,
            );
            assert.equal(
              assessmentPlacement(after)!.midtermModuleId,
              assessmentPlacement(before)!.midtermModuleId,
            );
            assert.equal(
              assessmentPlacement(after)!.finalModuleId,
              assessmentPlacement(before)!.finalModuleId,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: stock } }))
                .content,
              "Instructor notes",
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.learnExercise.findUnique({ where: { id: exam.id } }),
              exam,
            );
            assert.equal(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt.getTime(),
              enrollment.enrolledAt.getTime(),
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findMany({
                where: { id: { in: review.questions.map(({ id }) => id) } },
                orderBy: { id: "asc" },
              }),
              review.questions,
            );
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bankId: review.id },
              }),
              review.questions.length + 2,
            );
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
