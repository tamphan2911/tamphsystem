import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { redeemEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { projectSlotsFor } from "../apps/web/sites/learn/lib/projectRules";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import {
  analyticsCourseId,
  buildAnalyticsModules,
  provisionAnalyticsDraft,
  releaseAnalyticsCourse,
} from "./provision-large-scale-data-analytics";

test("the publication model places all assessments and the capstone after the intended instruction", () => {
  const modules = buildAnalyticsModules();
  const sessions = modules.flatMap(({ sessions }) => sessions!.create!);
  assert.equal(modules.length, 6);
  assert.equal(sessions.length, 160);
  assert.equal(new Set(sessions.map(({ id }) => id)).size, sessions.length);
  assert.equal(
    sessions.filter(({ assessmentKind }) => assessmentKind === "SECTION_REVIEW")
      .length,
    6,
  );
  assert.deepEqual(
    sessions.slice(-3).map(({ assessmentKind }) => assessmentKind),
    ["SECTION_REVIEW", "FINAL", undefined],
  );
  assert.equal(projectSlotsFor(sessions.at(-1)!.id!).length, 2);
});

test("assembled lesson links match in both languages and point to existing local materials", () => {
  const sessions = buildAnalyticsModules().flatMap(
    ({ sessions }) => sessions!.create!,
  );
  const assets = new URL("../apps/web/public/", import.meta.url);
  const links = (body: string) =>
    Array.from(
      body.matchAll(/\]\(((?:https?:\/\/|\/course-materials\/)[^ )]+)\)/g),
      ([, url]) => url!,
    );
  for (const session of sessions) {
    assert(session.content && session.contentVi, session.id);
    const assigned = links(session.content);
    assert.deepEqual(links(session.contentVi), assigned, session.id);
    if (session.assessmentKind || session.type === "LESSON_INTRODUCTION")
      assert.deepEqual(assigned, [], session.id);
    for (const url of assigned.filter((value) =>
      value.startsWith("/course-materials/"),
    )) {
      assert(statSync(new URL(url.slice(1), assets)).size > 0, url);
      if (url.includes("/practice/") && !url.endsWith(".svg"))
        assert(isLessonPracticeFile(url), url);
    }
  }
});

const url = process.env.LEARN_DRAFT_TEST_DATABASE_URL;
test(
  "rehearses draft, guarded release and enrollment without modifying prior work",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const client = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        client.$transaction(
          async (tx) => {
            assert.equal(
              await tx.course.count({ where: { id: analyticsCourseId } }),
              0,
            );
            const author = await tx.user.create({
              data: {
                email: "analytics-provision-audit@example.test",
                passwordHash: "not-a-login-hash",
                name: "Analytics audit author",
              },
            });
            const older = await tx.course.create({
              data: {
                title: "Existing course",
                learnIcon: "large-scale-data",
                authorId: author.id,
                isPublished: true,
                modules: {
                  create: {
                    title: "Existing module",
                    order: 1,
                    sessions: {
                      create: {
                        type: "EXERCISE_QUIZ",
                        title: "Existing exercise",
                        order: 1,
                        learnExercise: {
                          create: { seconds: 600, blueprint: [] },
                        },
                      },
                    },
                  },
                },
              },
              include: {
                modules: {
                  include: { sessions: { include: { learnExercise: true } } },
                },
              },
            });
            const prior = older.modules[0]!.sessions[0]!;
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: author.id,
                courseId: older.id,
                sessionId: prior.id,
                method: "TIMED_EXERCISE",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: author.id,
                exerciseId: prior.learnExercise!.id,
                deadlineAt: new Date("2027-01-01T10:00:00Z"),
                questions: [{ id: "old-question", prompt: "Frozen question" }],
                answers: { "old-question": "0" },
              },
            });

            assert.equal(await provisionAnalyticsDraft(tx), false);
            assert.equal(await releaseAnalyticsCourse(tx), false);
            await tx.course.create({
              data: {
                id: analyticsCourseId,
                title: "Instructor draft",
                authorId: author.id,
              },
            });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), false);
            assert.equal(await releaseAnalyticsCourse(tx), false);
            await tx.course.delete({ where: { id: analyticsCourseId } });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), true);
            const draft = await tx.course.findUniqueOrThrow({
              where: { id: analyticsCourseId },
            });
            assert.equal(draft.isPublished, false);
            assert.equal(
              draft.learnIcon,
              null,
              "Keep the existing course icon assignment",
            );
            await validateCourseAssessments(tx, analyticsCourseId);
            const sessions = { module: { courseId: analyticsCourseId } };
            assert.equal(await tx.session.count({ where: sessions }), 160);
            const coding = await tx.session.findFirstOrThrow({
              where: { ...sessions, type: "EXERCISE_CODING" },
            });
            assert(
              Array.isArray(coding.completionTests) &&
                coding.completionTests.length === 5,
            );
            await tx.session.update({
              where: { id: coding.id },
              data: { contentVi: "Bản sửa của giảng viên." },
            });
            assert.equal(await provisionAnalyticsDraft(tx, author.id), false);
            await tx.session.update({
              where: { id: coding.id },
              data: { order: 999 },
            });
            assert.equal(
              await releaseAnalyticsCourse(tx),
              false,
              "Do not publish a reordered draft",
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: analyticsCourseId },
              }),
              0,
            );
            await tx.session.update({
              where: { id: coding.id },
              data: { order: coding.order },
            });

            const review = await tx.session.findFirstOrThrow({
              where: { ...sessions, assessmentKind: "SECTION_REVIEW" },
              include: { learnExercise: true },
            });
            const draftAttempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: author.id,
                exerciseId: review.learnExercise!.id,
                deadlineAt: attempt.deadlineAt,
                questions: [{ id: "draft", prompt: "Frozen draft question" }],
                answers: {},
              },
            });

            assert.equal(await releaseAnalyticsCourse(tx), true);
            const grant = await tx.learnEnrollmentCode.findFirstOrThrow({
              where: { courseId: analyticsCourseId },
            });
            await redeemEnrollmentCode(
              tx,
              author.id,
              analyticsCourseId,
              grant.code,
            );
            assert(
              await tx.enrollment.findUnique({
                where: {
                  userId_courseId: {
                    userId: author.id,
                    courseId: analyticsCourseId,
                  },
                },
              }),
            );
            assert.equal(await releaseAnalyticsCourse(tx), false);
            assert.equal(await tx.session.count({ where: sessions }), 160);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: coding.id } }))
                .contentVi,
              "Bản sửa của giảng viên.",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: draftAttempt.id },
              }),
              draftAttempt,
            );
            await tx.course.update({
              where: { id: analyticsCourseId },
              data: { isPublished: false },
            });
            assert.equal(
              await releaseAnalyticsCourse(tx),
              false,
              "Do not override intentional unpublication",
            );
            assert.equal(
              await tx.learnEnrollmentCode.count({
                where: { courseId: analyticsCourseId },
              }),
              1,
            );
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        Rollback,
      );
    } finally {
      await client.$disconnect();
    }
  },
);
