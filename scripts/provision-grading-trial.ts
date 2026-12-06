import type { Prisma } from "@prisma/client";
import {
  gradingTrialCourse,
  gradingTrialSession,
  gradingTrialTitle,
} from "../apps/web/sites/learn/lib/gradingTrial";
import { QUESTION_ROTATION } from "../apps/web/sites/learn/lib/exerciseRules";

const titleVi = "Kiểm tra chấm bài song ngữ";

export async function provisionGradingTrial(
  tx: Prisma.TransactionClient,
  ownerId: string,
) {
  await tx.course.upsert({
    where: { id: gradingTrialCourse },
    update: {},
    create: {
      id: gradingTrialCourse,
      title: gradingTrialTitle,
      titleVi,
      authorId: ownerId,
      isPublished: false,
      enrollments: { create: { userId: ownerId } },
      modules: {
        create: {
          title: gradingTrialTitle,
          titleVi,
          order: 1,
          sessions: {
            create: {
              id: gradingTrialSession,
              title: gradingTrialTitle,
              titleVi,
              type: "EXERCISE_QUIZ",
              order: 1,
              learnExercise: {
                create: {
                  seconds: 600,
                  blueprint: [
                    {
                      kind: "SHORT_ANSWER",
                      difficulty: "EASY",
                      count: 1,
                      points: 4,
                    },
                    { kind: "ESSAY", difficulty: "HARD", count: 1, points: 6 },
                  ],
                },
              },
              learnBank: {
                create: {
                  title: gradingTrialTitle,
                  titleVi,
                  questions: { create: trialQuestions() },
                },
              },
            },
          },
        },
      },
    },
  });
}

function trialQuestions(): Prisma.LearnBankQuestionCreateWithoutBankInput[] {
  return Array.from({ length: QUESTION_ROTATION }, (_, index) => {
    const income = 100 + index * 20;
    const spending = 65 + index * 11;
    const hours = 2 + index;
    const rubric = [
      ["best forgone alternative", "paid work", "lost wages"],
      ["limited time", "cannot do both", "mutually exclusive"],
      [
        "benefit of training",
        "compare benefits",
        "benefit exceeds opportunity cost",
      ],
    ];
    return [
      {
        id: `${gradingTrialSession}-short-${index}`,
        kind: "SHORT_ANSWER",
        difficulty: "EASY",
        prompt: `A learner earns ${income} credits and spends ${spending} credits. How many credits remain? Explain your calculation in one sentence.`,
        promptVi: `Một người học kiếm được ${income} điểm tín dụng và chi ${spending} điểm. Còn lại bao nhiêu điểm? Giải thích phép tính bằng một câu.`,
        definition: { accepted: [`${income - spending}`] },
        definitionVi: { accepted: [`${income - spending}`] },
      },
      {
        id: `${gradingTrialSession}-essay-${index}`,
        kind: "ESSAY",
        difficulty: "HARD",
        prompt: `A learner has ${hours} free hours and must choose between taking a free skills workshop and a paid shift during those same hours. Paid work is the best alternative to the workshop. Explain the workshop's opportunity cost, why there is a trade-off even without a fee, and how the learner can decide which option to choose.`,
        promptVi: `Một người học có ${hours} giờ rảnh và phải chọn giữa một buổi học kỹ năng miễn phí và một ca làm có lương trùng giờ. Ca làm là phương án thay thế tốt nhất. Hãy giải thích chi phí cơ hội của buổi học, vì sao vẫn có đánh đổi dù không mất phí, và cách chọn giữa hai phương án.`,
        definition: { rubric },
        definitionVi: {
          rubric: [
            ["phương án tốt nhất bị bỏ qua", "tiền lương bị mất"],
            ["thời gian có hạn", "không thể làm cả hai"],
            [
              "lợi ích của việc học",
              "so sánh lợi ích",
              "lợi ích vượt chi phí cơ hội",
            ],
          ],
        },
      },
    ] satisfies Prisma.LearnBankQuestionCreateWithoutBankInput[];
  }).flat();
}
