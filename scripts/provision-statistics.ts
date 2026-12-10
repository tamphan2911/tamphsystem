import type { LearnAssessmentKind, Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { statisticsCurriculum } from "../packages/db/prisma/learning-content/statistics/curriculum";
import {
  statisticsExam,
  statisticsMidtermScope,
  statisticsScope,
} from "../packages/db/prisma/learning-content/statistics/exams";
import { statisticsCourseId as id } from "../packages/db/prisma/learning-content/statistics/model";
import { statisticsSynthesis } from "../packages/db/prisma/learning-content/statistics/synthesis";

const moduleId = (key: string) => `${id}-${key}`;
const marker = `${id}-release-v1`;

export function buildStatisticsModules() {
  const modules = statisticsCurriculum.map(([chapter, review]) => ({
    id: chapter.section.moduleId,
    title: chapter.title[0],
    titleVi: chapter.title[1],
    sessions: chapter.lessons.map(({ key, ...lesson }, i) => ({
      ...lesson,
      id: `${chapter.section.moduleId}-${key}`,
      order: i + 1,
    })),
    review,
  }));
  const placement = assessmentPlacement(modules);
  if (
    !placement ||
    modules.map(({ id }) => id).join() !==
      statisticsScope.map(moduleId).join() ||
    placement.midtermScope.join() !==
      statisticsMidtermScope.map(moduleId).join()
  ) {
    throw new Error("Statistics exam and instructional scopes disagree.");
  }
  const scope = modules.map(({ id, title, titleVi }) => ({
    id,
    title,
    titleVi,
  }));
  return modules.map(({ sessions: lessons, review, ...module }, index) => {
    const sessions: Prisma.SessionCreateWithoutModuleInput[] = [...lessons];
    const append = (
      kind: LearnAssessmentKind,
      sessionId: string,
      bank: ReturnType<typeof statisticsExam>,
      covered: typeof scope,
    ) => {
      const title = assessmentTitle(kind, module);
      sessions.push({
        ...title,
        id: sessionId,
        ...assessmentContent(covered, kind, placement.midtermPercent),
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
    if (module.id === placement.finalModuleId) {
      sessions.push({ ...statisticsSynthesis, order: sessions.length + 1 });
    }
    append("SECTION_REVIEW", `${module.id}-review`, review(), [scope[index]!]);
    if (module.id === placement.midtermModuleId) {
      append(
        "MIDTERM",
        `${id}-midterm`,
        statisticsExam("MIDTERM"),
        scope.slice(0, statisticsMidtermScope.length),
      );
    }
    if (module.id === placement.finalModuleId) {
      append("FINAL", `${id}-final`, statisticsExam("FINAL"), scope);
    }
    return { ...module, order: index + 1, sessions: { create: sessions } };
  });
}

export async function provisionStatistics(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (
    (await tx.course.findUnique({ where: { id }, select: { id: true } })) ||
    (await tx.learnProvisioning.findUnique({
      where: { key: marker },
      select: { key: true },
    }))
  )
    return false;
  const modules = buildStatisticsModules();
  const iconInUse = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      title: "Statistics",
      titleVi: "Thống kê",
      description:
        "Learn to describe data, reason about probability, estimate from samples, test claims, and check a regression before using it. This introductory course follows OpenIntro Statistics with bilingual readings, original exercises and no-code workshops. A spreadsheet is helpful but programming is not required.",
      descriptionVi:
        "Học cách mô tả dữ liệu, suy luận về xác suất, ước lượng từ mẫu, kiểm định nhận định và kiểm tra mô hình hồi quy trước khi dùng. Khóa nhập môn theo giáo trình OpenIntro Statistics, có bài đọc song ngữ, bài tập tự kiểm và thực hành không cần lập trình. Có thể dùng bảng tính để hỗ trợ.",
      level: "BASIC",
      learnIcon: iconInUse ? null : id,
      isPublished: false,
      modules: { create: modules },
    },
  });
  await validateCourseAssessments(tx, id);
  const actual = await courseSequence(tx, id);
  if (
    actual.length !== modules.length ||
    actual.some((module, i) => {
      const expected = modules[i]!;
      return (
        module.id !== expected.id ||
        module.sessions.map(({ id }) => id).join() !==
          expected.sessions.create.map(({ id }) => id).join()
      );
    })
  ) {
    throw new Error(
      "Stored Statistics sequence differs from the reviewed curriculum.",
    );
  }
  await tx.course.update({
    where: { id },
    data: {
      isPublished: true,
      enrollmentCodes: {
        create: {
          code: createEnrollmentCode(),
          label: "Default enrollment code",
        },
      },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}
