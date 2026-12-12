import type { Prisma } from "@prisma/client";
import { microFirmFeedback } from "../packages/db/prisma/learning-content/microeconomics/quick-check-firm-feedback";
import { microFoundationsFeedback } from "../packages/db/prisma/learning-content/microeconomics/quick-check-foundations-feedback";
import { microStrategyFeedback } from "../packages/db/prisma/learning-content/microeconomics/quick-check-strategy-feedback";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";
import { microFeedbackStock } from "./microeconomics-feedback-stock";

const courseId = "microeconomics";
const marker = "microeconomics-textbook-depth-v2";
const workshop = `${courseId}-foundations-concept-workshop`;
export const microAllFeedback = {
  ...microFoundationsFeedback,
  ...microFirmFeedback,
  ...microStrategyFeedback,
};

export const microFeedbackTargets = new Map(
  Object.entries(microFeedbackStock).map(([key, [type, hash]]) => {
    const pair = microAllFeedback[key];
    if (!pair) throw new Error(`Missing Microeconomics feedback: ${key}`);
    return [`${courseId}-${key}`, { type, hash, pair }] as const;
  }),
);

export function applyMicroFeedback(id: string, check: Prisma.JsonObject) {
  const [explanation, explanationVi] = microFeedbackTargets.get(id)!.pair;
  return {
    ...check,
    ...(id === workshop && {
      prompt:
        "In the original case, when the ticket cannot be refunded or resold and tutoring has no additional cost, which option gives the higher benefit from today?",
      promptVi:
        "Trong tình huống ban đầu, vé không được hoàn hoặc bán lại và dạy kèm không tốn thêm chi phí. Tính từ bây giờ, lựa chọn nào mang lại lợi ích cao hơn?",
    }),
    explanation,
    explanationVi,
  };
}

export async function provisionMicroeconomicsFeedback(
  tx: Prisma.TransactionClient,
) {
  if (!(await tx.learnProvisioning.findUnique({ where: { key: marker } })))
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...microFeedbackTargets.keys()] } },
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
    const target = microFeedbackTargets.get(row.id);
    if (
      target?.type !== row.type ||
      !completionCheck ||
      typeof completionCheck !== "object" ||
      Array.isArray(completionCheck) ||
      lessonContentFingerprint({ ...row, completionCheck }) !== target.hash
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: { ...scope, ...row, completionCheck: { equals: completionCheck } },
      data: { completionCheck: applyMicroFeedback(row.id, completionCheck) },
    });
    updates += count;
  }
  return updates;
}
