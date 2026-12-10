import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { courseReadings } from "../apps/web/sites/learn/lib/courseReadings";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  drawQuestions,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { recordSessionCompletion } from "../apps/web/sites/learn/lib/progress";
import {
  buildStatisticsModules,
  provisionStatistics,
} from "./provision-statistics";

test("Statistics draft assembles lessons, practice, ten assessments and sidebar readings", () => {
  const modules = buildStatisticsModules();
  assert.equal(modules.length, 8);
  const sessions = modules.flatMap((module) => module.sessions.create);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, sessions.length);
  assert.equal(
    sessions.filter(({ assessmentKind }) => assessmentKind).length,
    10,
  );
  assert.equal(modules[5]?.sessions.create.at(-1)?.id, "statistics-midterm");
  assert.deepEqual(
    modules[7]?.sessions.create.slice(-3).map(({ id }) => id),
    [
      "statistics-synthesis-evidence-and-decisions",
      "statistics-simple-linear-regression-review",
      "statistics-final",
    ],
  );
  for (const module of modules) {
    assert.equal(module.sessions.create[0]?.type, "LESSON_INTRODUCTION");
    for (const [index, session] of module.sessions.create.entries()) {
      assert.equal(session.order, index + 1);
      assert.ok(session.content && session.contentVi && session.titleVi);
      if (session.assessmentKind) {
        assert.ok(
          session.learnExercise?.create &&
            session.learnBank?.create?.questions?.createMany,
        );
      }
    }
  }
  const readings = courseReadings(
    "statistics",
    modules.map(({ id }) => id),
  );
  assert.equal(readings.book?.title, "OpenIntro Statistics");
  assert.deepEqual(
    readings.groups.flatMap(({ items }) =>
      items.map(({ source }) => new URL(source!).hash),
    ),
    [9, 43, 89, 147, 188, 231, 280, 340].map((page) => `#page=${page}`),
  );
});

const url = process.env.STATISTICS_TEST_DATABASE_URL;
test(
  "Statistics release preserves existing courses, attempts and progress and creates one enrollment code",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Statistics release rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const published = await tx.course.count({
              where: { isPublished: true },
            });
            assert.ok(published > 0);
            const author = await tx.user.create({
              data: {
                email: "statistics-draft-author@example.test",
                passwordHash: "not-a-login",
              },
            });
            const existing = {
              id: "statistics",
              title: "Instructor-owned draft",
              authorId: author.id,
            };
            await tx.course.create({ data: existing });
            assert.equal(await provisionStatistics(tx, author.id), false);
            assert.equal(
              (await tx.course.findUnique({ where: { id: existing.id } }))
                ?.title,
              existing.title,
            );
            await tx.course.delete({ where: { id: existing.id } });
            await tx.learnProvisioning.create({
              data: { key: "statistics-release-v1" },
            });
            assert.equal(await provisionStatistics(tx, author.id), false);
            await tx.learnProvisioning.delete({
              where: { key: "statistics-release-v1" },
            });
            assert.equal(await provisionStatistics(tx), false);
            assert.equal(await provisionStatistics(tx, author.id), true);
            assert.equal(await provisionStatistics(tx, author.id), false);
            await validateCourseAssessments(tx, existing.id);
            assert.equal(
              await tx.course.count({ where: { isPublished: true } }),
              published + 1,
            );
            const saved = await tx.course.findUniqueOrThrow({
              where: { id: existing.id },
              include: {
                _count: { select: { modules: true, enrollmentCodes: true } },
              },
            });
            assert.equal(saved.isPublished, true);
            assert.equal(saved._count.modules, 8);
            assert.equal(saved._count.enrollmentCodes, 1);
            assert.equal(
              await tx.session.count({
                where: {
                  module: { courseId: saved.id },
                  assessmentKind: { not: null },
                },
              }),
              10,
            );

            const learner = await tx.user.create({
              data: {
                email: "statistics-draft-learner@example.test",
                passwordHash: "not-a-login",
              },
            });
            const { code } = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: saved.id },
            });
            await assert.rejects(
              redeemEnrollmentCode(tx, learner.id, saved.id, "invalid"),
              /invalid/,
            );
            await redeemEnrollmentCode(tx, learner.id, saved.id, code);
            await redeemEnrollmentCode(tx, learner.id, saved.id, code);
            assert.equal(
              (
                await tx.learnEnrollmentCode.findUniqueOrThrow({
                  where: { code },
                })
              ).usedCount,
              1,
            );
            const sequence = (await courseSequence(tx, saved.id)).flatMap(
              ({ sessions }) => sessions,
            );
            const first = sequence[0]!.id;
            await tx.session.update({
              where: { id: first },
              data: { contentVi: "Giữ bản của giảng viên." },
            });
            await recordSessionCompletion(
              tx,
              learner.id,
              saved.id,
              first,
              "LEGACY",
            );
            const findEnrollment = () =>
              tx.enrollment.findUniqueOrThrow({
                where: {
                  userId_courseId: { userId: learner.id, courseId: saved.id },
                },
              });
            assert.ok((await findEnrollment()).progressPercentage > 0);
            const final = sequence.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!;
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: final.id },
            });
            const bank = await tx.learnTestBank.findUniqueOrThrow({
              where: { sessionId: final.id },
              include: { questions: true },
            });
            const questions = drawQuestions(
              exercise.blueprint as Rule[],
              bank.questions as BankQuestion[],
              new Set(),
              (values) => values,
            );
            assert.equal(questions.length, 24);
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: learner.id,
                questions,
                deadlineAt: new Date(Date.now() + 600_000),
              },
            });
            for (const session of sequence.filter(
              ({ id, type }) =>
                id !== first &&
                id !== final.id &&
                type !== "LESSON_EXPLORATION",
            )) {
              await recordSessionCompletion(
                tx,
                learner.id,
                saved.id,
                session.id,
                session.assessmentKind ? "TIMED_EXERCISE" : "LEGACY",
              );
            }
            const beforeFinal = await findEnrollment();
            assert.ok(beforeFinal.progressPercentage < 100);
            assert.equal(beforeFinal.completedAt, null);
            const when = new Date();
            await recordSessionCompletion(
              tx,
              learner.id,
              saved.id,
              final.id,
              "TIMED_EXERCISE",
              when,
            );
            assert.equal((await findEnrollment()).progressPercentage, 100);
            assert.deepEqual((await findEnrollment()).completedAt, when);
            assert.equal(await provisionStatistics(tx, author.id), false);
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: first } }))
                .contentVi,
              "Giữ bản của giảng viên.",
            );
            assert.deepEqual((await findEnrollment()).completedAt, when);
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
