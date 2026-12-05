import type { Prisma } from "@prisma/client";
import {
  chapters,
  pythonFinance,
} from "../packages/db/prisma/learning-content/python-finance";
import { modulePlans } from "../packages/db/prisma/learning-content/python-finance-lessons";
import { appliedChecks } from "../packages/db/prisma/learning-content/python-finance-lessons/checks";
import type { Rule } from "../apps/web/sites/learn/lib/exerciseRules";

const rollout = "python-finance-guided-curriculum-v2";

function sameBlueprint(current: Prisma.JsonValue, original: Rule[]) {
  return (
    Array.isArray(current) &&
    current.length === original.length &&
    original.every((rule, index) => {
      const row = current[index];
      return (
        row &&
        typeof row === "object" &&
        !Array.isArray(row) &&
        rule.kind === row.kind &&
        rule.difficulty === row.difficulty &&
        rule.count === row.count &&
        rule.points === row.points
      );
    })
  );
}

export async function provisionPythonFinanceCurriculum(
  tx: Prisma.TransactionClient,
  originalBlueprint: Rule[],
) {
  if (await tx.learnProvisioning.findUnique({ where: { key: rollout } }))
    return;
  const course = await tx.course.findUnique({
    where: { id: pythonFinance.id },
    include: {
      modules: {
        include: {
          sessions: {
            orderBy: [{ order: "asc" }, { id: "asc" }],
            include: { learnBank: true, learnExercise: true },
          },
        },
      },
    },
  });
  if (!course) return;

  for (const [index, chapter] of chapters.entries()) {
    const plan = modulePlans[index]!;
    const bankItems = appliedChecks[index]!;
    const module =
      course.modules.find(({ title }) => title === chapter.title) ??
      course.modules.find(({ order }) => order === index + 1);
    if (!module)
      throw new Error(
        `Cannot find the existing Python Finance module "${chapter.title}".`,
      );

    const overview =
      module.sessions.find(
        ({ title, type }) => title === chapter.title && type === "LESSON_TEXT",
      ) ??
      module.sessions.find(
        ({ order, type }) => order === 1 && type === "LESSON_TEXT",
      );
    const lab =
      module.sessions.find(
        ({ title, type }) =>
          title === chapter.lab.title && type === "EXERCISE_CODING",
      ) ??
      module.sessions.find(
        ({ order, type }) => order === 2 && type === "EXERCISE_CODING",
      );
    const exercise =
      module.sessions.find(
        ({ title, learnExercise }) =>
          title === `${chapter.title} exercise` && learnExercise,
      ) ??
      module.sessions.find(
        ({ order, learnExercise }) => order === 3 && learnExercise,
      );
    if (!overview || !lab || !exercise?.learnExercise || !exercise.learnBank) {
      throw new Error(
        `Cannot match the original sessions and bank for Python Finance module "${chapter.title}".`,
      );
    }

    const existing = { overview, lab, exercise };
    const anchors = new Set(Object.values(existing).map(({ id }) => id));
    const supplemental = module.sessions.filter(({ id }) => !anchors.has(id));
    let order = 0;
    for (const lesson of plan.lessons) {
      if (lesson === "exercise") {
        for (const session of supplemental) {
          await tx.session.update({
            where: { id: session.id },
            data: { order: ++order },
          });
        }
      }
      if (typeof lesson === "string") {
        await tx.session.update({
          where: { id: existing[lesson].id },
          data: { order: ++order },
        });
      } else {
        const { key, ...fields } = lesson;
        await tx.session.create({
          data: {
            ...fields,
            id: `python-finance-${plan.key}-${key}`,
            moduleId: module.id,
            order: ++order,
          },
        });
      }
    }

    await tx.learnBankQuestion.createMany({
      data: bankItems.map(({ definition, ...question }, position) => ({
        ...question,
        id: `python-finance-${plan.key}-applied-${position + 1}`,
        bankId: exercise.learnBank!.id,
        definition: definition as Prisma.InputJsonValue,
      })),
    });
    // Only move the default blueprint to the applied slots. Keep instructor overrides and active attempts.
    if (sameBlueprint(exercise.learnExercise.blueprint, originalBlueprint)) {
      const appliedBlueprint = originalBlueprint.map((rule) => ({
        ...rule,
        difficulty:
          rule.kind === "SINGLE_CHOICE"
            ? "MEDIUM"
            : rule.kind === "SHORT_ANSWER"
              ? "HARD"
              : rule.difficulty,
      }));
      await tx.learnExercise.update({
        where: { id: exercise.learnExercise.id },
        data: { blueprint: appliedBlueprint },
      });
    }
  }

  if (course.description === pythonFinance.description) {
    await tx.course.update({
      where: { id: course.id },
      data: {
        description:
          "Learn Python by working through finance problems one step at a time, from a first balance calculation to a desktop savings calculator. The eight-module course follows UEL's MIS1052 syllabus and includes worked examples, diagrams, browser labs, and timed exercises.",
      },
    });
  }

  // Keep the original completion rows and dates; the denominator now includes the added lessons.
  const total = await tx.session.count({
    where: { module: { courseId: course.id } },
  });
  await tx.$executeRaw`
    UPDATE "Enrollment" AS enrollment
    SET "progressPercentage" = ROUND(
      100.0 * (SELECT COUNT(*) FROM "SessionCompletion" AS completion
        WHERE completion."courseId" = enrollment."courseId" AND completion."userId" = enrollment."userId")
      / ${total}
    )
    WHERE enrollment."courseId" = ${course.id}
  `;
  await tx.learnProvisioning.create({ data: { key: rollout } });
}
