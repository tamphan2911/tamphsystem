import type { Prisma } from "@prisma/client";
import {
  assessmentContent,
  assessmentTitle,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { econometricsTwoId as id } from "../packages/db/prisma/learning-content/econometrics-2/model";
import { randomizationReview } from "../packages/db/prisma/learning-content/econometrics-2/randomization-review";
import { randomizationUnit } from "../packages/db/prisma/learning-content/econometrics-2/randomization-unit";
import { graphsReview } from "../packages/db/prisma/learning-content/econometrics-2/graphs-review";
import { graphsUnit } from "../packages/db/prisma/learning-content/econometrics-2/graphs-unit";

export function buildEconometricsTwoFoundations(): Prisma.ModuleCreateWithoutCourseInput {
  return buildUnit(randomizationUnit, randomizationReview(), 1);
}

function buildUnit(
  source: typeof randomizationUnit,
  { blueprint, questions, seconds }: ReturnType<typeof randomizationReview>,
  order: number,
): Prisma.ModuleCreateWithoutCourseInput {
  const { lessons, ...unit } = source;
  const title = assessmentTitle("SECTION_REVIEW", unit);
  return {
    ...unit,
    order,
    sessions: {
      create: [
        ...lessons.map(({ key, ...lesson }, index) => ({
          ...lesson,
          id: `${unit.id}-${key}`,
          order: index + 1,
        })),
        {
          ...title,
          ...assessmentContent([unit], "SECTION_REVIEW"),
          id: `${unit.id}-review`,
          order: lessons.length + 1,
          type: "EXERCISE_QUIZ",
          assessmentKind: "SECTION_REVIEW",
          learnExercise: { create: { blueprint, seconds } },
          learnBank: {
            create: {
              ...title,
              questions: {
                createMany: {
                  data: questions.map(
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

export async function provisionEconometricsTwoDraft(
  tx: Prisma.TransactionClient,
  authorId?: string,
) {
  if (!authorId) return false;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  if (await tx.course.findUnique({ where: { id }, select: { id: true } }))
    return false;
  const used = await tx.course.findUnique({
    where: { learnIcon: id },
    select: { id: true },
  });
  await tx.course.create({
    data: {
      id,
      authorId,
      level: "ADVANCED",
      isPublished: false,
      title: "Econometrics II",
      titleVi: "Kinh tế lượng II",
      description:
        "Study advanced econometric research designs with Scott Cunningham's Causal Inference: The Remix. Define an estimand, defend the assumptions behind a comparison, and use R to reproduce and challenge the evidence. Econometrics I or equivalent regression and inference skills are expected.",
      descriptionVi:
        "Học thiết kế nghiên cứu kinh tế lượng nâng cao theo sách Causal Inference: The Remix của Scott Cunningham. Xác định đại lượng cần ước lượng, giải thích giả định của phép so sánh rồi dùng R để tái tạo và kiểm tra bằng chứng. Nên học Kinh tế lượng I hoặc đã biết hồi quy và suy luận thống kê ở mức tương đương.",
      learnIcon: used ? null : id,
      modules: { create: buildEconometricsTwoFoundations() },
    },
  });
  return true;
}

export async function provisionEconometricsTwoGraphs(
  tx: Prisma.TransactionClient,
) {
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${"learn-provision:" + id}))`;
  const course = await tx.course.findUnique({
    where: { id },
    select: {
      isPublished: true,
      modules: { select: { id: true, order: true } },
    },
  });
  if (
    !course ||
    course.isPublished ||
    course.modules.length !== 1 ||
    course.modules[0]?.id !== randomizationUnit.id ||
    course.modules[0].order !== 1
  )
    return false;
  await tx.course.update({
    where: { id },
    data: { modules: { create: buildUnit(graphsUnit, graphsReview(), 2) } },
  });
  return true;
}
