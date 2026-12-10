import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { dataMiningModules } from "../packages/db/prisma/learning-content/uel/data-mining";
import {
  provisionDataMiningTextbookPath,
  textbookPaths,
} from "./provision-textbook-path";

const courseId = "data-mining";
const sections = textbookPaths[courseId];

test("Data Mining maps every syllabus section to reading before no-code practice", () => {
  assert.deepEqual(
    sections.map(({ moduleId }) => moduleId),
    dataMiningModules.map(({ key }) => `${courseId}-${key}`),
  );
  for (const section of sections) {
    const { texts, review } = lessonRows(section);
    assert.equal(texts.length, 1);
    assert.equal(texts[0]!.after, section.introKey);
    assert.equal(section.coreKeys.length, 4);
    assert.equal(section.review.length, 3);
    assert.match(section.bookRange[0], /Witten et al., 4e:/);
    assert.doesNotMatch(
      [
        texts[0]!.content,
        texts[0]!.contentVi,
        review.content,
        review.contentVi,
      ].join(),
      /\b(install Python|write a script|open a notebook)\b/i,
    );
  }
});

const url = process.env.LEARN_MINING_TEXTBOOK_DATABASE_URL;
test(
  "published Data Mining upgrade keeps no-code workflows, tenured credit and all eleven banks",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const banks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const lessonBodies = () =>
              tx.session.findMany({
                where: {
                  module: { courseId },
                  type: { not: "LESSON_INTRODUCTION" },
                },
                orderBy: { id: "asc" },
                select: {
                  id: true,
                  title: true,
                  titleVi: true,
                  type: true,
                  content: true,
                  contentVi: true,
                  completionCheck: true,
                  assessmentKind: true,
                },
              });
            const before = await courseSequence(tx, courseId);
            const oldBanks = await banks();
            assert.equal(oldBanks.length, 11);
            const exam = oldBanks.find(
              ({ sessionId }) => sessionId === courseId + "-midterm-v1",
            )?.session.learnExercise;
            assert.ok(exam);
            assert.ok(
              (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
                .isPublished,
            );
            const { id: userId } = await tx.user.create({
              data: {
                email: "data-mining-textbook@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId, courseId },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                userId,
                courseId,
                sessionId: courseId + "-workflow-section-review-v1",
                method: "TIMED_EXERCISE",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId,
                sessionId: courseId + "-workflow-grain-concept",
                readingSeconds: 64,
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: exam.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ question: "Frozen question" }],
                answers: { q1: 1 },
              },
            });
            const revised = await tx.session.update({
              where: { id: courseId + "-features-features-brief" },
              data: { contentVi: "Ghi chú của giảng viên cần giữ nguyên." },
            });
            const original = await lessonBodies();

            assert.equal(await provisionDataMiningTextbookPath(tx), 18);
            assert.equal(await provisionDataMiningTextbookPath(tx), 0);
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after)?.midtermScope,
              assessmentPlacement(before)?.midtermScope,
            );
            const originalIds = new Set(original.map(({ id }) => id));
            assert.deepEqual(
              (await lessonBodies()).filter(({ id }) => originalIds.has(id)),
              original,
            );
            assert.deepEqual(await banks(), oldBanks);
            await validateCourseAssessments(tx, courseId);
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: revised.id },
                })
              ).contentVi,
              revised.contentVi,
            );
            assert.match(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: courseId + "-workflow-workflow-brief" },
                })
              ).content!,
              /no coding is required/,
            );
            for (const [i, module] of after.entries()) {
              const section = sections[i]!;
              const id = (key: string) => module.id + "-" + key;
              const front = [
                id(section.introKey),
                id(`textbook-${section.concepts[0]!.key}-v1`),
                ...section.coreKeys.map(id),
              ];
              assert.deepEqual(
                module.sessions.slice(0, front.length).map(({ id }) => id),
                front,
              );
              const reviewIndex = module.sessions.findIndex(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              );
              assert.equal(
                module.sessions[reviewIndex - 1]?.id,
                id("textbook-chapter-practice-v1"),
              );
              assert.equal(
                module.sessions[reviewIndex - 1]?.type,
                "LESSON_EXPLORATION",
              );
              assert.ok(
                module.sessions.every(({ type }) => type !== "EXERCISE_CODING"),
              );
            }
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: done.id } }),
              done,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId, sessionId: progress.sessionId },
                },
              }),
              progress,
            );
            assert.equal(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt.getTime(),
              enrollment.enrolledAt.getTime(),
            );
            const legacy = await tx.sessionCompletion.findMany({
              where: { userId, courseId, method: "LEGACY" },
              select: { sessionId: true, completedAt: true },
            });
            assert.deepEqual(legacy, [
              {
                sessionId:
                  courseId + "-workflow-textbook-task-output-and-decision-v1",
                completedAt: done.completedAt,
              },
            ]);
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        (error) => error instanceof Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
