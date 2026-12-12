import type { Prisma } from "@prisma/client";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import {
  openingClarity,
  rewriteOpeningPractice,
} from "../packages/db/prisma/learning-content/crowdfunding/opening-clarity";

export async function provisionCrowdfundingOpeningClarity(
  tx: Prisma.TransactionClient,
) {
  const module = crowdDraft.find(
    ({ key }) => key === "crowd-financing-models",
  )!;
  const moduleId = `${crowdCourseId}-${module.key}`;
  const rows = openingClarity.map((revision) => {
    const stock = module.lessons.find(({ key }) => key === revision.key);
    if (!stock) throw new Error(`Missing opening lesson: ${revision.key}`);
    return {
      id: `${moduleId}-${stock.key}`,
      type: stock.type,
      content: stock.content,
      contentVi: stock.contentVi,
      next: rewriteOpeningPractice(stock.content, revision, 0),
      nextVi: rewriteOpeningPractice(stock.contentVi, revision, 1),
    };
  });
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET content = r.next, "contentVi" = r."nextVi"
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS r(
        id text, type text, content text, "contentVi" text, next text, "nextVi" text
      ), "Module" AS m, "Course" AS c
     WHERE s.id = r.id AND s."moduleId" = m.id AND m.id = ${moduleId}
       AND m."courseId" = c.id AND c.id = ${crowdCourseId} AND c."isPublished"
       AND s.type::text = r.type AND s."assessmentKind" IS NULL
       AND s.content = r.content AND s."contentVi" = r."contentVi"
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${`${crowdCourseId}-release-v1`})
  `;
}
