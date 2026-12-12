import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { theoryTargets } from "../packages/db/prisma/learning-content/theory-depth";
import { expandTheory } from "../packages/db/prisma/learning-content/theory-depth/model";
import fingerprints from "./theory-depth-stock.json";

const stock: Readonly<Record<string, string | readonly string[]>> = fingerprints;
const targets = new Map(theoryTargets.map((entry) => [entry.id, entry]));

export async function provisionTheoryDepth(tx: Prisma.TransactionClient) {
  const where = { assessmentKind: null, id: { in: [...targets.keys()] } };
  const rows = await tx.session.findMany({
    where,
    select: {
      id: true, type: true, moduleId: true, content: true, contentVi: true,
      module: { select: { courseId: true } },
    },
  });
  const changed: Record<string, number> = {};
  for (const { module, ...row } of rows) {
    const target = targets.get(row.id);
    if (!target || target.type !== row.type || target.moduleId !== row.moduleId ||
        target.courseId !== module.courseId || !row.content || !row.contentVi) {
      continue;
    }
    const fingerprint = createHash("sha256").update(
      JSON.stringify([row.content, row.contentVi]),
    ).digest("hex");
    const expected = stock[row.id];
    if (typeof expected === "string" ? fingerprint !== expected : !expected?.includes(fingerprint)) continue;
    const result = await tx.session.updateMany({
      where: { ...row, assessmentKind: null, module },
      data: {
        content: expandTheory(row.content, target, 0),
        contentVi: expandTheory(row.contentVi, target, 1),
      },
    });
    if (result.count) changed[target.courseId] = (changed[target.courseId] ?? 0) + result.count;
  }
  return changed;
}
