import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { microTextbookDepth } from "../packages/db/prisma/learning-content/textbook-path/micro-depth";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMicroTextbookDepth } from "./provision-textbook-path";

const courseId = "microeconomics";

test("each Microeconomics section has a standalone textbook sequence and original conceptual practice", () => {
  assert.equal(microTextbookDepth.length, 10);
  assert.equal(
    microTextbookDepth.reduce(
      (sum, { previous, next }) =>
        sum + next.concepts.length - previous.concepts.length,
      0,
    ),
    13,
  );
  for (const { previous, next } of microTextbookDepth) {
    assert.ok(next.concepts.every(({ after }) => after === next.introKey));
    assert.ok(next.practiceSource?.every(Boolean));
    assert.ok(next.review.length > previous.review.length);
    const { texts, review } = lessonRows(next);
    for (const language of ["content", "contentVi"] as const) {
      for (const text of texts) {
        assert.equal(text[language].match(/^## /gm)?.length, 4);
        assert.match(text[language], /https:\/\/openstax\.org\//);
      }
      assert.equal(
        readingBlocks(review[language]).filter(({ kind }) => kind === "answer")
          .length,
        next.review.length,
      );
    }
  }
});

const database = process.env.MICRO_DEPTH_TEST_DATABASE_URL;
test(
  "textbook-led Microeconomics preserves assessments and learner records in a populated rehearsal",
  { skip: !database },
  async () => {
    assert.equal(new URL(database!).hostname, "127.0.0.1");
    const p = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("roll back rehearsal");
    try {
      await assert.rejects(
        p.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, courseId);
            const user = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const getReview = (module: (typeof before)[number]) =>
              module.sessions.find(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              )!;
            const review = getReview(before[0]!);
            const introId = before[0]!.id + "-campus-introduction-v1";
            const edited = await tx.session.update({
              where: { id: introId },
              data: { contentVi: "Instructor translation" },
            });
            const drillId = before.at(-1)!.id + "-new-calculation-practice";
            const drill = await tx.session.update({
              where: { id: drillId },
              data: { titleVi: "Bài tập do giảng viên soạn" },
            });
            const addedId = before[0]!.id + "-textbook-scope-and-models-v1";
            const enrollment = await tx.enrollment.upsert({
              where: { userId_courseId: { userId: user.id, courseId } },
              create: { userId: user.id, courseId },
              update: {},
            });
            const completionKey = { userId: user.id, sessionId: review.id };
            const completion = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: completionKey },
              create: { ...completionKey, courseId, method: "TIMED_EXERCISE" },
              update: {},
            });
            const progressKey = { userId: user.id, sessionId: introId };
            const progress = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: progressKey },
              create: { ...progressKey, readingSeconds: 27 },
              update: {},
            });
            const midterm = await tx.learnExercise.findFirstOrThrow({
              where: {
                session: { assessmentKind: "MIDTERM", module: { courseId } },
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: midterm.id,
                userId: user.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ question: "Already drawn" }],
                answers: { q1: 2 },
              },
            });

            assert.equal(await provisionMicroTextbookDepth(tx), 13);
            assert.equal(await provisionMicroTextbookDepth(tx), 0);
            await validateCourseAssessments(tx, courseId);
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after)?.midtermScope,
              assessmentPlacement(before)?.midtermScope,
            );
            for (const [index, module] of after.entries()) {
              const { next } = microTextbookDepth[index]!;
              const id = (key: string) => module.id + "-" + key;
              const added = next.concepts.map(({ key }) =>
                id(`textbook-${key}-v1`),
              );
              assert.deepEqual(
                module.sessions.slice(0, added.length + 1).map(({ id }) => id),
                [id(next.introKey), ...added],
              );
              assert.equal(
                module.sessions[module.sessions.indexOf(getReview(module)) - 1]
                  ?.id,
                id("textbook-chapter-practice-v1"),
              );
              const old = new Set(module.sessions.map(({ id }) => id));
              assert.ok(before[index]!.sessions.every(({ id }) => old.has(id)));
              const assessments = (rows: typeof module.sessions) =>
                rows
                  .filter(({ assessmentKind }) => assessmentKind)
                  .map(({ id }) => id);
              assert.deepEqual(
                assessments(module.sessions),
                assessments(before[index]!.sessions),
              );
              const storedDrill = module.sessions.find(({ id }) =>
                id.endsWith("-new-calculation-practice"),
              );
              assert.equal(
                storedDrill?.type,
                storedDrill?.id === drillId
                  ? "LESSON_WORKSHOP"
                  : "LESSON_EXPLORATION",
              );
            }
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: introId } }))
                .contentVi,
              edited.contentVi,
            );
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: drillId } }))
                .titleVi,
              drill.titleVi,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUniqueOrThrow({
                where: { userId_sessionId: progressKey },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUniqueOrThrow({
                where: { userId_sessionId: completionKey },
              }),
              completion,
            );
            assert.equal(
              (
                await tx.sessionCompletion.findUniqueOrThrow({
                  where: {
                    userId_sessionId: { userId: user.id, sessionId: addedId },
                  },
                })
              ).method,
              "LEGACY",
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUniqueOrThrow({
                where: { id: attempt.id },
              }),
              attempt,
            );
            const current = await tx.enrollment.findUniqueOrThrow({
              where: { id: enrollment.id },
            });
            assert.equal(
              current.enrolledAt.getTime(),
              enrollment.enrolledAt.getTime(),
            );
            assert.deepEqual(current.completedAt, enrollment.completedAt);
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await p.$disconnect();
    }
  },
);
