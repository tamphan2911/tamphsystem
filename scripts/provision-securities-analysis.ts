import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { securitiesBondPricingReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing-review";
import { securitiesBondPricing } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing";
import { securitiesBondRiskReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk-review";
import { securitiesBondRisk } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk";
import { securitiesCapstone } from "../packages/db/prisma/learning-content/securities-analysis/capstone";
import { securitiesCashFlowsReview } from "../packages/db/prisma/learning-content/securities-analysis/cash-flow-review";
import { securitiesCashFlows } from "../packages/db/prisma/learning-content/securities-analysis/cash-flows";
import { securitiesClaimsReview } from "../packages/db/prisma/learning-content/securities-analysis/claims-review";
import { securitiesClaims } from "../packages/db/prisma/learning-content/securities-analysis/claims";
import { securitiesComparativesReview } from "../packages/db/prisma/learning-content/securities-analysis/comparative-review";
import { securitiesComparatives } from "../packages/db/prisma/learning-content/securities-analysis/comparatives";
import { securitiesDividendsReview } from "../packages/db/prisma/learning-content/securities-analysis/dividend-review";
import { securitiesDividends } from "../packages/db/prisma/learning-content/securities-analysis/dividends";
import {
  securitiesExam,
  securitiesExamId,
  securitiesFinalScope,
  securitiesMidtermScope,
} from "../packages/db/prisma/learning-content/securities-analysis/exams";
import { securitiesIssuerReview } from "../packages/db/prisma/learning-content/securities-analysis/issuer-review";
import { securitiesIssuer } from "../packages/db/prisma/learning-content/securities-analysis/issuer";
import { securitiesValuationFoundations } from "../packages/db/prisma/learning-content/securities-analysis/valuation-foundations";
import { securitiesValuationReview } from "../packages/db/prisma/learning-content/securities-analysis/valuation-review";
import {
  securitiesAnalysisId as id,
  securityBondPricingId,
  securityCashFlowsId,
  securityClaimsId,
  securityComparativesId,
  securityDividendsId,
  securityIssuerId,
  securityValuationId,
} from "../packages/db/prisma/learning-content/securities-analysis/textbook";

const units = [
  securitiesClaims,
  securitiesIssuer,
  securitiesValuationFoundations,
  securitiesDividends,
  securitiesCashFlows,
  securitiesComparatives,
  securitiesBondPricing,
  securitiesBondRisk,
];
const completionKey = `learn-content:${id}:assessed-draft-v1`;
const releaseKey = `learn-content:${id}:published-v1`;

export function buildSecuritiesClaims(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesClaims, securitiesClaimsReview(), 1);
}

export function buildSecuritiesIssuer(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesIssuer, securitiesIssuerReview(), 2);
}

export function buildSecuritiesValuationFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(
    securitiesValuationFoundations,
    securitiesValuationReview(),
    3,
  );
}

export function buildSecuritiesDividends(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesDividends, securitiesDividendsReview(), 4);
}

export function buildSecuritiesCashFlows(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesCashFlows, securitiesCashFlowsReview(), 5);
}

export function buildSecuritiesComparatives(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesComparatives, securitiesComparativesReview(), 6);
}

export function buildSecuritiesBondPricing(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesBondPricing, securitiesBondPricingReview(), 7);
}

export function buildSecuritiesBondRisk(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(securitiesBondRisk, securitiesBondRiskReview(), 8);
}

function buildUnit(
  { lessons, ...unit }: typeof securitiesClaims,
  bank: ReturnType<typeof securitiesClaimsReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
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
        buildAssessment(
          unit.id + "-review",
          "SECTION_REVIEW",
          [unit],
          bank,
          lessons.length + 1,
        ),
      ],
    },
  };
}

