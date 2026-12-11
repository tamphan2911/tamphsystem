import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { corporateFinanceCapstone } from "../packages/db/prisma/learning-content/corporate-finance/capstone";
import { corporateFinanceBudget } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting";
import { financeBudgetReview } from "../packages/db/prisma/learning-content/corporate-finance/capital-budgeting-review";
import {
  corporateFinanceExam,
  financeExamId,
  financeFinalScope,
  financeMidtermScope,
} from "../packages/db/prisma/learning-content/corporate-finance/exams";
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

const completionKey = `learn-content:${id}:assessed-draft-v1`;
const releaseKey = `learn-content:${id}:published-v1`;
const units = [
  corporateFinanceFoundations,
  corporateFinanceTimeValue,
  corporateFinanceBudget,
  corporateFinanceRisk,
  corporateFinanceValuation,
  corporateFinanceStructure,
  corporateFinanceLiquidity,
];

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
  bank: ReturnType<typeof corporateFinanceFoundationsReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = source;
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
          `${unit.id}-review`,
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
  { seconds, blueprint, questions }: ReturnType<typeof corporateFinanceExam>,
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

async function assessedSequence(
  tx: Prisma.TransactionClient,
  includeExams: boolean,
) {
  const sequence = await courseSequence(tx, id);
  if (sequence.length !== units.length) return null;
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    placement.midtermScope.join() !== financeMidtermScope.join() ||
    sequence.map((module) => module.id).join() !== financeFinalScope.join()
  )
    return null;

  const order = await tx.module.findMany({
    where: { courseId: id },
    orderBy: [{ order: "asc" }, { id: "asc" }],
    select: { order: true },
  });
  if (order.some((module, i) => module.order !== i + 1)) return null;

  for (const [index, unit] of units.entries()) {
    const expected: {
      id: string;
      type: string;
      assessmentKind: LearnAssessmentKind | null;
    }[] = [
      ...unit.lessons.map((lesson) => ({
        id: `${unit.id}-${lesson.key}`,
        type: lesson.type,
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
        id: financeExamId("MIDTERM"),
        type: "EXERCISE_QUIZ",
        assessmentKind: "MIDTERM",
      });
    if (includeExams && unit.id === placement.finalModuleId)
      expected.push(
        {
          id: financeExamId("FINAL"),
          type: "EXERCISE_QUIZ",
          assessmentKind: "FINAL",
        },
        {
          id: corporateFinanceCapstone.id,
          type: "PROJECT",
          assessmentKind: null,
        },
      );
    const stored = sequence[index]!.sessions;
    if (
      stored.length !== expected.length ||
      stored.some((session, order) => {
        const required = expected[order]!;
        return (
          session.order !== order + 1 ||
          session.id !== required.id ||
          session.type !== required.type ||
          session.assessmentKind !== required.assessmentKind
        );
      })
    )
      return null;
  }
  return { sequence, placement };
}

export async function completeCorporateFinanceDraft(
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
  const mid = sequence.find((unit) => unit.id === placement.midtermModuleId)!;
  const last = sequence.find((unit) => unit.id === placement.finalModuleId)!;
  await tx.module.update({
    where: { id: mid.id },
    data: {
      sessions: {
        create: buildAssessment(
          financeExamId("MIDTERM"),
          "MIDTERM",
          sequence.slice(0, financeMidtermScope.length),
          corporateFinanceExam("MIDTERM"),
          mid.sessions.length + 1,
          placement.midtermPercent,
        ),
      },
    },
  });
  await tx.module.update({
    where: { id: last.id },
    data: {
      sessions: {
        create: [
          buildAssessment(
            financeExamId("FINAL"),
            "FINAL",
            sequence,
            corporateFinanceExam("FINAL"),
            last.sessions.length + 1,
          ),
          { ...corporateFinanceCapstone, order: last.sessions.length + 2 },
        ],
      },
    },
  });
  if (!(await assessedSequence(tx, true)))
    throw new Error(
      "Corporate Finance assessment order changed during provisioning.",
    );
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: completionKey } });
  return true;
}

export async function releaseCorporateFinanceCourse(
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
      "Corporate Finance is missing its required units, exams or capstone.",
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
