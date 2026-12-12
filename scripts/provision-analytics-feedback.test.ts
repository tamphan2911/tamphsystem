import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient, type Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  readCompletionCheck,
  selfCheckFeedback,
} from "../apps/web/sites/learn/lib/completionRules";
import {
  analyticsAllFeedback,
  analyticsFeedbackTargets,
  provisionAnalyticsFeedback,
} from "./provision-analytics-feedback";

const courseId = "large-scale-data-analytics";

test("97 distinct bilingual explanations cover the original checks across six sections", () => {
  assert.equal(analyticsFeedbackTargets.size, 97);
  assert.deepEqual(
    [...analyticsFeedbackTargets.keys()]
      .map((id) => id.slice(courseId.length + 1))
      .sort(),
    Object.keys(analyticsAllFeedback).sort(),
  );
  const all = Object.values(analyticsAllFeedback).flat();
  assert.equal(new Set(all).size, 194);
  assert.ok(all.every((text) => text.trim()));
});

const url = process.env.ANALYTICS_FEEDBACK_TEST_DATABASE_URL;
test(
  "adds feedback to eligible production-shaped rows only, leaving editor code, banks and saved work intact",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Large-Scale Data Analytics feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const stock = await sessions();
            const beforeQuestions = await questions();
            const [customBody, customCheck, saved] = stock.filter((row) =>
              analyticsFeedbackTargets.has(row.id),
            );
            assert.ok(customBody && customCheck && saved);
            await tx.session.update({
              where: { id: customBody.id },
              data: {
                contentVi: customBody.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck: {
                  ...(customCheck.completionCheck as Prisma.JsonObject),
                  explanation: "Instructor feedback",
                },
              },
            });
            const before = await sessions();
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 37 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: saved.id,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: learner.id,
                sessionId: saved.id,
                selfCheckAnswer: 0,
              },
            });
            const final = before.find((row) => row.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen exam question" }],
                answers: {},
              },
            });
            assert.equal(await provisionAnalyticsFeedback(tx), 95);
            assert.equal(await provisionAnalyticsFeedback(tx), 0);
            const after = await sessions();
            assert.equal(
              after.filter((x) => x.type === "EXERCISE_CODING").length,
              46,
            );
            for (const [i, row] of after.entries()) {
              const old = before[i]!;
              const target = analyticsFeedbackTargets.get(row.id);
              if (
                !target ||
                row.id === customBody.id ||
                row.id === customCheck.id
              ) {
                assert.deepEqual(row, old);
                continue;
              }
              const [explanation, explanationVi] = target.pair;
              assert.deepEqual(row, {
                ...old,
                completionCheck: {
                  ...(old.completionCheck as Prisma.JsonObject),
                  explanation,
                  explanationVi,
                },
              });
              const check = readCompletionCheck(row.completionCheck)!;
              assert.equal(
                selfCheckFeedback(check, check.correct)?.explanation,
                explanation,
              );
              assert.equal(
                selfCheckFeedback(
                  check,
                  (check.correct + 1) % check.options.length,
                )?.explanationVi,
                explanationVi,
              );
            }
            assert.deepEqual(await questions(), beforeQuestions);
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
                  userId_sessionId: { userId: learner.id, sessionId: saved.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.session.update({
              where: { id: customBody.id },
              data: { contentVi: customBody.contentVi },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck:
                  customCheck.completionCheck as Prisma.InputJsonObject,
              },
            });
            assert.equal(await provisionAnalyticsFeedback(tx), 2);
            const checks = (await sessions()).flatMap(
              (row) => readCompletionCheck(row.completionCheck) ?? [],
            );
            assert.equal(checks.length, 98);
            assert.ok(
              checks.every((check) => check.explanation && check.explanationVi),
            );
            await validateCourseAssessments(tx, courseId);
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
