import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { encodingsReview } from "../packages/db/prisma/learning-content/data-visualization/encodings-review";
import { comparisonsReview } from "../packages/db/prisma/learning-content/data-visualization/comparisons-review";
import { comparisonsUnit } from "../packages/db/prisma/learning-content/data-visualization/comparisons-unit";
import { distributionsReview } from "../packages/db/prisma/learning-content/data-visualization/distributions-review";
import { distributionsUnit } from "../packages/db/prisma/learning-content/data-visualization/distributions-unit";
import { encodingsUnit } from "../packages/db/prisma/learning-content/data-visualization/encodings-unit";
import { dataVisualizationId as id } from "../packages/db/prisma/learning-content/data-visualization/model";
import { relationshipsReview } from "../packages/db/prisma/learning-content/data-visualization/relationships-review";
import { relationshipsUnit } from "../packages/db/prisma/learning-content/data-visualization/relationships-unit";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/data-visualization/time-series-review";
import { timeSeriesUnit } from "../packages/db/prisma/learning-content/data-visualization/time-series-unit";
import { readabilityReview } from "../packages/db/prisma/learning-content/data-visualization/readability-review";
import {
  chartAuditCapstone,
  readabilityUnit,
} from "../packages/db/prisma/learning-content/data-visualization/readability-unit";
import {
  visualizationExam,
  visualizationMidtermScope,
} from "../packages/db/prisma/learning-content/data-visualization/exams";

const units = [
  encodingsUnit,
  comparisonsUnit,
  distributionsUnit,
  relationshipsUnit,
  timeSeriesUnit,
  readabilityUnit,
];
const curriculumMarker = `${id}:curriculum-v1`;
const releaseMarker = `${id}:release-v1`;

export function buildDataVisualizationFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(encodingsUnit, encodingsReview(), 1);
}

function buildUnit(
  source: typeof encodingsUnit,
  bank: ReturnType<typeof encodingsReview>,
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

type SectionLabel = { id: string; title: string; titleVi: string | null };
function assessment(
  sessionId: string,
  kind: "SECTION_REVIEW" | "MIDTERM" | "FINAL",
  scope: SectionLabel[],
  { seconds, blueprint, questions }: ReturnType<typeof encodingsReview>,
  order: number,
  midtermPercent?: number,
): Prisma.SessionCreateWithoutModuleInput {
  const title = assessmentTitle(kind, scope.at(-1)!);
  return {
    ...title,
    ...assessmentContent(scope, kind, midtermPercent),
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
  };
}

export async function provisionDataVisualizationDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const used = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "INTERMEDIATE",
      title: "Data Visualization",
      titleVi: "Trực quan hóa dữ liệu",
      description:
        "Learn to choose and verify charts for comparisons, distributions, uncertainty and change over time. Follow Claus O. Wilke's Fundamentals of Data Visualization with bilingual readings, original datasets and Jupyter workshops. Basic Python and tabular-data experience are helpful.",
      descriptionVi:
        "Học cách chọn và kiểm tra biểu đồ để so sánh, xem phân bố, trình bày độ bất định và theo dõi thay đổi theo thời gian. Khóa học theo sách Fundamentals of Data Visualization của Claus O. Wilke, có bài đọc song ngữ, dữ liệu tự xây dựng và bài thực hành Jupyter. Nên biết Python cơ bản và cách đọc dữ liệu dạng bảng.",
      learnIcon: used ? null : id,
      isPublished: false,
      modules: { create: buildDataVisualizationFoundations() },
    },
  });
  return true;
}

export async function provisionDataVisualizationComparisons(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(tx, [encodingsUnit.id], comparisonsUnit, comparisonsReview);
}

export async function provisionDataVisualizationDistributions(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [encodingsUnit.id, comparisonsUnit.id],
    distributionsUnit,
    distributionsReview,
  );
}

export async function provisionDataVisualizationRelationships(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [encodingsUnit.id, comparisonsUnit.id, distributionsUnit.id],
    relationshipsUnit,
    relationshipsReview,
  );
}

export async function provisionDataVisualizationTimeSeries(
  tx: Prisma.TransactionClient,
) {
  return appendUnit(
    tx,
    [
      encodingsUnit.id,
      comparisonsUnit.id,
      distributionsUnit.id,
      relationshipsUnit.id,
    ],
    timeSeriesUnit,
    timeSeriesReview,
  );
}

