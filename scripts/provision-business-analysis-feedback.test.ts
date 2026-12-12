import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { selfCheckFeedback } from "../apps/web/sites/learn/lib/completionRules";
import { businessDraft } from "../packages/db/prisma/learning-content/business-analysis";
import {
  baCourseId,
  t,
} from "../packages/db/prisma/learning-content/business-analysis/model";
import {
  businessFeedbackSections,
  provisionBusinessAnalysisFeedback,
} from "./provision-business-analysis-feedback";

const byId = new Map<string, ReturnType<typeof t>>();
test("the complete course has 150 inline checks across its eight sections", () => {
  assert.deepEqual(
    Object.keys(businessFeedbackSections),
    businessDraft.map(({ key }) => key),
  );
  assert.equal(byId.size, 150);
});
for (const [section, feedback] of Object.entries(businessFeedbackSections)) {
  const lessons = businessDraft.find(({ key }) => key === section)!.lessons;
  const checks = lessons.flatMap((lesson) =>
    "completionCheck" in lesson && lesson.completionCheck
      ? [{ key: lesson.key, check: lesson.completionCheck }]
      : [],
  );
  for (const { key } of checks)
    byId.set(`${baCourseId}-${section}-${key}`, feedback[key]!);

  test(`the ${section} section supplies bilingual explanations for every stock check`, () => {
    assert.deepEqual(
      Object.keys(feedback).sort(),
      checks.map(({ key }) => key).sort(),
    );
    const explanations = new Set<string>();
    for (const { key, check } of checks) {
      const [explanation, explanationVi] = feedback[key]!;
      for (const wording of [explanation, explanationVi]) {
        assert.ok(wording.trim(), key);
        assert.ok(!explanations.has(wording), key);
        explanations.add(wording);
      }
      const withFeedback = { ...check, explanation, explanationVi };
      assert.equal(selfCheckFeedback(withFeedback, null), undefined);
      for (const answer of check.options.keys()) {
        assert.deepEqual(selfCheckFeedback(withFeedback, answer), {
          answer,
          correct: check.correct,
          passed: answer === check.correct,
          explanation,
          explanationVi,
        });
      }
    }
  });
}

const url = process.env.BUSINESS_FEEDBACK_TEST_DATABASE_URL;
test(
  "only eligible stock feedback changes; custom content, progress and a frozen attempt survive",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback Business Analysis feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const [customBodyId, customCheckId, completedId] = [
              ...byId.keys(),
            ] as [string, string, string, ...string[]];
            const customBody = await tx.session.findUniqueOrThrow({
              where: { id: customBodyId },
            });
            const customCheck = await tx.session.findUniqueOrThrow({
              where: { id: customCheckId },
            });
            await tx.session.update({
              where: { id: customBodyId },
              data: {
                contentVi: customBody.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: customCheckId },
              data: {
                completionCheck: {
                  ...(customCheck.completionCheck as Prisma.InputJsonObject),
                  explanation: "Instructor feedback",
                },
              },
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
                courseId: baCourseId,
                progressPercentage: 28,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: baCourseId,
                sessionId: completedId,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: completedId,
                readingSeconds: 300,
                selfCheckAnswer: 0,
              },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${baCourseId}-final` },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exercise.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ prompt: "Already assigned" }],
                answers: {},
              },
            });
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId: baCourseId } },
                orderBy: { id: "asc" },
              });
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: {
                  bank: { session: { module: { courseId: baCourseId } } },
                },
                orderBy: { id: "asc" },
              });
            const before = await sessions();
            const bank = await questions();

            assert.equal(
              await provisionBusinessAnalysisFeedback(tx),
              byId.size - 2,
            );
            assert.equal(await provisionBusinessAnalysisFeedback(tx), 0);
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                const pair = byId.get(row.id);
                if (
                  !pair ||
                  row.id === customBodyId ||
                  row.id === customCheckId
                )
                  return row;
                return {
                  ...row,
                  completionCheck: {
                    ...(row.completionCheck as Prisma.JsonObject),
                    explanation: pair[0],
                    explanationVi: pair[1],
                  },
                };
              }),
            );
            assert.deepEqual(await questions(), bank);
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
                  userId_sessionId: { userId: user.id, sessionId: completedId },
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
              where: { id: customBodyId },
              data: { contentVi: customBody.contentVi },
            });
            await tx.session.update({
              where: { id: customCheckId },
              data: {
                completionCheck:
                  customCheck.completionCheck as Prisma.InputJsonObject,
              },
            });
            await tx.course.update({
              where: { id: baCourseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionBusinessAnalysisFeedback(tx), 0);
            await tx.course.update({
              where: { id: baCourseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionBusinessAnalysisFeedback(tx), 2);
            assert.equal(await provisionBusinessAnalysisFeedback(tx), 0);
            const withFeedback = (await sessions()).filter((row) =>
              byId.has(row.id),
            );
            assert.equal(withFeedback.length, 150);
            for (const row of withFeedback) {
              const check = row.completionCheck as Prisma.JsonObject;
              assert.deepEqual(
                [check.explanation, check.explanationVi],
                byId.get(row.id),
              );
            }
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
