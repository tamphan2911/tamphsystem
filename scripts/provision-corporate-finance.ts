import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { corporateFinanceFoundations } from "../packages/db/prisma/learning-content/corporate-finance/foundations";
import { corporateFinanceFoundationsReview } from "../packages/db/prisma/learning-content/corporate-finance/foundations-review";
import { corporateFinanceId as id } from "../packages/db/prisma/learning-content/corporate-finance/textbook";

export function buildCorporateFinanceFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = corporateFinanceFoundations;
  const kind = "SECTION_REVIEW";
  const title = assessmentTitle(kind, unit);
  const { seconds, blueprint, questions } = corporateFinanceFoundationsReview();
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
          ...assessmentContent([unit], kind),
          id: `${unit.id}-review`,
          order: lessons.length + 1,
          type: "EXERCISE_QUIZ",
          assessmentKind: kind,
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

export async function provisionCorporateFinanceDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "INTERMEDIATE",
      isPublished: false,
      title: "Corporate Finance",
      titleVi: "Tài chính doanh nghiệp",
      description:
        "Estimate cash available to investors, evaluate projects, and explain how risk and funding affect a firm's decisions. The course follows Ross and colleagues' Fundamentals of Corporate Finance with original VND cases and accessible supporting readings. Principles of Accounting or equivalent knowledge is recommended.",
      descriptionVi:
        "Ước tính dòng tiền dành cho nhà đầu tư, thẩm định dự án và giải thích rủi ro, nguồn vốn ảnh hưởng thế nào đến quyết định của doanh nghiệp. Khóa học theo giáo trình của Ross và cộng sự, có tình huống riêng bằng đồng Việt Nam và tài liệu đọc mở. Nên học Nguyên lý kế toán hoặc có kiến thức tương đương.",
      modules: { create: buildCorporateFinanceFoundations() },
    },
  });
  return true;
}
