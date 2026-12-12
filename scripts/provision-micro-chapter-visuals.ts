import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { marketConsumerDepth } from "../packages/db/prisma/learning-content/microeconomics/market-consumer-depth";
import { expandChapterReading } from "../packages/db/prisma/learning-content/microeconomics/textbook-visual-model";

const prefix = "microeconomics-";
export const microChapterDepth = { ...marketConsumerDepth };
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
