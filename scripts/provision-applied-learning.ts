import type { Prisma } from "@prisma/client";
import { isDeepStrictEqual } from "node:util";
import {
  hasRotationCapacity,
  validRules,
  type Definition,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  chapters,
  pythonFinance,
} from "../packages/db/prisma/learning-content/python-finance";
import {
  focusedBlueprint,
  moduleBlueprint,
  practiceBank,
  practiceLessons,
  reviseAppliedQuestion,
  supplementalQuestions,
  type PracticeQuestion,
  type PracticeUnit,
} from "../packages/db/prisma/learning-content/applied-practice";
import { financePractice } from "../packages/db/prisma/learning-content/finance-practice-units";
import { dataSciencePractice } from "../packages/db/prisma/learning-content/data-science-practice-units";

type Tx = Prisma.TransactionClient;

function questionRows(
  unit: PracticeUnit,
  scope: "focus" | "review",
  sessionId: string,
) {
  return practiceBank(unit, scope).map((question) =>
    questionRow(sessionId, question),
  );
}

function questionRow(
  sessionId: string,
  { key, definition, definitionVi, ...row }: PracticeQuestion,
) {
  return {
    ...row,
    id: `${sessionId}-applied-v3-${key}`,
    definition: definition as Prisma.InputJsonValue,
    definitionVi: definitionVi as Prisma.InputJsonValue,
  };
}

async function addPractice(
  tx: Tx,
  idBase: string,
  moduleId: string,
  unit: PracticeUnit,
  after: number,
) {
  for (const { key, ...lesson } of practiceLessons(unit)) {
    await tx.session.create({
      data: { ...lesson, id: `${idBase}-${key}`, moduleId, order: ++after },
    });
  }
  const id = `${idBase}-focused-exercise`;
  await tx.session.create({
    data: {
      id,
      moduleId,
      order: ++after,
      type: "EXERCISE_QUIZ",
      title: `Practice quiz: ${unit.title[0]}`,
      titleVi: `Bài tập tính giờ: ${unit.title[1]}`,
      content:
        "Trace the warm-up first, then apply the rules from the worked examples and boundary-case lab. The last question asks you to compare several inputs.",
      contentVi:
        "Theo dõi ví dụ khởi động trước, sau đó áp dụng quy tắc từ các ví dụ có lời giải và bài thực hành trường hợp biên. Câu cuối yêu cầu so sánh nhiều bộ đầu vào.",
      learnExercise: {
        create: { seconds: 10 * 60, blueprint: focusedBlueprint },
      },
      learnBank: {
        create: {
          title: `Question bank: ${unit.title[0]}`,
          titleVi: `Ngân hàng câu hỏi: ${unit.title[1]}`,
          questions: { createMany: { data: questionRows(unit, "focus", id) } },
        },
      },
    },
  });
  return after;
}

async function refreshProgress(tx: Tx, courseId: string) {
  const count = await tx.session.count({ where: { module: { courseId } } });
  if (!count) return;
  await tx.$executeRaw`
    UPDATE "Enrollment" AS enrollment
    SET "progressPercentage" = CASE WHEN progress.done >= ${count} THEN 100
      ELSE LEAST(99, ROUND(100.0 * progress.done / ${count})) END
    FROM (
      SELECT e.id, COUNT(sc.id) AS done
      FROM "Enrollment" AS e
      LEFT JOIN "SessionCompletion" AS sc ON sc."courseId" = e."courseId" AND sc."userId" = e."userId"
      WHERE e."courseId" = ${courseId}
      GROUP BY e.id
    ) AS progress
    WHERE enrollment.id = progress.id
  `;
}

