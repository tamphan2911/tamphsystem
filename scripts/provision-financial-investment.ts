import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { investmentBondCurrencyReview } from "../packages/db/prisma/learning-content/financial-investment/bond-currency-review";
import { investmentBondCurrency } from "../packages/db/prisma/learning-content/financial-investment/bond-currency";
import { investmentCapstone } from "../packages/db/prisma/learning-content/financial-investment/capstone";
import { investmentDiversificationReview } from "../packages/db/prisma/learning-content/financial-investment/diversification-review";
import { investmentDiversification } from "../packages/db/prisma/learning-content/financial-investment/diversification";
import {
  investmentExam,
  investmentExamId,
  investmentFinalScope,
  investmentMidtermScope,
} from "../packages/db/prisma/learning-content/financial-investment/exams";
import { investmentFactorReview } from "../packages/db/prisma/learning-content/financial-investment/factor-review";
import { investmentFactors } from "../packages/db/prisma/learning-content/financial-investment/factors";
import { investmentGovernanceReview } from "../packages/db/prisma/learning-content/financial-investment/governance-review";
import {
  investmentGovernance,
  investmentLiquidityReadingUpdate,
} from "../packages/db/prisma/learning-content/financial-investment/governance";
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

const units = [
  investmentPolicy,
  investmentReturns,
  investmentDiversification,
  investmentFactors,
  investmentBondCurrency,
  investmentRebalancing,
  investmentPerformance,
  investmentGovernance,
];
const completionKey = `learn-content:${financialInvestmentId}:assessed-draft-v1`;
const releaseKey = `learn-content:${financialInvestmentId}:published-v1`;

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
  bank: ReturnType<typeof investmentPolicyReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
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
        buildAssessment(
          `${module.id}-review`,
          "SECTION_REVIEW",
          [module],
          bank,
          lessons.length + 1,
        ),
      ],
    },
  };
}

