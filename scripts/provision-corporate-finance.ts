import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { corporateFinanceBudget } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting";
import { financeBudgetReview } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting-review";
import { corporateFinanceStructure } from "../packages/db/prisma/learning-content/corporate-finance/financing-structure";
import { financeStructureReview } from "../packages/db/prisma/learning-content/corporate-finance/financing-structure-review";
import { corporateFinanceFoundations } from "../packages/db/prisma/learning-content/corporate-finance/foundations";
import { corporateFinanceFoundationsReview } from "../packages/db/prisma/learning-content/corporate-finance/foundations-review";
import { corporateFinanceLiquidity } from "../packages/db/prisma/learning-content/corporate-finance/liquidity";
import { financeLiquidityReview } from "../packages/db/prisma/learning-content/corporate-finance/liquidity-review";
import { corporateFinanceRisk } from "../packages/db/prisma/learning-content/corporate-finance/project-risk";
import { financeRiskReview } from "../packages/db/prisma/learning-content/corporate-finance/project-risk-review";
import { corporateFinanceId as id } from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { corporateFinanceTimeValue } from "../packages/db/prisma/learning-content/corporate-finance/time-value";
import { financeTimeValueReview } from "../packages/db/prisma/learning-content/corporate-finance/time-value-review";
import { corporateFinanceValuation } from "../packages/db/prisma/learning-content/corporate-finance/valuation";
import { financeValuationReview } from "../packages/db/prisma/learning-content/corporate-finance/valuation-review";

export function buildCorporateFinanceFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(
    corporateFinanceFoundations,
    corporateFinanceFoundationsReview(),
    1,
  );
}

export function buildCorporateFinanceTimeValue(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceTimeValue, financeTimeValueReview(), 2);
}

export function buildCorporateFinanceBudget(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceBudget, financeBudgetReview(), 3);
}

export function buildCorporateFinanceRisk(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceRisk, financeRiskReview(), 4);
}

export function buildCorporateFinanceValuation(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceValuation, financeValuationReview(), 5);
}

export function buildCorporateFinanceStructure(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceStructure, financeStructureReview(), 6);
}

export function buildCorporateFinanceLiquidity(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(corporateFinanceLiquidity, financeLiquidityReview(), 7);
}

function buildUnit(
  source: typeof corporateFinanceFoundations,
  {
    seconds,
    blueprint,
    questions,
  }: ReturnType<typeof corporateFinanceFoundationsReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = source;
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

export function provisionCorporateFinanceTimeValue(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [corporateFinanceFoundations.id],
    buildCorporateFinanceTimeValue,
  );
}

export function provisionCorporateFinanceBudget(tx: Prisma.TransactionClient) {
  return appendUnit(
    tx,
    [corporateFinanceFoundations.id, corporateFinanceTimeValue.id],
    buildCorporateFinanceBudget,
  );
}

export function provisionCorporateFinanceRisk(tx: Prisma.TransactionClient) {
  return appendUnit(
    tx,
    [
      corporateFinanceFoundations.id,
      corporateFinanceTimeValue.id,
      corporateFinanceBudget.id,
    ],
    buildCorporateFinanceRisk,
  );
}

export function provisionCorporateFinanceValuation(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [
      corporateFinanceFoundations.id,
      corporateFinanceTimeValue.id,
      corporateFinanceBudget.id,
      corporateFinanceRisk.id,
    ],
    buildCorporateFinanceValuation,
  );
}

export function provisionCorporateFinanceStructure(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [
      corporateFinanceFoundations.id,
      corporateFinanceTimeValue.id,
      corporateFinanceBudget.id,
      corporateFinanceRisk.id,
      corporateFinanceValuation.id,
    ],
    buildCorporateFinanceStructure,
  );
}

export function provisionCorporateFinanceLiquidity(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [
      corporateFinanceFoundations.id,
      corporateFinanceTimeValue.id,
      corporateFinanceBudget.id,
      corporateFinanceRisk.id,
      corporateFinanceValuation.id,
      corporateFinanceStructure.id,
    ],
    buildCorporateFinanceLiquidity,
  );
}

async function appendUnit(
  tx: Prisma.TransactionClient,
  preceding: readonly string[],
  build: () => Prisma.ModuleCreateWithoutCourseInput,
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
    course.modules.length !== preceding.length ||
    !course.modules.every(
      (module, i) => module.id === preceding[i] && module.order === i + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: build() } },
  });
  return true;
}
