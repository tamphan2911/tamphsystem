import type { Prisma } from "@prisma/client";
import {
  applyCrowdReadingSource,
  crowdReadingSources,
} from "../packages/db/prisma/learning-content/crowdfunding/reading-sources";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";

export async function provisionCrowdfundingSources(
  tx: Prisma.TransactionClient,
) {
  const release = await tx.learnProvisioning.findUnique({
    where: { key: `${crowdCourseId}-release-v1` },
    select: { key: true },
  });
  if (!release) return 0;
  let updated = 0;
  for (const source of crowdReadingSources) {
    const { moduleId, lesson } = source;
    for (const lang of [0, 1] as const) {
      const field = lang ? "contentVi" : "content";
      const body = lesson[field];
      const { count } = await tx.session.updateMany({
        where: {
          id: `${moduleId}-${lesson.key}`,
          moduleId,
          type: "LESSON_TEXT",
          module: { courseId: crowdCourseId, course: { isPublished: true } },
          [field]: body,
        },
        data: { [field]: applyCrowdReadingSource(source, lang, body) },
      });
      updated += count;
    }
  }
  return updated;
}
