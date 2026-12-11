import { Prisma } from "@prisma/client";
import {
  desktopReadingBody,
  desktopReadings,
  type DesktopTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/desktop-audit";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import {
  savingsCapstoneBody,
  savingsCapstoneId,
  savingsCapstoneReference,
} from "../packages/db/prisma/learning-content/python-finance-lessons/savings-capstone";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const stock: Record<DesktopTopic, string> = {
  "tkinter-desktop-and-events":
    "3e12921df5b1b75f19ffea22e3cea25fa524c3a056b4d7bc290bf9e2c24ba8c4",
  "tkinter-layout-controls":
    "9bd885c223f6cc66218bc6c4810c228b4a0c859dc8dbfbcc696e341796fb4c60",
  "tkinter-callback-and-validation":
    "e22170e3330f58daf8c57d79249d2b22f4059d0cda5d2f1f889fbaf1f09830ef",
  "tkinter-ledger-worked-v1":
    "2baa52cee003a599b95d331aba702be500d6e17a5cf1e86579f36fdf302ec243",
};

export async function provisionBeginnerPythonDesktop(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    resourceUrl: null,
    module: { courseId: beginnerPythonCourseId },
  };
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: {
        in: [
          ...Object.keys(stock).map((key) => prefix + key),
          savingsCapstoneId,
        ],
      },
    },
    select: {
      id: true,
      title: true,
      titleVi: true,
      type: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let revised = 0;
  for (const row of rows) {
    const { completionCheck, ...before } = row;
    let data: Prisma.SessionUpdateManyMutationInput;
    if (row.id === savingsCapstoneId) {
      if (
        row.type !== "LESSON_DOCUMENT" ||
        completionCheck !== null ||
        row.content !== savingsCapstoneBody[0] ||
        row.contentVi !== savingsCapstoneBody[1]
      )
        continue;
      data = {
        content: row.content + "\n\n" + savingsCapstoneReference[0],
        contentVi: row.contentVi + "\n\n" + savingsCapstoneReference[1],
      };
    } else {
      const key = row.id.slice(prefix.length) as DesktopTopic;
      if (
        row.type !== "LESSON_TEXT" ||
        lessonContentFingerprint(row) !== stock[key]
      )
        continue;
      const [title, titleVi] = desktopReadings[key].title;
      data = {
        title,
        titleVi,
        content: desktopReadingBody(key, 0),
        contentVi: desktopReadingBody(key, 1),
      };
    }
    const result = await tx.session.updateMany({
      where: {
        ...scope,
        ...before,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data,
    });
    revised += result.count;
  }
  return revised;
}
