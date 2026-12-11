import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import {
  mediaReview,
  reviewVideo,
} from "../packages/db/prisma/learning-content/python-finance-lessons/media-review";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  videoCheckExplanation,
  videoNotebookBody,
} from "../packages/db/prisma/learning-content/python-finance-lessons/media-notebooks";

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

const originalChecks = {
  nykOeWgQcHM:
    "64b1fe93a33812dbeb29a72948cc7a6141389ee3b13bd10bd65c8ae3f07d7988",
  vGr1tvjqWs0:
    "45b057c9ba6a8cf56b213763535ddf19a21c6632c023406776b74f6814e8777d",
  iTRBRXOMzeM:
    "773381178b0e002242100c843f774a1908b4a8acf2c2e4de49cc2e2246c9e3ba",
  "0jljZRnHwOI":
    "3202322d4a1bde4933e3836aedf696f966d0641156d968dc020ecaba5383b445",
  MjbuarJ7SE0:
    "7551b9f437c817db1caac606ffc3b74143f0be78bb7bda21ba57de93eb3a906d",
  VRbkyEFCqZo:
    "1ca8523f29537ed3885a95ca8303b1becd3f3a6b371c4835437532c82a86d89d",
  "9H6muyZjms0":
    "d60b277617988d042ff7b6e847bdb28389c8c62cd51bfe47dd80198a051352f3",
};

function stockCheck(check: Prisma.JsonValue, key: keyof typeof originalChecks) {
  if (!check || typeof check !== "object" || Array.isArray(check))
    return undefined;
  if (
    Object.hasOwn(check, "explanation") ||
    Object.hasOwn(check, "explanationVi")
  )
    return undefined;
  const hash = createHash("sha256")
    .update(
      JSON.stringify([
        check.prompt,
        check.promptVi,
        check.options,
        check.optionsVi,
        check.correct,
      ]),
    )
    .digest("hex");
  return hash === originalChecks[key] ? check : undefined;
}

function mediaKey({
  id,
  moduleId,
  videoUrl,
}: {
  id: string;
  moduleId: string;
  videoUrl: string | null;
}): keyof typeof mediaReview | undefined {
  const key =
    /^https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]{11})$/.exec(
      videoUrl ?? "",
    )?.[1];
  if (!key || !Object.hasOwn(mediaReview, key)) return;
  if (id !== (harvardIds[key] ?? `${moduleId}-study-studios-v1-watch-${key}`))
    return;
  return key as keyof typeof mediaReview;
}

const scope = {
  type: "LESSON_VIDEO",
  module: { courseId: beginnerPythonCourseId },
} as const;

export async function provisionBeginnerPythonMedia(
  tx: Prisma.TransactionClient,
) {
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
    const key = mediaKey(row);
    if (!key) continue;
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

export async function provisionBeginnerPythonMediaNotebooks(
  tx: Prisma.TransactionClient,
) {
  const where = { ...scope, resourceUrl: null };
  const rows = await tx.session.findMany({
    where,
    select: {
      id: true,
      moduleId: true,
      videoUrl: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = mediaKey(row);
    if (!key) continue;
    const stock = reviewVideo(key);
    if (row.content !== stock.content || row.contentVi !== stock.contentVi)
      continue;
    const check = stockCheck(completionCheck, key);
    const result = await tx.session.updateMany({
      where: {
        ...where,
        ...row,
        ...(check && { completionCheck: { equals: check } }),
      },
      data: {
        content: videoNotebookBody(key, 0),
        contentVi: videoNotebookBody(key, 1),
        ...(check && {
          completionCheck: { ...check, ...videoCheckExplanation(key) },
        }),
      },
    });
    revised += result.count;
  }
  return revised;
}
