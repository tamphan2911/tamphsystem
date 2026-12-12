import { createHash } from "node:crypto";
import type { Prisma } from "@prisma/client";
import { addMicroFoundationsVisuals } from "../packages/db/prisma/learning-content/microeconomics/foundations-visual-readings";
import { microFoundationsModule } from "./provision-micro-foundations-depth";

const stock: Readonly<Record<string, string>> = {
  "textbook-scope-and-models-v1":
    "ed55a8e71be3c960394436b542197f86214e6d7727a19cef66a58976999669b3",
  systems: "dc30fc1daa1505d25c957c35f45d4459642c05d1d7cc36254901a7e407fcffca",
  scarcity: "1b0d66dbba791b0a74ebe1f1740d8265f468a041d1fbcfbe7aa8dd4093ac7546",
  "textbook-budget-set-v1":
    "073bbe068f98f07ddf8aee16068b7a7e7af3aec5c6c925d12f7f2463fc0a5624",
  margin: "08306e6a88b3be7eabbb3a0dc89e0c86e333c03917fe27d9955d7edd4f125fc1",
  claims: "5806bc3d5eb0fa69b63c92928e61f665d2bb6a47dae40e32893225aa721b0111",
  "textbook-production-frontier-efficiency-v1":
    "cf9dfb0e08bcc2d6912e259bc1a69b7d3e67cef0371165550133f13b9c9e2067",
  ppf: "2861315b1279ba0752550220d327edc0622ff05f1403d817ca83441e0fe3ef53",
};

export async function provisionMicroFoundationsVisuals(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    moduleId: microFoundationsModule,
    type: "LESSON_TEXT",
    assessmentKind: null,
  } as const;
  const saved = await tx.session.findMany({
    where: {
      ...scope,
      id: {
        in: Object.keys(stock).map((key) => `${microFoundationsModule}-${key}`),
      },
    },
    select: {
      id: true,
      content: true,
      contentVi: true,
      estimatedMinutes: true,
    },
  });
  let revised = 0;
  for (const row of saved) {
    const key = row.id.slice(microFoundationsModule.length + 1);
    if (
      !row.content ||
      !row.contentVi ||
      createHash("sha256")
        .update(JSON.stringify([row.content, row.contentVi]))
        .digest("hex") !== stock[key]
    )
      continue;
    const content = addMicroFoundationsVisuals(key, row.content, 0);
    const contentVi = addMicroFoundationsVisuals(key, row.contentVi, 1);
    if (content === row.content || contentVi === row.contentVi) continue;
    const extraMinutes =
      key === "textbook-budget-set-v1"
        ? 7
        : key === "textbook-production-frontier-efficiency-v1"
          ? 5
          : 2;
    const { count } = await tx.session.updateMany({
      where: { ...scope, ...row },
      data: {
        content,
        contentVi,
        estimatedMinutes:
          row.estimatedMinutes === null
            ? null
            : row.estimatedMinutes + extraMinutes,
      },
    });
    revised += count;
  }
  return revised;
}
