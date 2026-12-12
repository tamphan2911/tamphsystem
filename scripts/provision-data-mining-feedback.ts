import type { Prisma } from "@prisma/client";
import { miningFeedback } from "../packages/db/prisma/learning-content/uel/data-mining-feedback";
import { textPracticeBody } from "../packages/db/prisma/learning-content/uel/data-mining-text-practice";
import { miningFeedbackStock } from "./data-mining-feedback-stock";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "data-mining";
const marker = "data-mining-textbook-path-v1";
const workshop = /^(\w+)-(reading|trace|lab|code)$/;
const types = {
  reading: "LESSON_TEXT",
  trace: "LESSON_EXPLORATION",
  lab: "LESSON_INTERACTIVE",
  code: "LESSON_WORKSHOP",
} as const;

export const miningFeedbackTargets = new Map(
  Object.entries(miningFeedbackStock).map(([key, fingerprint]) => {
    const match = workshop.exec(key);
    const id = match
      ? `${courseId}-${match[1]}-uel-mining-${key}`
      : `${courseId}-${key}`;
    const type = match
      ? types[match[2] as keyof typeof types]
      : key === "similarity-neighborhood-concept"
        ? "LESSON_TEXT"
        : key === "text-text-notebook"
          ? "LESSON_EXPLORATION"
          : "LESSON_WORKSHOP";
    const pair = miningFeedback[key];
    if (!pair) throw new Error(`Missing Data Mining feedback: ${key}`);
    return [
      id,
      { type, fingerprint, pair, notebook: key === "text-text-notebook" },
    ] as const;
  }),
);

export async function provisionDataMiningFeedback(
  tx: Prisma.TransactionClient,
) {
  if (!(await tx.learnProvisioning.findUnique({ where: { key: marker } })))
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...miningFeedbackTargets.keys()] } },
    select: {
      id: true,
      moduleId: true,
      type: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  let updated = 0;
  for (const { completionCheck, ...row } of rows) {
    const target = miningFeedbackTargets.get(row.id);
    if (
      target?.type !== row.type ||
      !row.content ||
      !row.contentVi ||
      !completionCheck ||
      Array.isArray(completionCheck) ||
      typeof completionCheck !== "object" ||
      lessonContentFingerprint({ ...row, completionCheck }) !==
        target.fingerprint
    )
      continue;
    const [explanation, explanationVi] = target.pair;
    const { count } = await tx.session.updateMany({
      where: { ...scope, ...row, completionCheck: { equals: completionCheck } },
      data: {
        completionCheck: { ...completionCheck, explanation, explanationVi },
        ...(target.notebook && {
          content: textPracticeBody(row.content, 0),
          contentVi: textPracticeBody(row.contentVi, 1),
        }),
      },
    });
    updated += count;
  }
  return updated;
}
