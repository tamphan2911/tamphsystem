import { prisma } from "@repo/db";
import { cache } from "react";
import { notFound } from "next/navigation";
import { enrollAptisAdmins, isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";

// The session layout and page each check authorization. Share the lookup only
// within this React request, so revoking admin access takes effect immediately.
export const ensureAptisAccess = cache((userId: string) => enrollAptisAdmins(prisma, userId));

export async function learnCourseWhere(courseId: string, userId?: string) {
  if (!isAptisCourse(courseId)) return { id: courseId, isPublished: true };
  if (!userId || !(await ensureAptisAccess(userId))) notFound();
  return { id: courseId };
}
