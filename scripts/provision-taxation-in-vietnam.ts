import type { Prisma, LearnAssessmentKind } from "@prisma/client";
import {
  assessmentContent,
  assessmentPlacement,
  assessmentTitle,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import { taxAssessment } from "../packages/db/prisma/learning-content/taxation-in-vietnam/assessment";
import {
  taxCurriculum,
  taxDescription,
  taxModuleId,
  taxTitle,
  taxUnits,
} from "../packages/db/prisma/learning-content/taxation-in-vietnam/curriculum";
import { administration } from "../packages/db/prisma/learning-content/taxation-in-vietnam/compliance";
import { opening } from "../packages/db/prisma/learning-content/taxation-in-vietnam/lesson";
import { taxCourseId as id } from "../packages/db/prisma/learning-content/taxation-in-vietnam/sources";

type ModuleLabel = { id: string; title: string; titleVi: string };

const createAssessment = (
  sessionId: string,
  kind: LearnAssessmentKind,
  scope: ModuleLabel[],
  keys: string[],
  order: number,
  percent?: number,
): Prisma.SessionCreateWithoutModuleInput => {
  const { blueprint, questions, seconds } = taxAssessment(
    sessionId,
    keys,
    kind,
  );
  const title = assessmentTitle(kind, scope.at(-1)!);
  return {
    ...title,
    ...assessmentContent(scope, kind, percent),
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
            data: questions.map((row) => ({
              ...row,
              definition: row.definition as Prisma.InputJsonValue,
              definitionVi: row.definitionVi as Prisma.InputJsonValue,
            })),
          },
        },
      },
    },
  };
};

export function buildTaxationCourse() {
  const placement = assessmentPlacement(taxCurriculum);
  if (!placement || placement.midtermScope.length !== 6)
    throw new Error("Unexpected tax exam scope");
  const moduleKeys = taxUnits.map(({ key }) => key);
  return taxCurriculum.map(
    (
      { sessions, ...module },
      index,
    ): Prisma.ModuleCreateWithoutCourseInput => ({
      ...module,
      order: index + 1,
      sessions: {
        create: [
          ...sessions.map((session, i) => ({ ...session, order: i + 1 })),
          createAssessment(
            `${module.id}-review`,
            "SECTION_REVIEW",
            [module],
            [moduleKeys[index]!],
            sessions.length + 1,
          ),
          ...(module.id === placement.midtermModuleId
            ? [
                createAssessment(
                  `${id}-midterm`,
                  "MIDTERM",
                  taxCurriculum.slice(0, index + 1),
                  moduleKeys.slice(0, index + 1),
                  sessions.length + 2,
                  placement.midtermPercent,
                ),
              ]
            : []),
          ...(module.id === placement.finalModuleId
            ? [
                createAssessment(
                  `${id}-final`,
                  "FINAL",
                  taxCurriculum,
                  moduleKeys,
                  sessions.length + 2,
                ),
              ]
            : []),
        ],
      },
    }),
  );
}

export async function provisionTaxationInVietnam(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const existingIcon = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "INTERMEDIATE",
      isPublished: false,
      learnIcon: existingIcon ? null : id,
      title: taxTitle[0],
      titleVi: taxTitle[1],
      description: taxDescription[0],
      descriptionVi: taxDescription[1],
      modules: { create: buildTaxationCourse() },
    },
  });
  await validateCourseAssessments(tx, id);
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
  await tx.learnProvisioning.create({ data: { key: `${id}:release-v1` } });
  return true;
}

export async function alignTaxationTextbookMap(tx: Prisma.TransactionClient) {
  const key = `${id}:textbook-map-v2`;
  if (
    !(await tx.learnProvisioning.findUnique({
      where: { key: `${id}:release-v1` },
    })) ||
    (await tx.learnProvisioning.findUnique({ where: { key } }))
  )
    return;
  await tx.session.updateMany({
    where: {
      id: `${taxModuleId(administration.key)}-overview`,
      content: opening(administration, 0, true, true),
      contentVi: opening(administration, 1, true, true),
    },
    data: {
      content: opening(administration, 0),
      contentVi: opening(administration, 1),
    },
  });
  await tx.learnProvisioning.create({ data: { key } });
}
