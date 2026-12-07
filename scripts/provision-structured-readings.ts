import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import readingBaseline from "../packages/db/prisma/learning-content/reading-baseline.json";
import { readingDepthVersion } from "../packages/db/prisma/learning-content/reading-depth";
import {
  readingKey,
  scienceCourseTitle,
  structuredReading,
  type ReadingRow,
} from "../packages/db/prisma/learning-content/structured-readings";
import { completedUELCourses } from "../packages/db/prisma/learning-content/uel";

export const structuredReadingVersion = "structured-reading-v1:";
const publishedCourses = [
  "microeconomics",
  "macroeconomics-1",
  "introduction-to-python-in-finance",
  "research-methods-finance-banking",
  ...completedUELCourses.map(({ id }) => id),
];
const allowed: Readonly<Record<string, string>> = readingBaseline;

export const readingSelect = {
  id: true,
  title: true,
  content: true,
  contentVi: true,
  estimatedMinutes: true,
  module: {
    select: {
      id: true,
      order: true,
      course: { select: { id: true, title: true } },
    },
  },
} satisfies Prisma.SessionSelect;

export function readingFingerprint({ content, contentVi }: ReadingRow) {
  return createHash("sha256")
    .update(JSON.stringify([content, contentVi]))
    .digest("hex");
}

export async function provisionStructuredReadings(
  tx: Prisma.TransactionClient,
) {
  const [lessons, markers] = await Promise.all([
    tx.session.findMany({
      where: {
        type: "LESSON_TEXT",
        module: {
          course: {
            OR: [
              { id: { in: publishedCourses } },
              { title: scienceCourseTitle, isPublished: true },
            ],
          },
        },
      },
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
  const upgraded = new Set(markers.map(({ key }) => key));
  const changed: { key: string }[] = [];
  const skipped: string[] = [];
  for (const lesson of lessons) {
    const key = readingKey(lesson);
    const marker = structuredReadingVersion + lesson.id;
    if (
      !key ||
      !Object.hasOwn(allowed, key) ||
      upgraded.has(marker) ||
      upgraded.has(readingDepthVersion + lesson.id)
    )
      continue;
    // The baseline is from the previous, unedited release, not the target database.
    if (readingFingerprint(lesson) !== allowed[key]) {
      skipped.push(lesson.id);
      continue;
    }
    const next = structuredReading(lesson, key);
    if (!next)
      throw new Error(`Missing bilingual reading revision for ${key}.`);
    const addedPractice = next[0].length > (lesson.content?.length ?? 0) + 180;
    const result = await tx.session.updateMany({
      where: {
        id: lesson.id,
        type: "LESSON_TEXT",
        content: lesson.content,
        contentVi: lesson.contentVi,
        estimatedMinutes: lesson.estimatedMinutes,
      },
      data: {
        content: next[0],
        contentVi: next[1],
        estimatedMinutes: addedPractice
          ? Math.max(10, (lesson.estimatedMinutes ?? 8) + 2)
          : lesson.estimatedMinutes,
      },
    });
    if (result.count) changed.push({ key: marker });
    else skipped.push(lesson.id);
  }
  if (changed.length) await tx.learnProvisioning.createMany({ data: changed });
  if (changed.length || skipped.length)
    console.info(
      `Structured readings: ${changed.length} revised; ${skipped.length} original versions did not match.`,
    );
  if (skipped.length)
    console.warn(`Kept saved reading content: ${skipped.join(", ")}`);
  return { revised: changed.length, skipped };
}