async function appendUnit(
  tx: Prisma.TransactionClient,
  previous: readonly string[],
  source: typeof encodingsUnit,
  bank: typeof encodingsReview,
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
    course.modules.length !== previous.length ||
    course.modules.some(
      ({ id, order }, i) => id !== previous[i] || order !== i + 1,
    )
  )
    return false;
  await tx.course.update({
    where: { id },
    data: {
      modules: { create: buildUnit(source, bank(), previous.length + 1) },
    },
  });
  return true;
}

export async function completeDataVisualizationDraft(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    await tx.learnProvisioning.findUnique({ where: { key: curriculumMarker } })
  )
    return false;
  const course = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true },
  });
  if (!course || course.isPublished) return false;
  if (
    !(await appendUnit(
      tx,
      units.slice(0, -1).map((unit) => unit.id),
      readabilityUnit,
      readabilityReview,
    ))
  )
    return false;
  const sequence = await courseSequence(tx, id);
  for (const [i, unit] of units.entries()) {
    const expected = [
      ...unit.lessons.map(({ key }) => `${unit.id}-${key}`),
      `${unit.id}-review`,
    ];
    if (
      sequence[i]?.id !== unit.id ||
      sequence[i].sessions.map(({ id }) => id).join() !== expected.join()
    )
      throw new Error(
        `Unexpected Data Visualization lesson sequence for ${unit.id}.`,
      );
  }
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    placement.midtermScope.join() !== visualizationMidtermScope.join()
  )
    throw new Error("Unexpected Data Visualization midterm scope.");
  const nextOrder = (module: (typeof sequence)[number]) =>
    Math.max(0, ...module.sessions.map(({ order }) => order)) + 1;
  const midterm = sequence.find((m) => m.id === placement.midtermModuleId)!;
  const final = sequence.find((m) => m.id === placement.finalModuleId)!;
  const builds = [
    assessment(
      `${id}-midterm`,
      "MIDTERM",
      sequence.slice(0, visualizationMidtermScope.length),
      visualizationExam("MIDTERM"),
      nextOrder(midterm),
      placement.midtermPercent,
    ),
    assessment(
      `${id}-final`,
      "FINAL",
      sequence,
      visualizationExam("FINAL"),
      nextOrder(final),
    ),
  ];
  await tx.module.update({
    where: { id: midterm.id },
    data: { sessions: { create: builds[0]! } },
  });
  await tx.module.update({
    where: { id: final.id },
    data: {
      sessions: {
        create: [
          builds[1]!,
          { ...chartAuditCapstone, order: nextOrder(final) + 1 },
        ],
      },
    },
  });
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: curriculumMarker } });
  return true;
}

export async function releaseDataVisualization(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const [ready, released, course] = await Promise.all([
    tx.learnProvisioning.findUnique({ where: { key: curriculumMarker } }),
    tx.learnProvisioning.findUnique({ where: { key: releaseMarker } }),
    tx.course.findUnique({ where: { id }, select: { isPublished: true } }),
  ]);
  if (!ready || released || !course || course.isPublished) return false;
  const sequence = await courseSequence(tx, id);
  const placement = assessmentPlacement(sequence);
  if (
    !placement ||
    placement.midtermScope.join() !== visualizationMidtermScope.join()
  )
    throw new Error(
      "Data Visualization exam scope changed before publication.",
    );
  if (sequence.length !== units.length)
    throw new Error("Unexpected Data Visualization module count.");
  for (const [i, unit] of units.entries()) {
    const expected = [
      ...unit.lessons.map(({ key }) => `${unit.id}-${key}`),
      `${unit.id}-review`,
      ...(unit.id === placement.midtermModuleId ? [`${id}-midterm`] : []),
      ...(unit.id === placement.finalModuleId
        ? [`${id}-final`, chartAuditCapstone.id]
        : []),
    ];
    const actual = sequence[i];
    if (
      actual?.id !== unit.id ||
      actual.sessions.map(({ id }) => id).join() !== expected.join()
    )
      throw new Error(`Data Visualization sequence changed in ${unit.id}.`);
  }
  await validateCourseAssessments(tx, id);
  const now = new Date();
  const usable = await tx.learnEnrollmentCode.findFirst({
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
      ...(!usable && {
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
      }),
    },
  });
  await tx.learnProvisioning.create({ data: { key: releaseMarker } });
  return true;
}
