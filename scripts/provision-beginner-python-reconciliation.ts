import type { Prisma } from "@prisma/client";
import { beginnerReconciliationUpdates } from "../packages/db/prisma/learning-content/python-finance-lessons/reconciliation";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const marker = "beginner-python-reconciliation-v2";
const fingerprints: Readonly<Record<string, string>> = {
  "python-finance-files-guided-trace":
    "f3f473c008d972edff943953dd88ef32e931e4e82ea4281c7e91344d106f62e6",
  "python-finance-files-boundary-review":
    "063b27d2d17dcd61b7c10fcfd3b9e436d7d5f70d24d917aac0e1d0b245880d46",
};

export async function provisionBeginnerReconciliation(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  const updates = beginnerReconciliationUpdates();
  const rows = await tx.session.findMany({
    where: {
      id: { in: updates.map(({ id }) => id) },
      module: { courseId: beginnerPythonCourseId },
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
  if (!rows.length) return;
  let changed = 0;
  for (const { id, ...data } of updates) {
    const row = rows.find((item) => item.id === id);
    if (!row || lessonContentFingerprint(row) !== fingerprints[id]) continue;
    await tx.session.update({ where: { id }, data });
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
  console.info(
    `Introductory Python reconciliation: ${changed}/${updates.length} stock lessons rewritten.`,
  );
}
