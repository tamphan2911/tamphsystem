import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { macroTwoCourse } from "../packages/db/prisma/learning-content/macroeconomics-2";
import {
  macroTwoDraftMarker,
  provisionMacroeconomicsTwoAssessments,
  provisionMacroeconomicsTwoIntroductions,
  provisionMacroeconomicsTwoDraft,
  releaseMacroeconomicsTwo,
} from "./provision-macroeconomics-2";

const url = process.env.LEARN_DRAFT_TEST_DATABASE_URL;

test(
  "creates a clean draft, rejects publication, and preserves edits, progress and attempts",
  { skip: !url },
  async () => {
    assert.ok(
      url && new URL(url).hostname === "127.0.0.1",
      "Use local PostgreSQL",
    );
    const client = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        client.$transaction(async (tx) => {
          const email = "macroeconomics-2-provision-audit@example.test";
          const author = await tx.user.create({
            data: {
              email,
              passwordHash: "not-a-login-hash",
              name: "Course audit author",
            },
          });
          const { id: courseId } = macroTwoCourse;
          assert.equal(
            await tx.course.count({ where: { id: courseId } }),
            0,
            "Use a scratch database or drop the old draft test fixture",
          );
          assert.equal(await provisionMacroeconomicsTwoDraft(tx), false);
          assert.equal(
            await provisionMacroeconomicsTwoDraft(tx, author.id),
            true,
          );
          const draft = await tx.course.findUniqueOrThrow({
            where: { id: courseId },
            include: {
              modules: {
                include: {
                  sessions: {
                    include: { learnExercise: true, learnBank: true },
                  },
                },
              },
            },
          });
          assert.equal(draft.isPublished, false);
          assert.equal(draft.modules.length, 8);
          assert.ok(draft.modules.every((m) => m.sessions.length === 5));
          await assert.rejects(
            validateCourseAssessments(tx, courseId),
            /midterm, and final exam/,
          );
          assert.equal(await releaseMacroeconomicsTwo(tx), false);
          const newModule = draft.modules.find((m) =>
            m.id.endsWith("-growth"),
          )!;
          await tx.module.delete({ where: { id: newModule.id } });
          assert.equal(
            await provisionMacroeconomicsTwoDraft(tx, author.id),
            false,
          );
          await tx.learnProvisioning.delete({
            where: { key: macroTwoDraftMarker("growth") },
          });
          const custom = await tx.module.create({
            data: { courseId, order: 8, title: "Instructor notes" },
          });
          const original = draft.modules.filter((m) => m.id !== newModule.id);
          const lesson = original
            .flatMap((m) => m.sessions)
            .find((s) => s.type === "LESSON_TEXT")!;
          const review = original
            .flatMap((m) => m.sessions)
            .find((s) => s.learnExercise)!;
          const complete = await tx.sessionCompletion.create({
            data: {
              userId: author.id,
              courseId,
              sessionId: lesson.id,
              method: "READING_CHECK",
            },
          });
          const question = await tx.learnBankQuestion.findFirstOrThrow({
            where: { bankId: review.learnBank!.id },
          });
          const attempt = await tx.learnExerciseAttempt.create({
            data: {
              userId: author.id,
              exerciseId: review.learnExercise!.id,
              deadlineAt: new Date(Date.now() + 120_000),
              questions: [{ id: question.id, prompt: question.prompt }],
              answers: {},
            },
          });
          await tx.session.update({
            where: { id: lesson.id },
            data: { contentVi: "Nội dung giảng viên đã chỉnh." },
          });
          await tx.learnBankQuestion.update({
            where: { id: question.id },
            data: { prompt: "Instructor-edited question" },
          });
          assert.equal(
            await provisionMacroeconomicsTwoDraft(tx, author.id),
            true,
          );
          assert.equal(
            await provisionMacroeconomicsTwoDraft(tx, author.id),
            false,
          );
          assert.deepEqual(
            await tx.module.findUnique({ where: { id: custom.id } }),
            custom,
          );
          const upgraded = await tx.module.findUniqueOrThrow({
            where: { id: newModule.id },
            include: {
              sessions: {
                include: {
                  learnBank: {
                    include: { _count: { select: { questions: true } } },
                  },
                },
              },
            },
          });
          assert.equal(upgraded.order, 9);
          assert.equal(upgraded.sessions.length, 5);
          assert.equal(
            upgraded.sessions.find((s) => s.assessmentKind === "SECTION_REVIEW")
              ?.learnBank?._count.questions,
            168,
          );
          assert.equal(
            (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
              .isPublished,
            false,
          );
          assert.equal(
            (await tx.session.findUniqueOrThrow({ where: { id: lesson.id } }))
              .contentVi,
            "Nội dung giảng viên đã chỉnh.",
          );
          assert.equal(
            (
              await tx.learnBankQuestion.findUniqueOrThrow({
                where: { id: question.id },
              })
            ).prompt,
            "Instructor-edited question",
          );
          assert.deepEqual(
            await tx.sessionCompletion.findUnique({
              where: { id: complete.id },
            }),
            complete,
          );
          assert.deepEqual(
            await tx.learnExerciseAttempt.findUnique({
              where: { id: attempt.id },
            }),
            attempt,
          );
          assert.equal(
            await provisionMacroeconomicsTwoAssessments(tx),
            false,
            "Do not insert exams into custom module order",
          );
          await tx.module.delete({ where: { id: custom.id } });
          assert.equal(await provisionMacroeconomicsTwoAssessments(tx), true);
          assert.equal(await provisionMacroeconomicsTwoAssessments(tx), false);
          await validateCourseAssessments(tx, courseId);
          assert.equal(
            await tx.session.count({ where: { module: { courseId } } }),
            43,
          );
          assert.equal(
            (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
              .isPublished,
            false,
          );
          const [midterm, final, project] = await Promise.all(
            ["midterm", "final", "policy-memo"].map((suffix) =>
              tx.session.findUniqueOrThrow({
                where: { id: `${courseId}-${suffix}` },
              }),
            ),
          );
          assert.equal(midterm!.moduleId, courseId + "-open-economy");
          assert.equal(final!.moduleId, courseId + "-growth");
          assert.equal(project!.moduleId, final!.moduleId);
          assert.equal(project!.order, final!.order + 1);
          assert.equal(await releaseMacroeconomicsTwo(tx), true);
          const published = await tx.course.findUniqueOrThrow({
            where: { id: courseId },
            include: { enrollmentCodes: true },
          });
          assert.ok(published.isPublished);
          assert.equal(published.enrollmentCodes.length, 1);
          assert.equal(await releaseMacroeconomicsTwo(tx), false);
          await tx.course.update({
            where: { id: courseId },
            data: { isPublished: false },
          });
          assert.equal(
            await releaseMacroeconomicsTwo(tx),
            false,
            "Honor an instructor's later unpublish action",
          );
          const learner = await tx.user.create({
            data: {
              email: "macro-2-introduction-fixture@example.test",
              passwordHash: "not-a-login-hash",
            },
          });
          const date = new Date("2026-12-09T12:00:00Z");
          const before = await tx.session.findMany({
            where: { module: { courseId } },
            select: { id: true, order: true },
          });
          await tx.enrollment.create({
            data: {
              userId: learner.id,
              courseId,
              completedAt: date,
              progressPercentage: 100,
            },
          });
          await tx.sessionCompletion.createMany({
            data: before.map(({ id: sessionId }) => ({
              userId: learner.id,
              courseId,
              sessionId,
              completedAt: date,
            })),
          });
          assert.equal(await provisionMacroeconomicsTwoIntroductions(tx), true);
          assert.equal(
            await provisionMacroeconomicsTwoIntroductions(tx),
            false,
          );
          const after = await tx.session.findMany({
            where: { id: { in: before.map(({ id }) => id) } },
            select: { id: true, order: true },
          });
          assert.deepEqual(
            new Map(after.map((row) => [row.id, row.order])),
            new Map(before.map((row) => [row.id, row.order])),
          );
          const intros = await tx.session.findMany({
            where: { module: { courseId }, type: "LESSON_INTRODUCTION" },
          });
          assert.equal(intros.length, 8);
          assert.ok(
            intros.every(
              (intro) =>
                intro.order === 0 &&
                intro.content?.includes("## Topics covered") &&
                intro.contentVi?.includes("## Nội dung chương"),
            ),
          );
          const enrollment = await tx.enrollment.findUniqueOrThrow({
            where: { userId_courseId: { userId: learner.id, courseId } },
          });
          assert.equal(enrollment.progressPercentage, 100);
          assert.equal(enrollment.completedAt?.getTime(), date.getTime());
          assert.equal(
            await tx.sessionCompletion.count({
              where: { courseId, userId: learner.id },
            }),
            51,
          );
          assert.equal(
            (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
              .isPublished,
            false,
          );
          throw new Rollback();
        }),
        Rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
