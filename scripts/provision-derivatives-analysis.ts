import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { derivativeMechanicsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics-review";
import { derivativeMechanics } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics";
import { derivativesAnalysisId } from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";

export function buildDerivativeMechanics(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...module } = derivativeMechanics;
  const kind = "SECTION_REVIEW" as const;
  const title = assessmentTitle(kind, module);
  const { seconds, blueprint, questions } = derivativeMechanicsReview();
  return {
    ...module,
    order: 1,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, index) => ({
          ...lesson,
          id: `${module.id}-${key}`,
          order: index + 1,
        })),
        {
          ...title,
          ...assessmentContent([module], kind),
          id: `${module.id}-review`,
          order: lessons.length + 1,
          type: "EXERCISE_QUIZ",
          assessmentKind: kind,
          learnExercise: { create: { seconds, blueprint } },
          learnBank: {
            create: {
              ...title,
              questions: {
                createMany: {
                  data: questions.map(({ definition, definitionVi, ...q }) => ({
                    ...q,
                    definition: definition as Prisma.InputJsonValue,
                    ...(definitionVi && {
                      definitionVi: definitionVi as Prisma.InputJsonValue,
                    }),
                  })),
                },
              },
            },
          },
        },
      ],
    },
  };
}

export async function provisionDerivativesAnalysisDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  const id = derivativesAnalysisId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      isPublished: false,
      level: "ADVANCED",
      title: "Derivatives Analysis",
      titleVi: "Phân tích công cụ phái sinh",
      description:
        "Read derivative contracts, price simple claims under no-arbitrage assumptions, and test a hedge against both losses and cash deadlines. The course follows John Hull's eleventh Global Edition. Financial Investment, basic probability and time value of money are recommended. No trading account or programming is required.",
      descriptionVi:
        "Đọc điều khoản phái sinh, định giá hợp đồng cơ bản với giả định không có cơ hội kinh doanh chênh lệch giá, rồi kiểm tra phòng hộ cả về lỗ lẫn hạn cần tiền. Khóa học theo ấn bản quốc tế thứ 11 của giáo trình John Hull. Nên học Đầu tư tài chính, xác suất cơ bản và giá trị thời gian của tiền. Không cần tài khoản giao dịch hay lập trình.",
      modules: { create: buildDerivativeMechanics() },
    },
  });
  return true;
}
