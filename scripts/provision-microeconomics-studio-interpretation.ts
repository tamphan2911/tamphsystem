import { Prisma } from "@prisma/client";
import {
  studioInterpretation,
  type MicroStudioId,
} from "../packages/db/prisma/learning-content/microeconomics/studio-interpretation";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "microeconomics";
const stock = {
  "micro-budget-time": [
    "9af928743ec6b9b3086d81f4b7ea036eb378882afe192a670623b65a348d4560",
    "f3d183cfb4bca709fd1af94ccbf65b16d16dc4999a602f042686d72564c76190",
  ],
  "micro-elastic-revenue": [
    "09ede1f88b43df36ffd3d40dad82ec88d725341b5f679624c709d3f5f6c4923c",
    "a13a72f740779e361bda6e2d214fd329f0c4270a2ac28b84ec6e3d15a8184921",
  ],
  "micro-budget-slack": [
    "7967692d295be31cc4ddffd0602a3f2c182d3d4978d88afe54199cf64fd40977",
    "f1c5839b94137d1286ad17f6e73516b51e07a2fbdf26b72c6b3ae5d06a8ce02a",
  ],
  "micro-marginal-product": [
    "599c33e83bb5391e2c9d0efb963a207db03e034d383d034e2ec456f6eab4f68d",
    "98521fe2e10708300120c0ac52ef6bfd0c06ce0ba2798ad89a5252eb8344fdbf",
  ],
  "micro-avoidable-cost": [
    "ece73dfc7d4a54ad449113b0521ce58e5f9105244e5b10e3e10f9fb88d19d435",
    "4d8a14725cc7b7521b561e5d7b008b35204d2dc86ad9f023396ab40802e9c756",
  ],
  "micro-price-taking": [
    "f79229502fcdd052e501812507588abcca1ad0fb6e6b06582ba5085296d1dff7",
    "f7ee88b8525c8cdfbf0bba90b45b7b3cc8b9368ba10cba4e6e7c6be315b8d423",
  ],
  "micro-monopoly-repricing": [
    "af9c25ade7c3cf08570ff0721574d1831ec00f8d35ee13f2061fd2f7a02a4b20",
    "697436681228c8e90b51302bc66e94c2d74d5cf398c2c416837ee533c64c8084",
  ],
  "micro-best-response": [
    "51acba083fc375151bdd5f13654673dc0d7a2d5646954e0e3532422c093b2902",
    "c1a9a72c0eb8b27db142aed9b90cc1ebf6b4aca4cb2a0e8c2639fd5261808988",
  ],
  "micro-labor-mrp": [
    "3d4540f4d3a1b2a9e204d857721395d4a84b169d5888fc7bab1a7cbd9bc4c07b",
    "91f92f8aa018b6060dae19278f153d3bf154a9e9bc95754790f9298dd740721e",
  ],
  "micro-externality": [
    "a27b6a6fcd2f8d4f68cc8c60824ddae6dd71cf6c421f9e3ce59f9ccb1f183493",
    "6247a159b0bfd229f877425541b421e848a212c8d00ef2785b0597b096903f08",
  ],
} satisfies Record<MicroStudioId, readonly [string, string]>;

export async function provisionMicroeconomicsStudioInterpretation(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId } };
  const sessions = await tx.session.findMany({
    where: {
      ...scope,
      type: { in: ["LESSON_INTERACTIVE", "LESSON_WORKSHOP"] },
      id: { contains: "-study-studios-v1-micro-" },
    },
    select: {
      id: true,
      moduleId: true,
      type: true,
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
    const prefix = `${row.moduleId}-study-studios-v1-`;
    if (!row.id.startsWith(prefix)) continue;
    const match = /^(micro-[a-z-]+)-(lab|practice)$/.exec(
      row.id.slice(prefix.length),
    );
    if (!match || !Object.hasOwn(stock, match[1]!)) continue;
    const key = match[1] as MicroStudioId;
    const role = match[2] as "lab" | "practice";
    const lab = role === "lab";
    if (row.type !== (lab ? "LESSON_INTERACTIVE" : "LESSON_WORKSHOP")) continue;
    if (
      lessonContentFingerprint({ ...row, completionCheck }) !==
      stock[key][lab ? 0 : 1]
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
        content: studioInterpretation(key, 0)[role],
        contentVi: studioInterpretation(key, 1)[role],
        estimatedMinutes: lab ? 14 : 18,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(
      `Microeconomics: ${revised} studio and practice lessons revised.`,
    );
  return revised;
}
