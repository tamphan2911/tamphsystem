import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { beginnerPythonCourseId } from "../packages/db/prisma/learning-content/python-finance-lessons/remaster";
import { pythonApplicationTheory } from "../packages/db/prisma/learning-content/python-finance-lessons/theory-application";
import { addPythonTheory } from "../packages/db/prisma/learning-content/python-finance-lessons/theory-foundations";

const prefix = "python-finance-";
type Topic = keyof typeof pythonApplicationTheory;

// Bilingual stock text pairs after the earlier reading and language migrations.
const stock: Record<Topic, string> = {
  "setup-debug-first-program":
    "847d0f287a887976ad66dcabfe5c703e461cd70d4a840f2166769e894ca664c6",
  "numbers-operators-and-units":
    "783b34185e39de675cb7bb927b22d22aa8dbf506614d4739f0648ab2038cb1a9",
  "control-compound-nested-rules":
    "0b0f8e108ef2d5f6f9545ec6c70331ef8e9e814f01985a6251da2e4e9e28b5cd",
  "control-while-target":
    "ea3cfd5a45997525ebc8161266bbbbd2f89c4ddfb4ed95e8e9d5dbc6949aa941",
  "control-loop-control":
    "d8947199d6114216c44f3135abe00dc4def02b173cab9de0385ccfd62b07c0c7",
  "functions-lambda-and-recursion":
    "4a1452034c94bc7a9e3acc9941464c33cd912e992b534110339d79ac495fab70",
  "lists-slicing-and-sorting":
    "1531d264ba301b185eb1a45c518ee544acf4bed2464887b608b09769a1008b6b",
  "files-csv-schema":
    "a21d8f0061dd4e46eae5e9832ca04a1cf717c0946ad1f4688db2db0cc3d927c8",
  "tkinter-callback-and-validation":
    "de53579fd8d9064bceb9642228074eed50a4d19618a653a3cf0af15bfe4a68f5",
};

export async function provisionBeginnerPythonApplicationTheory(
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
    select: { id: true, content: true, contentVi: true },
  });
  let revised = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length) as Topic;
    if (!row.content || !row.contentVi) continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (fingerprint !== stock[key]) continue;
    const theory = pythonApplicationTheory[key];
    const changed = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content: addPythonTheory(theory, row.content, 0),
        contentVi: addPythonTheory(theory, row.contentVi, 1),
      },
    });
    revised += changed.count;
  }
  if (revised)
    console.info(
      "Intro Python theory: " + revised + " topic readings expanded.",
    );
  return revised;
}
