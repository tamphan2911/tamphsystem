import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { crowdCapstoneId } from "../apps/web/sites/learn/lib/projectRules";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  buildCrowdfundingModules,
  extendCrowdfundingDraft,
  provisionCrowdfundingDraft,
  releaseCrowdfundingCourse,
  renameCrowdfundingCourse,
} from "./provision-crowdfunding";

test("assembled publication has 150 teaching sessions, seven timed banks and its own project", () => {
  const modules = buildCrowdfundingModules();
  const sessions = modules.flatMap(({ sessions }) => sessions!.create!);
  assert.equal(modules.length, 5);
  assert.equal(sessions.length, 158);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, 158);
  assert.deepEqual(
    sessions
      .slice(-3)
      .map(({ assessmentKind, type }) => [assessmentKind, type]),
    [
      ["SECTION_REVIEW", "EXERCISE_QUIZ"],
      ["FINAL", "EXERCISE_QUIZ"],
      [undefined, "PROJECT"],
    ],
  );
  assert.equal(sessions.at(-1)!.id, crowdCapstoneId);
  const getLinks = (body: string) =>
    [
      ...body.matchAll(/\]\(((?:https?:\/\/|\/course-materials\/)[^ )]+)\)/g),
    ].map((m) => m[1]!);
  const local = [];
  for (const session of sessions) {
    assert(session.titleVi && session.content && session.contentVi, session.id);
    const links = getLinks(session.content);
    assert.deepEqual(links, getLinks(session.contentVi), session.id);
    if (session.assessmentKind || session.type === "LESSON_INTRODUCTION")
      assert.equal(links.length, 0);
    for (const link of links.filter((url) =>
      url.startsWith("/course-materials/"),
    )) {
      assert(isLessonPracticeFile(link), link);
      assert(
        statSync(new URL("../apps/web/public" + link, import.meta.url)).size >
          0,
      );
      local.push(link);
    }
  }
  assert.equal(local.length, 18);
  assert.equal(new Set(local).size, 18);
});

