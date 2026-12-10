import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { baCourseId as courseId } from "../packages/db/prisma/learning-content/business-analysis/model";
import {
  businessTextbookPath,
  provisionBusinessAnalysisTextbookPath,
} from "./provision-textbook-path";

test("all eight BCS sections have two standalone foundations and four localized conceptual checks", () => {
  assert.equal(businessTextbookPath.length, 8);
  const questions = new Set<string>();
  for (const section of businessTextbookPath) {
    const { texts, review } = lessonRows(section);
    assert.equal(texts.length, 2);
    assert.equal(section.reviewLinks.length, 2);
    for (const body of [review.content, review.contentVi])
      assert.equal(
        readingBlocks(body).filter(({ kind }) => kind === "answer").length,
        4,
      );
    for (const text of texts) {
      for (const body of [text.content, text.contentVi]) {
        assert.match(
          body,
          /oreilly\.com\/library\/view\/business-analysis-4th\//,
        );
        assert.match(body, /iiba\.org\/.*\.pdf#page=\d+/);
        assert.doesNotMatch(body, /Worked example|Tình huống hoàn chi/);
      }
    }
    for (const [question] of section.review) {
      assert.ok(!questions.has(question[0]), question[0]);
      questions.add(question[0]);
    }
  }
  assert.equal(questions.size, 32);
});

const url = process.env.BA_TEXTBOOK_TEST_DATABASE_URL;
test(
  "published textbook upgrade preserves existing attempts, progress, instructor language, and banks",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("roll back Business Analysis chapter rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, courseId);
            const banks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const bankSnapshot = await banks();
            assert.equal(bankSnapshot.length, 10);
            assert.equal(
              bankSnapshot.reduce(
                (sum, bank) => sum + bank.questions.length,
                0,
              ),
              1277,
            );
            const review = before[0]!.sessions.find(
              ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
            )!;
            const openedId = before[0]!.sessions[0]!.id;
            const edited = await tx.session.update({
              where: { id: openedId },
              data: {
                titleVi: "Phần mở đầu của giảng viên",
                contentVi: "Chỉ dẫn riêng.",
              },
            });
            const learner = await tx.user.create({
              data: {
                email: "ba-textbook-rehearsal@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id },
            });
            const key = { userId: learner.id, sessionId: openedId };
            const progress = await tx.learnSessionProgress.create({
              data: { ...key, readingSeconds: 25 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                sessionId: review.id,
                userId: learner.id,
                method: "TIMED_EXERCISE",
              },
            });
            const midterm = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: courseId + "-midterm" },
            });
            const saved = await tx.learnExerciseAttempt.create({
              data: {
                userId: learner.id,
                exerciseId: midterm.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ prompt: "Previously drawn" }],
                answers: { sample: "0" },
              },
            });
            assert.equal(await provisionBusinessAnalysisTextbookPath(tx), 24);
            assert.equal(await provisionBusinessAnalysisTextbookPath(tx), 0);
            await validateCourseAssessments(tx, courseId);
            const after = await courseSequence(tx, courseId);
            assert.deepEqual(
              assessmentPlacement(after)?.midtermScope,
              assessmentPlacement(before)?.midtermScope,
            );
            for (const [index, module] of after.entries()) {
              const section = businessTextbookPath[index]!;
              const { texts, review } = lessonRows(section);
              const id = (key: string) => `${module.id}-${key}`;
              const readingIds = texts.map(({ key }) => id(key));
              const practice = id(review.key);
              assert.deepEqual(
                module.sessions.slice(0, 3).map(({ id }) => id),
                [id(section.introKey), ...readingIds],
              );
              const reviewIndex = module.sessions.findIndex(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              );
              assert.equal(module.sessions[reviewIndex - 1]?.id, practice);
              assert.equal(
                module.sessions[reviewIndex - 1]?.type,
                "LESSON_EXPLORATION",
              );
              const newIds = new Set([...readingIds, practice]);
              assert.deepEqual(
                module.sessions
                  .filter(({ id }) => !newIds.has(id))
                  .map(({ id }) => id),
                before[index]!.sessions.map(({ id }) => id),
              );
              const credits = await tx.sessionCompletion.findMany({
                where: { userId: learner.id, sessionId: { in: [...newIds] } },
              });
              assert.equal(credits.length, index === 0 ? readingIds.length : 0);
              assert.ok(
                credits.every(
                  ({ method, completedAt }) =>
                    method === "LEGACY" &&
                    completedAt.getTime() === completion.completedAt.getTime(),
                ),
              );
            }
            const intro = await tx.session.findUniqueOrThrow({
              where: { id: openedId },
            });
            assert.match(intro.content!, /Textbook sequence/);
            assert.equal(intro.titleVi, edited.titleVi);
            assert.equal(intro.contentVi, edited.contentVi);
            assert.deepEqual(await banks(), bankSnapshot);
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: key },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: saved.id },
              }),
              saved,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt,
              enrollment.enrolledAt,
            );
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
