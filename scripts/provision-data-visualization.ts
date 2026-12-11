import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { encodingsReview } from "../packages/db/prisma/learning-content/data-visualization/encodings-review";
import { comparisonsReview } from "../packages/db/prisma/learning-content/data-visualization/comparisons-review";
import { comparisonsUnit } from "../packages/db/prisma/learning-content/data-visualization/comparisons-unit";
import { distributionsReview } from "../packages/db/prisma/learning-content/data-visualization/distributions-review";
import { distributionsUnit } from "../packages/db/prisma/learning-content/data-visualization/distributions-unit";
import { encodingsUnit } from "../packages/db/prisma/learning-content/data-visualization/encodings-unit";
import { dataVisualizationId as id } from "../packages/db/prisma/learning-content/data-visualization/model";
import { relationshipsReview } from "../packages/db/prisma/learning-content/data-visualization/relationships-review";
import { relationshipsUnit } from "../packages/db/prisma/learning-content/data-visualization/relationships-unit";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/data-visualization/time-series-review";
import { timeSeriesUnit } from "../packages/db/prisma/learning-content/data-visualization/time-series-unit";

export function buildDataVisualizationFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(encodingsUnit, encodingsReview(), 1);
}

function buildUnit(
  source: typeof encodingsUnit,
  bank: ReturnType<typeof encodingsReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = source;
  const title = assessmentTitle("SECTION_REVIEW", unit);
  return {
    ...unit,
    order,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, index) => ({
          ...lesson,
          id: `${unit.id}-${key}`,
          order: index + 1,
        })),
        {
          ...title,
          ...assessmentContent([unit], "SECTION_REVIEW"),
          id: `${unit.id}-review`,
          order: lessons.length + 1,
          type: "EXERCISE_QUIZ",
          assessmentKind: "SECTION_REVIEW",
          learnExercise: {
            create: { seconds: bank.seconds, blueprint: bank.blueprint },
          },
          learnBank: {
            create: {
              ...title,
              questions: {
                createMany: {
                  data: bank.questions.map(
                    ({ definition, definitionVi, ...q }) => ({
                      ...q,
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

export async function provisionDataVisualizationDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const used = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "INTERMEDIATE",
      title: "Data Visualization",
      titleVi: "Trực quan hóa dữ liệu",
      description:
        "Learn to choose and verify charts for comparisons, distributions, uncertainty and change over time. Follow Claus O. Wilke's Fundamentals of Data Visualization with bilingual readings, original datasets and Jupyter workshops. Basic Python and tabular-data experience are helpful.",
      descriptionVi:
        "Học cách chọn và kiểm tra biểu đồ để so sánh, xem phân bố, trình bày độ bất định và theo dõi thay đổi theo thời gian. Khóa học theo sách Fundamentals of Data Visualization của Claus O. Wilke, có bài đọc song ngữ, dữ liệu tự xây dựng và bài thực hành Jupyter. Nên biết Python cơ bản và cách đọc dữ liệu dạng bảng.",
      learnIcon: used ? null : id,
      isPublished: false,
      modules: { create: buildDataVisualizationFoundations() },
    },
  });
  return true;
}

export async function provisionDataVisualizationComparisons(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(tx, [encodingsUnit.id], comparisonsUnit, comparisonsReview);
}

export async function provisionDataVisualizationDistributions(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [encodingsUnit.id, comparisonsUnit.id],
    distributionsUnit,
    distributionsReview,
  );
}

export async function provisionDataVisualizationRelationships(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [encodingsUnit.id, comparisonsUnit.id, distributionsUnit.id],
    relationshipsUnit,
    relationshipsReview,
  );
}

export async function provisionDataVisualizationTimeSeries(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [
      encodingsUnit.id,
      comparisonsUnit.id,
      distributionsUnit.id,
      relationshipsUnit.id,
    ],
    timeSeriesUnit,
    timeSeriesReview,
  );
}

async function appendUnit(
  tx: Prisma.TransactionClient,
  previous: readonly string[],
  source: typeof encodingsUnit,
  bank: typeof encodingsReview,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const course = await tx.course.findUnique({
    where: { id },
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
    where: { id },
    data: {
      modules: { create: buildUnit(source, bank(), previous.length + 1) },
    },
  });
  return true;
}
