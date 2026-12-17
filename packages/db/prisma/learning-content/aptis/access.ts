import type { Prisma } from "@prisma/client";

export const aptisIds = {
  speaking: "aptis-advanced-speaking",
  listening: "aptis-advanced-listening",
  reading: "aptis-advanced-reading",
  writing: "aptis-advanced-writing",
  mock: "aptis-advanced-mock",
};

export const aptisCourseIds = Object.values(aptisIds);
export const isAptisCourse = (id: string) => aptisCourseIds.includes(id);

// The five private courses stay unpublished. A code or an enrollment left
// over from a previous role must never grant the current user access.
export const learnAdminWhere = {
  OR: [{ canManageLearn: true }, { roles: { has: "ADMIN" } }],
} satisfies Prisma.UserWhereInput;

export async function enrollAptisAdmins(db: Prisma.TransactionClient, userId?: string) {
  const admins = await db.user.findMany({
    where: { id: userId, ...learnAdminWhere },
    select: {
      id: true,
      enrollments: { where: { courseId: { in: aptisCourseIds } }, select: { courseId: true } },
    },
  });
  if (!admins.length) return false;
  const missing = admins.flatMap(({ id, enrollments }) =>
    aptisCourseIds
      .filter((courseId) => !enrollments.some((e) => e.courseId === courseId))
      .map((courseId) => ({ userId: id, courseId })),
  );
  if (missing.length) {
    // Some development databases have not run Learn provisioning yet.
    const available = await db.course.findMany({
      where: { id: { in: aptisCourseIds } },
      select: { id: true },
    });
    const data = missing.filter(({ courseId }) => available.some(({ id }) => id === courseId));
    if (data.length) await db.enrollment.createMany({ data, skipDuplicates: true });
  }
  return true;
}

export function learnCatalogWhere(admin: boolean): Prisma.CourseWhereInput {
  return admin
    ? { OR: [{ isPublished: true }, { id: { in: aptisCourseIds } }] }
    : { isPublished: true, id: { notIn: aptisCourseIds } };
}
