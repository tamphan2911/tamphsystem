import type { LearnCompletionMethod, Prisma } from "@repo/db";

export async function recordSessionStarted(
  tx: Prisma.TransactionClient,
  userId: string,
  sessionId: string,
) {
  const inserted = await tx.learnSessionProgress.createMany({
    data: { userId, sessionId },
    skipDuplicates: true,
  });
  return inserted.count === 1;
}

export async function recordSessionCompletion(
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string,
  sessionId: string,
  method: LearnCompletionMethod,
  completedAt = new Date(),
) {
  const key = `learn-progress:${userId}:${courseId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  const inserted = await tx.sessionCompletion.createMany({
    data: { userId, sessionId, courseId, completedAt, method },
    skipDuplicates: true,
  });
  if (!inserted.count) return false;
  await refreshProgress(tx, userId, courseId, completedAt);
  return true;
}

export async function clearGradedCompletion(
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string,
  sessionId: string,
  method: "GRADED_PROJECT" | "TIMED_EXERCISE",
) {
  const key = `learn-progress:${userId}:${courseId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  const removed = await tx.sessionCompletion.deleteMany({
    where: { userId, sessionId, courseId, method },
  });
  if (removed.count) await refreshProgress(tx, userId, courseId, new Date());
}

async function refreshProgress(
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string,
  completedAt: Date,
) {
  const [count, done] = await Promise.all([
    tx.session.count({
      where: { module: { courseId }, type: { not: "LESSON_EXPLORATION" } },
    }),
    tx.sessionCompletion.count({
      where: {
        userId,
        courseId,
        session: { module: { courseId }, type: { not: "LESSON_EXPLORATION" } },
      },
    }),
  ]);
  const progressPercentage = count
    ? done >= count
      ? 100
      : Math.min(99, Math.round((done * 100) / count))
    : 0;
  await tx.enrollment.updateMany({
    where: { userId, courseId },
    data: {
      progressPercentage,
      completedAt: progressPercentage === 100 ? undefined : null,
    },
  });
  if (progressPercentage === 100)
    await tx.enrollment.updateMany({
      where: { userId, courseId, completedAt: null },
      data: { completedAt },
    });
}
