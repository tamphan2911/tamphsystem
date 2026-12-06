import type { Prisma } from "@repo/db";
import {
  projectGradeError,
  projectPassScore,
  projectPassedError,
  projectPendingError,
  projectScore,
  readProjectScores,
} from "./projectRules";
import { recordSessionCompletion, recordSessionStarted } from "./progress";

export class ProjectProblem extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

const notEnrolled = "Only enrolled students can submit this project.";

export async function projectAccess(
  db: Prisma.TransactionClient,
  sessionId: string,
  userId: string,
) {
  return db.session.findFirst({
    where: {
      id: sessionId,
      type: "PROJECT",
      module: {
        course: { isPublished: true, enrollments: { some: { userId } } },
      },
    },
    select: { module: { select: { courseId: true } } },
  });
}

export async function submitProject(
  tx: Prisma.TransactionClient,
  sessionId: string,
  userId: string,
  files: Prisma.LearnProjectFileCreateWithoutSubmissionInput[],
) {
  const key = `learn-project:${sessionId}:${userId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  if (!(await projectAccess(tx, sessionId, userId)))
    throw new ProjectProblem(notEnrolled, 403);
  const latest = await tx.learnProjectSubmission.findFirst({
    where: { sessionId, userId },
    orderBy: { version: "desc" },
    select: { version: true, gradedAt: true, score: true },
  });
  if (latest && !latest.gradedAt)
    throw new ProjectProblem(projectPendingError, 409);
  if ((latest?.score ?? 0) >= projectPassScore)
    throw new ProjectProblem(projectPassedError, 409);
  await recordSessionStarted(tx, userId, sessionId);
  return tx.learnProjectSubmission.create({
    data: {
      sessionId,
      userId,
      version: (latest?.version ?? 0) + 1,
      files: { create: files },
    },
    select: { id: true },
  });
}

export async function gradeProject(
  tx: Prisma.TransactionClient,
  id: string,
  graderId: string,
  value: unknown,
  feedback: string,
) {
  const rubric = readProjectScores(value);
  if (!rubric || !feedback.trim() || feedback.length > 4000)
    throw new ProjectProblem(projectGradeError, 400);
  const submission = await tx.learnProjectSubmission.findUnique({
    where: { id },
    select: {
      userId: true,
      sessionId: true,
      session: {
        select: { type: true, module: { select: { courseId: true } } },
      },
    },
  });
  if (!submission || submission.session.type !== "PROJECT")
    throw new ProjectProblem("Project submission not found.", 404);
  if (submission.userId === graderId)
    throw new ProjectProblem("You cannot grade your own project.", 403);
  const { userId, sessionId } = submission;
  const { courseId } = submission.session.module;
  const score = projectScore(rubric);
  const gradedAt = new Date();
  const saved = await tx.learnProjectSubmission.updateMany({
    where: { id, gradedAt: null },
    data: { rubric, score, feedback: feedback.trim(), gradedAt, graderId },
  });
  if (!saved.count)
    throw new ProjectProblem(
      "This project version has already been graded.",
      409,
    );
  if (score >= projectPassScore) {
    const enrolled = await tx.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    });
    if (!enrolled)
      throw new ProjectProblem(
        "The student is no longer enrolled in this course.",
        409,
      );
    await recordSessionCompletion(
      tx,
      userId,
      courseId,
      sessionId,
      "GRADED_PROJECT",
      gradedAt,
    );
  }
  return { courseId, sessionId };
}
