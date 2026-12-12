import type { Prisma } from "@prisma/client";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { governanceClarity } from "../packages/db/prisma/learning-content/crowdfunding/governance-clarity";
import { lendingClarity } from "../packages/db/prisma/learning-content/crowdfunding/lending-clarity";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { openingClarity } from "../packages/db/prisma/learning-content/crowdfunding/opening-clarity";
import { outcomesClarity } from "../packages/db/prisma/learning-content/crowdfunding/outcomes-clarity";
import { platformClarity } from "../packages/db/prisma/learning-content/crowdfunding/platform-clarity";
import { rewriteCrowdPractice } from "../packages/db/prisma/learning-content/crowdfunding/practice-revision";

export const crowdPracticeRevisions = {
  "crowd-financing-models": openingClarity,
  "platforms-and-matching": platformClarity,
  "lending-and-investment": lendingClarity,
  "governance-and-controls": governanceClarity,
  "outcomes-and-network-evidence": outcomesClarity,
} as const;

export async function provisionCrowdfundingPracticeClarity(
  tx: Prisma.TransactionClient,
) {
  const rows = Object.entries(crowdPracticeRevisions).flatMap(
    ([section, revisions]) => {
      const module = crowdDraft.find(({ key }) => key === section)!;
      const moduleId = `${crowdCourseId}-${section}`;
      return revisions.map((revision) => {
        const stock = module.lessons.find(({ key }) => key === revision.key);
        if (!stock)
          throw new Error(`Missing ${section} lesson: ${revision.key}`);
        return {
          id: `${moduleId}-${stock.key}`,
          moduleId,
          type: stock.type,
          content: stock.content,
          contentVi: stock.contentVi,
          next: rewriteCrowdPractice(stock.content, revision, 0),
          nextVi: rewriteCrowdPractice(stock.contentVi, revision, 1),
        };
      });
    },
  );
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET content = r.next, "contentVi" = r."nextVi"
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS r(
        id text, "moduleId" text, type text, content text, "contentVi" text, next text, "nextVi" text
      ), "Module" AS m, "Course" AS c
     WHERE s.id = r.id AND s."moduleId" = m.id AND m.id = r."moduleId"
       AND m."courseId" = c.id AND c.id = ${crowdCourseId} AND c."isPublished"
       AND s.type::text = r.type AND s."assessmentKind" IS NULL
       AND s.content = r.content AND s."contentVi" = r."contentVi"
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${`${crowdCourseId}-release-v1`})
  `;
}
