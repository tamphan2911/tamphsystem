import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { marketConsumerDepth } from "../packages/db/prisma/learning-content/microeconomics/market-consumer-depth";
import { productionCostDepth } from "../packages/db/prisma/learning-content/microeconomics/production-cost-depth";
import { competitionMonopolyDepth } from "../packages/db/prisma/learning-content/microeconomics/competition-monopoly-depth";
import { imperfectDepth } from "../packages/db/prisma/learning-content/microeconomics/imperfect-depth";
import { factorsReviewDepth } from "../packages/db/prisma/learning-content/microeconomics/factors-review-depth";
import { expandChapterReading } from "../packages/db/prisma/learning-content/microeconomics/textbook-visual-model";

const prefix = "microeconomics-";
export const microChapterDepth = {
  ...marketConsumerDepth,
  ...productionCostDepth,
  ...competitionMonopolyDepth,
  ...imperfectDepth,
  ...factorsReviewDepth,
};
const stock: Readonly<Record<string, string>> = {
  "markets-textbook-market-adjustment-v1":
    "544f6abcd6f161284bb5df5d5aa6189a8b75c241bc432fd378f6c3f934cde27d",
  "markets-textbook-price-rules-and-surplus-v1":
    "fa13dc3e993040d9fc8309cb6be9a9e57b37741563aa87eb1115f8700da230f8",
  "markets-textbook-elasticity-and-slope-v1":
    "e505adec4abb2d098af6faa556bed66fbbcfb8043a95df56e358ce9825e88f88",
  "consumer-textbook-marginal-utility-v1":
    "79ea6cfeacafb9ed652a4bc33720a3333ebb96932f4fa0389e8c1fa427582071",
  "consumer-textbook-consumer-income-price-v1":
    "d1e1e325f41b301886c38291d954caee164e790d2b055f2bdfe6ba12d8e10a19",
  "consumer-textbook-consumer-indifference-v1":
    "d1ead30f90966a615668babbdf13d2900101efe7b55c51f4c79e7551dbf20ca7",
  "production-textbook-product-measures-v1":
    "20540dce40f80b95e515417fa3c8ad2b5ee5dfc794ae465f798e8c9a8c9853ee",
  "production-textbook-short-and-long-run-v1":
    "9bc7866df9b550c4eb5f698a99b7da8d18771197d030f2e260d4054c74e468cf",
  "costs-textbook-avoidable-vs-sunk-v1":
    "7e5a61f5e35dd923caca453294dfea1661001682fc8d750b43cc860e2815f5d5",
  "costs-textbook-cost-curves-and-scale-v1":
    "418da53ca69e3807cc2bd8d120b6f55a00b8b47801b3f23a29aef1eba56a8ae0",
  "competition-textbook-competition-output-and-shutdown-v1":
    "86984b7c617a1abded67a2a6a4073e55d1632d1b4b92fe3c82671c67ada14041",
  "competition-textbook-entry-and-exit-v1":
    "ba1b81b43bb6a486e5816ae622415bd729e101924536ee1e031991e003611a35",
  "monopoly-textbook-barriers-and-monopoly-welfare-v1":
    "47e8cfd63f5a5321d20395d551719b6fc6eba16a5fc44256994ff9b5878cae1f",
  "monopoly-textbook-price-and-marginal-revenue-v1":
    "296aba37ed65758670b09ab5f9592f6533e7e4ae0714521ede2e9f661bbbe875",
  "imperfect-textbook-differentiation-and-entry-v1":
    "a37afb06b85183f73004ceecafa7ffa94057a7dd51faf7b3330c46632b9853f3",
  "imperfect-textbook-best-responses-v1":
    "7cc8f726ac7696cbaa9fb28f23ea24850d29fca1e19a88ca86312b4045348c34",
  "factors-textbook-marginal-revenue-product-v1":
    "3bd0c5e40fecb3ffea88eaba40cf848762e28cd5336431d6bf47ea9fcdf21e8b",
  "factors-textbook-factor-supply-and-rent-v1":
    "d1ef54e479d842a342cc767dfacc1a0fbfaec6bf3a46bb79b2b855f550fb283d",
  "review-textbook-private-and-social-cost-v1":
    "ca83921338487f5019a05cfc0a284843252e8f131ccc9ebe6e72bbb7eebf623f",
  "review-textbook-externality-policy-instruments-v1":
    "49df7d653e2303bde9116a066f2b0e37a651b18482a080aac3b1efa97a87a85f",
};

export async function provisionMicroChapterVisuals(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    module: { courseId: "microeconomics" },
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const rows = await tx.session.findMany({
    where: {
      ...scope,
      id: { in: Object.keys(stock).map((key) => prefix + key) },
    },
    select: {
      id: true,
      moduleId: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
    },
  });
  let revised = 0;
  for (const row of rows) {
    const key = row.id.slice(prefix.length);
    const plan = microChapterDepth[key];
    if (
      !plan ||
      row.moduleId !== prefix + key.split("-textbook-")[0] ||
      !row.content ||
      !row.contentVi ||
      createHash("sha256")
        .update(JSON.stringify([row.content, row.contentVi]))
        .digest("hex") !== stock[key]
    )
      continue;
    const content = expandChapterReading(row.content, plan, 0);
    const contentVi = expandChapterReading(row.contentVi, plan, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content,
        contentVi,
        estimatedMinutes:
          row.estimatedMinutes === null ? null : row.estimatedMinutes + 6,
      },
    });
    revised += result.count;
  }
  return revised;
}