export async function provisionAppliedFinance(
  tx: Tx,
  originalBlueprint: Rule[],
) {
  const key = "python-finance-applied-practice-v3";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const course = await tx.course.findUnique({
    where: { id: pythonFinance.id },
    include: {
      modules: {
        include: {
          sessions: {
            include: {
              learnExercise: true,
              learnBank: { include: { questions: true } },
            },
          },
        },
      },
    },
  });
  if (!course) return;
  const appliedBlueprint = originalBlueprint.map(
    (rule): Rule => ({
      ...rule,
      difficulty:
        rule.kind === "SINGLE_CHOICE"
          ? "MEDIUM"
          : rule.kind === "SHORT_ANSWER"
            ? "HARD"
            : rule.difficulty,
    }),
  );

  for (const [index, unit] of financePractice.entries()) {
    const module =
      course.modules.find((item) =>
        item.sessions.some(({ id }) =>
          id.startsWith(`python-finance-${unit.key}-`),
        ),
      ) ?? course.modules.find(({ order }) => order === index + 1);
    if (!module) throw new Error(`Missing finance module for ${unit.key}.`);
    const exam =
      module.sessions.find(
        ({ title, learnExercise }) =>
          title === `${chapters[index]!.title} exercise` && learnExercise,
      ) ??
      module.sessions.find(({ learnExercise }) =>
        isDeepStrictEqual(learnExercise?.blueprint, appliedBlueprint),
      );
    const order = await addPractice(
      tx,
      `python-finance-${unit.key}`,
      module.id,
      unit,
      Math.max(0, ...module.sessions.map(({ order }) => order)),
    );
    if (!exam?.learnExercise || !exam.learnBank) continue;
    const rows = questionRows(unit, "review", exam.id);
    await tx.learnBankQuestion.createMany({
      data: rows.map((row) => ({ ...row, bankId: exam.learnBank!.id })),
      skipDuplicates: true,
    });
    const before = exam.learnExercise.blueprint;
    // An instructor's custom blueprint stays intact; add coverage without changing their slots.
    if (
      isDeepStrictEqual(before, originalBlueprint) ||
      isDeepStrictEqual(before, appliedBlueprint)
    ) {
      await tx.learnExercise.update({
        where: { id: exam.learnExercise.id },
        data: { blueprint: moduleBlueprint },
      });
      await tx.session.update({
        where: { id: exam.id },
        data: { order: order + 1 },
      });
    }
  }
  await refreshProgress(tx, course.id);
  await tx.learnProvisioning.create({ data: { key } });
}

export async function provisionFinanceRotationCapacity(tx: Tx) {
  const key = "python-finance-custom-bank-rotation-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const course = await tx.course.findUnique({
    where: { id: pythonFinance.id },
    select: {
      modules: {
        select: {
          id: true,
          order: true,
          sessions: {
            select: {
              id: true,
              learnExercise: { select: { blueprint: true } },
              learnBank: {
                select: {
                  id: true,
                  questions: { select: { kind: true, difficulty: true } },
                },
              },
            },
          },
        },
      },
    },
  });
  if (!course) return;
  for (const module of course.modules) {
    const unit =
      financePractice.find((unit) =>
        module.sessions.some(({ id }) =>
          id.startsWith(`python-finance-${unit.key}-`),
        ),
      ) ?? financePractice[module.order - 1];
    if (!unit) continue;
    for (const { id, learnBank, learnExercise } of module.sessions) {
      if (
        !learnBank ||
        !validRules(learnExercise?.blueprint) ||
        hasRotationCapacity(learnExercise.blueprint, learnBank.questions)
      )
        continue;
      await tx.learnBankQuestion.createMany({
        data: supplementalQuestions(
          unit,
          learnExercise.blueprint,
          learnBank.questions,
        ).map((question) => ({
          ...questionRow(id, question),
          bankId: learnBank.id,
        })),
      });
    }
  }
  await tx.learnProvisioning.create({ data: { key } });
}

