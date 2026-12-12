import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { memoPractice } from "../packages/db/prisma/learning-content/macroeconomics-2/policy-memo-practice";
import { provisionMacroTwoMemoPractice } from "./provision-macroeconomics-2-memo-practice";

const url = process.env.MACRO_TWO_MEMO_DATABASE_URL;
const courseId = "macroeconomics-2";
const memoId = courseId + "-policy-memo";
const reviewId = courseId + "-growth-review";
const debtLessonId = courseId + "-fiscal-debt-ratio-reconciliation";
const debtSupplementId =
  courseId + "-fiscal-textbook-primary-balance-and-debt-stock-v1";

test(
  "memo practice modifies no existing completion, grading, or assessment requirements",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(new URL(url!).pathname, /^\/macro_.*review$/);
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sequence = () => courseSequence(tx, courseId);
            const before = await sequence();
            const exams = () =>
              tx.learnExercise.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
              });
            const previousExams = await exams();
            assert.equal(previousExams.length, 10);
            const bankCounts = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId } } },
                select: { id: true, _count: { select: { questions: true } } },
                orderBy: { id: "asc" },
              });
            const previousBanks = await bankCounts();
            const getLesson = (id: string) =>
              tx.session.findUniqueOrThrow({ where: { id } });
            const memo = await getLesson(memoId);
            const debtLesson = await getLesson(debtLessonId);
            assert.ok(debtLesson.contentVi?.includes("tnmea2021005"));
            const instructorText = "Tài liệu do giảng viên bổ sung.";
            await tx.session.update({
              where: { id: debtSupplementId },
              data: { contentVi: instructorText },
            });
            const user = await tx.user.create({
              data: {
                email: "macro-policy-practice@example.invalid",
                passwordHash: "fixture",
              },
            });
            const userId = user.id;
            const enrollment = await tx.enrollment.create({
              data: {
                userId,
                courseId,
                progressPercentage: 100,
                completedAt: new Date("2026-06-01Z"),
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId,
                courseId,
                sessionId: memoId,
              method: "GRADED_PROJECT",
              },
            });
            const submission = await tx.learnProjectSubmission.create({
              data: {
                userId,
                sessionId: memoId,
                version: 1,
                score: 8.5,
                gradedAt: new Date("2026-06-01Z"),
                files: {
                  create: {
                    filename: "calculation-appendix.pdf",
                    kind: "LITERATURE_REVIEW",
                    data: Buffer.from("fixture"),
                  },
                },
              },
              include: { files: true },
            });
            const final = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: courseId + "-final" },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: final.id,
                deadlineAt: new Date("2027-01-01Z"),
                questions: [{ id: "frozen" }],
                answers: { frozen: "1" },
              },
            });
            assert.deepEqual(await provisionMacroTwoMemoPractice(tx), {
              added: true,
              references: 2,
            });
            assert.deepEqual(await provisionMacroTwoMemoPractice(tx), {
              added: false,
              references: 0,
            });
            const after = await sequence();
            assert.deepEqual(
              assessmentPlacement(after),
              assessmentPlacement(before),
            );
            const ids = (modules: typeof before) =>
              modules.flatMap(({ sessions }) => sessions.map(({ id }) => id));
            assert.deepEqual(
              ids(after).filter((id) => id !== memoPractice.id),
              ids(before),
            );
            assert.deepEqual(ids(after).slice(-4), [
              memoPractice.id,
              reviewId,
              courseId + "-final",
              memoId,
            ]);
            assert.equal(
              (await getLesson(memoPractice.id)).type,
              "LESSON_EXPLORATION",
            );
            assert.deepEqual(await getLesson(memoId), {
              ...memo,
              order: memo.order + 1,
            });
            const reconciled = await getLesson(debtLessonId);
            for (const text of [reconciled.content, reconciled.contentVi]) {
              assert.ok(text?.includes("dp171_en_vol1.pdf#page=191"));
              assert.ok(!text?.includes("tnmea2021005"));
            }
            const supplement = await getLesson(debtSupplementId);
            assert.equal(supplement.contentVi, instructorText);
            assert.ok(
              supplement.content?.includes("dp171_en_vol1.pdf#page=191"),
            );
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(await exams(), previousExams);
            assert.deepEqual(await bankCounts(), previousBanks);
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
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { userId_sessionId: { userId, sessionId: memoId } },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnProjectSubmission.findUnique({
                where: { id: submission.id },
                include: { files: true },
              }),
              submission,
            );
            throw rollback;
          },
          { timeout: 45000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
