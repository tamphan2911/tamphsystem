import { Prisma } from "@prisma/client";
import {
  dataReadingBody,
  dataReadings,
  ledgerSamplePath,
  type DataTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/data-audit";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const stock: Record<DataTopic, string> = {
  "lists-list-edits":
    "507af72a11d483d2f2661b2aec9a3d60e8e8e273c299f43d0dfe11605378c4c1",
  "lists-slicing-and-sorting":
    "9a4f37ae54c6de2c4d034d1692b5d26ed2e26386f82498c1fb1d31332e119344",
  "lists-two-dimensional-lists":
    "7baac2bf80d4819810801bb36b82e7959fc090cc13571f2a63a72b9a8019bfef",
  "files-files-and-formats":
    "18b368f173c46ac16c7ffaef8c1fb93ea2c62d893773e160030f3e9665979e52",
  "files-write-and-read":
    "de17d32bf71490af5669b6f455d39456ccc0a2d5fac7944b894ec4b8710e8bb5",
  "files-csv-schema":
    "b739b48f78a7cc2834142d5c95fd0537c11d3d469ee4f3625f74e28fe6e4faf9",
  "files-sample-ledger":
    "00eeee2eddf1ece08f1ce697611c2ff905fc141af62b80c092e62331d6ac694d",
};

export async function provisionBeginnerPythonData(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId: beginnerPythonCourseId } };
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
      type: true,
      resourceUrl: true,
      estimatedMinutes: true,
      completionCheck: true,
    },
  });
  let count = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as DataTopic;
    const document = key === "files-sample-ledger";
    if (
      row.type !== (document ? "LESSON_DOCUMENT" : "LESSON_TEXT") ||
      row.resourceUrl !== (document ? ledgerSamplePath : null) ||
      lessonContentFingerprint(row) !== stock[key]
    )
      continue;
    const { completionCheck, ...before } = row;
    const [title, titleVi] = dataReadings[key].title;
    const change = await tx.session.updateMany({
      where: {
        ...scope,
        ...before,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        title,
        titleVi,
        content: dataReadingBody(key, 0),
        contentVi: dataReadingBody(key, 1),
      },
    });
    count += change.count;
  }
  return count;
}
