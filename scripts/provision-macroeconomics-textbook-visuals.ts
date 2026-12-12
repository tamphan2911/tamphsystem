import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { macroTextbookReadings } from "../packages/db/prisma/learning-content/macroeconomics/textbook-depth";
import { deepenMacroTextbookReading } from "../packages/db/prisma/learning-content/macroeconomics/textbook-reading-depth-model";
import fingerprints from "./macroeconomics-textbook-depth-stock.json";
import inheritedFingerprints from "./macroeconomics-inherited-depth-stock.json";
import {
  extendInheritedMacroReading,
  macroInheritedDepth,
} from "../packages/db/prisma/learning-content/macroeconomics/inherited-depth-extensions";

const stock: Readonly<Record<string, string>> = {
  ...fingerprints,
  ...inheritedFingerprints,
};
const prefix = "macroeconomics-1-";

export async function provisionMacroTextbookVisuals(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: "macroeconomics-1" },
    assessmentKind: null,
    type: "LESSON_TEXT",
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: {
        in: [
          ...Object.keys(macroTextbookReadings),
          ...Object.keys(macroInheritedDepth),
        ].map((key) => prefix + key),
      },
    },
    select: { id: true, content: true, contentVi: true, moduleId: true },
  });
  let count = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length);
    const plan = macroTextbookReadings[key];
    if (
      (!plan && !macroInheritedDepth[key]) ||
      !row.content ||
      !row.contentVi ||
      row.moduleId !== prefix + key.split("-")[0]
    )
      continue;
    if (
      createHash("sha256")
        .update(JSON.stringify([row.content, row.contentVi]))
        .digest("hex") !== stock[key]
    )
      continue;
    const content = plan
      ? deepenMacroTextbookReading(key, row.content, plan, 0)
      : extendInheritedMacroReading(key, row.content, 0);
    const contentVi = plan
      ? deepenMacroTextbookReading(key, row.contentVi, plan, 1)
      : extendInheritedMacroReading(key, row.contentVi, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: { content, contentVi },
    });
    count += result.count;
  }
  return count;
}
