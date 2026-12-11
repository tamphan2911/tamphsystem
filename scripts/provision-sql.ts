import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import { sqlQueryFoundations } from "../packages/db/prisma/learning-content/sql/query-foundations";
import { sqlQueryReview } from "../packages/db/prisma/learning-content/sql/query-review";

export function buildSqlFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...section } = sqlQueryFoundations;
  const id = section.id + "-review";
  const title = assessmentTitle("SECTION_REVIEW", section);
  const { seconds, blueprint, questions } = sqlQueryReview();
  return {
    ...section,
    order: 1,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, i) => ({
          ...lesson,
          id: `${section.id}-${key}`,
          order: i + 1,
        })),
        {
          id,
          ...title,
          ...assessmentContent([section], "SECTION_REVIEW"),
          order: lessons.length + 1,
          type: "EXERCISE_QUIZ",
          assessmentKind: "SECTION_REVIEW",
          learnExercise: { create: { seconds, blueprint } },
          learnBank: {
            create: {
              ...title,
              questions: {
                createMany: {
                  data: questions.map(
                    ({ definition, definitionVi, ...question }) => ({
                      ...question,
                      definition: definition as Prisma.InputJsonValue,
                      ...(definitionVi && {
                        definitionVi: definitionVi as Prisma.InputJsonValue,
                      }),
                    }),
                  ),
                },
              },
            },
          },
        },
      ],
    },
  };
}

export async function provisionSqlDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (
    !authorId ||
    (await tx.course.findUnique({
      where: { id: sqlCourse.id },
      select: { id: true },
    }))
  )
    return false;
  await tx.course.create({
    data: {
      ...sqlCourse,
      authorId,
      isPublished: false,
      modules: { create: buildSqlFoundations() },
    },
  });
  return true;
}
