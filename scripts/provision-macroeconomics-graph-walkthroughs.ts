import { Prisma } from "@prisma/client";
import {
  macroGraphWalkthrough,
  type MacroGraphKey,
} from "../packages/db/prisma/learning-content/macroeconomics/graph-walkthroughs";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

const courseId = "macroeconomics-1";
const stock = {
  "ad-as": [
    "overview",
    "4059483747ac68df389a62c183ed6265253a84a6cbf73ce95e09dd7b255e96bc",
  ],
  "supply-shock": [
    "overview",
    "3157879b2ed024ff05a9a52603cbfb1948722b7dbd4eb9461c87dc81b380f53f",
  ],
  deflator: [
    "measurement",
    "05402251d1c0fa43a5820c2266d7378f3b0502d34855664c94cbaf7e49ebca00",
  ],
  "keynesian-cross": [
    "expenditure",
    "32fa31d728f7582653beab7389c1cc20a7c9c16d3d8164579492844b3c07cd32",
  ],
  "fiscal-cross": [
    "fiscal",
    "698e67d383a14bb98a43366c133a867be84c0a1faa96dd0f98014ec29aafc812",
  ],
  "money-market": [
    "money",
    "3e2fce6ea036403b0a6f0a8971c47177e2451d06390e785f192c99716d7d11ef",
  ],
  "is-lm": [
    "islm",
    "9aff27bea8a30157ca0ad3336290fdb3685912d2fc19bc08def65dbca203bf40",
  ],
  phillips: [
    "inflation",
    "01f9f8fa518f025986ea93d21baef8b31d31607731298bd54b24cb0a9d193f72",
  ],
  forex: [
    "open",
    "28c7d795fb07c01cf6d02d4fb8f4ed546ac26d1decb2c5e44cfbd33e5e2575a5",
  ],
} satisfies Record<MacroGraphKey, readonly [string, string]>;

export async function provisionMacroeconomicsGraphWalkthroughs(
  tx: Prisma.TransactionClient,
) {
  const scope = { module: { courseId }, type: "LESSON_INTERACTIVE" } as const;
  const byId = new Map(
    Object.entries(stock).map(([key, [chapter, fingerprint]]) => [
      `${courseId}-${chapter}-lab-${key}`,
      { key: key as MacroGraphKey, fingerprint },
    ]),
  );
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
    const target = byId.get(row.id);
    if (
      !target ||
      lessonContentFingerprint({ ...row, completionCheck }) !==
        target.fingerprint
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
        content: macroGraphWalkthrough(target.key, 0),
        contentVi: macroGraphWalkthrough(target.key, 1),
        estimatedMinutes: 19,
      },
    });
    revised += result.count;
  }
  if (revised)
    console.info(`Macroeconomics I: ${revised} graph walkthroughs revised.`);
  return revised;
}
