import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  savingsCapstoneBody,
  savingsCapstoneId,
} from "../packages/db/prisma/learning-content/python-finance-lessons/savings-capstone";

export async function provisionBeginnerPythonCapstone(
  tx: Prisma.TransactionClient,
) {
  const select = {
    type: true,
    title: true,
    titleVi: true,
    content: true,
    contentVi: true,
    resourceUrl: true,
    completionCheck: true,
    estimatedMinutes: true,
    transcriptUrl: true,
    transcriptUrlVi: true,
  } satisfies Prisma.SessionSelect;
  const scope = {
    id: savingsCapstoneId,
    module: { courseId: beginnerPythonCourseId },
  };
  const row = await tx.session.findFirst({ where: scope, select });
  if (!row || row.type !== "LESSON_DOCUMENT" || row.completionCheck !== null)
    return 0;
  const hash = createHash("sha256")
    .update(
      JSON.stringify(
        Object.keys(select)
          .sort()
          .map((key) => row[key as keyof typeof select]),
      ),
    )
    .digest("hex");
  if (
    hash !== "87fca4b9b8c07a0a43f2bed8d311b6a692516a58fb629dbcf7ebf11602f1fb7f"
  )
    return 0;
  const { completionCheck: _completionCheck, ...original } = row;
  const { count } = await tx.session.updateMany({
    where: {
      ...scope,
      ...original,
      completionCheck: { equals: Prisma.AnyNull },
    },
    data: {
      content: savingsCapstoneBody[0],
      contentVi: savingsCapstoneBody[1],
    },
  });
  if (count)
    console.info(
      "Intro Python capstone: assigned starter files and repeatable acceptance checks.",
    );
  return count;
}
