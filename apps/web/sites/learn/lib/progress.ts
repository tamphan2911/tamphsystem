import type { Prisma } from "@repo/db";

export async function recordSessionCompletion(
  tx: Prisma.TransactionClient,
  userId: string,
  courseId: string,
  sessionId: string,
  completedAt = new Date(),
) {
  const key = `learn-progress:${userId}:${courseId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  await tx.sessionCompletion.upsert({
    where: { userId_sessionId: { userId, sessionId } },
    update: {},
    create: { userId, sessionId, courseId, completedAt },
  });
  const [count, done] = await Promise.all([
    tx.session.count({ where: { module: { courseId } } }),
    tx.sessionCompletion.count({
      where: { userId, courseId, session: { module: { courseId } } },
    }),
  ]);
  const progressPercentage = count
    ? Math.min(100, Math.round((done * 100) / count))
    : 0;
  await tx.enrollment.update({
    where: { userId_courseId: { userId, courseId } },
    data: {
      progressPercentage,
      completedAt: progressPercentage === 100 ? completedAt : null,
    },
  });
}
