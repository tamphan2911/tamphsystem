import type { Prisma } from "@prisma/client";
import { assessmentContent } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  macroTwoCourse,
  macroTwoDraft,
  macroTwoOpening,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { macroTwoReview } from "../packages/db/prisma/learning-content/macroeconomics-2/review";

const moduleId = (key: string) => `${macroTwoCourse.id}-${key}`;
export const macroTwoInflationMarker = "macroeconomics-2-draft-inflation-v1";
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
    await tx.learnProvisioning.create({
      data: { key: macroTwoInflationMarker },
    });
    return true;
  }
  if (saved.isPublished) return false;
  if (
    await tx.learnProvisioning.findUnique({
      where: { key: macroTwoInflationMarker },
    })
  )
    return false;
  const ids = new Set(saved.modules.map(({ id }) => id));
  if (!macroTwoOpening.every(({ key }) => ids.has(moduleId(key)))) return false;
  const added = macroTwoDraft.filter(({ key }) => !ids.has(moduleId(key)));
  const last = Math.max(...saved.modules.map(({ order }) => order));
  for (const [i, module] of added.entries()) {
    await tx.module.create({
      data: { ...moduleRow(module, last + i + 1), courseId: macroTwoCourse.id },
    });
  }
  await tx.learnProvisioning.create({ data: { key: macroTwoInflationMarker } });
  return added.length > 0;
}