function buildAssessment(
  id: string,
  kind: LearnAssessmentKind,
  scope: readonly { title: string; titleVi: string | null }[],
  { seconds, blueprint, questions }: ReturnType<typeof investmentExam>,
  order: number,
  percent?: number,
): Prisma.SessionCreateWithoutModuleInput {
  const title = assessmentTitle(kind, scope[0]!);
  return {
    ...title,
    ...assessmentContent(scope, kind, percent),
    id,
    order,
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
        "Set investment policy, build a portfolio under risk and cash constraints, and explain what drives its results. The primary textbook is Total Portfolio Management by Redouane Elkamhi and Jacky S. H. Lee. Securities Analysis and basic statistics are recommended. No brokerage account or programming is required.",
      descriptionVi:
        "Lập chính sách đầu tư, xây dựng danh mục phù hợp với giới hạn rủi ro và nhu cầu chi tiền, rồi giải thích điều gì tạo ra kết quả. Giáo trình chính là Total Portfolio Management của Redouane Elkamhi và Jacky S. H. Lee. Nên học Phân tích chứng khoán và nắm thống kê cơ bản. Không cần tài khoản giao dịch hay lập trình.",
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

async function assessedSequence(
  tx: Prisma.TransactionClient,
  includeExams: boolean,
) {
  const sequence = await courseSequence(tx, financialInvestmentId);
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    sequence.map(({ id }) => id).join() !== investmentFinalScope.join() ||
    placement.midtermScope.join() !== investmentMidtermScope.join()
  )
    return null;
  const order = await tx.module.findMany({
    where: { courseId: financialInvestmentId },
    orderBy: { order: "asc" },
    select: { order: true },
  });
  if (order.some((row, i) => row.order !== i + 1)) return null;
  for (const [i, unit] of units.entries()) {
    const stored = sequence[i]!.sessions;
    const expected: Pick<
      (typeof stored)[number],
      "id" | "type" | "assessmentKind"
    >[] = [
      ...unit.lessons.map(({ key, type }) => ({
        id: `${unit.id}-${key}`,
        type,
        assessmentKind: null,
      })),
      {
        id: `${unit.id}-review`,
        type: "EXERCISE_QUIZ",
        assessmentKind: "SECTION_REVIEW",
      },
    ];
    if (includeExams && unit.id === placement.midtermModuleId)
      expected.push({
        id: investmentExamId("MIDTERM"),
        type: "EXERCISE_QUIZ",
        assessmentKind: "MIDTERM",
      });
    if (includeExams && unit.id === placement.finalModuleId)
      expected.push(
        {
          id: investmentExamId("FINAL"),
          type: "EXERCISE_QUIZ",
          assessmentKind: "FINAL",
        },
        { id: investmentCapstone.id, type: "PROJECT", assessmentKind: null },
      );
    if (
      stored.length !== expected.length ||
      stored.some(
        (s, n) =>
          s.id !== expected[n]!.id ||
          s.type !== expected[n]!.type ||
          s.assessmentKind !== expected[n]!.assessmentKind ||
          s.order !== n + 1,
      )
    )
      return null;
  }
  return { sequence, placement };
}

export async function completeFinancialInvestmentDraft(
  tx: Prisma.TransactionClient,
) {
  const id = financialInvestmentId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, done] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
  ]);
  if (!course || course.isPublished || done) return false;
  const ready = await assessedSequence(tx, false);
  if (!ready) return false;
  const { previous, current } = investmentLiquidityReadingUpdate;
  const liquidityId = `${investmentGovernance.id}-${current.key}`;
  // Replace each stock locale independently; instructor edits take precedence.
  await tx.session.updateMany({
    where: { id: liquidityId, content: previous.content },
    data: { content: current.content },
  });
  await tx.session.updateMany({
    where: { id: liquidityId, contentVi: previous.contentVi },
    data: { contentVi: current.contentVi },
  });
  const { sequence, placement } = ready;
  const scope = sequence.slice(0, investmentMidtermScope.length);
  const middle = scope.at(-1)!;
  const tail = sequence.at(-1)!;
  await tx.module.update({
    where: { id: middle.id },
    data: {
      sessions: {
        create: buildAssessment(
          investmentExamId("MIDTERM"),
          "MIDTERM",
          scope,
          investmentExam("MIDTERM"),
          middle.sessions.length + 1,
          placement.midtermPercent,
        ),
      },
    },
  });
  await tx.module.update({
    where: { id: tail.id },
    data: {
      sessions: {
        create: [
          buildAssessment(
            investmentExamId("FINAL"),
            "FINAL",
            sequence,
            investmentExam("FINAL"),
            tail.sessions.length + 1,
          ),
          { ...investmentCapstone, order: tail.sessions.length + 2 },
        ],
      },
    },
  });
  if (!(await assessedSequence(tx, true)))
    throw new Error(
      "Financial Investment assessment sequence changed during provisioning.",
    );
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: completionKey } });
  return true;
}

export async function releaseFinancialInvestmentCourse(
  tx: Prisma.TransactionClient,
) {
  const id = financialInvestmentId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, complete, released] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
    tx.learnProvisioning.findUnique({ where: { key: releaseKey } }),
  ]);
  if (!course || course.isPublished || !complete || released) return false;
  if (!(await assessedSequence(tx, true)))
    throw new Error(
      "Financial Investment is missing required lessons, exams or its capstone.",
    );
  await validateCourseAssessments(tx, id);
  const code = await tx.learnEnrollmentCode.findFirst({
    where: {
      courseId: id,
      revokedAt: null,
      AND: [
        { OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }] },
        {
          OR: [
            { maxUses: null },
            { maxUses: { gt: tx.learnEnrollmentCode.fields.usedCount } },
          ],
        },
      ],
    },
    select: { id: true },
  });
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      ...(!code && {
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
      }),
    },
  });
  await tx.learnProvisioning.create({ data: { key: releaseKey } });
  return true;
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
