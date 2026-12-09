import type { Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { pythonFinanceCourseId } from "../packages/db/prisma/learning-content/uel/python-finance-readings";
import {
  pythonPractice,
  pythonPracticeBody,
  pythonPracticeCode,
} from "../packages/db/prisma/learning-content/uel/python-finance-practice";

const version = "python-finance-coding-practice-v1";

export async function provisionPythonFinancePractice(
  tx: Prisma.TransactionClient,
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: version } }))
    return;
  if (
    !(await tx.course.findUnique({
      where: { id: pythonFinanceCourseId },
      select: { id: true },
    }))
  )
    return;

  for (const [key, practices] of Object.entries(pythonPractice)) {
    const moduleId = `${pythonFinanceCourseId}-${key}`;
    for (const plan of practices) {
      const row = await tx.session.findFirst({
        where: {
          id: {
            in: [
              `${moduleId}-${plan.topic}-practice`,
              `${pythonFinanceCourseId}-${plan.topic}-practice`,
            ],
          },
          moduleId,
          type: "LESSON_WORKSHOP",
        },
        select: {
          id: true,
          content: true,
          contentVi: true,
          initialCode: true,
          expectedOutput: true,
          completionTests: true,
        },
      });
      if (
        !row ||
        row.initialCode ||
        row.expectedOutput ||
        row.completionTests != null
      )
        continue;
      const { initialCode, completionTests } = pythonPracticeCode(plan);
      await tx.session.update({
        where: { id: row.id },
        data: {
          content:
            `${pythonPracticeBody(plan, 0)}\n\n${row.content ?? ""}`.trimEnd(),
          contentVi:
            `${pythonPracticeBody(plan, 1)}\n\n${row.contentVi ?? ""}`.trimEnd(),
          codingLanguage: "python",
          initialCode,
          completionTests,
        },
      });
    }
  }
  await validateCourseAssessments(tx, pythonFinanceCourseId);
  await tx.learnProvisioning.create({ data: { key: version } });
}
