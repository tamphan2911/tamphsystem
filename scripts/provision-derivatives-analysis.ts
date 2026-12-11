import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { derivativeBinomialReview } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial-review";
import { derivativeBinomial } from "../packages/db/prisma/learning-content/derivatives-analysis/binomial";
import { derivativeBsmReview } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm-review";
import { derivativeBsm } from "../packages/db/prisma/learning-content/derivatives-analysis/bsm";
import { derivativeControlsReview } from "../packages/db/prisma/learning-content/derivatives-analysis/controls-review";
import { derivativeControls } from "../packages/db/prisma/learning-content/derivatives-analysis/controls";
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
  {
    seconds,
    blueprint,
    questions,
  }: ReturnType<typeof derivativeMechanicsReview>,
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
                  data: questions.map(({ definition, definitionVi, ...q }) => ({
                    ...q,
                    definition: definition as Prisma.InputJsonValue,
                    ...(definitionVi && {
                      definitionVi: definitionVi as Prisma.InputJsonValue,
                    }),
                  })),
                },
              },
            },
          },
        },
      ],
    },
  };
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
