import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { accountingCapstone } from "../packages/db/prisma/learning-content/principles-of-accounting/capstone";
import {
  accountingExam,
  accountingExamId,
  accountingFinalScope,
  accountingMidtermScope,
} from "../packages/db/prisma/learning-content/principles-of-accounting/exams";
import { accountingAdjustments } from "../packages/db/prisma/learning-content/principles-of-accounting/adjustments";
import { accountingAdjustmentsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/adjustments-review";
import { accountingCapital } from "../packages/db/prisma/learning-content/principles-of-accounting/capital";
import { accountingCapitalReview } from "../packages/db/prisma/learning-content/principles-of-accounting/capital-review";
import { accountingCashFlow } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-flow";
import { accountingCashFlowReview } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-flow-review";
import { accountingCashReceivables } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-receivables";
import { accountingCashReceivablesReview } from "../packages/db/prisma/learning-content/principles-of-accounting/cash-receivables-review";
import { accountingClosing } from "../packages/db/prisma/learning-content/principles-of-accounting/closing";
import { accountingClosingReview } from "../packages/db/prisma/learning-content/principles-of-accounting/closing-review";
import { accountingFoundations } from "../packages/db/prisma/learning-content/principles-of-accounting/foundations";
import { accountingFoundationsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/foundations-review";
import { accountingInventory } from "../packages/db/prisma/learning-content/principles-of-accounting/inventory";
import { accountingInventoryReview } from "../packages/db/prisma/learning-content/principles-of-accounting/inventory-review";
import { accountingTransactions } from "../packages/db/prisma/learning-content/principles-of-accounting/transactions";
import { accountingTransactionsReview } from "../packages/db/prisma/learning-content/principles-of-accounting/transactions-review";
import {
  accountingId as id,
  accountingTitle,
} from "../packages/db/prisma/learning-content/principles-of-accounting/textbook";

const units = [
  accountingFoundations,
  accountingTransactions,
  accountingAdjustments,
  accountingClosing,
  accountingInventory,
  accountingCashReceivables,
  accountingCapital,
  accountingCashFlow,
];
const completionKey = `${id}-curriculum-v1`;
const releaseKey = `${id}-release-v1`;

export function buildAccountingFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingFoundations, accountingFoundationsReview(), 1);
}

export function buildAccountingTransactions(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingTransactions, accountingTransactionsReview(), 2);
}

export function buildAccountingAdjustments(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingAdjustments, accountingAdjustmentsReview(), 3);
}

export function buildAccountingClosing(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingClosing, accountingClosingReview(), 4);
}

export function buildAccountingInventory(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingInventory, accountingInventoryReview(), 5);
}

export function buildAccountingCashReceivables(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(
    accountingCashReceivables,
    accountingCashReceivablesReview(),
    6,
  );
}

export function buildAccountingCapital(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingCapital, accountingCapitalReview(), 7);
}

export function buildAccountingCashFlow(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(accountingCashFlow, accountingCashFlowReview(), 8);
}

function buildUnit(
  source: typeof accountingFoundations,
  bank: ReturnType<typeof accountingFoundationsReview>,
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
        assessment(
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

function assessment(
  sessionId: string,
  kind: LearnAssessmentKind,
  scope: readonly { title: string; titleVi: string | null }[],
  {
    seconds,
    blueprint,
    questions,
  }: ReturnType<typeof accountingFoundationsReview>,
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
            data: questions.map(({ definition, definitionVi, ...item }) => ({
              ...item,
              definition: definition as Prisma.InputJsonValue,
              ...(definitionVi && {
                definitionVi: definitionVi as Prisma.InputJsonValue,
              }),
            })),
          },
        },
      },
    },
  };
}

export async function provisionAccountingDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const icon = "accounting";
  const iconInUse = await tx.course.findUnique({
    where: { learnIcon: icon },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      title: accountingTitle[0],
      titleVi: accountingTitle[1],
      description:
        "Start with what financial statements measure, then learn how to record transactions and prepare reports that agree. The course follows OpenStax Financial Accounting and uses original exercises in VND. No programming or bookkeeping experience is required.",
      descriptionVi:
        "Bắt đầu bằng cách đọc báo cáo tài chính, sau đó học ghi sổ nghiệp vụ và lập các báo cáo có số liệu khớp nhau. Khóa học theo giáo trình kế toán tài chính của OpenStax và dùng bài tập riêng với số liệu bằng đồng Việt Nam. Bạn chưa cần biết lập trình hay ghi sổ kế toán.",
      level: "BASIC",
      isPublished: false,
      learnIcon: iconInUse ? null : icon,
      modules: { create: buildAccountingFoundations() },
    },
  });
  return true;
}

export async function provisionAccountingTransactions(
  tx: Prisma.TransactionClient,
) {
  return appendAccountingUnit(
    tx,
    [accountingFoundations.id],
    buildAccountingTransactions,
  );
}

export async function provisionAccountingAdjustments(
  tx: Prisma.TransactionClient,
) {
  return appendAccountingUnit(
    tx,
    [accountingFoundations.id, accountingTransactions.id],
    buildAccountingAdjustments,
  );
}

