import type { Prisma } from "@prisma/client";
import { industryAndEnforcement } from "../packages/db/prisma/learning-content/crowdfunding/intermediation-and-enforcement";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { crowdFeedbackSections } from "./provision-crowdfunding-feedback";
import { provisionCrowdfundingLessonTopics } from "./provision-crowdfunding-lesson-topics";

export function provisionCrowdfundingIndustry(tx: Prisma.TransactionClient) {
  return provisionCrowdfundingLessonTopics(
    tx,
    industryAndEnforcement.map((topic) => {
      const key = topic.moduleId.slice(crowdCourseId.length + 1) as
        "platforms-and-matching" | "governance-and-controls";
      const [explanation, explanationVi] =
        crowdFeedbackSections[key][topic.original.key]!;
      return {
        ...topic,
        original: {
          ...topic.original,
          completionCheck: {
            ...topic.original.completionCheck!,
            explanation,
            explanationVi,
          },
        },
      };
    }),
  );
}
