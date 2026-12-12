import type { Prisma } from "@prisma/client";
import {
  macroTwoCourse,
  macroTwoDraft,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { macroTwoFeedback } from "../packages/db/prisma/learning-content/macroeconomics-2/feedback";
import { macroTwoMemoReadingRevision } from "./provision-macroeconomics-2-memo-practice";

const { id: courseId } = macroTwoCourse;
const releaseKey = `${courseId}-release-v1`;

export async function provisionMacroTwoFeedback(tx: Prisma.TransactionClient) {
  const rows = macroTwoDraft.flatMap(({ key: section, lessons }) =>
    lessons.map(({ key, type, completionCheck, ...lesson }) => {
      const pair = macroTwoFeedback[`${section}-${key}`];
      if (!completionCheck || !pair)
        throw new Error(
          `Missing Macroeconomics II check or feedback: ${section}/${key}`,
        );
      const moduleId = `${courseId}-${section}`;
      const id = `${moduleId}-${key}`;
      return {
        id,
        moduleId,
        type,
        ...macroTwoMemoReadingRevision({ id, ...lesson }),
        original: completionCheck,
        replacement: {
          ...completionCheck,
          explanation: pair[0],
          explanationVi: pair[1],
        },
      };
    }),
  );
  // The question, answers and scenario must still match the published lesson.
  return tx.$executeRaw`
    UPDATE "Session" AS s
       SET "completionCheck" = feedback.replacement
      FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS feedback(
        id text, "moduleId" text, type text, content text, "contentVi" text, original jsonb, replacement jsonb
      ), "Module" AS m, "Course" AS c
     WHERE s.id = feedback.id AND s."moduleId" = m.id AND m.id = feedback."moduleId"
       AND m."courseId" = c.id AND c.id = ${courseId} AND c."isPublished"
       AND s.type::text = feedback.type AND s."assessmentKind" IS NULL
       AND s.content = feedback.content AND s."contentVi" = feedback."contentVi"
       AND s."completionCheck" = feedback.original
       AND EXISTS (SELECT 1 FROM "LearnProvisioning" WHERE key = ${releaseKey})
  `;
}
