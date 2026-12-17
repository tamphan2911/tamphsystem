import type { Prisma } from "@prisma/client";
import { aptisCourses } from "../packages/db/prisma/learning-content/aptis";
import {
  aptisCourseIds,
  enrollAptisAdmins,
  learnAdminWhere,
} from "../packages/db/prisma/learning-content/aptis/access";

export async function provisionAptis(tx: Prisma.TransactionClient) {
  const author = await tx.user.findFirst({
    where: { ...learnAdminWhere, emailVerified: { not: null } },
    orderBy: { createdAt: "asc" },
    select: { id: true },
  });
  if (!author) return;
  // Stable IDs and inserts only preserve progress, enrollment dates and edits.
  await tx.course.createMany({
    data: aptisCourses.map(({ id, title, titleVi, description, descriptionVi }) => ({
      id,
      title,
      titleVi,
      description,
      descriptionVi,
      authorId: author.id,
      isPublished: false,
      level: "ADVANCED",
    })),
    skipDuplicates: true,
  });
  await tx.course.updateMany({
    where: { id: { in: aptisCourseIds }, isPublished: true },
    data: { isPublished: false },
  });
  await tx.module.createMany({
    data: aptisCourses.flatMap(({ id: courseId, sections }) =>
      sections.map(({ id, title, titleVi }, i) => ({ id, title, titleVi, courseId, order: i + 1 })),
    ),
    skipDuplicates: true,
  });
  await tx.session.createMany({
    data: aptisCourses.flatMap(({ sections }) =>
      sections.flatMap(({ id: moduleId, sessions }) =>
        sessions.map(({ id, paper }, i) => ({
          id,
          moduleId,
          title: paper.title,
          titleVi: paper.titleVi,
          type: "LESSON_INTERACTIVE" as const,
          estimatedMinutes: paper.minutes,
          order: i + 1,
        })),
      ),
    ),
    skipDuplicates: true,
  });
  await enrollAptisAdmins(tx);
}
