import { Prisma } from "@prisma/client";
import { miningTeachingUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-teaching";
import fingerprints from "../packages/db/prisma/learning-content/uel/data-mining-teaching-stock.json";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const marker = "data-mining-spreadsheet-weka-teaching-v2";
const baseline: Readonly<Record<string, string>> = fingerprints;

export async function provisionDataMiningTeaching(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const plans = miningTeachingUpdates();
  const saved = await tx.session.findMany({
    where: {
      id: { in: plans.map(({ id }) => id) },
      module: { courseId: "data-mining" },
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
  for (const { id, ...data } of plans) {
    const row = rows.get(id);
    if (!row || lessonContentFingerprint(row) !== baseline[id]) continue;
    await tx.session.update({
      where: { id },
      data: { ...data, completionCheck: Prisma.DbNull },
    });
    changed++;
  }
  console.info(
    `Data Mining teaching revision: ${changed}/${plans.length} stock lessons rewritten.`,
  );
  await tx.learnProvisioning.create({ data: { key: marker } });
}
