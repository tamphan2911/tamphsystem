import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { crowdCourseId as courseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  crowdChapterPath,
  provisionCrowdfundingTextbook,
} from "./provision-crowdfunding-textbook";

test("five chapter maps separate explanations and ungraded solution sets from applied work", () => {
  assert.equal(crowdChapterPath.length, 5);
  const questions = new Set<string>();
  for (const { section, rows } of crowdChapterPath) {
    assert.equal(rows.texts.length, 2);
    assert.equal(section.review.length, 4);
    for (const lesson of rows.texts) {
      for (const body of [lesson.content, lesson.contentVi]) {
        assert.equal(body.match(/^## /gm)?.length, 4);
        assert.match(body, /https:\/\/link\.springer\.com\/chapter\//);
        assert.doesNotMatch(body, /::reading-answer|## Worked example/);
      }
    }
    for (const field of ["content", "contentVi"] as const) {
      const practice = rows.review[field];
      assert.equal(
        readingBlocks(practice).filter(({ kind }) => kind === "answer").length,
        section.review.length,
      );
      assert.match(practice, /https:\/\/link\.springer\.com\/chapter\//);
    }
    for (const [query] of section.review) {
      assert.ok(!questions.has(query[0]), query[0]);
      questions.add(query[0]);
    }
  }
  assert.equal(questions.size, 20);
});

const url = process.env.CROWD_TEXTBOOK_TEST_DATABASE_URL;
test(
  "the textbook update preserves the published course, previous progress, and all assessments",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback textbook rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, courseId);
            assert.equal(before.length, 5);
            const inCourse = { module: { courseId } };
            const banks = () =>
              tx.learnTestBank.findMany({
                where: { session: inCourse },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const bankSnapshot = await banks();
            assert.equal(bankSnapshot.length, 7);
            assert.equal(
              bankSnapshot.reduce(
                (sum, { questions }) => sum + questions.length,
                0,
              ),
              915,
            );
            const firstReview = before[0]!.sessions.find(
              ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
            )!;
            const customIntro = before[0]!.sessions[0]!;
            const edited = await tx.session.update({
              where: { id: customIntro.id },
              data: {
                titleVi: "Giới thiệu đã chỉnh",
                contentVi: "Nội dung riêng của giảng viên.",
              },
            });
            const learner = await tx.user.create({
              data: {
                email: "crowd-textbook-test@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: learner.id, courseId },
            });
            const completed = await tx.sessionCompletion.create({
              data: {
                userId: learner.id,
                courseId,
                sessionId: firstReview.id,
                method: "TIMED_EXERCISE",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: learner.id,
                sessionId: customIntro.id,
                readingSeconds: 20,
              },
            });
            const midterm = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: courseId + "-midterm" },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: midterm.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ prompt: "Saved attempt" }],
                answers: { original: "2" },
              },
            });
            assert.equal(await provisionCrowdfundingTextbook(tx), 15);
            assert.equal(await provisionCrowdfundingTextbook(tx), 0);
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after)?.midtermScope,
              assessmentPlacement(before)?.midtermScope,
            );
            for (const [i, { id, sessions }] of after.entries()) {
              const { section, rows } = crowdChapterPath[i]!;
              const theory = rows.texts.map(({ key }) => `${id}-${key}`);
              const practiceId = `${id}-${rows.review.key}`;
              assert.deepEqual(
                sessions.slice(1, 3).map(({ id }) => id),
                theory,
              );
              const review = sessions.findIndex(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              );
              assert.equal(sessions[review - 1]?.id, practiceId);
              assert.equal(sessions[review - 1]?.type, "LESSON_EXPLORATION");
              const additions = new Set([...theory, practiceId]);
              assert.deepEqual(
                sessions
                  .filter(({ id }) => !additions.has(id))
                  .map(({ id }) => id),
                before[i]!.sessions.map(({ id }) => id),
              );
              const checks = await tx.sessionCompletion.findMany({
                where: {
                  userId: learner.id,
                  sessionId: { in: [...additions] },
                },
              });
              assert.equal(checks.length, i ? 0 : section.concepts.length);
              if (!i)
                assert.ok(
                  checks.every(
                    ({ method, completedAt }) =>
                      method === "LEGACY" &&
                      completedAt.getTime() === completed.completedAt.getTime(),
                  ),
                );
            }
            const intro = await tx.session.findUniqueOrThrow({
              where: { id: customIntro.id },
            });
            assert.equal(intro.contentVi, edited.contentVi);
            assert.equal(intro.titleVi, edited.titleVi);
            assert.match(intro.content!, /Textbook sequence/);
            assert.deepEqual(await banks(), bankSnapshot);
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: progress.userId,
                    sessionId: progress.sessionId,
                  },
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
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completed.id },
              }),
              completed,
            );
            assert.deepEqual(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt,
              enrollment.enrolledAt,
            );
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 45_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
