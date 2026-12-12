import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { Prisma, PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { selfCheckFeedback } from "../apps/web/sites/learn/lib/completionRules";
import {
  macroTwoCourse,
  macroTwoDraft,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { macroTwoFeedback } from "../packages/db/prisma/learning-content/macroeconomics-2/feedback";
import { provisionMacroTwoFeedback } from "./provision-macroeconomics-2-feedback";

const { id: courseId } = macroTwoCourse;
const checks = macroTwoDraft.flatMap(({ key: section, lessons }) =>
  lessons.map(({ key, completionCheck }) => ({
    key: `${section}-${key}`,
    check: completionCheck!,
  })),
);

test("every original check has a distinct explanation in both languages after any answer", () => {
  assert.equal(checks.length, 32);
  assert.deepEqual(
    Object.keys(macroTwoFeedback).sort(),
    checks.map(({ key }) => key).sort(),
  );
  const used = new Set<string>();
  for (const { key, check } of checks) {
    const [explanation, explanationVi] = macroTwoFeedback[key]!;
    for (const note of [explanation, explanationVi]) {
      assert.ok(note.trim());
      assert.ok(!used.has(note), key);
      used.add(note);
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

const url = process.env.MACRO_TWO_FEEDBACK_TEST_DATABASE_URL;
test(
  "rehearses all 32 stock changes without changing lesson bodies, exams or saved progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Macroeconomics II feedback rehearsal");
    const editedBody = courseId + "-labor-wage-setting";
    const editedCheck = courseId + "-labor-price-setting";
    const debtId = courseId + "-fiscal-debt-ratio-reconciliation";
    const releaseKey = courseId + "-release-v1";
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await validateCourseAssessments(tx, courseId);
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
            const body = stock.find(({ id }) => id === editedBody)!;
            const check = stock.find(({ id }) => id === editedCheck)!;
            const debt = stock.find(({ id }) => id === debtId)!;
            assert.match(debt.content!, /dp171_en_vol1/);
            await tx.session.update({
              where: { id: editedBody },
              data: {
                contentVi: body.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: editedCheck },
              data: {
                completionCheck: {
                  ...(check.completionCheck as Prisma.JsonObject),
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
              data: { userId: user.id, courseId, progressPercentage: 40 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId,
                sessionId: debtId,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { userId: user.id, sessionId: debtId, selfCheckAnswer: 2 },
            });
            const final = stock.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: user.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Question already drawn" }],
                answers: { q1: 0 },
              },
            });
            const before = await sessions();
            const bank = await questions();
            assert.equal(await provisionMacroTwoFeedback(tx), 30);
            assert.deepEqual(
              await sessions(),
              before.map((row) => {
                const pair =
                  macroTwoFeedback[row.id.slice(courseId.length + 1)];
                if (!pair || row.id === editedBody || row.id === editedCheck)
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
            assert.equal(await provisionMacroTwoFeedback(tx), 0);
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
                  userId_sessionId: { userId: user.id, sessionId: debtId },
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
              where: { id: editedBody },
              data: { contentVi: body.contentVi },
            });
            await tx.session.update({
              where: { id: editedCheck },
              data: {
                completionCheck:
                  check.completionCheck as Prisma.InputJsonObject,
              },
            });
            const release = await tx.learnProvisioning.delete({
              where: { key: releaseKey },
            });
            assert.equal(await provisionMacroTwoFeedback(tx), 0);
            await tx.learnProvisioning.create({ data: release });
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: false },
            });
            assert.equal(await provisionMacroTwoFeedback(tx), 0);
            await tx.course.update({
              where: { id: courseId },
              data: { isPublished: true },
            });
            assert.equal(await provisionMacroTwoFeedback(tx), 2);
            assert.equal(await provisionMacroTwoFeedback(tx), 0);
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