function buildAssessment(
  sessionId: string,
  kind: LearnAssessmentKind,
  scope: readonly { title: string; titleVi: string | null }[],
  { seconds, blueprint, questions }: ReturnType<typeof securitiesExam>,
  order: number,
  percent?: number,
): Prisma.SessionCreateWithoutModuleInput {
  const title = assessmentTitle(kind, scope[0]!);
  return {
    ...title,
    ...assessmentContent(scope, kind, percent),
    id: sessionId,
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

async function assessedSequence(
  tx: Prisma.TransactionClient,
  includeExams: boolean,
) {
  const sequence = await courseSequence(tx, id);
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    sequence.map((unit) => unit.id).join() !== securitiesFinalScope.join() ||
    placement.midtermScope.join() !== securitiesMidtermScope.join()
  )
    return null;
  const storedOrder = await tx.module.findMany({
    where: { courseId: id },
    orderBy: { order: "asc" },
    select: { order: true },
  });
  if (storedOrder.some(({ order }, i) => order !== i + 1)) return null;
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
        id: unit.id + "-review",
        type: "EXERCISE_QUIZ",
        assessmentKind: "SECTION_REVIEW",
      },
    ];
    if (includeExams && unit.id === placement.midtermModuleId)
      expected.push({
        id: securitiesExamId("MIDTERM"),
        type: "EXERCISE_QUIZ",
        assessmentKind: "MIDTERM",
      });
    if (includeExams && unit.id === placement.finalModuleId)
      expected.push(
        {
          id: securitiesExamId("FINAL"),
          type: "EXERCISE_QUIZ",
          assessmentKind: "FINAL",
        },
        { id: securitiesCapstone.id, type: "PROJECT", assessmentKind: null },
      );
    if (
      stored.length !== expected.length ||
      stored.some(
        (session, n) =>
          session.id !== expected[n]!.id ||
          session.type !== expected[n]!.type ||
          session.assessmentKind !== expected[n]!.assessmentKind ||
          session.order !== n + 1,
      )
    )
      return null;
  }
  return { sequence, placement };
}

export async function completeSecuritiesAnalysisDraft(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, complete] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
  ]);
  if (!course || course.isPublished || complete) return false;
  const ready = await assessedSequence(tx, false);
  if (!ready) return false;
  const { sequence, placement } = ready;
  const scope = sequence.slice(0, securitiesMidtermScope.length);
  const mid = scope.at(-1)!;
  const tail = sequence.at(-1)!;
  await tx.module.update({
    where: { id: mid.id },
    data: {
      sessions: {
        create: buildAssessment(
          securitiesExamId("MIDTERM"),
          "MIDTERM",
          scope,
          securitiesExam("MIDTERM"),
          mid.sessions.length + 1,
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
            securitiesExamId("FINAL"),
            "FINAL",
            sequence,
            securitiesExam("FINAL"),
            tail.sessions.length + 1,
          ),
          { ...securitiesCapstone, order: tail.sessions.length + 2 },
        ],
      },
    },
  });
  if (!(await assessedSequence(tx, true)))
    throw new Error(
      "Securities Analysis assessment sequence changed during provisioning.",
    );
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: completionKey } });
  return true;
}

export async function releaseSecuritiesAnalysisCourse(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, complete, released] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
    tx.learnProvisioning.findUnique({ where: { key: releaseKey } }),
  ]);
  if (!course || course.isPublished || !complete || released) return false;
  if (!(await assessedSequence(tx, true)))
    throw new Error(
      "Securities Analysis is missing its required lessons, exams or capstone.",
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

export function provisionSecuritiesIssuer(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(tx, [securityClaimsId], buildSecuritiesIssuer);
}

export function provisionSecuritiesValuationFoundations(
  tx: Prisma.TransactionClient,
) {
  return appendSecuritiesUnit(
    tx,
    [securityClaimsId, securityIssuerId],
    buildSecuritiesValuationFoundations,
  );
}

export function provisionSecuritiesDividends(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(
    tx,
    [securityClaimsId, securityIssuerId, securityValuationId],
    buildSecuritiesDividends,
  );
}

export function provisionSecuritiesCashFlows(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(
    tx,
    [
      securityClaimsId,
      securityIssuerId,
      securityValuationId,
      securityDividendsId,
    ],
    buildSecuritiesCashFlows,
  );
}

export function provisionSecuritiesComparatives(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(
    tx,
    [
      securityClaimsId,
      securityIssuerId,
      securityValuationId,
      securityDividendsId,
      securityCashFlowsId,
    ],
    buildSecuritiesComparatives,
  );
}

export function provisionSecuritiesBondPricing(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(
    tx,
    [
      securityClaimsId,
      securityIssuerId,
      securityValuationId,
      securityDividendsId,
      securityCashFlowsId,
      securityComparativesId,
    ],
    buildSecuritiesBondPricing,
  );
}

export function provisionSecuritiesBondRisk(tx: Prisma.TransactionClient) {
  return appendSecuritiesUnit(
    tx,
    [
      securityClaimsId,
      securityIssuerId,
      securityValuationId,
      securityDividendsId,
      securityCashFlowsId,
      securityComparativesId,
      securityBondPricingId,
    ],
    buildSecuritiesBondRisk,
  );
}

async function appendSecuritiesUnit(
  tx: Prisma.TransactionClient,
  preceding: readonly string[],
  build: () => Prisma.ModuleCreateWithoutCourseInput,
) {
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
    draft.modules.length !== preceding.length ||
    !draft.modules.every(
      (module, index) =>
        module.id === preceding[index] && module.order === index + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: build() } },
  });
  return true;
}
