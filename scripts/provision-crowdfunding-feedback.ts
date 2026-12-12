import type { Prisma } from "@prisma/client";
import { crowdDraft } from "../packages/db/prisma/learning-content/crowdfunding";
import { fundingFeedback } from "../packages/db/prisma/learning-content/crowdfunding/funding-feedback";
import { governanceFeedback } from "../packages/db/prisma/learning-content/crowdfunding/governance-feedback";
import { lendingFeedback } from "../packages/db/prisma/learning-content/crowdfunding/lending-feedback";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { outcomesFeedback } from "../packages/db/prisma/learning-content/crowdfunding/outcomes-feedback";
import { platformFeedback } from "../packages/db/prisma/learning-content/crowdfunding/platform-feedback";
import { crowdReadingSources } from "../packages/db/prisma/learning-content/crowdfunding/reading-sources";

export const crowdFeedbackSections = {
  "crowd-financing-models": fundingFeedback,
  "platforms-and-matching": platformFeedback,
  "lending-and-investment": lendingFeedback,
  "governance-and-controls": governanceFeedback,
  "outcomes-and-network-evidence": outcomesFeedback,
} as const;

export async function provisionCrowdfundingFeedback(
  tx: Prisma.TransactionClient,
): Promise<number> {
  const rows = crowdDraft.flatMap(({ key, lessons }) => {
    if (!Object.hasOwn(crowdFeedbackSections, key)) return [];
    const moduleId = `${crowdCourseId}-${key}`;
    const section =
      crowdFeedbackSections[key as keyof typeof crowdFeedbackSections];
    return lessons.flatMap((lesson) => {
      const feedback = section[lesson.key];
      if (
        !feedback ||
        !("completionCheck" in lesson) ||
        !lesson.completionCheck
      )
        return [];
      const [explanation, explanationVi] = feedback;
      const source = crowdReadingSources.find(
        (source) =>
          source.moduleId === moduleId && source.lesson.key === lesson.key,
      );
      const stockBody = (lang: 0 | 1) => {
        const body = lang === 1 ? lesson.contentVi : lesson.content;
        return source
          ? body.replace(
              `[${source.previousLabel[lang]}](${source.from})`,
              `[${source.label[lang]}](${source.to})`,
            )
          : body;
      };
      return [
        {
          id: `${moduleId}-${lesson.key}`,
          moduleId,
          type: lesson.type,
          content: stockBody(0),
          contentVi: stockBody(1),
          original: lesson.completionCheck,
          replacement: {
            ...lesson.completionCheck,
            explanation,
            explanationVi,
          },
        },
      ];
    });
  });

  // Only add feedback while the question and both lesson bodies still match the stock copy.
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET "completionCheck" = feedback.replacement
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS feedback(
        id text, "moduleId" text, type text, content text, "contentVi" text, original jsonb, replacement jsonb
      ), "Module" AS m, "Course" AS c
     WHERE s.id = feedback.id
       AND s."moduleId" = m.id AND m.id = feedback."moduleId"
       AND m."courseId" = c.id AND c.id = ${crowdCourseId} AND c."isPublished"
       AND s.type::text = feedback.type AND s."assessmentKind" IS NULL
       AND s.content = feedback.content AND s."contentVi" = feedback."contentVi"
       AND s."completionCheck" = feedback.original
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${`${crowdCourseId}-release-v1`})
  `;
}
