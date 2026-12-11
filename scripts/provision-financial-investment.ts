import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { investmentBondCurrencyReview } from "../packages/db/prisma/learning-content/financial-investment/bond-currency-review";
import { investmentBondCurrency } from "../packages/db/prisma/learning-content/financial-investment/bond-currency";
import { investmentDiversificationReview } from "../packages/db/prisma/learning-content/financial-investment/diversification-review";
import { investmentDiversification } from "../packages/db/prisma/learning-content/financial-investment/diversification";
import { investmentFactorReview } from "../packages/db/prisma/learning-content/financial-investment/factor-review";
import { investmentFactors } from "../packages/db/prisma/learning-content/financial-investment/factors";
import { investmentGovernanceReview } from "../packages/db/prisma/learning-content/financial-investment/governance-review";
import { investmentGovernance } from "../packages/db/prisma/learning-content/financial-investment/governance";
import { investmentPerformanceReview } from "../packages/db/prisma/learning-content/financial-investment/performance-review";
import { investmentPerformance } from "../packages/db/prisma/learning-content/financial-investment/performance";
import { investmentPolicyReview } from "../packages/db/prisma/learning-content/financial-investment/policy-review";
import { investmentPolicy } from "../packages/db/prisma/learning-content/financial-investment/policy";
import { investmentRebalancingReview } from "../packages/db/prisma/learning-content/financial-investment/rebalancing-review";
import { investmentRebalancing } from "../packages/db/prisma/learning-content/financial-investment/rebalancing";
import { investmentReturnReview } from "../packages/db/prisma/learning-content/financial-investment/return-review";
import { investmentReturns } from "../packages/db/prisma/learning-content/financial-investment/returns";
import {
  financialInvestmentId,
  investmentBondCurrencyId,
  investmentDiversificationId,
  investmentFactorsId,
  investmentPerformanceId,
  investmentRebalancingId,
  investmentPolicyId,
  investmentReturnsId,
} from "../packages/db/prisma/learning-content/financial-investment/textbook";

export function buildInvestmentPolicy(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentPolicy, investmentPolicyReview(), 1);
}

export function buildInvestmentReturns(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentReturns, investmentReturnReview(), 2);
}

export function buildInvestmentDiversification(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(
    investmentDiversification,
    investmentDiversificationReview(),
    3,
  );
}

export function buildInvestmentFactors(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentFactors, investmentFactorReview(), 4);
}

export function buildInvestmentBondCurrency(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentBondCurrency, investmentBondCurrencyReview(), 5);
}

export function buildInvestmentRebalancing(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentRebalancing, investmentRebalancingReview(), 6);
}

export function buildInvestmentPerformance(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentPerformance, investmentPerformanceReview(), 7);
}

export function buildInvestmentGovernance(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(investmentGovernance, investmentGovernanceReview(), 8);
}

function buildUnit(
  { lessons, ...module }: typeof investmentPolicy,
  { seconds, blueprint, questions }: ReturnType<typeof investmentPolicyReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const kind = "SECTION_REVIEW" as const;
  const title = assessmentTitle(kind, module);
  return {
    ...module,
    order,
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

export function provisionInvestmentReturns(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(tx, [investmentPolicyId], buildInvestmentReturns);
}

export function provisionInvestmentDiversification(
  tx: Prisma.TransactionClient,
) {
  return appendInvestmentUnit(
    tx,
    [investmentPolicyId, investmentReturnsId],
    buildInvestmentDiversification,
  );
}

export function provisionInvestmentFactors(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(
    tx,
    [investmentPolicyId, investmentReturnsId, investmentDiversificationId],
    buildInvestmentFactors,
  );
}

export function provisionInvestmentBondCurrency(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(
    tx,
    [
      investmentPolicyId,
      investmentReturnsId,
      investmentDiversificationId,
      investmentFactorsId,
    ],
    buildInvestmentBondCurrency,
  );
}

export function provisionInvestmentRebalancing(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(
    tx,
    [
      investmentPolicyId,
      investmentReturnsId,
      investmentDiversificationId,
      investmentFactorsId,
      investmentBondCurrencyId,
    ],
    buildInvestmentRebalancing,
  );
}

export function provisionInvestmentPerformance(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(
    tx,
    [
      investmentPolicyId,
      investmentReturnsId,
      investmentDiversificationId,
      investmentFactorsId,
      investmentBondCurrencyId,
      investmentRebalancingId,
    ],
    buildInvestmentPerformance,
  );
}

export function provisionInvestmentGovernance(tx: Prisma.TransactionClient) {
  return appendInvestmentUnit(
    tx,
    [
      investmentPolicyId,
      investmentReturnsId,
      investmentDiversificationId,
      investmentFactorsId,
      investmentBondCurrencyId,
      investmentRebalancingId,
      investmentPerformanceId,
    ],
    buildInvestmentGovernance,
  );
}

async function appendInvestmentUnit(
  tx: Prisma.TransactionClient,
  expected: readonly string[],
  build: () => Prisma.ModuleCreateWithoutCourseInput,
) {
  const id = financialInvestmentId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const draft = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      modules: { orderBy: { order: "asc" }, select: { id: true, order: true } },
    },
  });
  if (
    !draft ||
    draft.isPublished ||
    draft.modules.length !== expected.length ||
    draft.modules.some(
      (module, i) => module.id !== expected[i] || module.order !== i + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: build() } },
  });
  return true;
}
