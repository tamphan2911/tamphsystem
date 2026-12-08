import type { Prisma } from "@prisma/client";
import baseline from "../packages/db/prisma/learning-content/reading-baseline.json";
import {
  expandReading,
  readingDepthVersion,
  readingProseWordCount,
  type ReadingExpansion,
} from "../packages/db/prisma/learning-content/reading-depth";
import { foundationsDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-foundations";
import { ledgerDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-ledger";
import {
  editedErrorCostReading,
  modelDepth,
} from "../packages/db/prisma/learning-content/reading-practice/depth-models";
import { pythonDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-python";
import { rFinanceDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-r";
import {
  lessonVariationHeading,
  readingKey,
} from "../packages/db/prisma/learning-content/structured-readings";
import {
  readingSelect,
  structuredReadingVersion,
} from "./provision-structured-readings";

export const readingExpansions: Readonly<Record<string, ReadingExpansion>> = {
  ...pythonDepth,
  ...modelDepth,
  ...foundationsDepth,
  ...rFinanceDepth,
};

export async function provisionReadingDepth(tx: Prisma.TransactionClient) {
  const [rows, versions] = await Promise.all([
    tx.session.findMany({
      where: { type: "LESSON_TEXT", module: { course: { isPublished: true } } },
      select: readingSelect,
    }),
    tx.learnProvisioning.findMany({
      where: {
        OR: [structuredReadingVersion, readingDepthVersion].map((prefix) => ({
          key: { startsWith: prefix },
        })),
      },
      select: { key: true },
    }),
  ]);
  const prior = new Set(versions.map(({ key }) => key));
  const repaired: string[] = [];
  const changed: { key: string }[] = [];
  const deferred: string[] = [];
  const inventory = new Map<string, { total: number; shortEnglish: number }>();

  for (const row of rows) {
    const key = readingKey(row);
    const v2 = readingDepthVersion + row.id;
    const needsEarlierRevision =
      key &&
      Object.hasOwn(baseline, key) &&
      !prior.has(structuredReadingVersion + row.id);
    const ledger =
      /^python-finance-study-studios-v1-(ledger-[a-z-]+)-(?:reading|trace)$/.exec(
        key ?? "",
      )?.[1];
    const addition =
      readingExpansions[row.id] ?? (ledger ? ledgerDepth[ledger] : undefined);
    if (addition && !prior.has(v2)) {
      const preserveAs =
        ledger || row.id === editedErrorCostReading ? "worked" : "notes";
      const heading = lessonVariationHeading(row);
      const content = expandReading(
        row.content ?? "",
        addition,
        0,
        preserveAs,
        heading,
      );
      const contentVi = expandReading(
        row.contentVi ?? "",
        addition,
        1,
        preserveAs,
        heading,
      );
      const result = await tx.session.updateMany({
        where: {
          id: row.id,
          type: "LESSON_TEXT",
          content: row.content,
          contentVi: row.contentVi,
        },
        data: { content, contentVi },
      });
      if (result.count) {
        row.content = content;
        prior.add(v2);
        changed.push({ key: v2 });
        if (needsEarlierRevision) repaired.push(row.id);
      }
    }
    if (needsEarlierRevision && !prior.has(v2)) deferred.push(row.id);
    const course = row.module.course.title;
    const tally = inventory.get(course) ?? { total: 0, shortEnglish: 0 };
    tally.total++;
    if (readingProseWordCount(row.content) < 150) tally.shortEnglish++;
    inventory.set(course, tally);
  }
  if (changed.length) await tx.learnProvisioning.createMany({ data: changed });
  if (changed.length || deferred.length) {
    console.info(
      `Reading depth: ${changed.length} expanded; ${repaired.length} earlier skips repaired; ${deferred.length} earlier skips still need review.`,
    );
    if (repaired.length)
      console.info("Reading depth repaired:", repaired.join(", "));
    if (deferred.length)
      console.warn("Reading depth pending:", deferred.join(", "));
    console.info(
      "Reading depth audit (English prose under 150 words is a review signal):",
      JSON.stringify(Object.fromEntries(inventory)),
    );
  }
  return { revised: changed.length, repaired, deferred, inventory };
}
