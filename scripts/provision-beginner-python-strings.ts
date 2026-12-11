import type { Prisma } from "@prisma/client";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  stringReadingBody,
  stringReadings,
} from "../packages/db/prisma/learning-content/python-finance-lessons/strings-audit";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-strings-";
type Topic = keyof typeof stringReadings;
const stock: Record<Topic, string> = {
  "string-positions":
    "f825be2fb34c94a924cb052374cabb6905f50b080877e275e624a946c514750a",
  "normalize-and-inspect":
    "2d50dbd02d7e708645ab00f25a64deffe46bb151b1aa33fd859c44b9dcb41752",
  "parse-and-format":
    "b55f015895ff3852cac75f8f18eb8a6097741c5decffd8fd30b6bd27f280e5f3",
};

export async function provisionBeginnerPythonStrings(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_TEXT",
    module: { courseId: beginnerPythonCourseId },
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => prefix + key) },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let adjusted = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as Topic;
    if (lessonContentFingerprint(row) !== stock[key]) continue;
    const { completionCheck: _completionCheck, ...before } = row;
    const [title, titleVi] = stringReadings[key].title;
    const changed = await tx.session.updateMany({
      where: { ...scope, ...before },
      data: {
        title,
        titleVi,
        content: stringReadingBody(key, 0),
        contentVi: stringReadingBody(key, 1),
      },
    });
    adjusted += changed.count;
  }
  return adjusted;
}