const url = process.env.LEARN_DRAFT_TEST_DATABASE_URL;
test(
  "publication is gated, redeemable and preserves instructor and learner records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const author = await tx.user.create({
              data: {
                email: "crowd-author@example.test",
                passwordHash: "not-a-login",
              },
            });
            const student = await tx.user.create({
              data: {
                email: "crowd-student@example.test",
                passwordHash: "not-a-login",
              },
            });
            const older = await tx.course.create({
              data: {
                title: "Existing course",
                learnIcon: "crowd-markets",
                authorId: author.id,
                isPublished: true,
                enrollments: { create: { userId: student.id } },
                modules: {
                  create: {
                    title: "Existing module",
                    order: 1,
                    sessions: {
                      create: {
                        title: "Existing session",
                        order: 1,
                        type: "LESSON_TEXT",
                      },
                    },
                  },
                },
              },
              include: { modules: { include: { sessions: true } } },
            });
            const prior = older.modules[0]!.sessions[0]!;
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId: older.id,
                sessionId: prior.id,
                method: "READING_CHECK",
              },
            });
            assert.equal(await provisionCrowdfundingDraft(tx), false);
            assert.equal(await releaseCrowdfundingCourse(tx), false);
            await tx.course.create({
              data: {
                id: crowdCourseId,
                title: "Instructor draft",
                authorId: author.id,
              },
            });
            assert.equal(
              await provisionCrowdfundingDraft(tx, author.id),
              false,
            );
            assert.equal(await releaseCrowdfundingCourse(tx), false);
            assert.equal(await renameCrowdfundingCourse(tx), 0);
            await tx.course.delete({ where: { id: crowdCourseId } });
            assert.equal(await provisionCrowdfundingDraft(tx, author.id), true);
            assert.equal(
              await provisionCrowdfundingDraft(tx, author.id),
              false,
            );
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: crowdCourseId },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(draft.title, "Crowd funding");
            assert.equal(draft.titleVi, "Gọi vốn cộng đồng");
            assert.equal(draft.learnIcon, null);
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: crowdCourseId },
              }),
              0,
            );
            const inCourse = { module: { courseId: crowdCourseId } };
            assert.equal(await tx.session.count({ where: inCourse }), 158);
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { session: inCourse } },
              }),
              915,
            );
            await validateCourseAssessments(tx, crowdCourseId);
            const review = await tx.session.findFirstOrThrow({
              where: { ...inCourse, assessmentKind: "SECTION_REVIEW" },
              include: {
                learnExercise: true,
                learnBank: { include: { questions: { take: 1 } } },
              },
            });
            const question = review.learnBank!.questions[0]!;
            await tx.learnBankQuestion.update({
              where: { id: question.id },
              data: { promptVi: "Câu hỏi do giảng viên sửa" },
            });
            const frozen = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: review.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: question.id, prompt: "Frozen draft prompt" }],
                answers: { [question.id]: "1" },
              },
            });
            const firstLesson = await tx.session.findFirstOrThrow({
              where: { ...inCourse, type: "LESSON_INTRODUCTION" },
            });
            await tx.session.update({
              where: { id: firstLesson.id },
              data: { contentVi: "Bản sửa của giảng viên", order: 1000 },
            });
            assert.equal(await releaseCrowdfundingCourse(tx), false);
            await tx.session.update({
              where: { id: firstLesson.id },
              data: { order: firstLesson.order },
            });
            assert.equal(await releaseCrowdfundingCourse(tx), true);
            assert.equal(await releaseCrowdfundingCourse(tx), false);
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: crowdCourseId },
              }),
              1,
            );
            const code = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: crowdCourseId },
            });
            await redeemEnrollmentCode(
              tx,
              student.id,
              crowdCourseId,
              code.code,
            );
            assert(
              await tx.enrollment.findUnique({
                where: {
                  userId_courseId: {
                    userId: student.id,
                    courseId: crowdCourseId,
                  },
                },
              }),
            );
            assert.equal(
              (
                await tx.learnEnrollmentCode.findUniqueOrThrow({
                  where: { id: code.id },
                })
              ).usedCount,
              1,
            );
            assert(
              await tx.enrollment.findUnique({
                where: {
                  userId_courseId: { userId: student.id, courseId: older.id },
                },
              }),
            );
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: firstLesson.id },
                })
              ).contentVi,
              "Bản sửa của giảng viên",
            );
            assert.equal(
              (
                await tx.learnBankQuestion.findUniqueOrThrow({
                  where: { id: question.id },
                })
              ).promptVi,
              "Câu hỏi do giảng viên sửa",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozen.id },
              }),
              frozen,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.equal(
              (
                await tx.course.findUniqueOrThrow({
                  where: { id: crowdCourseId },
                })
              ).isPublished,
              true,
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

test(
  "the historical 135-session draft upgrades without replacing checks, questions or attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const user = await tx.user.create({
              data: {
                email: "crowd-historical-draft@example.test",
                passwordHash: "not-a-login",
              },
            });
            await tx.course.create({
              data: {
                id: crowdCourseId,
                authorId: user.id,
                title: "Crowdfunding and Crowd Markets",
                titleVi: "Gọi vốn cộng đồng và thị trường cộng đồng",
                modules: { create: buildCrowdfundingModules({ legacy: true }) },
              },
            });
            await tx.learnProvisioning.create({
              data: { key: `${crowdCourseId}-draft-v1` },
            });
            const scope = { module: { courseId: crowdCourseId } };
            const before = await tx.session.findMany({
              where: scope,
              orderBy: { id: "asc" },
            });
            const beforeRename = await tx.course.findUniqueOrThrow({
              where: { id: crowdCourseId },
            });
            assert.equal(await renameCrowdfundingCourse(tx), 1);
            assert.equal(await renameCrowdfundingCourse(tx), 0);
            assert.deepEqual(
              await tx.course.findUniqueOrThrow({
                where: { id: crowdCourseId },
              }),
              {
                ...beforeRename,
                title: "Crowd funding",
                titleVi: "Gọi vốn cộng đồng",
              },
            );
            assert.deepEqual(
              await tx.session.findMany({
                where: scope,
                orderBy: { id: "asc" },
              }),
              before,
            );
            assert.equal(before.length, 143);
            assert.equal(await releaseCrowdfundingCourse(tx), false);
            const intro = before.find(
              ({ type }) => type === "LESSON_INTRODUCTION",
            )!;
            const translated = "Ghi chú của giảng viên.";
            await tx.session.update({
              where: { id: intro.id },
              data: { contentVi: translated },
            });
            const review = await tx.session.findFirstOrThrow({
              where: { ...scope, assessmentKind: "MIDTERM" },
              include: {
                learnExercise: true,
                learnBank: { include: { questions: { take: 1 } } },
              },
            });
            const question = await tx.learnBankQuestion.update({
              where: { id: review.learnBank!.questions[0]!.id },
              data: { promptVi: "Câu hỏi giảng viên đã sửa." },
            });
            const finished = new Date("2026-12-01T10:00:00Z");
            const enrollment = await tx.enrollment.create({
              data: {
                courseId: crowdCourseId,
                userId: user.id,
                progressPercentage: 100,
                completedAt: finished,
              },
            });
            await tx.sessionCompletion.createMany({
              data: before.map(({ id: sessionId }) => ({
                userId: user.id,
                courseId: crowdCourseId,
                sessionId,
                completedAt: finished,
              })),
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: intro.id,
                readingSeconds: 75,
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: review.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: question.id, prompt: question.prompt }],
                answers: { [question.id]: "1" },
              },
            });
            assert.equal(await extendCrowdfundingDraft(tx), true);
            assert.equal(await extendCrowdfundingDraft(tx), false);
            assert.equal(await tx.session.count({ where: scope }), 158);
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { session: scope } },
              }),
              915,
            );
            assert.equal(await releaseCrowdfundingCourse(tx), true);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.equal(
              await tx.sessionCompletion.count({
                where: { courseId: crowdCourseId, userId: user.id },
              }),
              158,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: user.id, sessionId: intro.id },
                },
              }),
              progress,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro.id } }))
                .contentVi,
              translated,
            );
            assert.deepEqual(
              await tx.learnBankQuestion.findUnique({
                where: { id: question.id },
              }),
              question,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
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
