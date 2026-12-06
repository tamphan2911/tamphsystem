import type { Prisma } from "@prisma/client";
import { createEnrollmentCode } from "../apps/web/sites/learn/lib/enrollmentCodes";
import {
  buildResearchMethods,
  researchMethods,
  researchPracticeInstructions,
} from "../packages/db/prisma/learning-content/research-methods";
import { researchPracticeBlueprint } from "../packages/db/prisma/learning-content/research-methods/bank";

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
