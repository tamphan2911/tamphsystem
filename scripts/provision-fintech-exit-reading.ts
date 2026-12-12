import { Prisma } from "@prisma/client";
import {
  fintechCourseId,
  fintechExitReading,
} from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const oldReading = "https://www.bis.org/bcbs/publ/d577.pdf#page=19";
const stock = new Map([
  [
    `${fintechCourseId}-competition-test-an-exit-before-it-is-needed`,
    "90650e323de7076d803abb46c10efc7a079ac4b8f9faef0990c436ec2407f989",
  ],
  [
    `${fintechCourseId}-competition-separate-an-export-from-a-repeatable-partner-exit`,
    "d97ca451333d2140ccfe19dab7c02636497f02b722bdd34d38a25b3236177786",
  ],
]);

export async function provisionFintechExitReading(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_WORKSHOP",
    assessmentKind: null,
    module: { course: { id: fintechCourseId, isPublished: true } },
  } as const;
  const rows = await tx.session.findMany({
    where: { ...scope, id: { in: [...stock.keys()] } },
    select: {
      id: true,
      moduleId: true,
      title: true,
      titleVi: true,
      estimatedMinutes: true,
      content: true,
      contentVi: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    if (
      !row.content?.includes(oldReading) ||
      !row.contentVi?.includes(oldReading) ||
      lessonContentFingerprint({ ...row, completionCheck }) !==
        stock.get(row.id)
    )
      continue;
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content: row.content.replace(oldReading, fintechExitReading),
        contentVi: row.contentVi.replace(oldReading, fintechExitReading),
      },
    });
    revised += result.count;
  }
  return revised;
}