export async function provisionAccountingClosing(tx: Prisma.TransactionClient) {
  return appendAccountingUnit(
    tx,
    [
      accountingFoundations.id,
      accountingTransactions.id,
      accountingAdjustments.id,
    ],
    buildAccountingClosing,
  );
}

export async function provisionAccountingInventory(
  tx: Prisma.TransactionClient,
) {
  return appendAccountingUnit(
    tx,
    [
      accountingFoundations.id,
      accountingTransactions.id,
      accountingAdjustments.id,
      accountingClosing.id,
    ],
    buildAccountingInventory,
  );
}

export async function provisionAccountingCashReceivables(
  tx: Prisma.TransactionClient,
) {
  return appendAccountingUnit(
    tx,
    [
      accountingFoundations.id,
      accountingTransactions.id,
      accountingAdjustments.id,
      accountingClosing.id,
      accountingInventory.id,
    ],
    buildAccountingCashReceivables,
  );
}

export async function provisionAccountingCapital(tx: Prisma.TransactionClient) {
  return appendAccountingUnit(
    tx,
    [
      accountingFoundations.id,
      accountingTransactions.id,
      accountingAdjustments.id,
      accountingClosing.id,
      accountingInventory.id,
      accountingCashReceivables.id,
    ],
    buildAccountingCapital,
  );
}

export async function provisionAccountingCashFlow(
  tx: Prisma.TransactionClient,
) {
  return appendAccountingUnit(
    tx,
    [
      accountingFoundations.id,
      accountingTransactions.id,
      accountingAdjustments.id,
      accountingClosing.id,
      accountingInventory.id,
      accountingCashReceivables.id,
      accountingCapital.id,
    ],
    buildAccountingCashFlow,
  );
}

async function appendAccountingUnit(
  tx: Prisma.TransactionClient,
  expected: readonly string[],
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
    course.modules.length !== expected.length ||
    course.modules.some(
      (module, index) =>
        module.id !== expected[index] || module.order !== index + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: build() } },
  });
  return true;
}

async function accountingReleaseSequence(
  tx: Prisma.TransactionClient,
  withExams: boolean,
) {
  const sequence = await courseSequence(tx, id);
  if (sequence.length !== units.length) return null;
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    placement.midtermScope.join() !== accountingMidtermScope.join() ||
    sequence.map(({ id }) => id).join() !== accountingFinalScope.join()
  ) {
    throw new Error(
      "Accounting assessment scopes and the instructional sequence disagree.",
    );
  }
  for (const [i, unit] of units.entries()) {
    const expected = [
      ...unit.lessons.map(({ key }) => `${unit.id}-${key}`),
      `${unit.id}-review`,
    ];
    if (withExams && unit.id === placement.midtermModuleId)
      expected.push(accountingExamId("MIDTERM"));
    if (withExams && unit.id === placement.finalModuleId)
      expected.push(accountingExamId("FINAL"), accountingCapstone.id);
    const stored = sequence[i]!.sessions;
    if (
      stored.some(({ order }, n) => order !== n + 1) ||
      stored.map(({ id }) => id).join() !== expected.join() ||
      (withExams &&
        unit.id === placement.finalModuleId &&
        stored.at(-1)?.type !== "PROJECT")
    ) {
      throw new Error(`Accounting lesson sequence changed in ${unit.id}.`);
    }
  }
  return { sequence, placement };
}

export async function completeAccountingDraft(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const course = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true },
  });
  if (
    !course ||
    course.isPublished ||
    (await tx.learnProvisioning.findUnique({ where: { key: completionKey } }))
  )
    return false;
  const ready = await accountingReleaseSequence(tx, false);
  if (!ready) return false;
  const { sequence, placement } = ready;
  const mid = sequence.find(({ id }) => id === placement.midtermModuleId)!;
  const last = sequence.find(({ id }) => id === placement.finalModuleId)!;
  await tx.module.update({
    where: { id: mid.id },
    data: {
      sessions: {
        create: assessment(
          accountingExamId("MIDTERM"),
          "MIDTERM",
          sequence.slice(0, accountingMidtermScope.length),
          accountingExam("MIDTERM"),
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
          assessment(
            accountingExamId("FINAL"),
            "FINAL",
            sequence,
            accountingExam("FINAL"),
            last.sessions.length + 1,
          ),
          { ...accountingCapstone, order: last.sessions.length + 2 },
        ],
      },
    },
  });
  await accountingReleaseSequence(tx, true);
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: completionKey } });
  return true;
}

export async function releaseAccountingCourse(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, ready, released] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
    tx.learnProvisioning.findUnique({ where: { key: releaseKey } }),
  ]);
  if (!course || course.isPublished || !ready || released) return false;
  if (!(await accountingReleaseSequence(tx, true)))
    throw new Error("Accounting is missing required units.");
  await validateCourseAssessments(tx, id);
  const now = new Date();
  const code = await tx.learnEnrollmentCode.findFirst({
    where: {
      courseId: id,
      revokedAt: null,
      AND: [
        { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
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
