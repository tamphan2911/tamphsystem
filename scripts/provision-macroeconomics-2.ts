import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  macroTwoCourse,
  macroTwoDraft,
  macroTwoOpening,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import {
  macroTwoExam,
  macroTwoReview,
} from "../packages/db/prisma/learning-content/macroeconomics-2/review";
import { macroTwoCapstone } from "../packages/db/prisma/learning-content/macroeconomics-2/capstone";
import { recalculateProvisionedProgress } from "./provision-course-assessments";
import { macroTwoBriefs } from "../packages/db/prisma/learning-content/macroeconomics-2/introductions";

const moduleId = (key: string) => `${macroTwoCourse.id}-${key}`;
export const macroTwoDraftMarker = (key: string) =>
  `macroeconomics-2-draft-${key}-v1`;
const assessmentsMarker = macroTwoDraftMarker("assessments");
const releaseMarker = "macroeconomics-2-release-v1";
const draftAdditions = macroTwoDraft.filter(
  ({ key }) => !macroTwoOpening.some((module) => module.key === key),
);
function assessmentRow(
  id: string,
  order: number,
  kind: "SECTION_REVIEW" | "MIDTERM" | "FINAL",
  scope: { title: string; titleVi: string | null }[],
  bank: ReturnType<typeof macroTwoReview>,
  percent?: number,
): Prisma.SessionCreateWithoutModuleInput {
  return {
    ...assessmentTitle(kind, scope[0]!),
    ...assessmentContent(scope, kind, percent),
    id,
    order,
    type: "EXERCISE_QUIZ",
    assessmentKind: kind,
    learnExercise: {
      create: { seconds: bank.seconds, blueprint: bank.blueprint },
    },
    learnBank: {
      create: {
        ...assessmentTitle(kind, scope[0]!),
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
  };
}
function moduleRow(
  { key, title, lessons }: (typeof macroTwoDraft)[number],
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const id = moduleId(key);
  const scope = [{ title: title[0], titleVi: title[1] }];
  return {
    id,
    order,
    ...scope[0]!,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, index) => ({
          ...lesson,
          id: `${id}-${key}`,
          order: index + 1,
        })),
        assessmentRow(
          `${id}-review`,
          lessons.length + 1,
          "SECTION_REVIEW",
          scope,
          macroTwoReview(key),
        ),
      ],
    },
  };
}

export async function provisionMacroeconomicsTwoDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  const saved = await tx.course.findUnique({
    where: { id: macroTwoCourse.id },
    select: {
      isPublished: true,
      modules: { select: { id: true, order: true } },
    },
  });
  if (!saved) {
    if (!authorId) return false;
    await tx.course.create({
      data: {
        ...macroTwoCourse,
        isPublished: false,
        authorId,
        modules: {
          create: macroTwoDraft.map((module, i) => moduleRow(module, i + 1)),
        },
      },
    });
    await tx.learnProvisioning.createMany({
      data: draftAdditions.map(({ key }) => ({
        key: macroTwoDraftMarker(key),
      })),
      skipDuplicates: true,
    });
    return true;
  }
  if (saved.isPublished) return false;
  const ids = new Set(saved.modules.map(({ id }) => id));
  if (!macroTwoOpening.every(({ key }) => ids.has(moduleId(key)))) return false;
  const provisioned = await tx.learnProvisioning.findMany({
    where: {
      key: { in: draftAdditions.map(({ key }) => macroTwoDraftMarker(key)) },
    },
    select: { key: true },
  });
  const seen = new Set(provisioned.map(({ key }) => key));
  let order = Math.max(...saved.modules.map((module) => module.order));
  let added = false;
  for (const module of draftAdditions) {
    const marker = macroTwoDraftMarker(module.key);
    if (seen.has(marker)) continue;
    if (!ids.has(moduleId(module.key))) {
      await tx.module.create({
        data: { ...moduleRow(module, ++order), courseId: macroTwoCourse.id },
      });
      added = true;
    }
    await tx.learnProvisioning.create({ data: { key: marker } });
  }
  return added;
}

