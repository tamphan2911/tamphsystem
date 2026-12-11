import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import { sqlImportReview } from "../packages/db/prisma/learning-content/sql/import-review";
import { sqlImportUnit } from "../packages/db/prisma/learning-content/sql/import-unit";
import { sqlQueryFoundations } from "../packages/db/prisma/learning-content/sql/query-foundations";
import { sqlQueryReview } from "../packages/db/prisma/learning-content/sql/query-review";

export function buildSqlFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildSqlSection(sqlQueryFoundations, sqlQueryReview(), 1);
}

function buildSqlSection(
  unit: typeof sqlQueryFoundations | typeof sqlImportUnit,
  bank: ReturnType<typeof sqlQueryReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...section } = unit;
  const id = section.id + "-review";
  const title = assessmentTitle("SECTION_REVIEW", section);
  const { seconds, blueprint, questions } = bank;
  return {
    ...section,
    order,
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

export async function provisionSqlImportUnit(tx: Prisma.TransactionClient) {
  const marker = "sql-types-and-import-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return false;
  const course = await tx.course.findUnique({
    where: { id: sqlCourse.id },
    select: {
      isPublished: true,
      modules: { select: { id: true, order: true } },
    },
  });
  if (
    !course ||
    course.isPublished ||
    course.modules.length !== 1 ||
    course.modules[0]!.id !== sqlQueryFoundations.id ||
    course.modules[0]!.order !== 1
  )
    return false;
  await tx.course.update({
    where: { id: sqlCourse.id },
    data: {
      modules: { create: buildSqlSection(sqlImportUnit, sqlImportReview(), 2) },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
