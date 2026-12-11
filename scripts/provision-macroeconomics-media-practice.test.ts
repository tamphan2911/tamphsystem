import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import { provisionMacroeconomicsMediaPractice } from "./provision-macroeconomics-media-practice";

const url = process.env.LEARN_MACRO_MEDIA_DATABASE_URL;
const courseId = "macroeconomics-1";

test(
  "the populated video upgrade preserves learner records, instructor edits, and exam layout",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(macro_.*review|mining_web_release_review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("revert local rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const videos = () =>
              tx.session.findMany({
                where: { module: { courseId }, type: "LESSON_VIDEO" },
                orderBy: { id: "asc" },
              });
            const before = await videos();
            assert.equal(before.length, 7);
            const exams = () =>
              tx.learnExercise.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
                include: {
                  session: { select: { order: true, assessmentKind: true } },
                },
              });
            const assessments = await exams();
            assert.equal(assessments.length, 26);
            const student = await tx.user.create({
              data: {
                email: "macro-media-rehearsal@example.invalid",
                passwordHash: "fixture",
              },
            });
            const userId = student.id;
            const enrollment = await tx.enrollment.create({
              data: { userId, courseId, progressPercentage: 52 },
            });
            const video = before.find(({ id }) => id.endsWith("GJjfCPGt7lg"))!;
            const scope = { userId, sessionId: video.id };
            const playback = await tx.learnSessionProgress.create({
              data: {
                ...scope,
                playback: {
                  source: "youtube:GJjfCPGt7lg",
                  duration: 300,
                  position: 275,
                  ranges: [[0, 275]],
                },
              },
            });
            const completed = await tx.sessionCompletion.create({
              data: { ...scope, courseId, method: "PLAYBACK" },
            });
            const exam = assessments.find(
              ({ session }) => session.assessmentKind === "FINAL",
            )!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: exam.id,
                deadlineAt: new Date("2027-05-01Z"),
                questions: [{ id: "frozen", prompt: "Original wording" }],
                answers: { frozen: "1" },
              },
            });
            await tx.session.update({
              where: { id: before[0]!.id },
              data: { contentVi: "Ghi chú riêng." },
            });
            await tx.session.update({
              where: { id: before[1]!.id },
              data: {
                transcriptUrl: "https://example.invalid/instructor-source",
              },
            });
            const edited = await videos();
            assert.equal(await provisionMacroeconomicsMediaPractice(tx), 5);
            assert.equal(await provisionMacroeconomicsMediaPractice(tx), 0);
            const after = await videos();
            assert.deepEqual(after.slice(0, 2), edited.slice(0, 2));
            for (const [index, row] of after.entries()) {
              const prior = before[index]!;
              assert.equal(row.id, prior.id);
              assert.equal(row.moduleId, prior.moduleId);
              assert.equal(row.order, prior.order);
              assert.equal(row.estimatedMinutes, prior.estimatedMinutes);
              assert.equal(row.videoUrl, prior.videoUrl);
              if (index < 2) continue;
              assert.equal(row.content?.match(/## Worked example/g)?.length, 1);
              assert.equal(row.content?.match(/::reading-answer/g)?.length, 1);
              const check = readCompletionCheck(row.completionCheck);
              assert.equal(check?.source, "lesson-notes");
              assert.ok(check?.explanation && check.explanationVi);
              if (row.id === video.id) assert.equal(row.transcriptUrl, null);
              if (prior.completionCheck)
                assert.equal(
                  check.correct,
                  readCompletionCheck(prior.completionCheck)?.correct,
                );
            }
            assert.deepEqual(await exams(), assessments);
            await validateCourseAssessments(tx, courseId);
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
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: scope },
              }),
              playback,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { userId_sessionId: scope },
              }),
              completed,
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
