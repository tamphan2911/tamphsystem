import type { Prisma } from "@prisma/client";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  buildResearchMethods,
  researchMethods,
  researchPracticeInstructions,
} from "../packages/db/prisma/learning-content/research-methods";
import { researchPracticeBlueprint } from "../packages/db/prisma/learning-content/research-methods/bank";
import type { ResearchKey } from "../packages/db/prisma/learning-content/research-methods/bank";
import { judgments } from "../packages/db/prisma/learning-content/research-methods/judgments";
import {
  researchEnrichment,
  researchFinalProject,
} from "../packages/db/prisma/learning-content/research-methods/final-project";
import {
  assessmentContent,
  assessmentPlacement,
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { recalculateProvisionedProgress } from "./provision-course-assessments";

export async function provisionResearchMethods(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  const marker = "research-methods-finance-uel-v1";
  if (
    !authorId ||
    (await tx.learnProvisioning.findUnique({ where: { key: marker } }))
  )
    return false;
  if (await tx.course.count({ where: { id: researchMethods.id } }))
    return false;
  await tx.course.create({
    data: {
      ...researchMethods,
      authorId,
      enrollmentCodes: {
        create: {
          code: createEnrollmentCode(),
          label: "Default enrollment code",
        },
      },
      modules: {
        create: buildResearchMethods().map((section, i) => {
          const prefix = `${researchMethods.id}-${section.key}`;
          return {
            id: prefix,
            order: i + 1,
            title: section.title[0],
            titleVi: section.title[1],
            sessions: {
              create: [
                ...section.sessions.map(({ key, ...item }, order) => ({
                  ...item,
                  id: `${prefix}-${key}`,
                  order: order + 1,
                })),
                {
                  id: prefix + "-practice",
                  title: "Research practice: " + section.title[0],
                  titleVi: "Luyện tập nghiên cứu: " + section.title[1],
                  order: section.sessions.length + 1,
                  type: "EXERCISE_QUIZ",
                  ...researchPracticeInstructions,
                  learnExercise: {
                    create: {
                      seconds: 18 * 60,
                      blueprint: researchPracticeBlueprint,
                    },
                  },
                  learnBank: {
                    create: {
                      title: section.title[0],
                      titleVi: section.title[1],
                      questions: {
                        createMany: {
                          data: section.questions.map((row) => ({
                            ...row,
                            definition: row.definition as Prisma.InputJsonValue,
                            definitionVi:
                              row.definitionVi as Prisma.InputJsonValue,
                          })),
                        },
                      },
                    },
                  },
                },
              ],
            },
          };
        }),
      },
    },
  });
  await tx.learnProvisioning.create({ data: { key: marker } });
  return true;
}

export async function expandResearchMethods(tx: Prisma.TransactionClient) {
  const marker = "research-methods-finance-uel-project-v2";
  if (
    (await tx.learnProvisioning.findUnique({ where: { key: marker } })) ||
    !(await tx.learnProvisioning.findUnique({
      where: { key: "research-methods-finance-uel-v1" },
    }))
  )
    return;
  const courseId = researchMethods.id;
  const modules = await courseSequence(tx, courseId);
  const before = assessmentPlacement(modules);
  if (!before) return;
  for (const [index, module] of modules.entries()) {
    const key = module.id.slice(courseId.length + 1) as ResearchKey;
    if (!Object.hasOwn(judgments, key)) continue;
    const additions = researchEnrichment(key, index);
    await tx.session.createMany({
      data: additions.map(({ key, ...item }) => ({
        ...item,
        id: `${module.id}-project-prep-${key}`,
        moduleId: module.id,
        order: 0,
      })),
    });
    const all = module.sessions.map(({ id }) => id);
    const practice = all.indexOf(`${module.id}-practice`);
    const review = module.sessions.findIndex(
      (s) => s.assessmentKind === "SECTION_REVIEW",
    );
    const end = practice >= 0 ? practice : review < 0 ? all.length : review;
    const slots = [Math.min(2, end), Math.min(Math.max(2, end - 1), end), end];
    for (let i = additions.length - 1; i >= 0; i--)
      all.splice(
        slots[i] ?? end,
        0,
        `${module.id}-project-prep-${additions[i]!.key}`,
      );
    const isFinalModule = module.id === before.finalModuleId;
    if (isFinalModule) {
      await tx.session.create({
        data: {
          ...researchFinalProject,
          moduleId: module.id,
          order: all.length + 1,
        },
      });
    }
    for (const [offset, id] of all.entries()) {
      if (module.sessions.find((item) => item.id === id)?.order !== offset + 1)
        await tx.session.update({ where: { id }, data: { order: offset + 1 } });
    }
  }
  const updated = await courseSequence(tx, courseId);
  const after = assessmentPlacement(updated);
  if (!after || before.midtermModuleId !== after.midtermModuleId)
    throw new Error(
      "The expanded research curriculum must preserve the existing midterm scope.",
    );
  if (before.midtermPercent !== after.midtermPercent) {
    const scope = modules.filter((item) =>
      before.midtermScope.includes(item.id),
    );
    const original = assessmentContent(scope, "MIDTERM", before.midtermPercent);
    await tx.session.updateMany({
      where: {
        moduleId: before.midtermModuleId,
        assessmentKind: "MIDTERM",
        ...original,
      },
      data: assessmentContent(scope, "MIDTERM", after.midtermPercent),
    });
  }
  await validateCourseAssessments(tx, courseId);
  await recalculateProvisionedProgress(tx, courseId);
  await tx.learnProvisioning.create({ data: { key: marker } });
}
