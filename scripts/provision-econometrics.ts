import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { binaryOutcomesReview } from "../packages/db/prisma/learning-content/econometrics/binary-outcomes-review";
import {
  binaryOutcomes,
  binaryOutcomesRows,
} from "../packages/db/prisma/learning-content/econometrics/binary-outcomes";
import { econometricsCapstone } from "../packages/db/prisma/learning-content/econometrics/capstone";
import { diagnosticsReview } from "../packages/db/prisma/learning-content/econometrics/diagnostics-review";
import { economicDataReview } from "../packages/db/prisma/learning-content/econometrics/economic-data-review";
import {
  economicDataSection,
  economicDataRows,
} from "../packages/db/prisma/learning-content/econometrics/economic-data";
import {
  econometricsExam,
  finalScope,
  midtermScope,
} from "../packages/db/prisma/learning-content/econometrics/exams";
import { functionalFormsReview } from "../packages/db/prisma/learning-content/econometrics/functional-forms-review";
import {
  functionalForms,
  functionalFormsRows,
} from "../packages/db/prisma/learning-content/econometrics/functional-forms";
import { inferenceReview } from "../packages/db/prisma/learning-content/econometrics/inference-review";
import { multipleRegressionReview } from "../packages/db/prisma/learning-content/econometrics/multiple-regression-review";
import {
  multipleRegression,
  multipleRegressionRows,
} from "../packages/db/prisma/learning-content/econometrics/multiple-regression";
import { panelDataReview } from "../packages/db/prisma/learning-content/econometrics/panel-data-review";
import {
  panelData,
  panelDataRows,
} from "../packages/db/prisma/learning-content/econometrics/panel-data";
import {
  regressionDiagnostics,
  regressionDiagnosticsRows,
} from "../packages/db/prisma/learning-content/econometrics/regression-diagnostics";
import {
  regressionInference,
  regressionInferenceRows,
} from "../packages/db/prisma/learning-content/econometrics/regression-inference";
import { simpleRegressionReview } from "../packages/db/prisma/learning-content/econometrics/regression-review";
import {
  simpleRegression,
  simpleRegressionRows,
} from "../packages/db/prisma/learning-content/econometrics/simple-regression";
import { timeSeriesReview } from "../packages/db/prisma/learning-content/econometrics/time-series-review";
import {
  timeSeries,
  timeSeriesRows,
} from "../packages/db/prisma/learning-content/econometrics/time-series";
import { outlineFor } from "../packages/db/prisma/learning-content/uel/outlines";

export const econometricsId = "econometrics";
const outline = outlineFor(econometricsId);
const draftKey = "econometrics-draft-v1";
const releaseKey = "econometrics-release-v1";
const planned = [
  [economicDataSection, economicDataRows, economicDataReview],
  [simpleRegression, simpleRegressionRows, simpleRegressionReview],
  [multipleRegression, multipleRegressionRows, multipleRegressionReview],
  [regressionInference, regressionInferenceRows, inferenceReview],
  [functionalForms, functionalFormsRows, functionalFormsReview],
  [regressionDiagnostics, regressionDiagnosticsRows, diagnosticsReview],
  [timeSeries, timeSeriesRows, timeSeriesReview],
  [panelData, panelDataRows, panelDataReview],
  [binaryOutcomes, binaryOutcomesRows, binaryOutcomesReview],
] as const;

