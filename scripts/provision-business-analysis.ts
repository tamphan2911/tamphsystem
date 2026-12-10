import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { businessAnalysisCapstone } from "../packages/db/prisma/learning-content/business-analysis/capstone";
import {
  businessExam,
  businessExamId,
  businessExamPlacement,
  businessSequence,
} from "../packages/db/prisma/learning-content/business-analysis/exams";
import { businessDraft } from "../packages/db/prisma/learning-content/business-analysis";
import { baCourseId } from "../packages/db/prisma/learning-content/business-analysis/model";

const releaseMarker = baCourseId + "-release-v1";
const draftMarker = baCourseId + "-draft-v1";
export const businessAnalysisMinimum = 150;
export const businessAnalysisTeachingCount = businessDraft.reduce(
  (total, { lessons }) =>
    total + lessons.filter(({ type }) => type !== "LESSON_INTRODUCTION").length,
  0,
);

const course = {
  id: baCourseId,
  title: "Business Analysis",
  titleVi: "Phân tích nghiệp vụ",
  level: "INTERMEDIATE",
  description:
    "Identify the problem a service should solve, measure its current workflow, and compare changes before committing resources. Gather and verify evidence, manage versioned requirements, and test what is ready to release. The course uses original campus reimbursement cases and spreadsheet exercises. No programming is required; basic spreadsheet skills and comfort with percentages are helpful.",
  descriptionVi:
    "Xác định đúng vấn đề của một dịch vụ, đo cách làm hiện tại và so sánh phương án trước khi quyết định đầu tư. Bạn sẽ thu thập và kiểm chứng thông tin, quản lý phiên bản yêu cầu, rồi thử xem thay đổi đã sẵn sàng áp dụng chưa. Khóa học dùng tình huống hoàn tiền giả lập tại trường và bài thực hành bảng tính. Không cần lập trình; bạn nên biết bảng tính cơ bản và cách đọc tỷ lệ phần trăm.",
  isPublished: false,
} as const;

export type BusinessAnalysisModule = Omit<
  Prisma.ModuleCreateWithoutCourseInput,
  "sessions"
> & {
  id: string;
  sessions: { create: Prisma.SessionCreateWithoutModuleInput[] };
};

export function buildBusinessAnalysisModules(): BusinessAnalysisModule[] {
  const scope = businessDraft.map(({ title: [title, titleVi] }, index) => ({
    id: businessSequence[index]!.id,
    title,
    titleVi,
  }));
  return businessDraft.map(({ lessons, review }, index) => {
    const module = scope[index]!;
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = lessons.map(
      ({ key, ...lesson }, i) => ({
        ...lesson,
        id: module.id + "-" + key,
        order: i + 1,
      }),
    );
    function append(
      kind: LearnAssessmentKind,
      covered: typeof scope,
      bank: ReturnType<typeof businessExam>,
    ) {
      const title = assessmentTitle(kind, module);
      sessions.push({
        ...title,
        ...assessmentContent(
          covered,
          kind,
          businessExamPlacement.midtermPercent,
        ),
        id:
          kind === "SECTION_REVIEW"
            ? module.id + "-review"
            : businessExamId(kind),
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
    append("SECTION_REVIEW", [module], review());
    if (module.id === businessExamPlacement.midtermModuleId) {
      append(
        "MIDTERM",
        scope.filter(({ id }) =>
          businessExamPlacement.midtermScope.includes(id),
        ),
        businessExam("MIDTERM"),
      );
    }
    if (module.id === businessExamPlacement.finalModuleId) {
      append("FINAL", scope, businessExam("FINAL"));
      sessions.push({
        ...businessAnalysisCapstone,
        order: sessions.length + 1,
      });
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

async function lockCourse(tx: Prisma.TransactionClient) {
  const lock = "learn-provision:" + baCourseId;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${lock}))`;
}

export async function provisionBusinessAnalysisDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId || businessAnalysisTeachingCount < businessAnalysisMinimum)
    return false;
  await lockCourse(tx);
  if (
    (await tx.learnProvisioning.count({
      where: { key: { in: [draftMarker, releaseMarker] } },
    })) ||
    (await tx.course.findUnique({
      where: { id: baCourseId },
      select: { id: true },
    }))
  )
    return false;
  await tx.course.create({
    data: {
      ...course,
      authorId,
      modules: { create: buildBusinessAnalysisModules() },
    },
  });
  await validateCourseAssessments(tx, baCourseId);
  await tx.learnProvisioning.create({ data: { key: draftMarker } });
  return true;
}

export async function releaseBusinessAnalysisCourse(
  tx: Prisma.TransactionClient,
) {
  if (businessAnalysisTeachingCount < businessAnalysisMinimum) return false;
  await lockCourse(tx);
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftMarker, releaseMarker] } },
    select: { key: true },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftMarker) return false;
  const saved = await tx.course.findUnique({
    where: { id: baCourseId },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!saved || saved.isPublished) return false;
  const actual = await courseSequence(tx, baCourseId);
  if (
    actual
      .flatMap(({ sessions }) => sessions)
      .filter(
        ({ type }) =>
          type.startsWith("LESSON_") &&
          type !== "LESSON_INTRODUCTION" &&
          type !== "LESSON_EXPLORATION",
      ).length < businessAnalysisMinimum
  )
    return false;
  const planned = buildBusinessAnalysisModules();
  if (
    actual.length !== planned.length ||
    actual.some(({ id, sessions }, i) => {
      const expected = planned[i]!;
      const rows = expected.sessions.create;
      return (
        id !== expected.id ||
        rows.length !== sessions.length ||
        sessions.some((row, j) => {
          const target = rows[j]!;
          return (
            row.id !== target.id ||
            row.order !== target.order ||
            row.type !== target.type ||
            row.assessmentKind !== (target.assessmentKind ?? null)
          );
        })
      );
    })
  )
    return false;
  await validateCourseAssessments(tx, baCourseId);
  await tx.course.update({
    where: { id: baCourseId },
    data: {
      isPublished: true,
      ...(saved._count.enrollmentCodes === 0 && {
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
