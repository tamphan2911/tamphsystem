import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { sqlCourse } from "../packages/db/prisma/learning-content/sql/model";
import { sqlAggregateReview } from "../packages/db/prisma/learning-content/sql/aggregate-review";
import { sqlAggregateUnit } from "../packages/db/prisma/learning-content/sql/aggregate-unit";
import { sqlImportReview } from "../packages/db/prisma/learning-content/sql/import-review";
import { sqlImportUnit } from "../packages/db/prisma/learning-content/sql/import-unit";
import { sqlJoinReview } from "../packages/db/prisma/learning-content/sql/join-review";
import { sqlJoinUnit } from "../packages/db/prisma/learning-content/sql/join-unit";
import { sqlPeriodReview } from "../packages/db/prisma/learning-content/sql/period-review";
import { sqlPeriodUnit } from "../packages/db/prisma/learning-content/sql/period-unit";
import { sqlQueryFoundations } from "../packages/db/prisma/learning-content/sql/query-foundations";
import { sqlQueryReview } from "../packages/db/prisma/learning-content/sql/query-review";
import {
  sqlExam,
  sqlExamScope,
  sqlMidtermScope,
} from "../packages/db/prisma/learning-content/sql/exams";
import { sqlReconciliationReview } from "../packages/db/prisma/learning-content/sql/reconciliation-review";
import {
  sqlCapstone,
  sqlReconciliationUnit,
} from "../packages/db/prisma/learning-content/sql/reconciliation-unit";
import { sqlViewReview } from "../packages/db/prisma/learning-content/sql/view-review";
import { sqlViewUnit } from "../packages/db/prisma/learning-content/sql/view-unit";
import { sqlWindowReview } from "../packages/db/prisma/learning-content/sql/window-review";
import { sqlWindowUnit } from "../packages/db/prisma/learning-content/sql/window-unit";

export function buildSqlFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildSqlSection(sqlQueryFoundations, sqlQueryReview(), 1);
}

function buildSqlSection(
  unit:
    | typeof sqlQueryFoundations
    | typeof sqlImportUnit
    | typeof sqlJoinUnit
    | typeof sqlAggregateUnit
    | typeof sqlPeriodUnit
    | typeof sqlWindowUnit
    | typeof sqlViewUnit
    | typeof sqlReconciliationUnit,
  bank: ReturnType<typeof sqlQueryReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...section } = unit;
  return {
    ...section,
    order,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, i) => ({
          ...lesson,
          id: `${section.id}-${key}`,
          order: i + 1,
        })),
        buildAssessment(
          `${section.id}-review`,
          "SECTION_REVIEW",
          section,
          [section],
          bank,
          lessons.length + 1,
        ),
      ],
    },
  };
}

type SectionLabel = { id: string; title: string; titleVi: string | null };
function buildAssessment(
  id: string,
  kind: LearnAssessmentKind,
  module: SectionLabel,
  scope: SectionLabel[],
  { seconds, blueprint, questions }: ReturnType<typeof sqlQueryReview>,
  order: number,
  midtermPercent?: number,
): Prisma.SessionCreateWithoutModuleInput {
  const title = assessmentTitle(kind, module);
  return {
    id,
    ...title,
    ...assessmentContent(scope, kind, midtermPercent),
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

export async function provisionSqlDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (
    !authorId ||
    (await tx.course.findUnique({
      where: { id: sqlCourse.id },
      select: { id: true },
    }))
  )
    return false;
  await tx.course.create({
    data: {
      ...sqlCourse,
      authorId,
      isPublished: false,
      modules: { create: buildSqlFoundations() },
    },
  });
  return true;
}

export async function provisionSqlImportUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id],
    sqlImportUnit,
    sqlImportReview,
  );
}

export async function provisionSqlJoinUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id, sqlImportUnit.id],
    sqlJoinUnit,
    sqlJoinReview,
  );
}

export async function provisionSqlAggregateUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [sqlQueryFoundations.id, sqlImportUnit.id, sqlJoinUnit.id],
    sqlAggregateUnit,
    sqlAggregateReview,
  );
}

export async function provisionSqlPeriodUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
    ],
    sqlPeriodUnit,
    sqlPeriodReview,
  );
}

export async function provisionSqlWindowUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
      sqlPeriodUnit.id,
    ],
    sqlWindowUnit,
    sqlWindowReview,
  );
}

export async function provisionSqlViewUnit(tx: Prisma.TransactionClient) {
  return appendSqlUnit(
    tx,
    [
      sqlQueryFoundations.id,
      sqlImportUnit.id,
      sqlJoinUnit.id,
      sqlAggregateUnit.id,
      sqlPeriodUnit.id,
      sqlWindowUnit.id,
    ],
    sqlViewUnit,
    sqlViewReview,
  );
}

