import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import { Prisma } from "@prisma/client";
import { assessmentContent } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  expandReading,
  readingDepthVersion,
} from "../packages/db/prisma/learning-content/reading-depth";
import { rFinanceDepth } from "../packages/db/prisma/learning-content/reading-practice/depth-r";
import {
  lessonVariationHeading,
  structuredReading,
} from "../packages/db/prisma/learning-content/structured-readings";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import { rFoundationsReview } from "../packages/db/prisma/learning-content/uel/r-foundations-section";
import { structuredReadingVersion } from "./provision-structured-readings";

const courseId = "financial-software-r";
const revision = "r-finance-section-v2:";
const foundationsId = "financial-software-r-r-basics";

// Fingerprints from the first pilot, before the content switched to one case.
const previousPilot: Record<string, string> = {
  "r-basics-brief":
    "344823a2c2813bea8bf50688fab3cf1d767990d6eed17399bc6c4ff95fa01983",
  "objects-concept":
    "c9329916bd9708786476a57bbd3f5a4c2f1c9c4109aaee6b300f9bf8101e6d9a",
  "uel-finance-r-r-basics-reading":
    "6c407e129c0e6e4deb45928dfcedb5d0836cd528cc53c6143c00ead48b5ff4e6",
  "import-concept":
    "118c24558ef2866d3611252f139deba8220ee750082900aaa6cd6d642ea3d792",
  "probability-concept":
    "11303c1c6347a426b101d3eea9d520bb24e4b3e6d1c508c16f32c1ef66a7dbf1",
  "r-basics-r-trace":
    "9921b3fd14bd7e9f37009c9fd51b09ad7d88e839c28e1094060ee650dc67df40",
  "first-plots-concept":
    "d0271823974f30fd56ad75f8d484dfed8a0f295c224b391af076f5c70d71ebb8",
};

function fingerprint(
  content: string | null,
  contentVi: string | null,
  check: object | null,
) {
  const sorted = check
    ? Object.fromEntries(
        Object.entries(check).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
      )
    : null;
  return createHash("sha256")
    .update(JSON.stringify([content, contentVi, sorted]))
    .digest("hex");
}

export async function provisionRFinanceSections(tx: Prisma.TransactionClient) {
  const [rows, markers] = await Promise.all([
    tx.session.findMany({
      where: {
        module: { courseId },
        OR: [{ moduleId: foundationsId }, { id: { endsWith: "-brief" } }],
      },
      select: {
        id: true,
        type: true,
        content: true,
        contentVi: true,
        completionCheck: true,
        completionTests: true,
        initialCode: true,
        expectedOutput: true,
      },
    }),
    tx.learnProvisioning.findMany({
      where: { key: { startsWith: revision } },
      select: { key: true },
    }),
  ]);
  if (!rows.length) return;
  const target = buildUelCourse(courseId, financeRModules).modules;
  const previous = buildUelCourse(courseId, financeRModules, {
    legacy: true,
  }).modules;
  const saved = new Map(rows.map((row) => [row.id, row]));
  const processed = new Set(markers.map(({ key }) => key));
  const foundations = target[0]!;
  await tx.session.updateMany({
    where: {
      id: `${foundationsId}-section-review-v1`,
      assessmentKind: "SECTION_REVIEW",
      ...assessmentContent([foundations], "SECTION_REVIEW"),
    },
    data: { content: rFoundationsReview[0], contentVi: rFoundationsReview[1] },
  });

  for (const [index, module] of target.entries()) {
    const originalSessions = previous[index]!.sessions;
    for (const [order, session] of module.sessions.entries()) {
      if (index !== 0 && order !== 0) continue;
      if (session.type === "LESSON_EXPLORATION") continue;
      const { key, ...next } = session;
      const id = `${module.id}-${key}`;
      const row = saved.get(id);
      if (!row || processed.has(revision + id)) continue;
      const original = originalSessions.find((item) => item.key === key);
      if (!original) throw new Error(`Missing R Finance source session: ${id}`);
      const installed =
        row.type === next.type &&
        row.content === next.content &&
        row.contentVi === next.contentVi &&
        ("completionTests" in next
          ? row.initialCode === next.initialCode &&
            isDeepStrictEqual(row.completionTests, next.completionTests)
          : !row.completionCheck && !row.completionTests);
      if (!installed) {
        const priorCheck =
          "completionCheck" in original
            ? (original.completionCheck ?? null)
            : null;
        const allowed = new Set([
          fingerprint(original.content, original.contentVi, priorCheck),
        ]);
        if (index === 0 && previousPilot[key]) allowed.add(previousPilot[key]);
        const depth = rFinanceDepth[id];
        if (depth && original.type === "LESSON_TEXT") {
          const source = {
            id,
            ...original,
            module: {
              id: module.id,
              order: index + 1,
              course: { id: courseId, title: "R for Finance" },
            },
          };
          const structured = structuredReading(source, id);
          const heading = lessonVariationHeading(source);
          for (const [en, vi] of [
            [original.content, original.contentVi],
            ...(structured ? [structured] : []),
          ] as const) {
            allowed.add(fingerprint(en, vi, priorCheck));
            allowed.add(
              fingerprint(
                expandReading(en, depth, 0, "notes", heading),
                expandReading(vi, depth, 1, "notes", heading),
                priorCheck,
              ),
            );
          }
        }
        if (
          row.type !== original.type ||
          row.completionTests !== null ||
          !allowed.has(
            fingerprint(
              row.content,
              row.contentVi,
              row.completionCheck as object | null,
            ),
          ) ||
          row.initialCode !==
            ("initialCode" in original ? original.initialCode : null) ||
          row.expectedOutput !==
            ("expectedOutput" in original
              ? (original.expectedOutput ?? null)
              : null)
        ) {
          console.warn(`Kept edited R Finance session: ${id}`);
          continue;
        }
        const updated = await tx.session.updateMany({
          where: {
            id,
            type: row.type,
            content: row.content,
            contentVi: row.contentVi,
            initialCode: row.initialCode,
            expectedOutput: row.expectedOutput,
            completionCheck: {
              equals:
                row.completionCheck === null
                  ? Prisma.AnyNull
                  : row.completionCheck,
            },
            completionTests: { equals: Prisma.AnyNull },
          },
          data: {
            ...next,
            completionCheck: Prisma.DbNull,
            expectedOutput: null,
          },
        });
        if (!updated.count) continue;
      }
      await tx.learnProvisioning.createMany({
        data: [revision, structuredReadingVersion, readingDepthVersion].map(
          (prefix) => ({ key: prefix + id }),
        ),
        skipDuplicates: true,
      });
    }
  }
}
