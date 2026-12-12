import type { Prisma } from "@prisma/client";
import { readingFigureCatalog } from "../packages/db/prisma/learning-content/lesson-figures";
import type { ReadingFigure } from "../packages/db/prisma/learning-content/lesson-figures/model";
import { structuredReadingFigures } from "../packages/db/prisma/learning-content/lesson-figures/structured-reading-figures";

export function insertReadingFigure(
  body: string,
  key: string,
  before?: string,
) {
  const marker = `::reading-figure ${key}`;
  if (body.split(/\r?\n/).includes(marker)) return body;
  if (!before) return `${body.trimEnd()}\n\n${marker}`;

  const boundary = body.indexOf(`\n\n${before}`);
  const index = body.startsWith(before) ? 0 : boundary < 0 ? -1 : boundary + 2;
  if (index < 0) return null;
  return `${body.slice(0, index)}${marker}\n\n${body.slice(index)}`;
}

export async function provisionReadingFigures(tx: Prisma.TransactionClient) {
  const figures: Readonly<Record<string, ReadingFigure>> = readingFigureCatalog;
  for (const [key, { target, before, inline }] of Object.entries(figures)) {
    if (inline || Object.hasOwn(structuredReadingFigures, key)) continue;
    const version = `static-reading-figure-v1:${key}`;
    if (await tx.learnProvisioning.findUnique({ where: { key: version } }))
      continue;
    const lessons = await tx.session.findMany({
      where: {
        type: "LESSON_TEXT",
        id: "id" in target ? target.id : { endsWith: target.suffix },
      },
      select: { id: true, content: true, contentVi: true },
      take: 2,
    });
    if (lessons.length !== 1) continue;
    const lesson = lessons[0]!;
    if (!lesson.content || !lesson.contentVi) continue;
    const content = insertReadingFigure(lesson.content, key, before?.[0]);
    const contentVi = insertReadingFigure(lesson.contentVi, key, before?.[1]);
    if (content === null || contentVi === null) continue;
    if (content !== lesson.content || contentVi !== lesson.contentVi) {
      const result = await tx.session.updateMany({
        where: lesson,
        data: { content, contentVi },
      });
      if (!result.count) continue;
    }
    await tx.learnProvisioning.create({ data: { key: version } });
  }
}
