import { Prisma } from "@prisma/client";
import { mlTeachingUpdates } from "../packages/db/prisma/learning-content/uel/ml-teaching";
import fingerprints from "../packages/db/prisma/learning-content/uel/ml-teaching-stock.json";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const marker = "machine-learning-instruction-workbooks-v2";
const baseline: Readonly<Record<string, string>> = fingerprints;

export async function provisionMlTeachingDepth(tx: Prisma.TransactionClient) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const plans = mlTeachingUpdates();
  const saved = await tx.session.findMany({
    where: {
      id: { in: plans.map(({ id }) => id) },
      module: { courseId: "machine-learning" },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  if (!saved.length) return;
  const rows = new Map(saved.map((row) => [row.id, row]));
  let changed = 0;
  for (const { id, completionCheck, ...data } of plans) {
    const row = rows.get(id);
    if (!row || lessonContentFingerprint(row) !== baseline[id]) continue;
    await tx.session.update({
      where: { id },
      data: { ...data, completionCheck: completionCheck ?? Prisma.DbNull },
    });
    changed++;
  }
  console.info(
    "Machine Learning teaching revision: " +
      changed +
      "/" +
      plans.length +
      " stock lessons rewritten.",
  );
  await tx.learnProvisioning.create({ data: { key: marker } });
}
