import type { Prisma } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { continuityBody } from "../packages/db/prisma/learning-content/mining-depth/continuity/rewrite";

const marker = "data-mining-lesson-case-continuity-v1";

export async function provisionMiningContinuity(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${marker}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  if (
    !(
      await tx.course.findUnique({
        where: { id: "data-mining" },
        select: { isPublished: true },
      })
    )?.isPublished
  )
    return;
  const rows = await tx.session.findMany({
    where: { module: { courseId: "data-mining" } },
    select: {
      id: true,
      title: true,
      titleVi: true,
      moduleId: true,
      order: true,
      type: true,
      assessmentKind: true,
      content: true,
      contentVi: true,
    },
  });
  const updates = rows.map((row) => {
    const texts = [0, 1].map((value) => {
      const lang = value as 0 | 1;
      const original = lang ? row.contentVi : row.content;
      const updated = continuityBody(row, rows, lang);
      const before = readingBlocks(original).filter(
        ({ kind }) => kind !== "text",
      );
      const after = readingBlocks(updated).filter(
        ({ kind }) => kind !== "text",
      );
      if (
        updated === original ||
        before.some(
          (block) =>
            !after.some(
              (item) =>
                item.kind === block.kind &&
                item.content.includes(block.content.trim()),
            ),
        )
      )
        throw new Error("Lesson continuity dropped material: " + row.id);
      for (const file of original?.matchAll(
        /\]\((\/course-materials\/[^)]+)\)/g,
      ) ?? [])
        if (!updated.includes("](" + file[1] + ")"))
          throw new Error("Lost download: " + row.id);
      return updated;
    });
    return {
      id: row.id,
      original: row.content,
      originalVi: row.contentVi,
      en: texts[0]!,
      vi: texts[1]!,
    };
  });
  const count = await tx.$executeRaw`
    UPDATE "Session" AS s SET content = p.en, "contentVi" = p.vi
    FROM jsonb_to_recordset(${JSON.stringify(updates)}::jsonb)
      AS p(id text, original text, "originalVi" text, en text, vi text)
    WHERE s.id = p.id AND s.content IS NOT DISTINCT FROM p.original
      AND s."contentVi" IS NOT DISTINCT FROM p."originalVi"`;
  if (count !== rows.length)
    throw new Error("Concurrent editing during Data Mining release");
  await tx.learnProvisioning.create({ data: { key: marker } });
  return {
    lessons: rows.filter((row) => !row.assessmentKind).length,
    assessmentPages: rows.filter((row) => row.assessmentKind).length,
  };
}
