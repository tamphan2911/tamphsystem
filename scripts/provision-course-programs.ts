import type { Prisma } from "@prisma/client";
import { initialPrograms } from "../packages/db/prisma/learning-content/programs";

export async function provisionCoursePrograms(tx: Prisma.TransactionClient) {
  const key = "learn-content:programs:catalog-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const courses = await tx.course.findMany({ where: { id: { in: Object.keys(initialPrograms) }, programs: { isEmpty: true } }, select: { id: true } });
  if (!courses.length) return;
  for (const { id } of courses) {
    // Tagging should not move an existing course to the top of the newest list.
    await tx.$executeRaw`UPDATE "Course" SET programs = ARRAY(SELECT unnest(${[...initialPrograms[id]!]}::text[])::"LearnProgram") WHERE id = ${id} AND cardinality(programs) = 0`;
  }
  await tx.learnProvisioning.create({ data: { key } });
}
