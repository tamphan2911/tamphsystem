import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { marketConsumerDepth } from "../packages/db/prisma/learning-content/microeconomics/market-consumer-depth";
import { productionCostDepth } from "../packages/db/prisma/learning-content/microeconomics/production-cost-depth";
import { expandChapterReading } from "../packages/db/prisma/learning-content/microeconomics/textbook-visual-model";

const prefix = "microeconomics-";
export const microChapterDepth = {
  ...marketConsumerDepth,
  ...productionCostDepth,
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
