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
  readingHeadings,
  readingLimitsHeading,
} from "../packages/db/prisma/learning-content/reading-structure";
import {
  lessonVariationHeading,
  structuredReading,
} from "../packages/db/prisma/learning-content/structured-readings";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { financeRModules } from "../packages/db/prisma/learning-content/uel/finance-r";
import {
  appliedRByKey,
  appliedRSections,
} from "../packages/db/prisma/learning-content/uel/r-applied";
import {
  appliedReview,
  appliedSupplement,
} from "../packages/db/prisma/learning-content/uel/r-applied/model";
import { rFoundationsReview } from "../packages/db/prisma/learning-content/uel/r-foundations-section";
import {
  rReturnsModuleId,
  rReturnsReview,
} from "../packages/db/prisma/learning-content/uel/r-returns-section";
import { rSectionIntroduction } from "../packages/db/prisma/learning-content/uel/r-section-introductions";
import {
  rSeriesModuleId,
  rSeriesReview,
  rSeriesSupplement,
} from "../packages/db/prisma/learning-content/uel/r-series-section";
import {
  rVisualizationModuleId,
  rVisualizationReview,
} from "../packages/db/prisma/learning-content/uel/r-visualization-section";
import type { Text } from "../packages/db/prisma/learning-content/uel/types";
import { renameReadingSectionHeadings } from "./provision-reading-headings";
import { insertReadingFigure } from "./provision-reading-figures";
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
    if (
      appliedRByKey.has(module.material.key) ||
      [rReturnsModuleId, rVisualizationModuleId, rSeriesModuleId].includes(
        module.id,
      )
    )
      continue;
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

export async function provisionRReturnsSection(tx: Prisma.TransactionClient) {
  return provisionRiverbankSection(tx, {
    moduleId: rReturnsModuleId,
    briefKey: "r-structures-brief",
    version: "r-returns-riverbank-v1:",
    review: rReturnsReview,
    label: "R returns",
  });
}

export async function provisionRVisualizationSection(
  tx: Prisma.TransactionClient,
) {
  return provisionRiverbankSection(tx, {
    moduleId: rVisualizationModuleId,
    briefKey: "r-charts-brief",
    version: "r-visualization-riverbank-v1:",
    review: rVisualizationReview,
    label: "R visualization",
    stockFigure: ["hist-concept", "finance-r-histogram"],
    legacyHeadings: true,
  });
}

export async function provisionRSeriesSection(tx: Prisma.TransactionClient) {
  return provisionRiverbankSection(tx, {
    moduleId: rSeriesModuleId,
    briefKey: "r-series-brief",
    version: "r-series-riverbank-v1:",
    review: rSeriesReview,
    label: "R time-series regression",
    stockFigure: ["time-index-concept", "finance-r-missing-period"],
    legacyHeadings: true,
    supplement: rSeriesSupplement,
  });
}

export async function provisionRAppliedSections(tx: Prisma.TransactionClient) {
  for (const section of appliedRSections) {
    await provisionRiverbankSection(tx, {
      moduleId: `${courseId}-${section.key}`,
      briefKey: `${section.key}-brief`,
      version: `r-applied-${section.key}-v1:`,
      review: appliedReview(section),
      label: section.key,
      legacyHeadings: true,
      supplement: (key, lang) => appliedSupplement(section, key, lang),
    });
  }
}

