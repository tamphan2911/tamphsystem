import type { Prisma } from "@prisma/client";
import { rFoundationsExplorations } from "../packages/db/prisma/learning-content/uel/r-foundations-explorations";

const moduleId = "financial-software-r-r-basics";
const revision = "r-foundations-explorations-v1";

export async function provisionRFoundationsExplorations(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: revision } }))
    return;
  const existing = await tx.session.findMany({
    where: { moduleId },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: { id: true, order: true },
  });
  if (!existing.length) return;
  const ids = new Set(existing.map(({ id }) => id));
  const missing = rFoundationsExplorations.filter(
    ({ session }) => !ids.has(`${moduleId}-${session.key}`),
  );
  const byAnchor = new Map(
    missing.map((entry) => [`${moduleId}-${entry.anchor}`, entry.session]),
  );
  // Retain the relative order, identity, and content of instructor sessions.
  let order: number | undefined;
  for (const row of existing) {
    const next = Math.max(order ?? row.order, row.order);
    if (next !== row.order)
      await tx.session.update({ where: { id: row.id }, data: { order: next } });
    if (order !== undefined) order = next + 1;
    const extra = byAnchor.get(row.id);
    if (!extra) continue;
    const { key, ...session } = extra;
    await tx.session.create({
      data: { ...session, id: `${moduleId}-${key}`, moduleId, order: next + 1 },
    });
    order = next + 2;
  }
  if (missing.every(({ anchor }) => ids.has(`${moduleId}-${anchor}`)))
    await tx.learnProvisioning.create({ data: { key: revision } });
}
