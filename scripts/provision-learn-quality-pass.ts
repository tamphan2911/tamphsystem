import type { Prisma } from "@prisma/client";
import { bisFulfillmentOpeningDepth } from "../packages/db/prisma/learning-content/business-information-systems/fulfillment-opening-depth";
import { bisCourseId } from "../packages/db/prisma/learning-content/business-information-systems/model";
import { fintechCanvasOpeningDepth } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/canvas-opening-depth";
import { fintechCourseId } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { financeOrientationDepth, financeOrientationId } from "../packages/db/prisma/learning-content/uel/python-finance-orientation-depth";
import { pythonFinanceCourseId } from "../packages/db/prisma/learning-content/uel/python-finance-readings";
import { visualizationDepth } from "../packages/db/prisma/learning-content/data-visualization/handoff-depth";
import { dataVisualizationId } from "../packages/db/prisma/learning-content/data-visualization/model";
import {
  independentPractice,
  readingSection,
} from "../packages/db/prisma/learning-content/reading-structure";
import {
  introPythonId,
  ledgerRoadmaps,
} from "../packages/db/prisma/learning-content/python-finance-lessons/ledger-roadmaps";
import { researchTextbookLessons } from "../packages/db/prisma/learning-content/research-methods/textbook-lessons";
import { researchMethodsId } from "../packages/db/prisma/learning-content/research-methods/textbook";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import { sqlQueryDepth } from "../packages/db/prisma/learning-content/sql/query-depth";
import {
  marketDepth,
  marketRoadmaps,
} from "../packages/db/prisma/learning-content/vietnam-securities-markets/foundation-depth";
import { vietnamMarketCourseId } from "../packages/db/prisma/learning-content/vietnam-securities-markets/reference";

type Lang = 0 | 1;
type Pair = readonly [string, string];
type Addition = {
  before?: Pair;
  after?: Pair;
  practice?: Parameters<typeof independentPractice>[0];
};

export const qualityPass = {
  [dataVisualizationId]: visualizationDepth,
  [introPythonId]: ledgerRoadmaps,
  [researchMethodsId]: researchTextbookLessons,
  [sqlCourse.id]: sqlQueryDepth,
  [vietnamMarketCourseId]: {
    ...marketDepth,
    ...Object.fromEntries(
      Object.entries(marketRoadmaps).map(([section, roadmap]) => [
        section + "-introduction",
        {
          before: [
            readingSection(
              ["How to study this section", "Học phần này theo trình tự nào?"],
              roadmap[0],
              0,
            ),
            readingSection(
              ["How to study this section", "Học phần này theo trình tự nào?"],
              roadmap[1],
              1,
            ),
          ],
        },
      ]),
    ),
  },
} satisfies Record<string, Record<string, Addition>>;

export function applyQualityAddition(
  current: string,
  update: Addition,
  lang: Lang,
) {
  const before = update.before?.[lang];
  const suffix = [
    update.after?.[lang],
    update.practice && independentPractice(update.practice, lang),
  ]
    .filter(Boolean)
    .join("\n\n");
  return [
    before && !current.includes(before) ? before : undefined,
    current,
    suffix && !current.includes(suffix) ? suffix : undefined,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export async function provisionLearnQualityPass(tx: Prisma.TransactionClient) {
  const changes: Record<string, number> = {};
  const finance = { [financeOrientationId.slice(pythonFinanceCourseId.length + 1)]: { after: [financeOrientationDepth(0), financeOrientationDepth(1)] as const } };
  const fintech = { "canvas-introduction": { after: [fintechCanvasOpeningDepth(0), fintechCanvasOpeningDepth(1)] as const } };
  const bis = { "fulfillment-introduction": { after: [bisFulfillmentOpeningDepth(0), bisFulfillmentOpeningDepth(1)] as const } };
  const passes = Object.entries(qualityPass).map(([courseId, additions]) => [courseId, additions, "quality-foundations-v1"] as const);
  const followUps = [
    [pythonFinanceCourseId, finance, "workflow-orientation-v1"],
    [fintechCourseId, fintech, "canvas-evidence-v1"],
    [bisCourseId, bis, "fulfillment-evidence-v1"],
  ] as const;
  for (const [courseId, additions, release] of [...passes, ...followUps]) {
    const key = "learn-content:" + courseId + ":" + release;
    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + courseId}))`;
    if (await tx.learnProvisioning.findUnique({ where: { key } })) continue;
    const where = { module: { courseId }, assessmentKind: null };
    const targets = Object.entries(additions).map(
      ([suffix, update]) =>
        [
          courseId === introPythonId ? suffix : courseId + "-" + suffix,
          update,
        ] as const,
    );
    const rows = await tx.session.findMany({
      where: { ...where, id: { in: targets.map(([id]) => id) } },
      select: { id: true, content: true, contentVi: true },
    });
    if (
      rows.length !== targets.length ||
      rows.some((row) => !row.content || !row.contentVi)
    ) {
      // A not-yet-provisioned course can be retried on the next run.
      continue;
    }
    const byId = new Map(rows.map((row) => [row.id, row]));
    let changed = 0;
    for (const [id, update] of targets) {
      const row = byId.get(id)!;
      const content = applyQualityAddition(row.content!, update, 0);
      const contentVi = applyQualityAddition(row.contentVi!, update, 1);
      if (content === row.content && contentVi === row.contentVi) continue;
      const result = await tx.session.updateMany({
        where: { ...where, ...row },
        data: { content, contentVi },
      });
      if (result.count !== 1)
        throw new Error("Learn lesson changed during quality update: " + id);
      changed++;
    }
    await tx.learnProvisioning.create({ data: { key } });
    changes[courseId] = changed;
  }
  return changes;
}
