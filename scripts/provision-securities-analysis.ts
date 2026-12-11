import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { securitiesBondPricingReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing-review";
import { securitiesBondPricing } from "../packages/db/prisma/learning-content/securities-analysis/bond-pricing";
import { securitiesBondRiskReview } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk-review";
import { securitiesBondRisk } from "../packages/db/prisma/learning-content/securities-analysis/bond-risk";
import { securitiesCashFlowsReview } from "../packages/db/prisma/learning-content/securities-analysis/cash-flow-review";
import { securitiesCashFlows } from "../packages/db/prisma/learning-content/securities-analysis/cash-flows";
import { securitiesClaimsReview } from "../packages/db/prisma/learning-content/securities-analysis/claims-review";
import { securitiesClaims } from "../packages/db/prisma/learning-content/securities-analysis/claims";
import { securitiesComparativesReview } from "../packages/db/prisma/learning-content/securities-analysis/comparative-review";
import { securitiesComparatives } from "../packages/db/prisma/learning-content/securities-analysis/comparatives";
import { securitiesDividendsReview } from "../packages/db/prisma/learning-content/securities-analysis/dividend-review";
import { securitiesDividends } from "../packages/db/prisma/learning-content/securities-analysis/dividends";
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
  { seconds, blueprint, questions }: ReturnType<typeof securitiesClaimsReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const kind = "SECTION_REVIEW";
  const title = assessmentTitle(kind, unit);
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
