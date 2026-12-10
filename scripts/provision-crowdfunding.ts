import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { crowdCapstone } from "../packages/db/prisma/learning-content/crowdfunding/capstone";
import {
  crowdExam,
  crowdExamId,
  crowdExamPlacement,
  crowdSequence,
} from "../packages/db/prisma/learning-content/crowdfunding/exams";
import {
  crowdBaseDraft,
  crowdDraft,
} from "../packages/db/prisma/learning-content/crowdfunding";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

const draftMarker = crowdCourseId + "-draft-v1";
const releaseMarker = crowdCourseId + "-release-v1";
const minimumTeachingSessions = 150;
const previousTitle = "Crowdfunding and Crowd Markets";
const previousTitleVi = "Gọi vốn cộng đồng và thị trường cộng đồng";

const course = {
  id: crowdCourseId,
  title: "Crowd funding",
  titleVi: "Gọi vốn cộng đồng",
  level: "INTERMEDIATE",
  learnIcon: "crowd-markets",
  description:
    "Compare crowdfunding contracts, audit settlement and payout, and evaluate credit and network evidence. Work through original cases in a spreadsheet; no coding or real money is required. Introductory economics, financial math and basic chart reading are helpful. Primary text: Advances in Crowdfunding: Research and Practice, edited by Shneor, Zhao and Flåten.",
  descriptionVi:
    "So sánh các hình thức gọi vốn cộng đồng, đối chiếu tiền thực thu và tiền chuyển, rồi phân tích dữ liệu tín dụng và mạng lưới. Các tình huống thực hành dùng bảng tính; không cần lập trình hay tiền thật. Kiến thức nhập môn về kinh tế, toán tài chính và cách đọc biểu đồ sẽ giúp bạn theo bài. Giáo trình chính: Advances in Crowdfunding: Research and Practice, do Shneor, Zhao và Flåten chủ biên.",
  isPublished: false,
} as const;

export async function renameCrowdfundingCourse(tx: Prisma.TransactionClient) {
  const current = await tx.course.findUnique({
    where: { id: crowdCourseId },
    select: { title: true, titleVi: true, updatedAt: true },
  });
  if (
    !current ||
    (current.title !== previousTitle && current.titleVi !== previousTitleVi)
  )
    return 0;

  const { count } = await tx.course.updateMany({
    where: { id: crowdCourseId, ...current },
    data: {
      ...(current.title === previousTitle && { title: course.title }),
      ...(current.titleVi === previousTitleVi && { titleVi: course.titleVi }),
      updatedAt: current.updatedAt,
    },
  });
  return count;
}

