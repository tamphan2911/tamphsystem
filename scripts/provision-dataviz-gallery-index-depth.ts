import type { Prisma } from "@prisma/client";
import {
  dataVisualizationId as courseId,
  galleryPrefix,
} from "../packages/db/prisma/learning-content/data-visualization/model";
import { galleryUnits } from "../packages/db/prisma/learning-content/data-visualization/python-gallery/curriculum";
import { galleryIndexDepth } from "../packages/db/prisma/learning-content/data-visualization/python-gallery/index-depth";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export async function provisionDatavizGalleryIndexDepth(
  tx: Prisma.TransactionClient,
) {
  const key = "learn-content:" + courseId + ":gallery-index-depth-v2";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const targets = new Map(
    galleryUnits.map(({ key }) => [`${galleryPrefix}${key}-index`, key]),
  );
  const where = {
    module: { courseId },
    assessmentKind: null,
    type: "LESSON_EXPLORATION",
  } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...targets.keys()] } },
    select: { id: true, content: true, contentVi: true },
  });
  if (
    rows.length !== targets.size ||
    rows.some(({ content, contentVi }) => !content || !contentVi)
  )
    return 0;
  for (const row of rows) {
    const target = targets.get(row.id)!;
    const update = {
      after: [
        galleryIndexDepth(target, 0),
        galleryIndexDepth(target, 1),
      ] as const,
    };
    const result = await tx.session.updateMany({
      where: { ...where, ...row },
      data: {
        content: applyQualityAddition(row.content!, update, 0),
        contentVi: applyQualityAddition(row.contentVi!, update, 1),
      },
    });
    if (result.count !== 1)
      throw new Error(
        "Data Visualization index changed during provisioning: " + row.id,
      );
  }
  await tx.learnProvisioning.create({ data: { key } });
  return rows.length;
}
