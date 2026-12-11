import { Prisma } from "@prisma/client";
import {
  basicsReadingBody,
  basicsReadings,
  type BasicsTopic,
} from "../packages/db/prisma/learning-content/python-finance-lessons/basics-audit";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const prefix = "python-finance-";
const stock: Record<BasicsTopic, string> = {
  "setup-first-program":
    "1c89534e62404bcf816b7d8eabb38ca27a4dc520ecaf5efd81fc2a146c98c6b5",
  "setup-debug-first-program":
    "8b80745cdfffb57cc616a3e681651a2c2cfe0fee23435aa0c7c21df723c526e6",
  "numbers-type-choices":
    "9774150415383c70cc10203e95698315e3ec844347cbc04f6535a6e1eeea37aa",
  "numbers-operators-and-units":
    "af803f9f997bfb643bb9c2885c67ec3035e2c54e124f577a10be0b04cfc84dcd",
  "numbers-keyboard-and-output":
    "a8d92658f30a470eb208140c5e5396be826c7adde281256c42e7eead1309ac01",
  "numbers-classify-errors":
    "f7832ac81de0347baa2af3c6949ca152ad3f9231e9e2f7d1a163bbc1f16422fd",
};

export async function provisionBeginnerPythonBasics(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    type: "LESSON_TEXT",
    resourceUrl: null,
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
  let count = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as BasicsTopic;
    if (lessonContentFingerprint(row) !== stock[key]) continue;
    const { completionCheck, ...before } = row;
    const [title, titleVi] = basicsReadings[key].title;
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
        content: basicsReadingBody(key, 0),
        contentVi: basicsReadingBody(key, 1),
      },
    });
    count += change.count;
  }
  return count;
}
