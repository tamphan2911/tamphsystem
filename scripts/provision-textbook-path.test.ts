import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import {
  provisionTextbookPaths,
  textbookPaths,
} from "./provision-textbook-path";

const paths = Object.values(textbookPaths).flat();
test("each textbook section has original bilingual theory sessions and independently disclosed answers", () => {
  assert.equal(paths.length, 18);
  for (const section of paths) {
    assert.equal(new Set(section.coreKeys).size, section.coreKeys.length);
    assert.ok(section.concepts.length > 0);
    for (const concept of section.concepts) {
      assert.ok(section.coreKeys.includes(concept.after));
      assert.ok(concept.theory.length >= 3);
      assert.equal(new URL(concept.passage[1]).protocol, "https:");
    }
    assert.ok(section.review.length >= 3);
    assert.ok(section.reviewLinks.length > 0);
    const { texts, review } = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      for (const lesson of texts) {
        assert.match(lesson[field], /^## /);
        assert.doesNotMatch(
          lesson[field],
          /^## (Worked example|Ví dụ có lời giải)/m,
        );
      }
      assert.equal(
        readingBlocks(review[field]).filter((part) => part.kind === "answer")
          .length,
        section.review.length,
      );
      assert.equal(
        review[field].match(/^### \d+\./gm)?.length,
        section.review.length,
      );
    }
  }
});

const database = process.env.TEXTBOOK_PATH_TEST_DATABASE_URL;
test(
  "release rehearsal preserves stock assessments, saved attempts, and passed sections",
  { skip: !database },
  async () => {
    const p = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("roll back rehearsal");
    const macro = "macroeconomics-1";
    const micro = "microeconomics";
    const overview = macro + "-overview";
    const existingReview = overview + "-section-review-v1";
    const intro = "microeconomics-foundations-campus-introduction-v1";
    try {
      await assert.rejects(
        p.$transaction(
          async (tx) => {
            const scopes = await Promise.all(
              [macro, micro].map((id) => courseSequence(tx, id)),
            );
            const first = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const edited = await tx.session.update({
              where: { id: intro },
              data: { content: "Instructor note to preserve." },
            });
            await tx.enrollment.upsert({
              where: { userId_courseId: { userId: first.id, courseId: macro } },
              create: { userId: first.id, courseId: macro },
              update: { progressPercentage: 0, completedAt: null },
            });
            const passed = await tx.sessionCompletion.upsert({
              where: {
                userId_sessionId: {
                  userId: first.id,
                  sessionId: existingReview,
                },
              },
              create: {
                userId: first.id,
                courseId: macro,
                sessionId: existingReview,
                method: "TIMED_EXERCISE",
              },
              update: {},
            });
            const nextReading = overview + "-indicators";
            const progress = await tx.learnSessionProgress.upsert({
              where: {
                userId_sessionId: { userId: first.id, sessionId: nextReading },
              },
              create: {
                userId: first.id,
                sessionId: nextReading,
                readingSeconds: 90,
              },
              update: {},
            });
            const exercise = await tx.learnExercise.findFirstOrThrow({
              where: {
                session: {
                  assessmentKind: "MIDTERM",
                  module: { courseId: macro },
                },
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: first.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ question: "Frozen question" }],
                answers: { q1: 2 },
              },
            });

            assert.equal(await provisionTextbookPaths(tx), 37);
            assert.equal(await provisionTextbookPaths(tx), 0);
            for (const [index, courseId] of [macro, micro].entries()) {
              const before = scopes[index]!;
              const after = await courseSequence(tx, courseId);
              assert.deepEqual(
                assessmentPlacement(after)?.midtermScope,
                assessmentPlacement(before)?.midtermScope,
              );
              for (const [i, module] of after.entries()) {
                const original = before[i]!;
                const plan = paths.find((row) => row.moduleId === module.id)!;
                const id = (key: string) => module.id + "-" + key;
                const expected = [
                  id(plan.introKey),
                  ...plan.coreKeys.flatMap((key) => [
                    id(key),
                    ...plan.concepts
                      .filter((concept) => concept.after === key)
                      .map((concept) => id(`textbook-${concept.key}-v1`)),
                  ]),
                ];
                assert.deepEqual(
                  module.sessions
                    .slice(0, expected.length)
                    .map((row) => row.id),
                  expected,
                );
                const assessments = module.sessions
                  .filter((row) => row.assessmentKind)
                  .map(({ id, assessmentKind }) => [id, assessmentKind]);
                assert.deepEqual(
                  assessments,
                  original.sessions
                    .filter((row) => row.assessmentKind)
                    .map(({ id, assessmentKind }) => [id, assessmentKind]),
                );
                assert.ok(
                  original.sessions.every((old) =>
                    module.sessions.some((row) => row.id === old.id),
                  ),
                );
                const reviewIndex = module.sessions.findIndex(
                  (row) => row.assessmentKind === "SECTION_REVIEW",
                );
                assert.equal(
                  module.sessions[reviewIndex - 1]?.id,
                  id("textbook-chapter-practice-v1"),
                );
                assert.equal(
                  module.sessions[reviewIndex - 1]?.type,
                  "LESSON_EXPLORATION",
                );
              }
            }
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro } }))
                .content,
              edited.content,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: passed.id },
              }),
              passed,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: first.id,
                    sessionId: nextReading,
                  },
                },
              }),
              progress,
            );
            const carried = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: {
                  userId: first.id,
                  sessionId: overview + "-textbook-stocks-and-flows-v1",
                },
              },
            });
            assert.equal(
              carried.completedAt.toISOString(),
              passed.completedAt.toISOString(),
            );
            assert.equal(carried.method, "LEGACY");
            throw rollback;
          },
          { timeout: 20_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await p.$disconnect();
    }
  },
);
