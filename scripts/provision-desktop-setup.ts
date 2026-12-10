import type { Prisma } from "@prisma/client";
import { pythonDesktopGuides } from "../packages/db/prisma/learning-content/python-finance-lessons/desktop-guides";
import { rStudioDesktopGuides } from "../packages/db/prisma/learning-content/uel/rstudio-desktop-guides";

export const desktopSetupCourses = [
  {
    courseId: "introduction-to-python-in-finance",
    after: "python-finance-setup-ledger-intro-v1",
    guides: pythonDesktopGuides,
  },
  {
    courseId: "financial-software-r",
    after: "financial-software-r-r-basics-r-basics-brief",
    guides: rStudioDesktopGuides,
  },
];

export async function provisionDesktopSetup(tx: Prisma.TransactionClient) {
  let added = 0;
  for (const { courseId, after, guides } of desktopSetupCourses) {
    const key = `${courseId}-desktop-setup-v1`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;

    const anchor = await tx.session.findFirst({
      where: {
        id: after,
        type: "LESSON_INTRODUCTION",
        module: { courseId },
      },
      select: { moduleId: true, order: true },
    });
    if (!anchor) continue;

    const ids = guides.map(({ key }) => `${courseId}-desktop-${key}`);
    if (await tx.session.count({ where: { id: { in: ids } } })) continue;

    const { moduleId, order } = anchor;
    await tx.session.updateMany({
      where: { moduleId, order: { gte: order }, id: { not: after } },
      data: { order: { increment: guides.length } },
    });
    await tx.session.createMany({
      data: guides.map(({ key: _key, ...guide }, index) => ({
        ...guide,
        id: ids[index]!,
        moduleId,
        order: order + index + 1,
        // Local installation must not gate browser-based practice.
        type: "LESSON_EXPLORATION",
      })),
    });
    await tx.learnProvisioning.create({ data: { key } });
    added += guides.length;
  }
  return added;
}
