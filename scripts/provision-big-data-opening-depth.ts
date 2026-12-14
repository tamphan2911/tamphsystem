import type { Prisma } from "@prisma/client";
import {
  bigDataCourseId as id,
  bigDataOpeningBody,
  bigDataOpenings,
  type BigDataOpeningKey,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/opening-depth";
import { applyQualityAddition } from "./provision-learn-quality-pass";

export async function provisionBigDataOpeningDepth(
  tx: Prisma.TransactionClient,
) {
  const key = "learn-content:" + id + ":opening-depth-v2";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const targets = new Map(
    (Object.keys(bigDataOpenings) as BigDataOpeningKey[]).map((section) => [
      `${id}-${section}-introduction`,
      section,
    ]),
  );
  const where = {
    module: { courseId: id },
    assessmentKind: null,
    type: "LESSON_INTRODUCTION",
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
    const section = targets.get(row.id)!;
    const update = {
      after: [
        bigDataOpeningBody(section, 0),
        bigDataOpeningBody(section, 1),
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
        "Big Data opening changed during provisioning: " + row.id,
      );
  }
  await tx.learnProvisioning.create({ data: { key } });
  return rows.length;
}
