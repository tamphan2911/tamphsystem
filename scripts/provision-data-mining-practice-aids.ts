import { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import { miningPracticeAidUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-practice-aids";

export async function provisionDataMiningPracticeAids(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: "data-mining" },
    type: "LESSON_WORKSHOP",
    resourceUrl: null,
  } as const;
  let revised = 0;
  for (const {
    id,
    alternateId,
    stock,
    updated,
    feedback,
    stockCheck,
  } of miningPracticeAidUpdates()) {
    const rows = await tx.session.findMany({
      where: {
        ...scope,
        id: { in: alternateId ? [id, alternateId] : [id] },
        OR: stock.map(([content, contentVi]) => ({ content, contentVi })),
      },
      select: {
        id: true,
        content: true,
        contentVi: true,
        completionCheck: true,
      },
    });
    for (const { completionCheck, ...prior } of rows) {
      const check =
        feedback &&
        completionCheck &&
        typeof completionCheck === "object" &&
        !Array.isArray(completionCheck) &&
        isDeepStrictEqual(completionCheck, stockCheck)
          ? {
              ...completionCheck,
              explanation: feedback[0],
              explanationVi: feedback[1],
            }
          : undefined;
      const result = await tx.session.updateMany({
        where: {
          ...scope,
          ...prior,
          completionCheck: { equals: completionCheck ?? Prisma.AnyNull },
        },
        data: {
          content: updated[0],
          contentVi: updated[1],
          completionCheck: check,
        },
      });
      revised += result.count;
    }
  }
  if (revised)
    console.info(`Data Mining: ${revised} practice sessions updated.`);
  return revised;
}
