import { Prisma } from "@prisma/client";
import {
  expandMacroTheory,
  type MacroTheoryKey,
} from "../packages/db/prisma/learning-content/macroeconomics/theory-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock = {
  "expenditure-multiplier":
    "360b91f76ba08ad1f24d1de494785078c1cfee3ab4afac97fe8316132c1f89d4",
  "expenditure-thrift":
    "ed4242e5ec6fbc4dcb040e393feddcc4021dd60ef27aadd92dea75ea67cf56e9",
  "fiscal-leakages":
    "d814a9d0227b96bad8144c3a337c3d2db2e90de9ce88b986f5355a36dd10c498",
  "fiscal-target":
    "dbecac49e7091ee854d56147091a2d5082a11790bba9dc9f3eb4cc7147f80b76",
  "inflation-redistribution":
    "aeae13e81fdb88f6faa6351de5ef59157dfb8bbad48a0f4890651c613372dfb2",
  "inflation-unemployment-types":
    "9e7f3ade2db8e80f58d22f3dcd9872ab03acb8b09d68ae9227390dead89a03c0",
  "islm-crowding":
    "d9558b454670f902597ac45ace0c64babb25d0d850f4a4cd64e20103f6a4e2bf",
  "money-multiplier":
    "49c0d28c0d5c3a55411aa03965c56735daea7d356d2f8f118a02dc0226309305",
  "open-regimes":
    "208ea5e9804cb75611463752db93a29d9c2edde56fc3027334974e15b3b270a6",
  "overview-potential":
    "1baa51bf8d955428c17b3ca79692b4f35ad4b66cbdd45d4c9de5754d6d00a1c2",
} satisfies Record<MacroTheoryKey, string>;

export async function provisionMacroeconomicsTheoryPractice(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId }, type: "LESSON_TEXT" } as const;
  const targets = new Map(
    (Object.keys(stock) as MacroTheoryKey[]).map((key) => [
      courseId + "-" + key,
      key,
    ]),
  );
  const sessions = await tx.session.findMany({
    where: { ...scope, id: { in: [...targets.keys()] } },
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
  let revised = 0;
  for (const { completionCheck, ...row } of sessions) {
    const key = targets.get(row.id);
    if (
      !key ||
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
        content: expandMacroTheory(key, row.content, 0),
        contentVi: expandMacroTheory(key, row.contentVi, 1),
        estimatedMinutes: 17,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(
      `Macroeconomics I: ${revised} theory lessons gained independent practice.`,
    );
  return revised;
}
