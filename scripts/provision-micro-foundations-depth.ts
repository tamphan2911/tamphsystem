import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import {
  deepenMicroFoundationsPractice,
  deepenMicroFoundationsReading,
  microFoundationsDepth,
  microFoundationsIntro,
  microFoundationsIntroTitle,
} from "../packages/db/prisma/learning-content/microeconomics/foundations-depth";
import {
  addMicroReadingPractice,
  microShortReadingPractice,
} from "../packages/db/prisma/learning-content/microeconomics/short-reading-practice";
import { lessonContentFingerprint } from "./lesson-content-fingerprint";

export const microFoundationsModule = "microeconomics-foundations";
const stock: Readonly<Record<string, string>> = {
  "campus-introduction-v1":
    "ca4337fac2b717febd3eefbc0a3969bdae8e4d032c8b514669acbb5341b6d7c1",
  "textbook-scope-and-models-v1":
    "f6e40ad3fc15b3831e8f073f5c83d8a39d590612e2cc98cb8c41909524abbac1",
  "textbook-budget-set-v1":
    "6feb312b909e541229527a632854d0544dd73f3dc32b090c5f2e44d4de3a0f5a",
  "textbook-production-frontier-efficiency-v1":
    "23ce1749a9af277010dc6cdf8d5efa3a940ec47b81ddfb7379bb581a2528b6c3",
  scarcity: "cb33b0a29ec7b43b89abed9b4ec82e7aee7c5b03cf9d636d0e9d3d9668445f95",
  margin: "2def1438a110f6732d33946dd07c88c1306bd9bf7a5a996713e9a98227bc4aef",
  ppf: "52466177da6d19b4f3f3b33ca9a4c3d862d9f856d5129b4a234bb374c8e5e229",
  claims: "5e00de5dfde7b25a73ccf22ec7a07d0d77686f2000c20c7dab3342147834337d",
  systems: "05b83de09d0fc1f76066dbea1d5e87c834108af58b8bf1fa51476f5a2cdb0f05",
  "textbook-chapter-practice-v1":
    "fa420f9c9f730cbd8a30e0754d2510fcb50b21f36c7150be7fb6d48d42cbf0eb",
};
const intro = "campus-introduction-v1";
const review = "textbook-chapter-practice-v1";
// Earlier stock lesson bodies may carry different quiz feedback. Preserve it.
const knownBodies: Readonly<Record<string, readonly string[]>> = {
  scarcity: [
    "958dc8150925ba642171b496f116f19e8f0f55fc9d543a72c061b1572e0de92d",
  ],
  margin: [
    "3f0c0820f0091706da124da624efed1f19a917bb8c0ad8dffce7b98985ea5ea0",
    "048bd73b30c9f7dc021eaf4d1431fe3a3ad3ce58cf873af9df4729317ed4ab64",
  ],
  ppf: [
    "956aaa803425aad0ba1cd131d268943e1e4dd45a697a9f449af6967a550c72e4",
    "808bb433947d8cf9fe5cf602390022a0c92527df70ed3e6a8d5e901c81d30265",
  ],
  claims: ["aa89a094cb94fc89689a73b8715486204aa92087fa8a1a30019ebbc6c532e21d"],
  systems: ["e38e0d9eac1a0fe0f79778a69d20d56bb25d48718d270541f3d5e043993b996c"],
};
const original = Object.keys(stock).filter((key) => key !== review);
export const microFoundationsReadingOrder = [
  intro,
  "textbook-scope-and-models-v1",
  "systems",
  "scarcity",
  "textbook-budget-set-v1",
  "margin",
  "claims",
  "textbook-production-frontier-efficiency-v1",
  "ppf",
] as const;

export async function provisionMicroFoundationsDepth(
  tx: Prisma.TransactionClient,
) {
  const scope = {
    moduleId: microFoundationsModule,
    module: { course: { id: "microeconomics", isPublished: true } },
  } as const;
  const rows = await tx.session.findMany({
    where: scope,
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: {
      id: true,
      order: true,
      type: true,
      title: true,
      titleVi: true,
      content: true,
      contentVi: true,
      completionCheck: true,
      estimatedMinutes: true,
    },
  });
  const keyOf = (id: string) => id.slice(microFoundationsModule.length + 1);
  const eligible = (row: (typeof rows)[number], key: string) =>
    row.type ===
      (key === intro
        ? "LESSON_INTRODUCTION"
        : key === review
          ? "LESSON_EXPLORATION"
          : "LESSON_TEXT") &&
    (lessonContentFingerprint(row) === stock[key] ||
      knownBodies[key]?.includes(
        createHash("sha256")
          .update(JSON.stringify([row.content, row.contentVi]))
          .digest("hex"),
      ));
  const reorder =
    rows.length > original.length &&
    rows[original.length]!.order > original.length &&
    original.every(
      (key, i) =>
        rows[i]?.id === `${microFoundationsModule}-${key}` &&
        rows[i]?.order === i + 1,
    );
  const orderByKey = new Map<string, number>(
    microFoundationsReadingOrder.map((key, i) => [key, i + 1]),
  );
  let revised = 0;
  for (const { completionCheck, ...row } of rows) {
    const key = keyOf(row.id);
    if (
      !stock[key] ||
      !row.content ||
      !row.contentVi ||
      !eligible({ ...row, completionCheck }, key)
    )
      continue;
    const plan = microFoundationsDepth[key];
    const deepen = (body: string, lang: 0 | 1) => {
      const priorPractice = microShortReadingPractice[`foundations-${key}`];
      return deepenMicroFoundationsReading(
        priorPractice
          ? addMicroReadingPractice(body, priorPractice, lang)
          : body,
        plan!,
        lang,
      );
    };
    const next =
      key === intro
        ? microFoundationsIntro
        : key === review
          ? [
              deepenMicroFoundationsPractice(row.content, 0),
              deepenMicroFoundationsPractice(row.contentVi, 1),
            ]
          : plan
            ? [deepen(row.content, 0), deepen(row.contentVi, 1)]
            : [];
    const [content, contentVi] = next;
    if (
      !content ||
      !contentVi ||
      content === row.content ||
      contentVi === row.contentVi
    )
      continue;
    const { count } = await tx.session.updateMany({
      where: {
        ...scope,
        ...row,
        assessmentKind: null,
        completionCheck: {
          equals: completionCheck === null ? Prisma.AnyNull : completionCheck,
        },
      },
      data: {
        content,
        contentVi,
        estimatedMinutes:
          plan?.minutes ?? (key === review ? 25 : row.estimatedMinutes),
        ...(key === intro
          ? {
              title: microFoundationsIntroTitle[0],
              titleVi: microFoundationsIntroTitle[1],
            }
          : {}),
      },
    });
    revised += count;
  }
  // Keep instructor ordering whenever the opening sequence is not the stock sequence.
  if (reorder) {
    for (const row of rows.slice(0, original.length)) {
      const order = orderByKey.get(keyOf(row.id));
      if (order === undefined || order === row.order) continue;
      await tx.session.updateMany({
        where: { ...scope, id: row.id, order: row.order },
        data: { order },
      });
    }
  }
  return revised;
}
