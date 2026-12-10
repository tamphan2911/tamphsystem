import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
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

export const analyticsCourseId = "large-scale-data-analytics";

export const analyticsCourse = {
  id: analyticsCourseId,
  title: "Large-Scale Data Analytics",
  titleVi: "Phân tích dữ liệu quy mô lớn",
  level: "INTERMEDIATE",
  learnIcon: "large-scale-data",
  description:
    "Use Python, Spark DataFrames and SQL to audit shipment evidence, analyze distributed jobs and publish reproducible reports. You should already know basic Python, SQL joins and grouping, and exploratory analysis. The main text is Jean-Georges Perrin’s Spark in Action, second edition.",
  descriptionVi:
    "Dùng Python, Spark DataFrame và SQL để đối chiếu dữ liệu vận đơn, phân tích tác vụ phân tán và lập báo cáo có thể chạy lại. Bạn cần biết Python cơ bản, cách nối và nhóm dữ liệu bằng SQL, cùng phân tích khám phá. Giáo trình chính là Spark in Action, ấn bản thứ hai của Jean-Georges Perrin.",
  isPublished: false,
} as const;

const sequence = [...analyticsOpening, ...analyticsAnalysis, analyticsReport];

export function buildAnalyticsModules(): Prisma.ModuleCreateWithoutCourseInput[] {
  const scope = sequence.map(({ title: [title, titleVi] }, index) => ({
    id: analyticsDraftSequence[index]!.id,
    title,
    titleVi,
  }));
  return sequence.map(({ key, lessons }, index) => {
    const module = scope[index]!;
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = lessons.map(
      ({ key, ...lesson }, i) => ({
        ...lesson,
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
      authorId,
      modules: { create: buildAnalyticsModules() },
    },
  });
  await validateCourseAssessments(tx, analyticsCourseId);
  return true;
}
