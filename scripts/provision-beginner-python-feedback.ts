import type { Prisma } from "@prisma/client";
import { beginnerPythonFeedback } from "../packages/db/prisma/learning-content/python-finance-lessons/quick-check-feedback";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { beginnerPythonFeedbackStock } from "./beginner-python-feedback-stock";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = beginnerPythonCourseId;
const releaseKey = "beginner-python-studio-walkthroughs-v1";

export function beginnerPythonFeedbackKey(row: {
  id: string;
  moduleId: string;
}) {
  const studio = row.moduleId + "-study-studios-v1-";
  return row.id.startsWith(studio) ? row.id.slice(studio.length) : row.id;
}

export function applyBeginnerPythonFeedback(
  key: string,
  check: Prisma.JsonObject,
) {
  const [explanation, explanationVi] = beginnerPythonFeedback[key]!;
  const requiresCode =
    key.startsWith("ledger-") && /-(trace|practice)$/.test(key);
  const prompt = check.prompt as string;
  const promptVi = check.promptVi as string;
  return {
    ...check,
    prompt: requiresCode
      ? prompt.replace(
          "Calculate: ",
          "Run the lesson code with these inputs and check the output: ",
        )
      : prompt,
    promptVi: requiresCode
      ? promptVi.replace(
          "Tính: ",
          "Chạy mã trong bài với các dữ liệu trên rồi đối chiếu kết quả: ",
        )
      : promptVi,
    explanation,
    explanationVi,
  };
}

export async function provisionBeginnerPythonFeedback(
  tx: Prisma.TransactionClient,
) {
  if (!(await tx.learnProvisioning.findUnique({ where: { key: releaseKey } })))
    return 0;
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    assessmentKind: null,
  } as const;
  const ids = Object.keys(beginnerPythonFeedbackStock);
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      OR: [
        { id: { in: ids.filter((x) => x.startsWith("python-finance-")) } },
        { id: { contains: "-study-studios-v1-ledger-" } },
      ],
    },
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
    const key = beginnerPythonFeedbackKey(row);
    const entry = beginnerPythonFeedbackStock[key];
    if (
      !entry ||
      entry[0] !== row.type ||
      !completionCheck ||
      typeof completionCheck !== "object" ||
      Array.isArray(completionCheck) ||
      lessonContentFingerprint({ ...row, completionCheck }) !== entry[1]
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: { ...scope, ...row, completionCheck: { equals: completionCheck } },
      data: {
        completionCheck: applyBeginnerPythonFeedback(key, completionCheck),
      },
    });
    updated += count;
  }
  return updated;
}
