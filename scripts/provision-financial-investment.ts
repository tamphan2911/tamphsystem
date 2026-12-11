import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { investmentPolicyReview } from "../packages/db/prisma/learning-content/financial-investment/policy-review";
import { investmentPolicy } from "../packages/db/prisma/learning-content/financial-investment/policy";
import { financialInvestmentId } from "../packages/db/prisma/learning-content/financial-investment/textbook";

export function buildInvestmentPolicy(): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...module } = investmentPolicy;
  const kind = "SECTION_REVIEW" as const;
  const title = assessmentTitle(kind, module);
  const { seconds, blueprint, questions } = investmentPolicyReview();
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

export async function provisionFinancialInvestmentDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  const id = financialInvestmentId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      isPublished: false,
      level: "ADVANCED",
      title: "Financial Investment",
      titleVi: "Đầu tư tài chính",
      description:
        "Set investment policy, build a portfolio under risk and cash constraints, and explain what drives its results. The course follows the eleventh edition of Bodie, Kane, and Marcus's Investments. Securities Analysis and basic statistics are recommended. No brokerage account or programming is required.",
      descriptionVi:
        "Lập chính sách đầu tư, xây dựng danh mục phù hợp với giới hạn rủi ro và nhu cầu chi tiền, rồi giải thích điều gì tạo ra kết quả. Khóa học theo giáo trình Investments của Bodie, Kane và Marcus, ấn bản thứ 11. Nên học Phân tích chứng khoán và nắm thống kê cơ bản. Không cần tài khoản giao dịch hay lập trình.",
      modules: { create: buildInvestmentPolicy() },
    },
  });
  return true;
}
