import type { Prisma } from "@prisma/client";
import { businessDraft } from "../packages/db/prisma/learning-content/business-analysis";
import { changeFeedback } from "../packages/db/prisma/learning-content/business-analysis/change-feedback";
import { elicitationFeedback } from "../packages/db/prisma/learning-content/business-analysis/elicitation-feedback";
import { enterpriseFeedback } from "../packages/db/prisma/learning-content/business-analysis/enterprise-feedback";
import { feasibilityFeedback } from "../packages/db/prisma/learning-content/business-analysis/feasibility-feedback";
import { baCourseId } from "../packages/db/prisma/learning-content/business-analysis/model";
import { planningFeedback } from "../packages/db/prisma/learning-content/business-analysis/planning-feedback";
import { professionFeedback } from "../packages/db/prisma/learning-content/business-analysis/profession-feedback";
import { prototypingFeedback } from "../packages/db/prisma/learning-content/business-analysis/prototyping-feedback";
import { validationFeedback } from "../packages/db/prisma/learning-content/business-analysis/validation-feedback";

export const businessFeedbackSections = {
  profession: professionFeedback,
  enterprise: enterpriseFeedback,
  feasibility: feasibilityFeedback,
  planning: planningFeedback,
  "change-control": changeFeedback,
  elicitation: elicitationFeedback,
  prototyping: prototypingFeedback,
  validation: validationFeedback,
} as const;

export async function provisionBusinessAnalysisFeedback(
  tx: Prisma.TransactionClient,
): Promise<number> {
  const rows = Object.entries(businessFeedbackSections).flatMap(
    ([section, feedback]) => {
      const module = businessDraft.find(({ key }) => key === section);
      if (!module)
        throw new Error(`Missing Business Analysis section: ${section}`);
      const moduleId = `${baCourseId}-${section}`;
      return module.lessons.flatMap((lesson) => {
        if (!("completionCheck" in lesson) || !lesson.completionCheck)
          return [];
        const pair = feedback[lesson.key];
        if (!pair)
          throw new Error(`Missing Business Analysis feedback: ${lesson.key}`);
        const [explanation, explanationVi] = pair;
        return [
          {
            id: `${moduleId}-${lesson.key}`,
            moduleId,
            type: lesson.type,
            content: lesson.content,
            contentVi: lesson.contentVi,
            original: lesson.completionCheck,
            replacement: {
              ...lesson.completionCheck,
              explanation,
              explanationVi,
            },
          },
        ];
      });
    },
  );

  // Exact stock predicates protect custom questions, explanations, and lesson scenarios.
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET "completionCheck" = feedback.replacement
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS feedback(
        id text, "moduleId" text, type text, content text, "contentVi" text, original jsonb, replacement jsonb
      ), "Module" AS m, "Course" AS c
     WHERE s.id = feedback.id AND s."moduleId" = m.id AND m.id = feedback."moduleId"
       AND m."courseId" = c.id AND c.id = ${baCourseId} AND c."isPublished"
       AND s.type::text = feedback.type AND s."assessmentKind" IS NULL
       AND s.content = feedback.content AND s."contentVi" = feedback."contentVi"
       AND s."completionCheck" = feedback.original
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${`${baCourseId}-release-v1`})
  `;
}
