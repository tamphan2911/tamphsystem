import { Prisma } from "@prisma/client";
import { readCompletionCheck } from "../apps/web/sites/learn/lib/completionRules";
import {
  kernelCheckExplanation,
  pythonKernelBody,
  pythonKernelSession,
  pythonKernelTitle,
} from "../packages/db/prisma/learning-content/uel/python-kernel-lesson";
import { financePythonModules } from "../packages/db/prisma/learning-content/uel/finance-python";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";

export async function provisionPythonKernelLesson(
  tx: Prisma.TransactionClient,
) {
  const module = buildUelCourse(
    "financial-software-python",
    financePythonModules,
  ).modules[0];
  const stock = module?.sessions.find(
    ({ key }) => key === "environment-worked",
  );
  if (!stock) throw new Error("Missing stock Python kernel lesson");
  const row = await tx.session.findFirst({
    where: {
      id: pythonKernelSession,
      module: { courseId: "financial-software-python" },
      title: stock.title,
      titleVi: stock.titleVi,
      content: stock.content,
      contentVi: stock.contentVi,
    },
    select: { completionCheck: true },
  });
  const check = readCompletionCheck(row?.completionCheck);
  if (
    !check ||
    check.correct !== 1 ||
    !check.prompt.includes("hidden scratch cell")
  )
    return 0;
  const result = await tx.session.updateMany({
    where: {
      id: pythonKernelSession,
      title: stock.title,
      titleVi: stock.titleVi,
      content: stock.content,
      contentVi: stock.contentVi,
      completionCheck: {
        equals: row!.completionCheck as Prisma.InputJsonValue,
      },
    },
    data: {
      title: pythonKernelTitle[0],
      titleVi: pythonKernelTitle[1],
      content: pythonKernelBody(0),
      contentVi: pythonKernelBody(1),
      estimatedMinutes: 13,
      completionCheck: {
        ...check,
        explanation: check.explanation ?? kernelCheckExplanation[0],
        explanationVi: check.explanationVi ?? kernelCheckExplanation[1],
      },
    },
  });
  return result.count;
}
