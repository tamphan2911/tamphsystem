"use server";

import { prisma } from "@repo/db";
import { auth } from "../../../auth";
import { learnAdminWhere, aptisCourseIds } from "@repo/db/prisma/learning-content/aptis/access";
import { recordSessionCompletion, recordSessionStarted } from "./progress";

export async function saveAptisProgress(sessionId: string, completed: boolean) {
  const userId = ((await auth())?.user as { id?: string } | undefined)?.id;
  if (!userId || typeof sessionId !== "string" || typeof completed !== "boolean") return false;
  return prisma.$transaction(async (tx) => {
    const session = await tx.session.findFirst({
      where: {
        id: sessionId,
        module: {
          courseId: { in: aptisCourseIds },
          course: { enrollments: { some: { userId, user: learnAdminWhere } } },
        },
      },
      select: { module: { select: { courseId: true } } },
    });
    if (!session) return false;
    await recordSessionStarted(tx, userId, sessionId);
    if (completed)
      await recordSessionCompletion(tx, userId, session.module.courseId, sessionId, "TIMED_EXERCISE");
    return true;
  });
}
