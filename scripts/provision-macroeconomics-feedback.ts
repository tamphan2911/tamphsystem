import type { Prisma } from "@prisma/client";
import { macroFeedback } from "../packages/db/prisma/learning-content/macroeconomics/quick-check-feedback";
import { macroOpenFeedback } from "../packages/db/prisma/learning-content/macroeconomics/quick-check-open-feedback";
import { macroPolicyFeedback } from "../packages/db/prisma/learning-content/macroeconomics/quick-check-policy-feedback";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";
import { macroFeedbackStock } from "./macroeconomics-feedback-stock";

const courseId = "macroeconomics-1";
const marker = "macroeconomics-1-policy-depth-v2";
export const macroAllFeedback = {
  ...macroFeedback,
  ...macroPolicyFeedback,
  ...macroOpenFeedback,
};
const prompts: Readonly<Record<string, { prompt: string; promptVi: string }>> =
  {
    [`${courseId}-overview-quarterly-policy-case-v1`]: {
      prompt:
        "Real GDP and the price level both fall. If only one curve in the AD–AS model shifted, which shift fits these observations?",
      promptVi:
        "GDP thực và mức giá cùng giảm. Nếu chỉ một đường trong mô hình AD–AS dịch chuyển, dịch chuyển nào phù hợp với hai quan sát này?",
    },
    [`${courseId}-measurement-basket-audit`]: {
      prompt:
        "How much did the cost of basket A rise from the base period, keeping its quantities fixed?",
      promptVi:
        "Giữ nguyên lượng mua trong giỏ A, chi phí của giỏ tăng bao nhiêu phần trăm so với kỳ gốc?",
    },
  };

export const macroFeedbackTargets = new Map(
  Object.entries(macroFeedbackStock).map(([key, [type, hash]]) => {
    const pair = macroAllFeedback[key];
    if (!pair)
      throw new Error(`Missing Macroeconomics I quick-check feedback: ${key}`);
    return [`${courseId}-${key}`, { type, hash, pair }] as const;
  }),
);

export function applyMacroFeedback(id: string, check: Prisma.JsonObject) {
  const [explanation, explanationVi] = macroFeedbackTargets.get(id)!.pair;
  return { ...check, ...prompts[id], explanation, explanationVi };
}

export async function provisionMacroeconomicsFeedback(
  tx: Prisma.TransactionClient,
) {
  if (!(await tx.learnProvisioning.findUnique({ where: { key: marker } })))
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...macroFeedbackTargets.keys()] } },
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
    const target = macroFeedbackTargets.get(row.id);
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
      data: {
        completionCheck: applyMacroFeedback(row.id, completionCheck),
      },
    });
    updates += count;
  }
  return updates;
}
