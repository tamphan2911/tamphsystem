import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { encodingsReview } from "../packages/db/prisma/learning-content/data-visualization/encodings-review";
import { encodingsUnit } from "../packages/db/prisma/learning-content/data-visualization/encodings-unit";
import { dataVisualizationId as id } from "../packages/db/prisma/learning-content/data-visualization/model";

export function buildDataVisualizationFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = encodingsUnit;
  const bank = encodingsReview();
  const title = assessmentTitle("SECTION_REVIEW", unit);
  return {
    ...unit,
    order: 1,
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
