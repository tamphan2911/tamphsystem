import type { Prisma } from "@prisma/client";
import { miningApplications } from "../packages/db/prisma/learning-content/textbook-path/mining-applications";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { miningWebSourcePractice } from "../packages/db/prisma/learning-content/uel/data-mining-web-evidence";

const web = miningApplications.find(
  ({ moduleId }) => moduleId === "data-mining-web",
)!;
const section = lessonRows(web).texts.find(
  ({ key }) => key === "textbook-web-source-representations-v1",
)!;
export const miningWebLessonId = web.moduleId + "-" + section.key;

export async function provisionDataMiningWebPractice(
  tx: Prisma.TransactionClient,
) {
  const { count } = await tx.session.updateMany({
    where: {
      id: miningWebLessonId,
      type: "LESSON_TEXT",
      module: { courseId: "data-mining" },
      resourceUrl: null,
      content: section.content,
      contentVi: section.contentVi,
    },
    data: {
      content: section.content + "\n\n" + miningWebSourcePractice(0),
      contentVi: section.contentVi + "\n\n" + miningWebSourcePractice(1),
    },
  });
  return count;
}
