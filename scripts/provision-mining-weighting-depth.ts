import type { Prisma } from "@prisma/client";
import {
  miningWeightingConcept,
  miningWeightingPractice,
} from "../packages/db/prisma/learning-content/uel/data-mining-weighting-depth";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "data-mining";
const targets = {
  "data-mining-text-weights-concept": {
    body: miningWeightingConcept,
    stock: "2f5c0f3d025936f50f0153372e453c4c53fd0c30433e92190d0af4f56097266e",
  },
  "data-mining-text-weights-practice": {
    body: miningWeightingPractice,
    stock: "a1a7eba6fb374c137fa8a2d806f21a3be78606db10f5513692776776f671a08c",
  },
} as const;

export async function provisionMiningWeightingDepth(tx: Prisma.TransactionClient) {
  const key = "learn-content:data-mining:text-weighting-depth-v1";
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;

  const where = { module: { courseId }, assessmentKind: null } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: Object.keys(targets) } },
    select: {
      id: true, title: true, titleVi: true, content: true, contentVi: true,
      estimatedMinutes: true, completionCheck: true,
    },
  });
  if (rows.length !== Object.keys(targets).length) return 0;

  let changed = 0;
  for (const row of rows) {
    const target = targets[row.id as keyof typeof targets];
    const content = target.body(0);
    const contentVi = target.body(1);
    if (row.content === content && row.contentVi === contentVi) continue;
    if (lessonContentFingerprint(row) !== target.stock) {
      console.warn("Keeping edited Data Mining lesson:", row.id);
      continue;
    }
    const result = await tx.session.updateMany({
      where: { ...where, id: row.id, content: row.content, contentVi: row.contentVi },
      data: { content, contentVi },
    });
    if (result.count !== 1) throw new Error("Data Mining lesson was edited: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
