import { randomUUID } from "node:crypto";
import { prisma, type LearnGradingJob } from "@repo/db";
import {
  AiGradingError,
  evaluateProject,
  evaluateWritten,
  gradingModel,
} from "./aiGrader";
import { attemptWrittenQuestions, gradeWrittenAttempt } from "./attemptStore";
import { gradeProjectWithAi } from "./projectStore";

const retryMinutes = [1, 5, 15];
const leaseMs = 15 * 60_000;

export async function claimGradingJob(now: Date) {
  const claim = randomUUID();
  const jobs = await prisma.$queryRaw<Claimed[]>`
    UPDATE "LearnGradingJob"
    SET "claim" = ${claim}, "runAfter" = (${new Date(now.getTime() + leaseMs)}::timestamptz AT TIME ZONE 'UTC')
    WHERE id = (
      SELECT id FROM "LearnGradingJob"
      WHERE "reviewReason" IS NULL
        AND "releaseAt" <= (${now}::timestamptz AT TIME ZONE 'UTC')
        AND "runAfter" <= (${now}::timestamptz AT TIME ZONE 'UTC')
      ORDER BY "runAfter", id
      LIMIT 1 FOR UPDATE SKIP LOCKED
    )
    RETURNING *
  `;
  return jobs[0] ?? null;
}

type Claimed = LearnGradingJob & { claim: string };
async function run(job: Claimed) {
  const model = gradingModel();
  if (job.projectId) {
    const id = job.projectId;
    const project = await prisma.learnProjectSubmission.findUnique({
      where: { id },
      select: {
        gradedAt: true,
        files: { select: { kind: true, data: true } },
        session: { select: { content: true } },
      },
    });
    if (project && !project.gradedAt) {
      const grade = await evaluateProject(
        project.session.content ?? "",
        project.files,
        model,
      );
      await prisma.$transaction((tx) =>
        gradeProjectWithAi(tx, id, grade, model, job.claim),
      );
      return;
    }
  } else if (job.attemptId) {
    const id = job.attemptId;
    const attempt = await prisma.learnExerciseAttempt.findUnique({
      where: { id },
      select: {
        score: true,
        submittedAt: true,
        questions: true,
        answers: true,
      },
    });
    if (attempt?.submittedAt && attempt.score === null) {
      const written = attemptWrittenQuestions(attempt);
      if (!written.length) throw new AiGradingError("missing-answers", true);
      const grade = await evaluateWritten(written, model);
      await prisma.$transaction((tx) =>
        gradeWrittenAttempt(tx, id, grade, { model, claim: job.claim }),
      );
      return;
    }
  }
  await prisma.learnGradingJob.deleteMany({
    where: { id: job.id, claim: job.claim },
  });
}

export async function processGradingJob(now = new Date()) {
  const job = await claimGradingJob(now);
  if (!job) return false;
  try {
    await run(job);
  } catch (error) {
    const reason =
      error instanceof AiGradingError ? error.reason : "temporary-error";
    const wait = retryMinutes[job.failures];
    const review =
      wait === undefined ||
      (error instanceof AiGradingError && error.permanent);
    await prisma.learnGradingJob.updateMany({
      where: { id: job.id, claim: job.claim },
      data: {
        claim: null,
        failures: { increment: 1 },
        ...(review
          ? { reviewReason: reason }
          : { runAfter: new Date(Date.now() + wait! * 60_000) }),
      },
    });
    if (review)
      console.warn("Learning Hub grade needs instructor review", {
        jobId: job.id,
        reason,
      });
  }
  return true;
}

export async function retryGradingJob(id: string) {
  const result = await prisma.learnGradingJob.updateMany({
    where: { id, reviewReason: { not: null }, releaseAt: { lte: new Date() } },
    data: {
      reviewReason: null,
      runAfter: new Date(),
      claim: null,
      failures: 0,
    },
  });
  return result.count === 1;
}
