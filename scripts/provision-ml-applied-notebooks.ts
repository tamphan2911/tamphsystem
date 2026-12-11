import { Prisma } from "@prisma/client";
import baselines from "../packages/db/prisma/learning-content/uel/ml-applied-notebook-stock.json";
import {
  mlAppliedBody,
  mlAppliedNotebooks,
} from "../packages/db/prisma/learning-content/uel/ml-applied-notebooks";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

export async function provisionMlAppliedNotebooks(
  tx: Prisma.TransactionClient,
) {
  const plans = new Map(
    mlAppliedNotebooks.flatMap((plan) =>
      plan.lessons.map((lesson) => [lesson.id, { plan, lesson }] as const),
    ),
  );
  const stock: Readonly<Record<string, string>> = baselines;
  const scope = {
    module: { courseId: "machine-learning" },
    resourceUrl: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...plans.keys()] } },
    select: {
      id: true,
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
  for (const { completionCheck, ...prior } of rows) {
    const item = plans.get(prior.id);
    if (
      !item ||
      !prior.content ||
      !prior.contentVi ||
      lessonContentFingerprint({ ...prior, completionCheck }) !==
        stock[prior.id]
    )
      continue;
    const { plan, lesson } = item;
    const type =
      lesson.role === "reading" || lesson.role === "trace"
        ? "LESSON_TEXT"
        : lesson.role === "lab"
          ? "LESSON_INTERACTIVE"
          : lesson.role === "video"
            ? "LESSON_VIDEO"
            : "LESSON_WORKSHOP";
    if (prior.type !== type) continue;
    const feedback =
      lesson.feedback &&
      completionCheck &&
      typeof completionCheck === "object" &&
      !Array.isArray(completionCheck)
        ? {
            ...completionCheck,
            explanation: lesson.feedback[0],
            explanationVi: lesson.feedback[1],
          }
        : undefined;
    const { count } = await tx.session.updateMany({
      where: {
        ...scope,
        ...prior,
        completionCheck: { equals: completionCheck ?? Prisma.AnyNull },
      },
      data: {
        content: mlAppliedBody(plan, lesson.role, prior.content, 0),
        contentVi: mlAppliedBody(plan, lesson.role, prior.contentVi, 1),
        completionCheck: feedback,
      },
    });
    updated += count;
  }
  return updated;
}
