import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import {
  microTheory,
  withMicroTheory,
} from "../packages/db/prisma/learning-content/microeconomics/theory-first";

const courseId = "microeconomics";
type Topic = keyof typeof microTheory;

// Stock bodies after the concept-workshop, graph and language revisions.
const stock: Record<Topic, string> = {
  "foundations-scarcity":
    "c6aa5a3ed0627c90e736c0d4ceb8524cdfbfad8bfe41283a485a39937dcce616",
  "markets-market-boundary":
    "17b1bdef0a9e94d9d16ea2b84a2de50193eca53930791e6d177d96e5a46720ea",
  "markets-price-elasticity":
    "dbc24e4a484885f80d1b81bd4f2a8ba498ae02bd76bbc8862c4fb420247d59e7",
  "consumer-concept-workshop":
    "b1c0bd41c9b4fba0d01de8d8381db57d354f4e21c6c1f5ffca40d69e5c9d7196",
  "production-technology":
    "53ee2fc7528586e071157b307278d062a9b9f6a496f9eca0c2d6d4bccebc8927",
  "costs-economic-cost":
    "cf6ec67d09c728ebee6e3fd77327531f63f95416d59a41f952ed69ece9d6ee4d",
  "competition-concept-workshop":
    "bbc77ba83dd2abd5dd60166d11077eda8d4fb31d35437a050eafb79dfcbbfdb6",
  "monopoly-optimal-price":
    "8ac8386df13f2abcf504678e6d4fb47b725b40f033ced43c49ce2fb175ad35b8",
  "imperfect-concept-workshop":
    "981bfd88b28beed98dd42345911cb39b515106b63a4baaecf92ca09676410581",
  "factors-derived-labor":
    "ea175c77445c9df9112b252c6835c80bee47f8ed3309973e340e8b2f20e3cb94",
  "review-source-guide":
    "a09240df2a295b154cecf4ffe2b0cce521fbf5602865218c9009c31bf17d66ac",
  "review-external-cost":
    "eaa3355d3575e9b21fa2467ad60029d8f249f4e832e619d3244627187328d8e4",
};

export async function provisionMicroeconomicsTheory(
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
    const content = withMicroTheory(microTheory[topic], row.content, 0);
    const contentVi = withMicroTheory(microTheory[topic], row.contentVi, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const result = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: { content, contentVi },
    });
    count += result.count;
  }
  if (count)
    console.info(`Microeconomics theory: ${count} stock lessons expanded.`);
  return count;
}
