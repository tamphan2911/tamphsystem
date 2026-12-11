import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { derivativeBinomialReview } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial-review";
import { derivativeBinomial } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial";
import { derivativeBsmReview } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm-review";
import { derivativeBsm } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm";
import { derivativesCapstone } from "../packages/db/prisma/learning-content/derivatives-analysis/capstone";
import { derivativeControlsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/controls-review";
import { derivativeControls } from "../packages/db/prisma/learning-content/derivatives-analysis/controls";
import {
  derivativesExam,
  derivativesExamId,
  derivativesFinalScope,
  derivativesMidtermScope,
} from "../packages/db/prisma/learning-content/derivatives-analysis/exams";
import { derivativeForwardReview } from "../packages/db/prisma/learning-content/derivatives-analysis/forward-review";
import { derivativeForward } from "../packages/db/prisma/learning-content/derivatives-analysis/forward";
import { derivativeHedgingReview } from "../packages/db/prisma/learning-content/derivatives-analysis/hedging-review";
import { derivativeHedging } from "../packages/db/prisma/learning-content/derivatives-analysis/hedging";
import { derivativeMechanicsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics-review";
import { derivativeMechanics } from "../packages/db/prisma/learning-content/derivatives-analysis/mechanics";
import { derivativeOptionsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/options-review";
import { derivativeOptions } from "../packages/db/prisma/learning-content/derivatives-analysis/options";
import { derivativeSwapsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/swaps-review";
import { derivativeSwaps } from "../packages/db/prisma/learning-content/derivatives-analysis/swaps";
import {
  derivativeForwardId,
  derivativeBinomialId,
  derivativeBsmId,
  derivativeHedgingId,
  derivativeMechanicsId,
  derivativeOptionsId,
  derivativeSwapsId,
  derivativesAnalysisId,
} from "../packages/db/prisma/learning-content/derivatives-analysis/textbook";

const units = [
  derivativeMechanics,
  derivativeHedging,
  derivativeForward,
  derivativeSwaps,
  derivativeOptions,
  derivativeBinomial,
  derivativeBsm,
  derivativeControls,
];
const completionKey = `learn-content:${derivativesAnalysisId}:assessed-draft-v1`;
const releaseKey = `learn-content:${derivativesAnalysisId}:published-v1`;

export function buildDerivativeMechanics(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeMechanics, derivativeMechanicsReview(), 1);
}

export function buildDerivativeHedging(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeHedging, derivativeHedgingReview(), 2);
}

export function buildDerivativeForward(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeForward, derivativeForwardReview(), 3);
}

export function buildDerivativeSwaps(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeSwaps, derivativeSwapsReview(), 4);
}

export function buildDerivativeOptions(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeOptions, derivativeOptionsReview(), 5);
}

export function buildDerivativeBinomial(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeBinomial, derivativeBinomialReview(), 6);
}

export function buildDerivativeBsm(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeBsm, derivativeBsmReview(), 7);
}

export function buildDerivativeControls(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(derivativeControls, derivativeControlsReview(), 8);
}

function buildUnit(
  { lessons, ...module }: typeof derivativeMechanics,
  bank: ReturnType<typeof derivativeMechanicsReview>,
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
  {
    seconds,
    blueprint,
    questions,
  }: ReturnType<typeof derivativeMechanicsReview>,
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

export async function assessedDerivativesSequence(
  tx: Prisma.TransactionClient,
  includeExams: boolean,
) {
  const sequence = await courseSequence(tx, derivativesAnalysisId);
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    sequence.map(({ id }) => id).join() !== derivativesFinalScope.join() ||
    placement.midtermScope.join() !== derivativesMidtermScope.join()
  )
    return null;
  const ordered = await tx.module.findMany({
    where: { courseId: derivativesAnalysisId },
    orderBy: { order: "asc" },
    select: { order: true },
  });
  if (ordered.some(({ order }, i) => order !== i + 1)) return null;
  for (const [i, unit] of units.entries()) {
    const expected: Array<{
      id: string;
      type: string;
      assessmentKind: LearnAssessmentKind | null;
    }> = [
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
        id: derivativesExamId("MIDTERM"),
        type: "EXERCISE_QUIZ",
        assessmentKind: "MIDTERM",
      });
    if (includeExams && unit.id === placement.finalModuleId)
      expected.push(
        {
          id: derivativesExamId("FINAL"),
          type: "EXERCISE_QUIZ",
          assessmentKind: "FINAL",
        },
        { id: derivativesCapstone.id, type: "PROJECT", assessmentKind: null },
      );
    const sessions = sequence[i]!.sessions;
    if (
      sessions.length !== expected.length ||
      sessions.some(
        (s, j) =>
          s.id !== expected[j]!.id ||
          s.type !== expected[j]!.type ||
          s.assessmentKind !== expected[j]!.assessmentKind ||
          s.order !== j + 1,
      )
    )
      return null;
  }
  return { sequence, placement };
}

