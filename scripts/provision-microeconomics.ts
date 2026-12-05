import type { Prisma } from "@prisma/client";
import {
  buildMicroeconomics,
  microBlueprint,
  microeconomics,
  quizInstructions,
} from "../packages/db/prisma/learning-content/microeconomics";

const json = (value: unknown) => value as Prisma.InputJsonValue;

export async function provisionMicroeconomics(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  const key = "microeconomics-eco1001-v1";
  if (!authorId || (await tx.learnProvisioning.findUnique({ where: { key } })))
    return;

  // Never take over a manually authored course with the same slug.
  if (
    await tx.course.findUnique({
      where: { id: microeconomics.id },
      select: { id: true },
    })
  ) {
    console.warn(
      "Microeconomics provisioning skipped: the course slug already exists.",
    );
    return;
  }
  const chapters = buildMicroeconomics();
  await tx.course.create({
    data: {
      ...microeconomics,
      authorId,
      learnIcon: "microeconomics",
      isPublished: true,
      modules: {
        create: chapters.map(({ key, title, lessons, quizzes }, index) => {
          const prefix = `microeconomics-${key}`;
          return {
            id: prefix,
            title: title[0],
            titleVi: title[1],
            order: index + 1,
            sessions: {
              create: [
                ...lessons.map(({ key, ...lesson }, order) => ({
                  ...lesson,
                  id: `${prefix}-${key}`,
                  type: "LESSON_TEXT" as const,
                  order: order + 1,
                })),
                ...quizzes.map(({ key, title, questions, minutes }, order) => ({
                  id: `${prefix}-${key}`,
                  title: title[0],
                  titleVi: title[1],
                  content: quizInstructions(0),
                  contentVi: quizInstructions(1),
                  type: "EXERCISE_QUIZ" as const,
                  order: lessons.length + order + 1,
                  learnExercise: {
                    create: {
                      seconds: minutes * 60,
                      blueprint: json(microBlueprint),
                    },
                  },
                  learnBank: {
                    create: {
                      title: `Question bank: ${title[0]}`,
                      titleVi: `Ngân hàng câu hỏi: ${title[1]}`,
                      questions: {
                        createMany: {
                          data: questions.map((question) => ({
                            ...question,
                            definition: json(question.definition),
                            definitionVi: json(question.definitionVi),
                          })),
                        },
                      },
                    },
                  },
                })),
              ],
            },
          };
        }),
      },
    },
  });
  await tx.learnProvisioning.create({ data: { key } });
}