export async function provisionSqlReconciliationUnit(
  tx: Prisma.TransactionClient,
) {
  return appendSqlUnit(
    tx,
    sqlExamScope.slice(0, -1),
    sqlReconciliationUnit,
    sqlReconciliationReview,
  );
}

export async function releaseSqlCourse(tx: Prisma.TransactionClient) {
  const id = sqlCourse.id;
  const marker = `${id}-release-v1`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return false;
  const course = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true, learnIcon: true },
  });
  if (!course || course.isPublished) return false;
  const sequence = await courseSequence(tx, id);
  if (sequence.map(({ id }) => id).join() !== sqlExamScope.join()) return false;
  const authoredSections = [
    sqlQueryFoundations,
    sqlImportUnit,
    sqlJoinUnit,
    sqlAggregateUnit,
    sqlPeriodUnit,
    sqlWindowUnit,
    sqlViewUnit,
    sqlReconciliationUnit,
  ];
  for (const [index, unit] of authoredSections.entries()) {
    const sessions = sequence[index]!.sessions;
    const expected = [
      ...unit.lessons.map(({ key }) => `${unit.id}-${key}`),
      `${unit.id}-review`,
    ];
    if (
      sessions
        .filter(({ id }) => expected.includes(id))
        .map(({ id }) => id)
        .join() !== expected.join()
    )
      throw new Error(
        `SQL draft is missing or has reordered required sessions in ${unit.id}.`,
      );
  }
  if (
    sequence.some(({ sessions }) =>
      sessions.some(
        ({ assessmentKind, type }) =>
          (assessmentKind && assessmentKind !== "SECTION_REVIEW") ||
          type === "PROJECT",
      ),
    )
  )
    return false;
  const placement = assessmentPlacement(sequence);
  if (!placement || placement.midtermScope.join() !== sqlMidtermScope.join())
    throw new Error(
      "SQL exam scope does not match the instructional sequence.",
    );
  const midterm = sequence.find(({ id }) => id === placement.midtermModuleId)!;
  const final = sequence.at(-1)!;
  const scope = sequence.map(({ id, title, titleVi }) => ({
    id,
    title,
    titleVi,
  }));
  const exam = (module: typeof final, kind: "MIDTERM" | "FINAL") =>
    buildAssessment(
      `${id}-${kind.toLowerCase()}`,
      kind,
      module,
      kind === "MIDTERM" ? scope.slice(0, sqlMidtermScope.length) : scope,
      sqlExam(kind),
      Math.max(0, ...module.sessions.map(({ order }) => order)) + 1,
      placement.midtermPercent,
    );
  const finalExam = exam(final, "FINAL");
  await tx.module.update({
    where: { id: midterm.id },
    data: { sessions: { create: exam(midterm, "MIDTERM") } },
  });
  await tx.module.update({
    where: { id: final.id },
    data: {
      sessions: {
        create: [finalExam, { ...sqlCapstone, order: finalExam.order! + 1 }],
      },
    },
  });
  await validateCourseAssessments(tx, id);
  const stored = await courseSequence(tx, id);
  const last = stored.at(-1)?.sessions;
  if (last?.at(-1)?.id !== sqlCapstone.id || last.at(-2)?.id !== finalExam.id)
    throw new Error("SQL final and capstone are out of sequence.");
  const hasCode = await tx.learnEnrollmentCode.findFirst({
    where: { courseId: id, revokedAt: null },
    select: { id: true },
  });
  const iconInUse =
    !course.learnIcon &&
    (await tx.course.findUnique({
      where: { learnIcon: "sql" },
      select: { id: true },
    }));
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      ...(!course.learnIcon && !iconInUse && { learnIcon: "sql" }),
      ...(!hasCode && {
        enrollmentCodes: {
          create: {
            code: createEnrollmentCode(),
            label: "Default enrollment code",
          },
        },
      }),
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}

async function appendSqlUnit(
  tx: Prisma.TransactionClient,
  previous: readonly string[],
  unit: Parameters<typeof buildSqlSection>[0],
  review: () => ReturnType<typeof sqlQueryReview>,
) {
  const marker = `${unit.id}-v1`;
  if (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
    return false;
  const course = await tx.course.findUnique({
    where: { id: sqlCourse.id },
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
    where: { id: sqlCourse.id },
    data: {
      modules: { create: buildSqlSection(unit, review(), previous.length + 1) },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
