import type { Prisma } from "@prisma/client";
import { assessmentContent } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  macroTwoCourse,
  macroTwoOpening,
} from "../packages/db/prisma/learning-content/macroeconomics-2";
import { openingReview } from "../packages/db/prisma/learning-content/macroeconomics-2/review";

export async function provisionMacroeconomicsTwoDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (
    !authorId ||
    (await tx.course.findUnique({
      where: { id: macroTwoCourse.id },
      select: { id: true },
    }))
  )
    return false;

  await tx.course.create({
    data: {
      ...macroTwoCourse,
      isPublished: false,
      authorId,
      modules: {
        create: macroTwoOpening.map(({ key, title, lessons }, i) => {
          const id = `${macroTwoCourse.id}-${key}`;
          const scope = [{ title: title[0], titleVi: title[1] }];
          const review = openingReview(key);
          const titleEn = "Section review: " + title[0];
          const titleVi = "Ôn tập chương: " + title[1];
          return {
            id,
            order: i + 1,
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
                                definitionVi:
                                  definitionVi as Prisma.InputJsonValue,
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
        }),
      },
    },
  });
  return true;
}
