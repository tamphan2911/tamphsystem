import type { Prisma } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  courseId,
  revisedMiningBody,
  sections,
} from "../packages/db/prisma/learning-content/mining-depth/revision/rewrite";

const marker = "data-mining-continuous-instruction-v1";

export async function provisionMiningRevision(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtext(${marker}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } })) return;
  if (
    !(
      await tx.course.findUnique({
        where: { id: courseId },
        select: { isPublished: true },
      })
    )?.isPublished
  )
    return;

  const rows = await tx.session.findMany({
    where: { module: { courseId } },
    orderBy: [{ module: { order: "asc" } }, { order: "asc" }],
    select: {
      id: true,
      moduleId: true,
      order: true,
      title: true,
      titleVi: true,
      type: true,
      assessmentKind: true,
      content: true,
      contentVi: true,
    },
  });
  for (const section of sections) {
    const scope = rows.filter(
      (row) => row.moduleId === courseId + "-" + section.key,
    );
    if (
      scope.filter((row) => row.type === "LESSON_INTRODUCTION").length !== 1 ||
      scope.filter((row) => row.assessmentKind === "SECTION_REVIEW").length !==
        1 ||
      !section.topics.every((topic) =>
        scope.some(
          (row) =>
            row.id ===
            courseId + "-" + section.key + "-" + topic.key + "-concept",
        ),
      )
    ) {
      throw new Error(
        "Incomplete Data Mining section before revision: " + section.key,
      );
    }
  }
  for (const kind of ["MIDTERM", "FINAL"])
    if (rows.filter((row) => row.assessmentKind === kind).length !== 1)
      throw new Error("Missing Data Mining " + kind);

  const verify = (original: string | null, updated: string, id: string) => {
    const before = readingBlocks(original).filter(
      (block) => block.kind !== "text",
    );
    const after = readingBlocks(updated).filter(
      (block) => block.kind !== "text",
    );
    for (const block of before) {
      const index = after.findIndex(
        (candidate) =>
          candidate.kind === block.kind &&
          candidate.content.trim() === block.content.trim(),
      );
      if (index < 0)
        throw new Error(
          "Lost Data Mining " +
            block.kind +
            " in " +
            id +
            ": " +
            block.content.slice(0, 70),
        );
      after.splice(index, 1);
    }
    for (const file of original?.matchAll(
      /\]\((\/course-materials\/[^)]+)\)/g,
    ) ?? [])
      if (!updated.includes("](" + file[1] + ")"))
        throw new Error("Lost Data Mining resource in " + id + ": " + file[1]);
  };
  const rewritten = rows.map((row) => {
    const content = revisedMiningBody(row, rows, 0);
    const contentVi = revisedMiningBody(row, rows, 1);
    verify(row.content, content, row.id + " (EN)");
    verify(row.contentVi, contentVi, row.id + " (VI)");
    return {
      id: row.id,
      oldEn: row.content,
      oldVi: row.contentVi,
      en: content,
      vi: contentVi,
    };
  });
  const count = await tx.$executeRaw`
    UPDATE "Session" AS session
    SET content = revision.en, "contentVi" = revision.vi
    FROM jsonb_to_recordset(${JSON.stringify(rewritten)}::jsonb)
      AS revision(id text, "oldEn" text, "oldVi" text, en text, vi text)
    WHERE session.id = revision.id
      AND session.content IS NOT DISTINCT FROM revision."oldEn"
      AND session."contentVi" IS NOT DISTINCT FROM revision."oldVi"
  `;
  if (count !== rewritten.length)
    throw new Error("Concurrent Data Mining session edit");
  await tx.learnProvisioning.create({ data: { key: marker } });
  return {
    teaching: rows.filter((row) => !row.assessmentKind).length,
    assessments: rows.filter((row) => row.assessmentKind).length,
  };
}
