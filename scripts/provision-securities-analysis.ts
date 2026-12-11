import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { securitiesClaimsReview } from "../packages/db/prisma/learning-content/securities-analysis/claims-review";
import { securitiesClaims } from "../packages/db/prisma/learning-content/securities-analysis/claims";
import { securitiesAnalysisId as id } from "../packages/db/prisma/learning-content/securities-analysis/textbook";

export function buildSecuritiesClaims(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = securitiesClaims;
  const kind = "SECTION_REVIEW";
  const title = assessmentTitle(kind, unit);
  const { seconds, blueprint, questions } = securitiesClaimsReview();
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
          id: unit.id + "-review",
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

export async function provisionSecuritiesAnalysisDraft(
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
      title: "Securities Analysis",
      titleVi: "Phân tích chứng khoán",
      description:
        "Read an issuer's disclosures and value individual stocks and bonds. Explain the evidence behind your estimate, test how it changes under different assumptions, and write a security research memo. Follows Pinto's Equity Asset Valuation and uses Fixed Income Analysis for bonds. Basic accounting and time value of money are recommended.",
      descriptionVi:
        "Đọc thông tin do doanh nghiệp công bố và định giá từng cổ phiếu, trái phiếu. Giải thích căn cứ của mức giá ước tính, kiểm tra kết quả khi thay đổi giả định và viết báo cáo phân tích một chứng khoán. Khóa học theo giáo trình Equity Asset Valuation của Pinto và dùng thêm Fixed Income Analysis cho phần trái phiếu. Nên biết kế toán cơ bản và giá trị thời gian của tiền.",
      modules: { create: buildSecuritiesClaims() },
    },
  });
  return true;
}