async function provisionRiverbankSection(
  tx: Prisma.TransactionClient,
  {
    moduleId,
    briefKey,
    version,
    review,
    label,
    stockFigure,
    legacyHeadings,
    supplement,
  }: {
    moduleId: string;
    briefKey: string;
    version: string;
    review: Text;
    label: string;
    stockFigure?: readonly [sessionKey: string, figureKey: string];
    legacyHeadings?: boolean;
    supplement?: (key: string, lang: 0 | 1) => string;
  },
) {
  const [rows, markers] = await Promise.all([
    tx.session.findMany({ where: { moduleId } }),
    tx.learnProvisioning.findMany({
      where: { key: { startsWith: version } },
      select: { key: true },
    }),
  ]);
  if (!rows.length) return;
  const processed = new Set(markers.map(({ key }) => key));
  const saved = new Map(rows.map((row) => [row.id, row]));
  const { outline, modules } = buildUelCourse(courseId, financeRModules, {
    legacy: true,
  });
  const index = modules.findIndex(({ id }) => id === moduleId);
  const before = modules[index]!;
  const { modules: revised } = buildUelCourse(courseId, financeRModules);
  const after = revised[index]!;
  const previousIntro = rSectionIntroduction(outline, before.material, index);
  const updatedKeys: { key: string }[] = [];
  let kept = 0;
  let supplemented = 0;
  const mark = (id: string) =>
    updatedKeys.push(
      ...[version, structuredReadingVersion, readingDepthVersion].map(
        (prefix) => ({ key: prefix + id }),
      ),
    );

  for (const { key, ...next } of after.sessions) {
    if (next.type === "LESSON_EXPLORATION") continue;
    const id = `${moduleId}-${key}`;
    const row = saved.get(id);
    if (!row || processed.has(version + id)) continue;
    const original = before.sessions.find((session) => session.key === key);
    if (!original) throw new Error(`Missing the source version of ${id}.`);

    const installed =
      row.type === next.type &&
      row.content === next.content &&
      row.contentVi === next.contentVi;
    if (!installed) {
      const previous =
        row.type === "LESSON_INTRODUCTION" && key === briefKey
          ? previousIntro
          : original;
      const priorCheck =
        "completionCheck" in previous
          ? (previous.completionCheck ?? null)
          : null;
      const allowed = new Set([
        fingerprint(previous.content, previous.contentVi, priorCheck),
      ]);
      if (previous.type === "LESSON_TEXT") {
        const source = {
          ...previous,
          id,
          module: {
            id: moduleId,
            order: index + 1,
            course: { id: courseId, title: "R for Finance" },
          },
        };
        const sources = [source];
        if (stockFigure?.[0] === key) {
          // Older releases inserted their stock figure before structuring the prose.
          sources.push({
            ...source,
            content: insertReadingFigure(source.content, stockFigure[1])!,
            contentVi: insertReadingFigure(source.contentVi, stockFigure[1])!,
          });
        }
        const depth = rFinanceDepth[id];
        const heading = lessonVariationHeading(source);
        const stockReadings = sources.flatMap((item) => {
          const structured = structuredReading(item, id);
          return [
            [item.content, item.contentVi] as const,
            ...(structured ? [structured] : []),
          ];
        });
        for (const [en, vi] of stockReadings) {
          const versions = [[en, vi]];
          if (depth)
            versions.push([
              expandReading(en, depth, 0, "notes", heading),
              expandReading(vi, depth, 1, "notes", heading),
            ]);
          for (const [content, contentVi] of versions) {
            const reading = {
              ...source,
              content: content!,
              contentVi: contentVi!,
            };
            allowed.add(
              fingerprint(reading.content, reading.contentVi, priorCheck),
            );
            allowed.add(
              fingerprint(
                renameReadingSectionHeadings(reading, 0),
                renameReadingSectionHeadings(reading, 1),
                priorCheck,
              ),
            );
            if (legacyHeadings) {
              for (const pair of [
                heading,
                readingLimitsHeading,
                readingHeadings.variation,
              ]) {
                allowed.add(
                  fingerprint(
                    content!.replace(
                      `\n## ${pair[0]}\n`,
                      "\n## What changes?\n",
                    ),
                    contentVi!.replace(
                      `\n## ${pair[1]}\n`,
                      "\n## Điều gì thay đổi?\n",
                    ),
                    priorCheck,
                  ),
                );
              }
            }
          }
        }
      }
      if (
        row.type !== previous.type ||
        row.completionTests !== null ||
        row.initialCode !==
          ("initialCode" in previous ? previous.initialCode : null) ||
        row.expectedOutput !==
          ("expectedOutput" in previous
            ? (previous.expectedOutput ?? null)
            : null) ||
        row.codingLanguage !==
          ("codingLanguage" in previous
            ? (previous.codingLanguage ?? null)
            : null) ||
        !allowed.has(
          fingerprint(
            row.content,
            row.contentVi,
            row.completionCheck as object | null,
          ),
        )
      ) {
        if (supplement && row.content?.trim() && row.contentVi?.trim()) {
          // Append the new worked example without touching the saved text or checks.
          const result = await tx.session.updateMany({
            where: {
              id,
              type: row.type,
              content: row.content,
              contentVi: row.contentVi,
            },
            data: {
              content: `${row.content}\n\n${supplement(key, 0)}`,
              contentVi: `${row.contentVi}\n\n${supplement(key, 1)}`,
            },
          });
          if (result.count) {
            mark(id);
            supplemented++;
          }
          continue;
        }
        console.warn(`${label}: kept edited session ${id}`);
        kept++;
        continue;
      }
      const result = await tx.session.updateMany({
        where: {
          id,
          type: row.type,
          title: row.title,
          titleVi: row.titleVi,
          estimatedMinutes: row.estimatedMinutes,
          content: row.content,
          contentVi: row.contentVi,
          codingLanguage: row.codingLanguage,
          initialCode: row.initialCode,
          expectedOutput: row.expectedOutput,
          completionCheck: { equals: row.completionCheck ?? Prisma.AnyNull },
          completionTests: { equals: Prisma.AnyNull },
        },
        data: {
          ...next,
          title: row.title === previous.title ? next.title : row.title,
          titleVi:
            row.titleVi === previous.titleVi ? next.titleVi : row.titleVi,
          estimatedMinutes:
            row.estimatedMinutes === previous.estimatedMinutes ||
            (previous.type === "LESSON_TEXT" &&
              row.estimatedMinutes ===
                Math.max(10, (previous.estimatedMinutes ?? 8) + 2))
              ? next.estimatedMinutes
              : row.estimatedMinutes,
          completionCheck:
            "completionCheck" in next && next.completionCheck
              ? next.completionCheck
              : Prisma.DbNull,
          expectedOutput: null,
        },
      });
      if (!result.count) continue;
    }
    mark(id);
  }
  if (updatedKeys.length)
    await tx.learnProvisioning.createMany({
      data: updatedKeys,
      skipDuplicates: true,
    });

  // Keep the published assessment and frozen attempts. Only replace stock instructions.
  await tx.session.updateMany({
    where: {
      id: `${moduleId}-section-review-v1`,
      assessmentKind: "SECTION_REVIEW",
      ...assessmentContent([before], "SECTION_REVIEW"),
    },
    data: { content: review[0], contentVi: review[1] },
  });
  const revisedCount = updatedKeys.length / 3 - supplemented;
  if (supplemented)
    console.info(
      `${label}: added standalone examples to ${supplemented} edited sessions without replacing saved content.`,
    );
  if (revisedCount || kept)
    console.info(
      `${label}: ${revisedCount} prepared; ${kept} instructor sessions kept intact.`,
    );
}
