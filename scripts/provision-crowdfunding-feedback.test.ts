import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { selfCheckFeedback } from "../apps/web/sites/learn/lib/completionRules";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import {
  bankingLessonId,
  bankingReading,
} from "../packages/db/prisma/learning-content/crowdfunding/banking-partnership";
import { historyAndAccessPlans } from "../packages/db/prisma/learning-content/crowdfunding/history-and-access";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { crowdReadingSources } from "../packages/db/prisma/learning-content/crowdfunding/reading-sources";
import {
  crowdFeedbackSections,
  provisionCrowdfundingFeedback,
} from "./provision-crowdfunding-feedback";
import { provisionCrowdfundingHistory } from "./provision-crowdfunding-history";
import { provisionCrowdfundingBanking } from "./provision-crowdfunding-banking";
import { provisionCrowdfundingSources } from "./provision-crowdfunding-sources";

const feedbackById = new Map<string, readonly [string, string]>();
const explanations = new Set<string>();
test("the feedback rollout accounts for every section in the course", () => {
  assert.deepEqual(
    Object.keys(crowdFeedbackSections),
    crowdDraft.map(({ key }) => key),
  );
});
for (const [sectionKey, feedback] of Object.entries(crowdFeedbackSections)) {
  const moduleId = `${crowdCourseId}-${sectionKey}`;
  const stockLessons = crowdDraft
    .find(({ key }) => key === sectionKey)!
    .lessons.flatMap((lesson) =>
      "completionCheck" in lesson && lesson.completionCheck
        ? [{ key: lesson.key, completionCheck: lesson.completionCheck }]
        : [],
    );
  const updatedChecks = new Map(
    historyAndAccessPlans
      .filter((plan) => plan.moduleId === moduleId)
      .map(({ original, replacement }) => [
        original.key,
        replacement.completionCheck,
      ]),
  );
  if (bankingLessonId.startsWith(`${moduleId}-`)) {
    updatedChecks.set(
      bankingLessonId.slice(moduleId.length + 1),
      bankingReading.completionCheck,
    );
  }
  for (const { key } of stockLessons)
    if (feedback[key]) feedbackById.set(`${moduleId}-${key}`, feedback[key]);

  test(`every ${sectionKey} self-check has specific feedback for any submitted answer`, () => {
    assert.deepEqual(
      Object.keys(feedback).sort(),
      stockLessons
        .filter(({ key }) => !updatedChecks.has(key))
        .map(({ key }) => key)
        .sort(),
    );
    for (const { key, completionCheck } of stockLessons) {
      const updated = updatedChecks.get(key);
      const [explanation, explanationVi] = updated
        ? [updated.explanation, updated.explanationVi]
        : feedback[key]!;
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
}

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "rollout changes only stock self-check feedback, including both repaired readings",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback funding feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await provisionCrowdfundingBanking(tx);
            await provisionCrowdfundingHistory(tx);
            await provisionCrowdfundingSources(tx);
            const ids = [...feedbackById.keys()];
            for (const { moduleId, lesson } of crowdReadingSources)
              assert.ok(ids.includes(`${moduleId}-${lesson.key}`));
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
              await provisionCrowdfundingFeedback(tx),
              ids.length - 2,
            );
            assert.equal(await provisionCrowdfundingFeedback(tx), 0);
            const edited = new Set(ids.slice(2));
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                if (!edited.has(row.id)) return row;
                const [explanation, explanationVi] = feedbackById.get(row.id)!;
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
            assert.equal(await provisionCrowdfundingFeedback(tx), 0);
            await tx.course.update({
              where: { id: crowdCourseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionCrowdfundingFeedback(tx), 2);
            assert.equal(await provisionCrowdfundingFeedback(tx), 0);
            const checks = (await sessions()).flatMap(({ completionCheck }) =>
              completionCheck &&
              typeof completionCheck === "object" &&
              !Array.isArray(completionCheck) &&
              typeof completionCheck.prompt === "string"
                ? [completionCheck]
                : [],
            );
            assert.equal(checks.length, 145);
            for (const { explanation, explanationVi } of checks) {
              assert.ok(typeof explanation === "string" && explanation.trim());
              assert.ok(
                typeof explanationVi === "string" && explanationVi.trim(),
              );
            }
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
