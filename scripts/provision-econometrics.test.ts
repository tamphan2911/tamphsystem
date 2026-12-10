import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { econometricsCapstoneId } from "../packages/db/prisma/learning-content/econometrics/capstone";
import {
  finalScope,
  midtermScope,
} from "../packages/db/prisma/learning-content/econometrics/exams";
import {
  buildEconometricsModules,
  econometricsId as id,
  provisionEconometricsDraft,
  releaseEconometricsCourse,
} from "./provision-econometrics";

test("the release follows the textbook order and keeps practice, assessments and the capstone separate", () => {
  const modules = buildEconometricsModules();
  assert.deepEqual(
    modules.map(({ id }) => id),
    [...finalScope],
  );
  const placement = assessmentPlacement(
    modules.map(({ id, sessions }) => ({ id, sessions: sessions.create })),
  )!;
  assert.deepEqual(placement.midtermScope, [...midtermScope]);
  assert.equal(placement.midtermPercent, 66);
  assert.equal(
    modules.at(-1)?.sessions.create.at(-1)?.id,
    econometricsCapstoneId,
  );
  const all = modules.flatMap(({ sessions }) => sessions.create);
  assert.equal(all.length, 82);
  assert.equal(new Set(all.map(({ id }) => id)).size, 82);
  for (const {
    sessions: { create: rows },
  } of modules) {
    const review = rows.findIndex(
      ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
    );
    assert.equal(rows[0]?.type, "LESSON_INTRODUCTION");
    assert.ok(
      rows.slice(1, review - 2).every(({ type }) => type === "LESSON_TEXT"),
    );
    assert.equal(rows[review - 2]?.type, "LESSON_WORKSHOP");
    assert.equal(rows[review - 1]?.type, "LESSON_EXPLORATION");
    assert.deepEqual(
      rows.map(({ order }) => order),
      rows.map((_, i) => i + 1),
    );
    for (const { titleVi, content, contentVi } of rows)
      assert.ok(titleVi && content && contentVi);
  }
  const reading = courseReadings(id);
  assert.equal(reading?.book?.author, "Jeffrey M. Wooldridge");
  assert.equal(reading?.groups[0]?.items.length, 3);
});

const url = process.env.ECONOMETRICS_TEST_DATABASE_URL;
test(
  "a populated database publishes only the owned draft and preserves course state on rerun",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Econometrics rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            assert.ok(await tx.course.count({ where: { isPublished: true } }));
            assert.equal(await tx.course.count({ where: { id } }), 0);
            assert.equal(await provisionEconometricsDraft(tx), false);
            assert.equal(await releaseEconometricsCourse(tx), false);
            const author = await tx.user.create({
              data: {
                email: "econometrics-author@example.test",
                passwordHash: "not-a-login",
              },
            });
            const student = await tx.user.create({
              data: {
                email: "econometrics-student@example.test",
                passwordHash: "not-a-login",
              },
            });
            await tx.course.create({
              data: {
                id,
                authorId: author.id,
                title: "Existing instructor course",
              },
            });
            assert.equal(
              await provisionEconometricsDraft(tx, author.id),
              false,
            );
            assert.equal(await releaseEconometricsCourse(tx), false);
            assert.equal(
              (await tx.course.delete({ where: { id } })).title,
              "Existing instructor course",
            );
            assert.equal(await provisionEconometricsDraft(tx, author.id), true);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              false,
            );
            const original = await courseSequence(tx, id);
            const intro = original[0]!.sessions[0]!;
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 0 },
            });
            assert.equal(await releaseEconometricsCourse(tx), false);
            await tx.session.update({
              where: { id: intro.id },
              data: { order: 1, contentVi: "Nội dung giảng viên giữ lại." },
            });
            assert.equal(await releaseEconometricsCourse(tx), true);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id } }))
                .isPublished,
              true,
            );
            const { code } = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: id },
            });
            await redeemEnrollmentCode(tx, student.id, id, code);
            await redeemEnrollmentCode(tx, student.id, id, code);
            const enrollment = await tx.enrollment.findUniqueOrThrow({
              where: { userId_courseId: { userId: student.id, courseId: id } },
            });
            const lesson = original[0]!.sessions[1]!;
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId: id,
                sessionId: lesson.id,
                userId: student.id,
                method: "LEGACY",
              },
            });
            const midterm = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${id}-midterm` },
            });
            assert.ok(validRules(midterm.blueprint));
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: `${id}-midterm` },
              include: { questions: true },
            });
            const questions = drawQuestions(
              midterm.blueprint,
              bank.questions as BankQuestion[],
              new Set(),
              (items) => items,
            );
            assert.equal(questions.length, 18);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: midterm.id,
                userId: student.id,
                questions,
                deadlineAt: new Date(Date.now() + 600_000),
              },
            });
            assert.equal(
              await provisionEconometricsDraft(tx, author.id),
              false,
            );
            assert.equal(await releaseEconometricsCourse(tx), false);
            await validateCourseAssessments(tx, id);
            assert.equal(
              await tx.learnTestBank.count({
                where: { session: { module: { courseId: id } } },
              }),
              11,
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({ where: { courseId: id } }),
              1,
            );
            assert.deepEqual(await courseSequence(tx, id), original);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro.id } }))
                .contentVi,
              "Nội dung giảng viên giữ lại.",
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
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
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
