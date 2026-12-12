import type { Prisma } from "@prisma/client";
import { analyticsBaselineFeedback } from "../packages/db/prisma/learning-content/large-scale-data-analytics/quick-check-baseline-feedback";
import { analyticsPipelineFeedback } from "../packages/db/prisma/learning-content/large-scale-data-analytics/quick-check-pipeline-feedback";
import { analyticsReportFeedback } from "../packages/db/prisma/learning-content/large-scale-data-analytics/quick-check-report-feedback";
import { analyticsFeedbackStock } from "./analytics-feedback-stock";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "large-scale-data-analytics";
const marker = `${courseId}-release-v1`;
export const analyticsAllFeedback = {
  ...analyticsBaselineFeedback,
  ...analyticsPipelineFeedback,
  ...analyticsReportFeedback,
};
export const analyticsFeedbackTargets = new Map(
  Object.entries(analyticsFeedbackStock).map(([key, hash]) => {
    const pair = analyticsAllFeedback[key];
    if (!pair) throw new Error(`Missing analytics feedback: ${key}`);
    return [`${courseId}-${key}`, { hash, pair }] as const;
  }),
);

export async function provisionAnalyticsFeedback(tx: Prisma.TransactionClient) {
  if (!(await tx.learnProvisioning.findUnique({ where: { key: marker } })))
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...analyticsFeedbackTargets.keys()] } },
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
  let updates = 0;
  for (const { completionCheck, ...row } of rows) {
    const target = analyticsFeedbackTargets.get(row.id);
    if (
      !target ||
      !completionCheck ||
      typeof completionCheck !== "object" ||
      Array.isArray(completionCheck) ||
      lessonContentFingerprint({ ...row, completionCheck }) !== target.hash
    )
      continue;
    const [explanation, explanationVi] = target.pair;
    const { count } = await tx.session.updateMany({
      where: { ...scope, ...row, completionCheck: { equals: completionCheck } },
      data: {
        completionCheck: { ...completionCheck, explanation, explanationVi },
      },
    });
    updates += count;
  }
  return updates;
}