export function buildEconometricsModules() {
  const modules = planned.map(([section, build], i) => {
    const { moduleId: id } = section;
    const [key, [title, titleVi]] = outline.chapters[i]!;
    if (`${econometricsId}-${key}` !== id)
      throw new Error(`Unexpected Econometrics chapter ${id}.`);
    const { introduction, readings, lab, practice } = build();
    return {
      id,
      title,
      titleVi,
      sessions: [introduction, ...readings, lab, practice].map(
        ({ key, ...row }, i) => ({
          ...row,
          id: `${id}-${key}`,
          order: i + 1,
        }),
      ),
    };
  });
  const placement = assessmentPlacement(modules);
  const scope = modules.map(({ id, title, titleVi }) => ({
    id,
    title,
    titleVi,
  }));
  if (
    !placement ||
    placement.midtermScope.join() !== midtermScope.join() ||
    scope.map(({ id }) => id).join() !== finalScope.join()
  )
    throw new Error("Econometrics teaching and assessment scopes disagree.");
  const midterm = econometricsExam("MIDTERM", placement.midtermScope);
  const final = econometricsExam("FINAL", finalScope);

  return modules.map(({ sessions: lessons, ...module }, index) => {
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [...lessons];
    const append = (
      kind: LearnAssessmentKind,
      id: string,
      bank: ReturnType<typeof econometricsExam>,
      coverage: typeof scope,
    ) => {
      const title = assessmentTitle(kind, module);
      sessions.push({
        id,
        ...title,
        ...assessmentContent(coverage, kind, placement.midtermPercent),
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
    };
    append("SECTION_REVIEW", `${module.id}-review`, planned[index]![2](), [
      scope[index]!,
    ]);
    if (module.id === placement.midtermModuleId)
      append(
        "MIDTERM",
        `${econometricsId}-midterm`,
        midterm,
        scope.slice(0, midtermScope.length),
      );
    if (module.id === placement.finalModuleId) {
      append("FINAL", `${econometricsId}-final`, final, scope);
      sessions.push({ ...econometricsCapstone, order: sessions.length + 1 });
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

async function lock(tx: Prisma.TransactionClient) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + econometricsId}))`;
}

export async function provisionEconometricsDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await lock(tx);
  const id = econometricsId;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  if (
    await tx.learnProvisioning.count({
      where: { key: { in: [draftKey, releaseKey] } },
    })
  )
    return false;
  await tx.course.create({
    data: {
      id,
      authorId,
      title: outline.title[0],
      titleVi: outline.title[1],
      description:
        "Learn what a regression coefficient can show, which assumptions support it, and how to check model results in RStudio. Follow Wooldridge's Introductory Econometrics (8th edition) from economic questions and data through regression, inference, time series, panels and binary outcomes. Nine chapters include original ungraded practice, a timed review, and verified base R labs. A midterm, a final, and an instructor-reviewed capstone consolidate the course. Introductory probability, algebra and economics are recommended.",
      descriptionVi:
        "Học cách đọc hệ số hồi quy, nhận biết các giả định làm cơ sở cho kết luận và kiểm tra kết quả bằng RStudio. Khóa học theo giáo trình Introductory Econometrics của Wooldridge (ấn bản thứ 8), từ câu hỏi kinh tế và dữ liệu đến hồi quy, suy diễn thống kê, chuỗi thời gian, dữ liệu bảng và kết quả nhị phân. Mỗi chương có bài tự luyện không tính điểm, bài ôn tập có giới hạn thời gian và thực hành bằng R cơ bản. Khóa học có bài giữa kỳ, cuối kỳ và bài tổng hợp do giảng viên chấm. Nên biết xác suất, đại số và kinh tế học nhập môn.",
      level: outline.level,
      learnIcon: outline.icon,
      isPublished: false,
      modules: { create: buildEconometricsModules() },
    },
  });
  await validateCourseAssessments(tx, id);
  await tx.learnProvisioning.create({ data: { key: draftKey } });
  return true;
}

export async function releaseEconometricsCourse(tx: Prisma.TransactionClient) {
  await lock(tx);
  const id = econometricsId;
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftKey, releaseKey] } },
    select: { key: true },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftKey) return false;
  const course = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!course || course.isPublished) return false;
  const actual = await courseSequence(tx, id);
  const expected = buildEconometricsModules();
  if (
    actual.length !== expected.length ||
    actual.some(({ id, sessions }, index) => {
      const reference = expected[index]!;
      return (
        id !== reference.id ||
        sessions.length !== reference.sessions.create.length ||
        sessions.some((row, index) => {
          const wanted = reference.sessions.create[index]!;
          return (
            row.id !== wanted.id ||
            row.order !== wanted.order ||
            row.type !== wanted.type ||
            row.assessmentKind !== (wanted.assessmentKind ?? null)
          );
        })
      );
    })
  )
    return false;
  await validateCourseAssessments(tx, id);
  await tx.course.update({
    where: { id },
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
  await tx.learnProvisioning.create({ data: { key: releaseKey } });
  return true;
}
