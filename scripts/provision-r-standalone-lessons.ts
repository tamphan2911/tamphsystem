import type { Prisma } from "@prisma/client";
import {
  addRStandaloneMaterial,
  rStandaloneLessons,
} from "../packages/db/prisma/learning-content/uel/r-standalone-lessons";

const revision = "r-standalone-material-v1:";

export async function provisionRStandaloneLessons(
  tx: Prisma.TransactionClient,
) {
  const [sessions, markers] = await Promise.all([
    tx.session.findMany({
      where: {
        id: { in: Object.keys(rStandaloneLessons) },
        module: { courseId: "financial-software-r" },
      },
      select: { id: true, content: true, contentVi: true },
    }),
    tx.learnProvisioning.findMany({
      where: { key: { startsWith: revision } },
      select: { key: true },
    }),
  ]);
  const completed = new Set(markers.map(({ key }) => key));
  const applied: { key: string }[] = [];
  for (const { id, content, contentVi } of sessions) {
    const entry = rStandaloneLessons[id];
    const key = revision + id;
    if (!entry || completed.has(key) || !content || !contentVi) continue;
    const next = addRStandaloneMaterial(content, entry, 0);
    const nextVi = addRStandaloneMaterial(contentVi, entry, 1);
    const result = await tx.session.updateMany({
      where: { id, content, contentVi },
      data: { content: next, contentVi: nextVi },
    });
    if (result.count) applied.push({ key });
  }
  if (applied.length) {
    await tx.learnProvisioning.createMany({
      data: applied,
      skipDuplicates: true,
    });
    console.info(
      `R standalone lessons: ${applied.length} updated with local files or self-contained instruction.`,
    );
  }
  return applied.length;
}
