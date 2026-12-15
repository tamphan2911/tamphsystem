import type { Prisma } from "@prisma/client";
import { statisticsCategoricalCases } from "../packages/db/prisma/learning-content/statistics/audit-categorical";
import { statisticsFoundationCases } from "../packages/db/prisma/learning-content/statistics/audit-foundations";
import { statisticsInferenceCases } from "../packages/db/prisma/learning-content/statistics/audit-inference";
import { renderStatisticsCheck } from "../packages/db/prisma/learning-content/statistics/audit-model";
import { statisticsModelCases } from "../packages/db/prisma/learning-content/statistics/audit-models";
import { statisticsProbabilityCases } from "../packages/db/prisma/learning-content/statistics/audit-probability";
import { statisticsCurriculum } from "../packages/db/prisma/learning-content/statistics/curriculum";
import { statisticsMidtermScope, statisticsScope } from "../packages/db/prisma/learning-content/statistics/exams";
import { statisticsCourseId as id } from "../packages/db/prisma/learning-content/statistics/model";
import { applyQualityAddition } from "./provision-learn-quality-pass";

type Unit = (typeof statisticsScope)[number];
const chapters = new Map(statisticsCurriculum.map(([chapter]) => [chapter.key, chapter.title]));

function preparation(units: readonly Unit[], lang: 0 | 1) {
  const title = lang ? "## Luyện tập trước khi làm bài" : "## Practice before starting";
  const label = lang ? "bài luyện không tính điểm, có lời giải" : "ungraded chapter practice with solutions";
  return [title, units.map((unit) => `- ${chapters.get(unit)![lang]}: [${label}](/courses/${id}/sessions/${id}-${unit}-textbook-chapter-practice-v1)`).join("\n")].join("\n\n");
}

export function statisticsAuditAdditions() {
  const pair = (render: (lang: 0 | 1) => string) => ({ after: [render(0), render(1)] as const });
  return new Map([
    ...Object.entries({ ...statisticsFoundationCases, ...statisticsProbabilityCases, ...statisticsInferenceCases, ...statisticsCategoricalCases, ...statisticsModelCases }).map(([key, example]) => {
      const [unit, slug] = key.split("/");
      return [`${id}-${unit}-textbook-${slug}-v1`, pair((lang) => renderStatisticsCheck(example, lang))] as const;
    }),
    ...statisticsScope.map((unit) => [`${id}-${unit}-review`, pair((lang) => preparation([unit], lang))] as const),
    [`${id}-midterm`, pair((lang) => preparation(statisticsMidtermScope, lang))] as const,
    [`${id}-final`, pair((lang) => preparation(statisticsScope, lang))] as const,
  ]);
}

export async function provisionStatisticsManualAudit(tx: Prisma.TransactionClient) {
  const key = `learn-content:${id}:manual-review-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return 0;
  const updates = statisticsAuditAdditions();
  const where = { module: { courseId: id } } as const;
  const rows = await tx.session.findMany({
    where: { ...where, id: { in: [...updates.keys()] }, type: { in: ["LESSON_TEXT", "EXERCISE_QUIZ"] } },
    select: { id: true, type: true, content: true, contentVi: true },
  });
  if (rows.length !== updates.size || rows.some(({ content, contentVi }) => !content || !contentVi)) return 0;
  let changed = 0;
  for (const row of rows) {
    const addition = updates.get(row.id)!;
    const content = applyQualityAddition(row.content!, addition, 0);
    const contentVi = applyQualityAddition(row.contentVi!, addition, 1);
    if (row.content === content && row.contentVi === contentVi) continue;
    const result = await tx.session.updateMany({ where: { ...where, ...row }, data: { content, contentVi } });
    if (result.count !== 1) throw new Error("Statistics lesson changed during audit: " + row.id);
    changed++;
  }
  await tx.learnProvisioning.create({ data: { key } });
  return changed;
}
