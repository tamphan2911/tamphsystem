import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  macroWorkshopFoundations,
  withMacroWorkshopFoundation,
} from "../packages/db/prisma/learning-content/macroeconomics/workshop-foundations";

const courseId = "macroeconomics-1";
type Topic = keyof typeof macroWorkshopFoundations;

// Bilingual body fingerprints after the transfer and theory-practice rollouts.
const stock: Record<Topic, string> = {
  "overview-diagnose-quarter":
    "4984d5fdd5762c0758d85b0b179e9ac07c1e13278e6bec08d28139ce2edd5e4c",
  "measurement-basket-audit":
    "35cf5745394ae4e822932a75b6df1b1a92e82099c0a3bb1f37aaebed80c4a516",
  "expenditure-inventory-forecast":
    "06e183f0c878aacf7fab485187597b7013d8076d76861c82c6457d00b35e3f9a",
  "fiscal-budget-brief":
    "0435f14d14b77fb892ee33651ad61ce7dd21f05ba1473b68d16926c18c135a78",
  "money-bank-ledger":
    "9f8ebf580680ce039eaf5159af685ce813e4a22a9389fd718c8ab6673e860f8f",
  "money-guided-calculation-a":
    "6e4f43d8db77875045fec89164b017063cfafe97075b57ae2a72c6c2a55ac014",
  "islm-policy-coordination":
    "efd10d9ef916089b1235884cdecf816b7a4a49cc32f08e996f17abbe7123e825",
  "inflation-inflation-case":
    "a6bfb22b30f7674ab50acbf116160ca2d080c79a1dcf26aa10f1aee5f1ac85ee",
  "inflation-guided-calculation-a":
    "85b14081c017d7e496dec59ad0c1a856baa1371d64b3e7b7bad9a3d1bca1b3bb",
  "open-contract-exposure":
    "bd9b18e5b281c9318ef55adf84eb6eea024d75d107855710f3611e4ac249a937",
  "measurement-accounts":
    "48b9669eb20fafb7c21371312db21c7263145c6a4fcde97ea2b7c9b9b8c3a409",
  "open-balance-of-payments":
    "d0614e7035bdd2e2c78c54fd491dac61e21ceb472fe7c82791ef109957a3a858",
};

export async function provisionMacroeconomicsFoundations(
  tx: Prisma.TransactionClient,
) {
  const prefix = courseId + "-";
  const scope = { module: { courseId } } as const;
  const saved = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((topic) => prefix + topic) },
    },
    select: { id: true, type: true, content: true, contentVi: true },
  });
  let count = 0;
  for (const row of saved) {
    const topic = row.id.slice(prefix.length) as Topic;
    if (!row.content || !row.contentVi) continue;
    const fingerprint = createHash("sha256")
      .update(JSON.stringify([row.content, row.contentVi]))
      .digest("hex");
    if (fingerprint !== stock[topic]) continue;
    const theory = macroWorkshopFoundations[topic];
    const content = withMacroWorkshopFoundation(theory, row.content, 0);
    const contentVi = withMacroWorkshopFoundation(theory, row.contentVi, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: { content, contentVi },
    });
    count += result.count;
  }
  if (count)
    console.info(
      `Macroeconomics I foundations: ${count} stock lessons expanded.`,
    );
  return count;
}
