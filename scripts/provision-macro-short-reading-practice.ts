import { Prisma } from "@prisma/client";
import {
  addMacroReadingPractice,
  macroShortReadingPractice,
} from "../packages/db/prisma/learning-content/macroeconomics/short-reading-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock: Readonly<Record<string, string>> = {
  "overview-indicators":
    "92381ba2c727b82605256f50669913e19df6282efca4fb8e32c219b144d3c2ec",
  "expenditure-thrift":
    "bdda8194f200f0548d8fd98769a4b38d8947d0d946ff07491a4c327ba4154bd1",
  "fiscal-instruments":
    "3ecfd165406f3ad7896ede846a730b204acc0ac6f05a144b69e86dd2940f8ab2",
  "islm-crowding":
    "096709918d43dec0188e1a7ae1584a8654ce06d2693265ad0dc8afcfaa327e25",
};

export async function provisionMacroShortReadingPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { course: { id: courseId, isPublished: true } },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => `${courseId}-${key}`) },
    },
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
    const key = row.id.slice(courseId.length + 1);
    const exercise = macroShortReadingPractice[key];
    if (
      !exercise ||
      !row.content ||
      !row.contentVi ||
      lessonContentFingerprint({ ...row, completionCheck }) !== stock[key]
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
        content: addMacroReadingPractice(row.content, exercise, 0),
        contentVi: addMacroReadingPractice(row.contentVi, exercise, 1),
      },
    });
    revised += result.count;
  }
  return revised;
}
