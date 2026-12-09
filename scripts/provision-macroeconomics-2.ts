import type { Prisma } from "@prisma/client";
import { assessmentContent } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  macroTwoCourse,
  macroTwoDraft,
  macroTwoOpening,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { macroTwoReview } from "../packages/db/prisma/learning-content/macroeconomics-2/review";

const moduleId = (key: string) => `${macroTwoCourse.id}-${key}`;
export const macroTwoDraftMarker = (key: string) =>
  `macroeconomics-2-draft-${key}-v1`;
const draftAdditions = macroTwoDraft.filter(
  ({ key }) => !macroTwoOpening.some((module) => module.key === key),
);
function moduleRow(
  { key, title, lessons }: (typeof macroTwoDraft)[number],
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const id = moduleId(key);
  const scope = [{ title: title[0], titleVi: title[1] }];
  const review = macroTwoReview(key);
  const titleEn = "Section review: " + title[0];
  const titleVi = "Ôn tập chương: " + title[1];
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
        {
          id: `${id}-review`,
          order: lessons.length + 1,
          title: titleEn,
          titleVi,
          type: "EXERCISE_QUIZ",
          assessmentKind: "SECTION_REVIEW",
          ...assessmentContent(scope, "SECTION_REVIEW"),
          learnExercise: {
            create: {
              seconds: review.seconds,
              blueprint: review.blueprint,
            },
          },
          learnBank: {
            create: {
              title: titleEn,
              titleVi,
              questions: {
                createMany: {
                  data: review.questions.map(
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
        },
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
