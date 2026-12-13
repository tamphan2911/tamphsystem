import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { analyticsAnalysis } from "../packages/db/prisma/learning-content/large-scale-data-analytics/analysis";
import { analyticsCapstone } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone";
import {
  analyticsDraftSequence,
  analyticsExam,
  analyticsExamPlacement,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/exams";
import { analyticsOpening } from "../packages/db/prisma/learning-content/large-scale-data-analytics/opening";
import { analyticsReport } from "../packages/db/prisma/learning-content/large-scale-data-analytics/reproducibility";
import { analyticsReview } from "../packages/db/prisma/learning-content/large-scale-data-analytics/reviews";
import { withAnalyticsFoundation } from "../packages/db/prisma/learning-content/large-scale-data-analytics/foundations";

export const analyticsCourseId = "large-scale-data-analytics";
const draftMarker = `${analyticsCourseId}-draft-v1`;
const releaseMarker = `${analyticsCourseId}-release-v1`;

export const analyticsCourse = {
  id: analyticsCourseId,
  title: "Big Data",
  titleVi: "Big Data",
  level: "INTERMEDIATE",
  learnIcon: "large-scale-data",
  description:
    "Use Python, Spark DataFrames and SQL to audit shipment evidence, analyze distributed jobs and publish reproducible reports. You should already know basic Python, SQL joins and grouping, and exploratory analysis. The main text is Jean-Georges Perrin’s Spark in Action, second edition.",
  descriptionVi:
    "Dùng Python, Spark DataFrame và SQL để đối chiếu dữ liệu vận đơn, phân tích tác vụ phân tán và lập báo cáo có thể chạy lại. Bạn cần biết Python cơ bản, cách nối và nhóm dữ liệu bằng SQL, cùng phân tích khám phá. Giáo trình chính là Spark in Action, ấn bản thứ hai của Jean-Georges Perrin.",
  isPublished: false,
} as const;

export async function renameAnalyticsCourse(tx: Prisma.TransactionClient) {
  const { count } = await tx.course.updateMany({
    where: {
      id: analyticsCourseId,
      OR: [
        { title: { not: analyticsCourse.title } },
        { titleVi: { not: analyticsCourse.titleVi } },
        { titleVi: null },
      ],
    },
    data: { title: analyticsCourse.title, titleVi: analyticsCourse.titleVi },
  });
  return count;
}

export const analyticsSequence = [
  ...analyticsOpening,
  ...analyticsAnalysis,
  analyticsReport,
];

export function buildAnalyticsModules(): Prisma.ModuleCreateWithoutCourseInput[] {
  const scope = analyticsSequence.map(({ title: [title, titleVi] }, index) => ({
    id: analyticsDraftSequence[index]!.id,
    title,
    titleVi,
  }));
  return analyticsSequence.map(({ key, lessons }, index) => {
    const module = scope[index]!;
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = lessons.map(
      ({ key, ...lesson }, i) => ({
        ...lesson,
        content: withAnalyticsFoundation(key, lesson.content, 0),
        contentVi: withAnalyticsFoundation(key, lesson.contentVi, 1),
        id: `${module.id}-${key}`,
        order: i + 1,
      }),
    );
    function appendAssessment(
      kind: LearnAssessmentKind,
      coverage: typeof scope,
      bank: ReturnType<typeof analyticsReview>,
    ) {
      const title = assessmentTitle(kind, module);
      sessions.push({
        ...title,
        ...assessmentContent(
          coverage,
          kind,
          analyticsExamPlacement.midtermPercent,
        ),
        id:
          kind === "SECTION_REVIEW"
            ? `${module.id}-review`
            : `${analyticsCourseId}-${kind.toLowerCase()}`,
        order: sessions.length + 1,
        type: "EXERCISE_QUIZ",
        assessmentKind: kind,
        learnExercise: {
          create: { seconds: bank.seconds, blueprint: bank.blueprint },
        },
        learnBank: {
          create: {
            ...title,
            questions: {
              createMany: {
                data: bank.questions.map(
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
      });
    }
    appendAssessment("SECTION_REVIEW", [module], analyticsReview(key));
    if (module.id === analyticsExamPlacement.midtermModuleId) {
      const midtermScope = scope.filter(({ id }) =>
        analyticsExamPlacement.midtermScope.includes(id),
      );
      appendAssessment("MIDTERM", midtermScope, analyticsExam("MIDTERM"));
    }
    if (module.id === analyticsExamPlacement.finalModuleId) {
      appendAssessment("FINAL", scope, analyticsExam("FINAL"));
      sessions.push({ ...analyticsCapstone, order: sessions.length + 1 });
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

export async function provisionAnalyticsDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (
    !authorId ||
    (await tx.course.findUnique({
      where: { id: analyticsCourseId },
      select: { id: true },
    }))
  )
    return false;

  await tx.course.create({
    data: {
      ...analyticsCourse,
      learnIcon: (await tx.course.findUnique({
        where: { learnIcon: analyticsCourse.learnIcon },
        select: { id: true },
      }))
        ? null
        : analyticsCourse.learnIcon,
      authorId,
      modules: { create: buildAnalyticsModules() },
    },
  });
  await validateCourseAssessments(tx, analyticsCourseId);
  await tx.learnProvisioning.create({ data: { key: draftMarker } });
  return true;
}

export async function releaseAnalyticsCourse(tx: Prisma.TransactionClient) {
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftMarker, releaseMarker] } },
    select: { key: true },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftMarker) return false;

  const course = await tx.course.findUnique({
    where: { id: analyticsCourseId },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!course || course.isPublished) return false;

  const modules = await courseSequence(tx, analyticsCourseId);
  const expected = buildAnalyticsModules();
  if (
    modules.length !== expected.length ||
    modules.some(({ id, sessions }, index) => {
      const planned = expected[index]!;
      const required = Array.isArray(planned.sessions?.create)
        ? planned.sessions!.create
        : [];
      return (
        id !== planned.id ||
        sessions.length !== required.length ||
        sessions.some(
          (session, i) =>
            session.id !== required[i]!.id ||
            session.type !== required[i]!.type ||
            session.assessmentKind !== (required[i]!.assessmentKind ?? null),
        )
      );
    })
  )
    return false;

  await validateCourseAssessments(tx, analyticsCourseId);
  await tx.course.update({
    where: { id: analyticsCourseId },
    data: {
      isPublished: true,
      ...(course._count.enrollmentCodes === 0 && {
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