export async function provisionMacroeconomicsTwoAssessments(
  tx: Prisma.TransactionClient,
) {
  const id = macroTwoCourse.id;
  const course = await tx.course.findUnique({
    where: { id },
    select: { isPublished: true },
  });
  if (
    !course ||
    course.isPublished ||
    (await tx.learnProvisioning.findUnique({
      where: { key: assessmentsMarker },
    }))
  )
    return false;
  const modules = await courseSequence(tx, id);
  const expected = macroTwoDraft.map(({ key }) => moduleId(key));
  if (
    modules.length !== expected.length ||
    modules.some(
      ({ id, sessions }, i) =>
        id !== expected[i] ||
        sessions.at(-1)?.assessmentKind !== "SECTION_REVIEW" ||
        sessions.some(
          (s) =>
            s.type === "PROJECT" ||
            s.assessmentKind === "MIDTERM" ||
            s.assessmentKind === "FINAL",
        ),
    )
  )
    return false;
  const plan = assessmentPlacement(modules);
  if (!plan) return false;
  for (const { kind, targetId, coverage } of [
    {
      kind: "MIDTERM" as const,
      targetId: plan.midtermModuleId,
      coverage: modules.filter((m) => plan.midtermScope.includes(m.id)),
    },
    { kind: "FINAL" as const, targetId: plan.finalModuleId, coverage: modules },
  ]) {
    const keys = macroTwoDraft
      .filter((m) => coverage.some((c) => c.id === moduleId(m.key)))
      .map((m) => m.key);
    const target = modules.find((m) => m.id === targetId)!;
    const next = target.sessions.at(-1)!.order + 1;
    const exam = assessmentRow(
      `${id}-${kind.toLowerCase()}`,
      next,
      kind,
      coverage,
      macroTwoExam(kind, keys),
      plan.midtermPercent,
    );
    await tx.session.create({
      data: { ...exam, module: { connect: { id: targetId } } },
    });
    if (kind === "FINAL")
      await tx.session.create({
        data: { ...macroTwoCapstone, moduleId: targetId, order: next + 1 },
      });
  }
  await recalculateProvisionedProgress(tx, id);
  await tx.learnProvisioning.create({ data: { key: assessmentsMarker } });
  return true;
}

export async function releaseMacroeconomicsTwo(tx: Prisma.TransactionClient) {
  const id = macroTwoCourse.id;
  if (await tx.learnProvisioning.findUnique({ where: { key: releaseMarker } }))
    return false;
  const course = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      _count: { select: { enrollmentCodes: true } },
    },
  });
  if (
    !course ||
    course.isPublished ||
    !(await tx.learnProvisioning.findUnique({
      where: { key: assessmentsMarker },
    }))
  )
    return false;
  const modules = await courseSequence(tx, id);
  const listed = modules.flatMap((module) => module.sessions);
  const seen = new Set(listed.map((session) => session.id));
  const required = macroTwoDraft.flatMap(({ key, lessons }) =>
    lessons.map((lesson) => `${moduleId(key)}-${lesson.key}`),
  );
  if (
    modules.length !== macroTwoDraft.length ||
    required.some((sessionId) => !seen.has(sessionId)) ||
    !listed.some(
      ({ id, type }) => id === macroTwoCapstone.id && type === "PROJECT",
    )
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
  await tx.learnProvisioning.create({ data: { key: releaseMarker } });
  return true;
}

export async function provisionMacroeconomicsTwoIntroductions(
  tx: Prisma.TransactionClient,
) {
  const id = macroTwoCourse.id;
  const marker = macroTwoDraftMarker("section-introductions");
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: releaseMarker },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return false;
  const modules = await courseSequence(tx, id);
  const expected = macroTwoDraft.map(({ key }) => moduleId(key));
  if (
    modules.length !== expected.length ||
    modules.some((m, i) => m.id !== expected[i])
  )
    return false;
  await validateCourseAssessments(tx, id);
  const completed = await tx.enrollment.findMany({
    where: { courseId: id, progressPercentage: 100 },
    select: { userId: true, completedAt: true },
  });
  const additions: string[] = [];
  for (const [index, module] of modules.entries()) {
    if (module.sessions.some((s) => s.type === "LESSON_INTRODUCTION")) continue;
    const { key } = macroTwoDraft[index]!;
    const introId = module.id + "-introduction";
    await tx.session.create({
      data: {
        id: introId,
        moduleId: module.id,
        order: (module.sessions[0]?.order ?? 1) - 1,
        title: "Section introduction: " + module.title,
        titleVi: "Giới thiệu chương: " + (module.titleVi ?? module.title),
        ...macroTwoStockIntroduction(key),
        type: "LESSON_INTRODUCTION",
        estimatedMinutes: 6,
      },
    });
    additions.push(introId);
  }
  if (additions.length) {
    // The added orientation must not revoke a previously earned course completion.
    await tx.sessionCompletion.createMany({
      data: completed.flatMap(({ userId, completedAt }) =>
        additions.map((sessionId) => ({
          userId,
          sessionId,
          courseId: id,
          method: "LEGACY",
          ...(completedAt && { completedAt }),
        })),
      ),
      skipDuplicates: true,
    });
    await recalculateProvisionedProgress(tx, id);
    await validateCourseAssessments(tx, id);
  }
  await tx.learnProvisioning.create({ data: { key: marker } });
  return !!additions.length;
}

export function macroTwoStockIntroduction(
  key: (typeof macroTwoDraft)[number]["key"],
) {
  const { lessons } = macroTwoDraft.find((module) => module.key === key)!;
  const [context, outcome] = macroTwoBriefs[key];
  const body = (lang: 0 | 1) =>
    [
      lang ? "## Nội dung chương" : "## Topics covered",
      ...lessons.map((lesson) => "- " + (lang ? lesson.titleVi : lesson.title)),
      lang ? "## Tình huống" : "## Case",
      context[lang],
      lang ? "## Kết quả cần đạt" : "## What you will do",
      outcome[lang],
    ].join("\n\n");
  return { content: body(0), contentVi: body(1) };
}
