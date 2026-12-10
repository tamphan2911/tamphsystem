import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  beginnerPythonCourseId,
  beginnerPythonModules,
} from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import type { LedgerKey } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster-cases";
import { addPythonFoundation } from "../packages/db/prisma/learning-content/python-finance-lessons/theory-foundations";

// Stock text pairs after the language, walk-through and practice passes.
const stock: Record<LedgerKey, string> = {
  setup: "85561e764d5c3c253be24b9e42dd7ce73e3292d838780ab31bbf3733dc8207e9",
  numbers: "48c4d0103f453c757814addea45032d0057bc4351a7d69fa856a86634468f93d",
  control: "0fb69732e56f0a8f09cdcc760676ecc73b727e90b3a8f19519ebbd3c8ed1e646",
  functions: "499a160682b687f6065ac49c363a82ca77f10da3723cc1394e6c80dba3e49da3",
  strings: "28f0dd9076d064b0f6069d55fb070c37207b55e196ec4c1aac14fae27f5ba9df",
  lists: "e186cc1132ee6d54dc8c3fb07499352a38d026929405fd82bf9f35d36bde4b45",
  files: "0fdc4725619ed8ba88ccaa0797a4d1d39dfb346d8714e78181f61eb5ff9b4f35",
  tkinter: "a41bb79248db31dbd43bd4f6c0da13dd894d4d95ce6dc2d7a03394efb1f348cc",
};

export async function provisionBeginnerPythonTheory(
  tx: Prisma.TransactionClient,
) {
  const sections = await tx.module.findMany({
    where: { courseId: beginnerPythonCourseId },
    select: {
      sessions: {
        orderBy: [{ order: "asc" }, { id: "asc" }],
        take: 2,
        select: {
          id: true,
          type: true,
          order: true,
          content: true,
          contentVi: true,
        },
      },
    },
  });
  let revised = 0;
  for (const {
    sessions: [intro, reading],
  } of sections) {
    if (
      intro?.type !== "LESSON_INTRODUCTION" ||
      reading?.type !== "LESSON_TEXT"
    )
      continue;
    const key = beginnerPythonModules.find(
      (name) => intro.id === "python-finance-" + name + "-ledger-intro-v1",
    );
    if (!key || !reading.content || !reading.contentVi) continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([reading.content, reading.contentVi]))
      .digest("hex");
    if (fingerprint !== stock[key]) continue;

    const changed = await tx.session.updateMany({
      where: { ...reading, module: { courseId: beginnerPythonCourseId } },
      data: {
        content: addPythonFoundation(key, reading.content, 0),
        contentVi: addPythonFoundation(key, reading.contentVi, 1),
      },
    });
    revised += changed.count;
  }
  if (revised)
    console.info(
      "Intro Python theory: " + revised + " opening readings expanded.",
    );
  return revised;
}
