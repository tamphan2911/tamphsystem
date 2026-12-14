import type { Prisma } from "@prisma/client";
import {
  mlOpeningBody,
  mlOpeningDepth,
  type MlSectionKey,
} from "../packages/db/prisma/learning-content/uel/ml-section-opening-depth";
import { applyQualityAddition } from "./provision-learn-quality-pass";

const id = "machine-learning";
export const mlDepthKey = "learn-content:" + id + ":opening-depth-v2";

export async function provisionMlOpeningDepth(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: mlDepthKey } }))
    return 0;
  const units = Object.keys(mlOpeningDepth) as MlSectionKey[];
  const where = { module: { courseId: id }, assessmentKind: null };
  const toUpdate = new Map(
    units.map((key) => [`${id}-${key}-${key}-brief`, key]),
  );
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...toUpdate.keys()] } },
    select: { id: true, content: true, contentVi: true },
  });
  if (
    rows.length !== units.length ||
    rows.some(({ content, contentVi }) => !content || !contentVi)
  )
    return 0;
  for (const row of rows) {
    const unit = toUpdate.get(row.id)!;
    const update = {
      after: [mlOpeningBody(unit, 0), mlOpeningBody(unit, 1)] as const,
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
        "Machine Learning opening changed during provisioning: " + row.id,
      );
  }
  await tx.learnProvisioning.create({ data: { key: mlDepthKey } });
  return rows.length;
}
