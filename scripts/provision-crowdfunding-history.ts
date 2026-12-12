import type { Prisma } from "@prisma/client";
import { historyAndAccessPlans } from "../packages/db/prisma/learning-content/crowdfunding/history-and-access";
import { provisionCrowdfundingLessonTopics } from "./provision-crowdfunding-lesson-topics";

export function provisionCrowdfundingHistory(tx: Prisma.TransactionClient) {
  return provisionCrowdfundingLessonTopics(tx, historyAndAccessPlans);
}
