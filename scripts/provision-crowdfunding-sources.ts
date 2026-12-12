import type { Prisma } from "@prisma/client";
import { crowdReadingSources } from "../packages/db/prisma/learning-content/crowdfunding/reading-sources";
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
  for (const {
    moduleId,
    lesson,
    from,
    to,
    label,
    previousLabel,
  } of crowdReadingSources) {
    for (const lang of [0, 1] as const) {
      const field = lang ? "contentVi" : "content";
      const oldLink = `[${previousLabel[lang]}](${from})`;
      const body = lesson[field];
      if (!body.includes(oldLink))
        throw new Error(`Missing stock reading source: ${lesson.key}`);
      const { count } = await tx.session.updateMany({
        where: {
          id: `${moduleId}-${lesson.key}`,
          moduleId,
          type: "LESSON_TEXT",
          module: { courseId: crowdCourseId, course: { isPublished: true } },
          [field]: body,
        },
        data: { [field]: body.replace(oldLink, `[${label[lang]}](${to})`) },
      });
      updated += count;
    }
  }
  return updated;
}
