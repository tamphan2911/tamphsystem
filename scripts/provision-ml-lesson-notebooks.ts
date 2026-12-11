import type { Prisma } from "@prisma/client";
import { mlNotebookLessonUpdates } from "../packages/db/prisma/learning-content/uel/ml-lesson-notebooks";

export async function provisionMlLessonNotebooks(tx: Prisma.TransactionClient) {
  const plans = mlNotebookLessonUpdates();
  const scope = {
    module: { courseId: "machine-learning" },
    type: "LESSON_WORKSHOP",
    resourceUrl: null,
  } as const;
  const current = await tx.session.findMany({
    where: { ...scope, id: { in: plans.map(({ id }) => id) } },
    select: { id: true, content: true, contentVi: true },
  });
  const rows = new Map(current.map((row) => [row.id, row]));
  let revised = 0;
  for (const { id, stock, content, contentVi } of plans) {
    const row = rows.get(id);
    if (
      !row ||
      row.content !== stock.content ||
      row.contentVi !== stock.contentVi
    )
      continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: { content, contentVi },
    });
    revised += result.count;
  }
  return revised;
}
