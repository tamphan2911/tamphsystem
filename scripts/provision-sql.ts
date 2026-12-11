import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import { sqlAggregateReview } from "../packages/db/prisma/learning-content/sql/aggregate-review";
import { sqlAggregateUnit } from "../packages/db/prisma/learning-content/sql/aggregate-unit";
import { sqlImportReview } from "../packages/db/prisma/learning-content/sql/import-review";
import { sqlImportUnit } from "../packages/db/prisma/learning-content/sql/import-unit";
import { sqlJoinReview } from "../packages/db/prisma/learning-content/sql/join-review";
import { sqlJoinUnit } from "../packages/db/prisma/learning-content/sql/join-unit";
import { sqlPeriodReview } from "../packages/db/prisma/learning-content/sql/period-review";
import { sqlPeriodUnit } from "../packages/db/prisma/learning-content/sql/period-unit";
import { sqlQueryFoundations } from "../packages/db/prisma/learning-content/sql/query-foundations";
import { sqlQueryReview } from "../packages/db/prisma/learning-content/sql/query-review";
import { sqlViewReview } from "../packages/db/prisma/learning-content/sql/view-review";
import { sqlViewUnit } from "../packages/db/prisma/learning-content/sql/view-unit";
import { sqlWindowReview } from "../packages/db/prisma/learning-content/sql/window-review";
import { sqlWindowUnit } from "../packages/db/prisma/learning-content/sql/window-unit";

export function buildSqlFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildSqlSection(sqlQueryFoundations, sqlQueryReview(), 1);
}

function buildSqlSection(
  unit:
    | typeof sqlQueryFoundations
    | typeof sqlImportUnit
    | typeof sqlJoinUnit
    | typeof sqlAggregateUnit
    | typeof sqlPeriodUnit
    | typeof sqlWindowUnit
    | typeof sqlViewUnit,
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
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id],
    sqlImportUnit,
    sqlImportReview,
  );
}

export async function provisionSqlJoinUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id, sqlImportUnit.id],
    sqlJoinUnit,
    sqlJoinReview,
  );
}

export async function provisionSqlAggregateUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id, sqlImportUnit.id, sqlJoinUnit.id],
    sqlAggregateUnit,
    sqlAggregateReview,
  );
}

export async function provisionSqlPeriodUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
    ],
    sqlPeriodUnit,
    sqlPeriodReview,
  );
}

export async function provisionSqlWindowUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
      sqlPeriodUnit.id,
    ],
    sqlWindowUnit,
    sqlWindowReview,
  );
}

export async function provisionSqlViewUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
      sqlPeriodUnit.id,
      sqlWindowUnit.id,
    ],
    sqlViewUnit,
    sqlViewReview,
  );
}

async function appendSqlUnit(
  tx: Prisma.TransactionClient,
  previous: readonly string[],
  unit: Parameters<typeof buildSqlSection>[0],
  review: () => ReturnType<typeof sqlQueryReview>,
) {
  const marker = `${unit.id}-v1`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return false;
  const course = await tx.course.findUnique({
    where: { id: sqlCourse.id },
    select: {
      isPublished: true,
      modules: { orderBy: { order: "asc" }, select: { id: true, order: true } },
    },
  });
  if (
    !course ||
    course.isPublished ||
    course.modules.length !== previous.length ||
    course.modules.some(
      ({ id, order }, i) => id !== previous[i] || order !== i + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id: sqlCourse.id },
    data: {
      modules: { create: buildSqlSection(unit, review(), previous.length + 1) },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
