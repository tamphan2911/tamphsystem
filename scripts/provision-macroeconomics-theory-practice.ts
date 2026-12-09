import { Prisma } from "@prisma/client";
import {
  expandMacroTheory,
  type MacroTheoryKey,
} from "../packages/db/prisma/learning-content/macroeconomics/theory-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock = {
  "expenditure-multiplier": [
    "360b91f76ba08ad1f24d1de494785078c1cfee3ab4afac97fe8316132c1f89d4",
    "a992e7c4e542d96c91e55552d7b2ace16cc8b6b6fa5eb8623827b959cdd7dd85",
  ],
  "expenditure-thrift": [
    "ed4242e5ec6fbc4dcb040e393feddcc4021dd60ef27aadd92dea75ea67cf56e9",
    "e96b0848cec1dca2bb5da51b03ba9e4945e6a3e4dc94752e3966001e15d77cab",
  ],
  "fiscal-leakages": [
    "d814a9d0227b96bad8144c3a337c3d2db2e90de9ce88b986f5355a36dd10c498",
    "2f4129d1abe6a13f5f777d3a9e3466f81750637935dec4a23f147c18dda07d6f",
  ],
  "fiscal-target": [
    "dbecac49e7091ee854d56147091a2d5082a11790bba9dc9f3eb4cc7147f80b76",
    "9d01f87b47afe9badd4c83416ce493f902d262b97231f293916515df48d121c7",
  ],
  "inflation-redistribution": [
    "aeae13e81fdb88f6faa6351de5ef59157dfb8bbad48a0f4890651c613372dfb2",
    "1cc92e3bf1a4a5bffe364838e80cef549fb2c0de4552539f9e794db0e7c8ea8e",
  ],
  "inflation-unemployment-types": [
    "9e7f3ade2db8e80f58d22f3dcd9872ab03acb8b09d68ae9227390dead89a03c0",
    "8938703aef27d340b42135122a2c3ddb47dc56f1d488c1c45938a46a5f376988",
  ],
  "islm-crowding": [
    "d9558b454670f902597ac45ace0c64babb25d0d850f4a4cd64e20103f6a4e2bf",
    "e9b428038d3e99080c42a48a9005a05a95669b88ec68ad40d717f6df23bf5b53",
  ],
  "money-multiplier": [
    "49c0d28c0d5c3a55411aa03965c56735daea7d356d2f8f118a02dc0226309305",
    "c4be881c8108353e9b475b87bc2b60deebf8359a380f876299263d44d1fbd676",
  ],
  "open-regimes": [
    "208ea5e9804cb75611463752db93a29d9c2edde56fc3027334974e15b3b270a6",
    "52078cafa6fc66dc760f25e2cffc8501ef0cb8bc10444658a8aaf3d8912ccc06",
  ],
  "overview-potential": [
    "1baa51bf8d955428c17b3ca79692b4f35ad4b66cbdd45d4c9de5754d6d00a1c2",
    "70493f98f4623edd51892ff7ee8a278314f99861a3b8e4d64539d30752da5116",
  ],
} satisfies Record<MacroTheoryKey, readonly [string, string]>;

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
      !stock[key].includes(
        lessonContentFingerprint({ ...row, completionCheck }),
      )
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
