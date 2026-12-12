import type { Prisma } from "@prisma/client";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { fundingFeedback } from "../packages/db/prisma/learning-content/crowdfunding/funding-feedback";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";

export const fundingModuleId = `${crowdCourseId}-crowd-financing-models`;

export async function provisionCrowdfundingFundingFeedback(
  tx: Prisma.TransactionClient,
): Promise<number> {
  const module = crowdDraft.find(
    ({ key }) => `${crowdCourseId}-${key}` === fundingModuleId,
  );
  const rows = (module?.lessons ?? []).flatMap((lesson) => {
    const feedback = fundingFeedback[lesson.key];
    if (!feedback || !("completionCheck" in lesson) || !lesson.completionCheck)
      return [];
    const [explanation, explanationVi] = feedback;
    return [
      {
        id: `${fundingModuleId}-${lesson.key}`,
        type: lesson.type,
        content: lesson.content,
        contentVi: lesson.contentVi,
        original: lesson.completionCheck,
        replacement: { ...lesson.completionCheck, explanation, explanationVi },
      },
    ];
  });

  // Only add feedback while the question and both lesson bodies still match the stock copy.
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET "completionCheck" = feedback.replacement
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS feedback(
        id text, type text, content text, "contentVi" text, original jsonb, replacement jsonb
      ), "Module" AS m, "Course" AS c
     WHERE s.id = feedback.id
       AND s."moduleId" = m.id AND m.id = ${fundingModuleId}
       AND m."courseId" = c.id AND c.id = ${crowdCourseId} AND c."isPublished"
       AND s.type::text = feedback.type AND s."assessmentKind" IS NULL
       AND s.content = feedback.content AND s."contentVi" = feedback."contentVi"
       AND s."completionCheck" = feedback.original
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${`${crowdCourseId}-release-v1`})
  `;
}
