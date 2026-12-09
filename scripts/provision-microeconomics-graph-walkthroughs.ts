import { Prisma } from "@prisma/client";
import {
  graphKeys,
  graphWalkthrough,
} from "../packages/db/prisma/learning-content/microeconomics/graph-walkthroughs";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "microeconomics";
const stock = {
  "foundations-lab-frontier":
    "b27037b5e1b8ad127c6694ef0137a9f96b410ff689a8e9b45f65f0635c9b39ff",
  "markets-lab-market":
    "e2448ef6ec519744551f30c1491736a6170c31b2ca83419fa294c07e5efb68fb",
  "consumer-lab-budget":
    "3fa70a1f5d2cade14fe49db1ad242c34727077bc6e16a290a9b48578cf8a0591",
  "competition-lab-firm-cost":
    "7c973a422c71df50ff5c3e045a9216bfaa1e20ebce7b9971bf2e02549f9b1116",
  "monopoly-lab-monopoly":
    "9cc6ec0690ffedbbd2803798fb849d628068cbe946e3ae66e09bef6cc199562a",
  "factors-lab-factor-market":
    "4db4a76e1faddab340a49e59f1508636c2e5deac84af0ef1a72ca420cba944f0",
};

export async function provisionMicroeconomicsGraphWalkthroughs(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId }, type: "LESSON_INTERACTIVE" } as const;
  const byId = new Map(graphKeys.map((key) => [`${courseId}-${key}`, key]));
  const sessions = await tx.session.findMany({
    where: { ...scope, id: { in: [...byId.keys()] } },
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
    const key = byId.get(row.id);
    if (
      !key ||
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
        content: graphWalkthrough(key, 0),
        contentVi: graphWalkthrough(key, 1),
        estimatedMinutes: 19,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Microeconomics: ${revised} graph walkthroughs revised.`);
  return revised;
}
