import type { Prisma } from "@prisma/client";
import { mlSyllabusLessons } from "../packages/db/prisma/learning-content/uel/ml-regression-coverage";

export async function provisionMlSyllabusLessons(tx: Prisma.TransactionClient) {
  let revised = 0;
  for (const { id, type, stock, published } of mlSyllabusLessons()) {
    const result = await tx.session.updateMany({
      where: {
        id,
        type,
        module: { courseId: "machine-learning" },
        resourceUrl: null,
        content: stock[0],
        contentVi: stock[1],
      },
      data: { content: published[0], contentVi: published[1] },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Machine Learning syllabus: ${revised} lessons updated.`);
  return revised;
}
