import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { selfCheckFeedback } from "../apps/web/sites/learn/lib/completionRules";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { fundingFeedback } from "../packages/db/prisma/learning-content/crowdfunding/funding-feedback";
import { historyAndAccessPlans } from "../packages/db/prisma/learning-content/crowdfunding/history-and-access";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  fundingModuleId,
  provisionCrowdfundingFundingFeedback,
} from "./provision-crowdfunding-funding-feedback";
import { provisionCrowdfundingHistory } from "./provision-crowdfunding-history";

const foundation = historyAndAccessPlans.find(
  ({ moduleId }) => moduleId === fundingModuleId,
)!;
const stockLessons = crowdDraft
  .find(({ key }) => `${crowdCourseId}-${key}` === fundingModuleId)!
  .lessons.flatMap((lesson) =>
    "completionCheck" in lesson && lesson.completionCheck
      ? [{ key: lesson.key, completionCheck: lesson.completionCheck }]
      : [],
  );

test("every opening-section self-check has specific feedback for any submitted answer", () => {
  assert.equal(stockLessons.length, 34);
  assert.deepEqual(
    Object.keys(fundingFeedback).sort(),
    stockLessons
      .filter(({ key }) => key !== foundation.original.key)
      .map(({ key }) => key)
      .sort(),
  );
  const explanations = new Set<string>();
  for (const { key, completionCheck } of stockLessons) {
    const [explanation, explanationVi] =
      key === foundation.original.key
        ? [
            foundation.replacement.completionCheck.explanation,
            foundation.replacement.completionCheck.explanationVi,
          ]
        : fundingFeedback[key]!;
    const check = { ...completionCheck, explanation, explanationVi };
    for (const wording of [explanation, explanationVi]) {
      assert.ok(wording?.trim(), key);
      assert.ok(!explanations.has(wording), key);
      explanations.add(wording);
    }
    assert.equal(selfCheckFeedback(check, null), undefined);
    for (const answer of check.options.keys()) {
      assert.deepEqual(selfCheckFeedback(check, answer), {
        answer,
        passed: answer === check.correct,
        correct: check.correct,
        explanation,
        explanationVi,
      });
    }
  }
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "rollout changes only stock self-check feedback and preserves records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback funding feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await provisionCrowdfundingHistory(tx);
            const ids = stockLessons
              .filter(({ key }) => Object.hasOwn(fundingFeedback, key))
              .map(({ key }) => `${fundingModuleId}-${key}`);
            const [bodyId, questionId, finishedId] = ids as [
              string,
              string,
              string,
              ...string[],
            ];
            const body = await tx.session.findUniqueOrThrow({
              where: { id: bodyId },
            });
            const question = await tx.session.findUniqueOrThrow({
              where: { id: questionId },
            });
            const changedCheck = {
              ...(question.completionCheck as Prisma.JsonObject),
              explanation: "Instructor feedback",
            } as Prisma.InputJsonObject;
            await tx.session.update({
              where: { id: bodyId },
              data: {
                contentVi: `${body.contentVi}\n\nGhi chú của giảng viên.`,
              },
            });
            await tx.session.update({
              where: { id: questionId },
              data: { completionCheck: changedCheck },
            });

            const user = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                progressPercentage: 26,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                sessionId: finishedId,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: finishedId,
                selfCheckAnswer: 0,
              },
            });
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId: crowdCourseId } },
                orderBy: { id: "asc" },
              });
            const assessments = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId: crowdCourseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const before = await sessions();
            const banks = await assessments();

            assert.equal(
              await provisionCrowdfundingFundingFeedback(tx),
              ids.length - 2,
            );
            assert.equal(await provisionCrowdfundingFundingFeedback(tx), 0);
            const edited = new Set(ids.slice(2));
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                if (!edited.has(row.id)) return row;
                const [explanation, explanationVi] =
                  fundingFeedback[row.id.slice(fundingModuleId.length + 1)]!;
                return {
                  ...row,
                  completionCheck: {
                    ...(row.completionCheck as Prisma.JsonObject),
                    explanation,
                    explanationVi,
                  },
                };
              }),
            );
            assert.deepEqual(await assessments(), banks);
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
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: user.id, sessionId: finishedId },
                },
              }),
              progress,
            );

            await tx.session.update({
              where: { id: bodyId },
              data: { contentVi: body.contentVi },
            });
            await tx.session.update({
              where: { id: questionId },
              data: {
                completionCheck:
                  question.completionCheck as Prisma.InputJsonObject,
              },
            });
            await tx.course.update({
              where: { id: crowdCourseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionCrowdfundingFundingFeedback(tx), 0);
            await tx.course.update({
              where: { id: crowdCourseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCrowdfundingFundingFeedback(tx), 2);
            assert.equal(await provisionCrowdfundingFundingFeedback(tx), 0);
            throw rollback;
          },
          { timeout: 60000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