export async function provisionAppliedDataScience(tx: Tx) {
  const key = "python-data-science-applied-practice-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;
  const course = await tx.course.findFirst({
    where: { title: "Python for Data Science Masterclass" },
    include: { modules: { include: { sessions: true } } },
  });
  if (!course) return;
  const intro = course.modules.find(
    ({ title }) => title === "Section 1: Introduction to Python",
  );
  if (!intro) return;
  const titles = [
    [
      "Python refresher and data profiling",
      "Ôn tập Python và khảo sát dữ liệu",
    ],
    ["NumPy: arrays and filters", "NumPy: mảng và bộ lọc"],
    ["pandas: grouped summaries", "pandas: tổng hợp theo nhóm"],
    ["Reporting and data quality", "Báo cáo và chất lượng dữ liệu"],
  ];
  let order = Math.max(0, ...course.modules.map((item) => item.order));
  for (const [index, unit] of dataSciencePractice.entries()) {
    const [title, titleVi] = titles[index]!;
    const module =
      index === 0
        ? intro
        : await tx.module.create({
            data: {
              courseId: course.id,
              order: ++order,
              title: title!,
              titleVi,
            },
            include: { sessions: true },
          });
    if (index === 0)
      await tx.module.update({
        where: { id: intro.id },
        data: { title, titleVi },
      });
    await addPractice(
      tx,
      `python-data-science-${unit.key}`,
      module.id,
      unit,
      Math.max(0, ...module.sessions.map((item) => item.order)),
    );
  }
  const seedDescription =
    "Learn Python from scratch and master data science libraries like Pandas and NumPy.";
  if (course.description === seedDescription) {
    await tx.course.update({
      where: { id: course.id },
      data: {
        level: "INTERMEDIATE",
        description:
          "Use your existing knowledge of Python variables, lists, and loops to profile data, filter arrays with NumPy, group rows with pandas, and audit a report. Compare worked examples with runnable practice and section quizzes. NumPy and pandas examples can be run in a local notebook.",
        descriptionVi:
          "Vận dụng kiến thức về biến, danh sách và vòng lặp Python để khảo sát dữ liệu, lọc mảng bằng NumPy, phân nhóm hàng với pandas và kiểm tra báo cáo. Khóa học có ví dụ có lời giải, bài thực hành chạy được và bài tập tính giờ. Có thể chạy ví dụ NumPy và pandas trong notebook cục bộ.",
      },
    });
  }
  await refreshProgress(tx, course.id);
  await tx.learnProvisioning.create({ data: { key } });
}

export async function polishAppliedQuestionBanks(tx: Tx) {
  const key = "python-applied-question-presentation-v1";
  if (await tx.learnProvisioning.findUnique({ where: { key } })) return;

  const courses = await tx.course.findMany({
    where: {
      OR: [
        { id: pythonFinance.id },
        { title: "Python for Data Science Masterclass" },
      ],
    },
    select: {
      id: true,
      modules: {
        select: {
          order: true,
          sessions: {
            select: {
              id: true,
              learnBank: {
                select: {
                  questions: {
                    where: {
                      kind: { in: ["SHORT_ANSWER", "MATCHING"] },
                      id: { contains: "-applied-v3-" },
                    },
                    select: {
                      id: true,
                      kind: true,
                      prompt: true,
                      promptVi: true,
                      definition: true,
                      definitionVi: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });
  const updates = courses.flatMap((course) => {
    const finance = course.id === pythonFinance.id;
    const units = finance ? financePractice : dataSciencePractice;
    const prefix = finance ? "python-finance-" : "python-data-science-";
    return course.modules.flatMap(({ order, sessions }) => {
      const unit =
        units.find(({ key }) =>
          sessions.some(({ id }) => id.startsWith(`${prefix}${key}-`)),
        ) ?? (finance ? units[order - 1] : undefined);
      if (!unit) return [];
      return sessions.flatMap(({ learnBank }) =>
        (learnBank?.questions ?? []).flatMap((row) => {
          const revision = reviseAppliedQuestion(unit, {
            ...row,
            definition: row.definition as Definition,
            definitionVi: row.definitionVi as Definition | null,
          });
          return revision
            ? [
                {
                  id: row.id,
                  oldPrompt: row.prompt,
                  oldPromptVi: row.promptVi,
                  oldDefinition: row.definition,
                  oldDefinitionVi: row.definitionVi,
                  ...revision,
                },
              ]
            : [];
        }),
      );
    });
  });

  if (updates.length) {
    // Frozen attempts store their own prompts and answer keys; only future draws use these rows.
    await tx.$executeRaw`
      UPDATE "LearnBankQuestion" AS q
      SET prompt = changes.prompt, "promptVi" = changes."promptVi",
          definition = changes.definition, "definitionVi" = changes."definitionVi"
      FROM jsonb_to_recordset(${JSON.stringify(updates)}::jsonb) AS changes(
        id text, prompt text, "promptVi" text, definition jsonb, "definitionVi" jsonb,
        "oldPrompt" text, "oldPromptVi" text, "oldDefinition" jsonb, "oldDefinitionVi" jsonb
      )
      WHERE q.id = changes.id AND q.prompt = changes."oldPrompt"
        AND q."promptVi" IS NOT DISTINCT FROM changes."oldPromptVi"
        AND q.definition = changes."oldDefinition"
        AND q."definitionVi" IS NOT DISTINCT FROM changes."oldDefinitionVi"
    `;
  }
  await tx.learnProvisioning.create({ data: { key } });
}
