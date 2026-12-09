import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import {
  mediaReview,
  reviewVideo,
} from "../packages/db/prisma/learning-content/python-finance-lessons/media-review";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";

const fingerprints = {
  nykOeWgQcHM:
    "dbb09b11ee8934da37aa0220c79dc6ea7ac70b3a0b0473bf4974183b2ed78e67",
  vGr1tvjqWs0:
    "2e914704976736389ffeae2d49961eff9975c07f3f1df4d5a987010a1a467dd3",
  iTRBRXOMzeM:
    "99e437356b4f3fa2eeb35b0e88b4dfc16846326473b6293fd9c3be708e22ba98",
  "0jljZRnHwOI":
    "ba11b4a2749294fdc956cb5de9880aea88f4cf8b90e8f7eac9f5973ea0a8ab6e",
  MjbuarJ7SE0:
    "c93c3be5fc12a8cff10268fe3e64b6c2ee9dcb78efa1717bd43de1cedfa84dc1",
  VRbkyEFCqZo:
    "b3abf4178af240690ea531e674fbc6ca6a710cde604eeb7bfbc93495f120350f",
  "9H6muyZjms0":
    "c8978703a8dac011aff016f5c3aa0abb555c7485ad7b20f8dba19343ed6034bd",
} satisfies Record<keyof typeof mediaReview, string>;

const harvardIds: Readonly<Record<string, string>> = {
  vGr1tvjqWs0: "python-finance-control-conditional-walkthrough",
  iTRBRXOMzeM: "python-finance-control-loop-walkthrough",
  VRbkyEFCqZo: "python-finance-files-csv-walkthrough",
};

export async function provisionBeginnerPythonMedia(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_VIDEO",
    module: { courseId: beginnerPythonCourseId },
  } as const;
  const rows = await tx.session.findMany({
    where: scope,
    select: {
      id: true,
      moduleId: true,
      videoUrl: true,
      content: true,
      contentVi: true,
      transcriptUrl: true,
      transcriptUrlVi: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const id =
      /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/.exec(
        row.videoUrl ?? "",
      )?.[1];
    if (!id || !Object.hasOwn(fingerprints, id)) continue;
    if (
      row.id !==
      (harvardIds[id] ?? `${row.moduleId}-study-studios-v1-watch-${id}`)
    )
      continue;
    const key = id as keyof typeof mediaReview;
    const hashed = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (hashed !== fingerprints[key]) continue;
    const next = reviewVideo(key);
    // Retain any instructor-authored transcript or oral comprehension check.
    if (
      next.transcriptUrl &&
      (row.transcriptUrl || row.transcriptUrlVi || completionCheck !== null)
    )
      continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: next,
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Intro Python media: ${revised} video companions revised.`);
  return revised;
}