export function buildCrowdfundingModules({
  legacy = false,
} = {}): Prisma.ModuleCreateWithoutCourseInput[] {
  const scope = crowdDraft.map(({ title: [title, titleVi] }, index) => ({
    id: crowdSequence[index]!.id,
    title,
    titleVi,
  }));
  return (legacy ? crowdBaseDraft : crowdDraft).map(
    ({ lessons, review }, index) => {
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
        coverage: typeof scope,
        bank: ReturnType<typeof crowdExam>,
      ) {
        const title = assessmentTitle(kind, module);
        sessions.push({
          ...title,
          ...assessmentContent(
            coverage,
            kind,
            crowdExamPlacement.midtermPercent,
          ),
          id:
            kind === "SECTION_REVIEW"
              ? module.id + "-review"
              : crowdExamId(kind),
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
      if (module.id === crowdExamPlacement.midtermModuleId) {
        const covered = scope.filter(({ id }) =>
          crowdExamPlacement.midtermScope.includes(id),
        );
        append("MIDTERM", covered, crowdExam("MIDTERM", { legacy }));
      }
      if (module.id === crowdExamPlacement.finalModuleId) {
        append("FINAL", scope, crowdExam("FINAL", { legacy }));
        sessions.push({ ...crowdCapstone, order: sessions.length + 1 });
      }
      return { ...module, order: index + 1, sessions: { create: sessions } };
    },
  );
}

type PlannedSession = Prisma.SessionCreateWithoutModuleInput;
const plannedSessions = (module: Prisma.ModuleCreateWithoutCourseInput) =>
  module.sessions!.create as PlannedSession[];

export async function extendCrowdfundingDraft(tx: Prisma.TransactionClient) {
  const saved = await tx.course.findUnique({
    where: { id: crowdCourseId },
    select: { isPublished: true },
  });
  if (!saved || saved.isPublished) return false;
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftMarker, releaseMarker] } },
  });
  if (markers.length !== 1 || markers[0]!.key !== draftMarker) return false;

  const current = await courseSequence(tx, crowdCourseId);
  const before = buildCrowdfundingModules({ legacy: true });
  if (
    current.length !== before.length ||
    current.some(({ id, sessions }, i) => {
      const previous = plannedSessions(before[i]!);
      return (
        id !== before[i]!.id ||
        sessions.length !== previous.length ||
        sessions.some(
          (row, j) =>
            row.id !== previous[j]!.id ||
            row.type !== previous[j]!.type ||
            row.assessmentKind !== (previous[j]!.assessmentKind ?? null),
        )
      );
    })
  )
    return false;

  // Preserve earned completions when required sessions are inserted into a draft.
  const completed = await tx.enrollment.findMany({
    where: { courseId: crowdCourseId, progressPercentage: 100 },
    select: { userId: true, completedAt: true },
  });
  const planned = buildCrowdfundingModules();
  const newIds: string[] = [];
  for (const [i, snapshot] of current.entries()) {
    const oldPlan = new Map(
      plannedSessions(before[i]!).map((row) => [row.id, row]),
    );
    for (const row of plannedSessions(planned[i]!)) {
      const old = oldPlan.get(row.id);
      if (!old) {
        await tx.session.create({
          data: { ...row, module: { connect: { id: snapshot.id } } },
        });
        newIds.push(row.id!);
        continue;
      }
      if (old.order !== row.order)
        await tx.session.update({
          where: { id: row.id },
          data: { order: row.order },
        });
      if (old.content !== row.content || old.contentVi !== row.contentVi) {
        await tx.session.updateMany({
          where: { id: row.id, content: old.content, contentVi: old.contentVi },
          data: { content: row.content, contentVi: row.contentVi },
        });
      }
      const items = row.learnBank?.create?.questions?.createMany?.data;
      const previous = old.learnBank?.create?.questions?.createMany?.data;
      if (!Array.isArray(items) || !Array.isArray(previous)) continue;
      const earlier = new Set(previous.map(({ id }) => id));
      const additions = items.filter(({ id }) => !earlier.has(id));
      if (!additions.length) continue;
      const bank = await tx.learnTestBank.findUniqueOrThrow({
        where: { sessionId: row.id },
      });
      await tx.learnBankQuestion.createMany({
        data: additions.map((item) => ({ ...item, bankId: bank.id })),
        skipDuplicates: true,
      });
    }
  }
  await tx.sessionCompletion.createMany({
    data: completed.flatMap(({ userId, completedAt }) =>
      newIds.map((sessionId) => ({
        courseId: crowdCourseId,
        userId,
        sessionId,
        method: "LEGACY" as const,
        ...(completedAt && { completedAt }),
      })),
    ),
    skipDuplicates: true,
  });
  await recalculateProvisionedProgress(tx, crowdCourseId);
  await validateCourseAssessments(tx, crowdCourseId);
  return true;
}

export async function provisionCrowdfundingDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (
    !authorId ||
    (await tx.course.findUnique({
      where: { id: crowdCourseId },
      select: { id: true },
    }))
  ) {
    return false;
  }
  await tx.course.create({
    data: {
      ...course,
      learnIcon: (await tx.course.findUnique({
        where: { learnIcon: course.learnIcon },
        select: { id: true },
      }))
        ? null
        : course.learnIcon,
      authorId,
      modules: { create: buildCrowdfundingModules() },
    },
  });
  await validateCourseAssessments(tx, crowdCourseId);
  await tx.learnProvisioning.create({ data: { key: draftMarker } });
  return true;
}

export async function releaseCrowdfundingCourse(tx: Prisma.TransactionClient) {
  const markers = await tx.learnProvisioning.findMany({
    where: { key: { in: [draftMarker, releaseMarker] } },
    select: { key: true },
  });
  if (markers.length !== 1 || markers[0]?.key !== draftMarker) return false;

  const draft = await tx.course.findUnique({
    where: { id: crowdCourseId },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (!draft || draft.isPublished) return false;

  const actual = await courseSequence(tx, crowdCourseId);
  const teachingSessions = actual
    .flatMap(({ sessions }) => sessions)
    .filter(
      ({ type }) => type.startsWith("LESSON_") && type !== "LESSON_EXPLORATION",
    );
  if (teachingSessions.length < minimumTeachingSessions) return false;
  const planned = buildCrowdfundingModules();
  if (
    actual.length !== planned.length ||
    actual.some(({ id, sessions }, i) => {
      const expected = planned[i]!;
      const required = Array.isArray(expected.sessions?.create)
        ? expected.sessions.create
        : [];
      return (
        id !== expected.id ||
        sessions.length !== required.length ||
        sessions.some((row, j) => {
          const session = required[j]!;
          return (
            row.id !== session.id ||
            row.type !== session.type ||
            row.assessmentKind !== (session.assessmentKind ?? null)
          );
        })
      );
    })
  )
    return false;

  await validateCourseAssessments(tx, crowdCourseId);
  await tx.course.update({
    where: { id: crowdCourseId },
    data: {
      isPublished: true,
      ...(draft._count.enrollmentCodes === 0 && {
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
