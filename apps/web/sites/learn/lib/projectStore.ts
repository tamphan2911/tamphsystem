import { Prisma } from "@repo/db";
import {
  projectGradeError,
  projectPassScore,
  projectPassedError,
  projectPendingError,
  projectScore,
  readProjectScores,
  requiresProjectInstructor,
} from "./projectRules";
import {
  clearGradedCompletion,
  recordSessionCompletion,
  recordSessionStarted,
} from "./progress";
import { gradingDue, type ProjectEvaluation } from "./gradingRules";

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
  await lockProject(tx, sessionId, userId);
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
  const submittedAt = new Date();
  return tx.learnProjectSubmission.create({
    data: {
      sessionId,
      userId,
      version: (latest?.version ?? 0) + 1,
      submittedAt,
      files: { create: files },
      ...(!requiresProjectInstructor(sessionId) && {
        gradingJob: { create: gradingDue(submittedAt) },
      }),
    },
    select: { id: true },
  });
}

async function lockProject(
  tx: Prisma.TransactionClient,
  sessionId: string,
  userId: string,
) {
  const key = `learn-project:${sessionId}:${userId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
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
  return publishProjectGrade(tx, id, rubric, feedback.trim(), { graderId });
}

export async function gradeProjectWithAi(
  tx: Prisma.TransactionClient,
  id: string,
  evaluation: ProjectEvaluation,
  model: string,
  claim: string,
) {
  return publishProjectGrade(
    tx,
    id,
    evaluation.rubric,
    evaluation.feedback.en,
    { evaluation, model, claim },
  );
}

async function publishProjectGrade(
  tx: Prisma.TransactionClient,
  id: string,
  rubric: NonNullable<ReturnType<typeof readProjectScores>>,
  feedback: string,
  source:
    | { graderId: string }
    | { evaluation: ProjectEvaluation; model: string; claim: string },
) {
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
  if ("graderId" in source && submission.userId === source.graderId)
    throw new ProjectProblem("You cannot grade your own project.", 403);
  const { userId, sessionId } = submission;
  await lockProject(tx, sessionId, userId);
  const { courseId } = submission.session.module;
  const score = projectScore(rubric);
  const gradedAt = new Date();
  const ai = "claim" in source ? source : null;
  if (ai) {
    const job = await tx.learnGradingJob.deleteMany({
      where: { projectId: id, claim: ai.claim, releaseAt: { lte: gradedAt } },
    });
    if (!job.count) return { courseId, sessionId };
  }
  const saved = await tx.learnProjectSubmission.updateMany({
    where: ai
      ? { id, gradedAt: null }
      : {
          id,
          OR: [{ gradedAt: null }, { graderId: null, aiModel: { not: null } }],
        },
    data: {
      rubric,
      score,
      feedback,
      gradedAt,
      ...(ai
        ? {
            aiModel: ai.model,
            feedbackVi: ai.evaluation.feedback.vi,
            criterionFeedback: ai.evaluation.criteria,
          }
        : {
            graderId: "graderId" in source ? source.graderId : null,
            feedbackVi: null,
            criterionFeedback: Prisma.DbNull,
          }),
    },
  });
  if (!saved.count)
    throw new ProjectProblem(
      "This project version has already been graded.",
      409,
    );
  if (!ai) await tx.learnGradingJob.deleteMany({ where: { projectId: id } });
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
  } else if (
    !(await tx.learnProjectSubmission.count({
      where: { userId, sessionId, score: { gte: projectPassScore } },
    }))
  )
    await clearGradedCompletion(
      tx,
      userId,
      courseId,
      sessionId,
      "GRADED_PROJECT",
    );
  return { courseId, sessionId };
}
