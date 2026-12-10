import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { crowdCapstoneId } from "../apps/web/sites/learn/lib/projectRules";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  buildCrowdfundingModules,
  provisionCrowdfundingDraft,
  releaseCrowdfundingCourse,
} from "./provision-crowdfunding";

test("assembled draft has 135 teaching sessions, seven timed banks and its own project", () => {
  const modules = buildCrowdfundingModules();
  const sessions = modules.flatMap(({ sessions }) => sessions!.create!);
  assert.equal(modules.length, 5);
  assert.equal(sessions.length, 143);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, 143);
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
  "private draft preserves instructor and learner records and cannot bypass the depth gate",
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
            assert.equal(draft.learnIcon, null);
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: crowdCourseId },
              }),
              0,
            );
            const inCourse = { module: { courseId: crowdCourseId } };
            assert.equal(await tx.session.count({ where: inCourse }), 143);
            assert.equal(
              await tx.learnBankQuestion.count({
                where: { bank: { session: inCourse } },
              }),
              860,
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
            assert.equal(
              await releaseCrowdfundingCourse(tx),
              false,
              "A valid but shallow draft is not publishable",
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: crowdCourseId },
              }),
              0,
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
              false,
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
