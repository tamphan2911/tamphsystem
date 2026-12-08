import type { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import {
  readingDepthVersion,
  expandReading,
} from "../packages/db/prisma/learning-content/reading-depth";
import { rFinanceDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-r";
import {
  lessonVariationHeading,
  structuredReading,
} from "../packages/db/prisma/learning-content/structured-readings";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import { rFoundationsCalculations } from "../packages/db/prisma/learning-content/uel/r-foundations-calculations";
import { rFoundationsData } from "../packages/db/prisma/learning-content/uel/r-foundations-data";
import { rFoundationsIntroduction } from "../packages/db/prisma/learning-content/uel/r-foundations-readings";
import {
  readingFingerprint,
  structuredReadingVersion,
} from "./provision-structured-readings";

export const rFoundationsModule = "financial-software-r-r-basics";
const version = "r-foundations-reading-v1:";

const readings = {
  ...rFoundationsIntroduction,
  ...rFoundationsCalculations,
  ...rFoundationsData,
};

export function rFoundationsRevisions() {
  const module = buildUelCourse("financial-software-r", financeRModules)
    .modules[0]!;
  return module.sessions.flatMap((session) => {
    if (session.type !== "LESSON_TEXT") return [];
    const next = readings[session.key as keyof typeof readings];
    if (!next) throw new Error(`Missing foundations reading: ${session.key}`);
    const original = {
      ...session,
      id: `${module.id}-${session.key}`,
      module: {
        id: module.id,
        order: 1,
        course: { id: "financial-software-r", title: "R for Finance" },
      },
    };
    const structured = structuredReading(original, original.id);
    const depth = rFinanceDepth[original.id];
    if (!structured || !depth)
      throw new Error(`Missing previous r-foundations reading: ${original.id}`);
    const heading = lessonVariationHeading(original);
    const allowed = [
      [original.content, original.contentVi],
      structured,
      ...[[original.content, original.contentVi] as const, structured].map(
        ([en, vi]) => [
          expandReading(en, depth, 0, "notes", heading),
          expandReading(vi, depth, 1, "notes", heading),
        ],
      ),
    ].map(([content, contentVi]) =>
      readingFingerprint({
        ...original,
        content: content ?? null,
        contentVi: contentVi ?? null,
      }),
    );
    return [{ original, next, allowed }];
  });
}

export async function provisionRFoundations(tx: Prisma.TransactionClient) {
  const revisions = rFoundationsRevisions();
  const [rows, markers] = await Promise.all([
    tx.session.findMany({
      where: { moduleId: rFoundationsModule, type: "LESSON_TEXT" },
      select: {
        id: true,
        content: true,
        contentVi: true,
        completionCheck: true,
        estimatedMinutes: true,
      },
    }),
    tx.learnProvisioning.findMany({
      where: { key: { startsWith: version } },
      select: { key: true },
    }),
  ]);
  const completed = new Set(markers.map(({ key }) => key));
  const byId = new Map(rows.map((row) => [row.id, row]));
  for (const { original, next, allowed } of revisions) {
    const marker = version + original.id;
    const row = byId.get(original.id);
    if (!row || completed.has(marker)) continue;
    const current = readingFingerprint({ ...original, ...row });
    if (
      !allowed.includes(current) ||
      !isDeepStrictEqual(row.completionCheck, original.completionCheck)
    ) {
      console.warn(`Kept edited R foundations reading: ${row.id}`);
      continue;
    }
    const updated = await tx.session.updateMany({
      where: {
        id: row.id,
        content: row.content,
        contentVi: row.contentVi,
        estimatedMinutes: row.estimatedMinutes,
        completionCheck: { equals: original.completionCheck },
      },
      data: next,
    });
    if (!updated.count) continue;
    await tx.learnProvisioning.createMany({
      data: [version, structuredReadingVersion, readingDepthVersion].map(
        (prefix) => ({ key: prefix + row.id }),
      ),
      skipDuplicates: true,
    });
  }
}