export async function completeDerivativesAnalysisDraft(
  tx: Prisma.TransactionClient,
) {
  const id = derivativesAnalysisId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, done] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
  ]);
  if (!course || course.isPublished || done) return false;
  const ready = await assessedDerivativesSequence(tx, false);
  if (!ready) return false;
  const { sequence, placement } = ready;
  const scope = sequence.slice(0, placement.midtermScope.length);
  const mid = scope.at(-1)!;
  const tail = sequence.at(-1)!;
  await tx.module.update({
    where: { id: mid.id },
    data: {
      sessions: {
        create: buildAssessment(
          derivativesExamId("MIDTERM"),
          "MIDTERM",
          scope,
          derivativesExam("MIDTERM"),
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
            derivativesExamId("FINAL"),
            "FINAL",
            sequence,
            derivativesExam("FINAL"),
            tail.sessions.length + 1,
          ),
          { ...derivativesCapstone, order: tail.sessions.length + 2 },
        ],
      },
    },
  });
  if (!(await assessedDerivativesSequence(tx, true)))
    throw new Error(
      "Derivatives Analysis assessment sequence changed during provisioning.",
    );
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: completionKey } });
  return true;
}

export async function provisionDerivativesAnalysisDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  const id = derivativesAnalysisId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      isPublished: false,
      level: "ADVANCED",
      title: "Derivatives Analysis",
      titleVi: "Phân tích công cụ phái sinh",
      description:
        "Read derivative contracts, price simple claims under no-arbitrage assumptions, and test a hedge against both losses and cash deadlines. The course follows John Hull's eleventh Global Edition. Financial Investment, basic probability and time value of money are recommended. No trading account or programming is required.",
      descriptionVi:
        "Đọc điều khoản phái sinh, định giá hợp đồng cơ bản với giả định không có cơ hội kinh doanh chênh lệch giá, rồi kiểm tra phòng hộ cả về lỗ lẫn hạn cần tiền. Khóa học theo ấn bản quốc tế thứ 11 của giáo trình John Hull. Nên học Đầu tư tài chính, xác suất cơ bản và giá trị thời gian của tiền. Không cần tài khoản giao dịch hay lập trình.",
      modules: { create: buildDerivativeMechanics() },
    },
  });
  return true;
}

export async function releaseDerivativesAnalysis(tx: Prisma.TransactionClient) {
  const id = derivativesAnalysisId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [course, complete, released] = await Promise.all([
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
    tx.learnProvisioning.findUnique({ where: { key: completionKey } }),
    tx.learnProvisioning.findUnique({ where: { key: releaseKey } }),
  ]);
  if (!course || course.isPublished || !complete || released) return false;
  if (!(await assessedDerivativesSequence(tx, true)))
    throw new Error(
      "Derivatives Analysis is missing required lessons, exams or its capstone.",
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

export function provisionDerivativeHedging(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [derivativeMechanicsId],
    buildDerivativeHedging,
  );
}

export function provisionDerivativeForward(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [derivativeMechanicsId, derivativeHedgingId],
    buildDerivativeForward,
  );
}

export function provisionDerivativeSwaps(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [derivativeMechanicsId, derivativeHedgingId, derivativeForwardId],
    buildDerivativeSwaps,
  );
}

export function provisionDerivativeOptions(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [
      derivativeMechanicsId,
      derivativeHedgingId,
      derivativeForwardId,
      derivativeSwapsId,
    ],
    buildDerivativeOptions,
  );
}

export function provisionDerivativeBinomial(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [
      derivativeMechanicsId,
      derivativeHedgingId,
      derivativeForwardId,
      derivativeSwapsId,
      derivativeOptionsId,
    ],
    buildDerivativeBinomial,
  );
}

export function provisionDerivativeBsm(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [
      derivativeMechanicsId,
      derivativeHedgingId,
      derivativeForwardId,
      derivativeSwapsId,
      derivativeOptionsId,
      derivativeBinomialId,
    ],
    buildDerivativeBsm,
  );
}

export function provisionDerivativeControls(tx: Prisma.TransactionClient) {
  return appendDerivativeUnit(
    tx,
    [
      derivativeMechanicsId,
      derivativeHedgingId,
      derivativeForwardId,
      derivativeSwapsId,
      derivativeOptionsId,
      derivativeBinomialId,
      derivativeBsmId,
    ],
    buildDerivativeControls,
  );
}

async function appendDerivativeUnit(
  tx: Prisma.TransactionClient,
  expected: readonly string[],
  build: () => Prisma.ModuleCreateWithoutCourseInput,
) {
  const id = derivativesAnalysisId;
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
    draft.modules.some((m, i) => m.id !== expected[i] || m.order !== i + 1)
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: build() } },
  });
  return true;
}
