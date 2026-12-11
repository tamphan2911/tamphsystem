import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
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
  {
    seconds,
    blueprint,
    questions,
  }: ReturnType<typeof accountingFoundationsReview>,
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
