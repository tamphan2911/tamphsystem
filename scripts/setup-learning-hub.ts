import {
  PrismaClient,
  type LearnQuestionKind,
  type LearnDifficulty,
  type Prisma,
} from "@prisma/client";
import {
  chapters,
  pythonFinance,
} from "../packages/db/prisma/learning-content/python-finance";
import {
  courseIcons,
  getCourseIcon,
} from "../apps/web/sites/learn/lib/courseIcons";
import type {
  Definition,
  Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { provisionPythonFinanceCurriculum } from "./provision-python-finance-curriculum";

const db = new PrismaClient();
const adminFingerprint =
  "7a41c8c2c18d536529cfbf0c12efde6a23683be84cd8ea9eaa013bb6e7a5d09d";
const json = (value: unknown) => value as Prisma.InputJsonValue;

const blueprint: Rule[] = [
  { kind: "SINGLE_CHOICE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "TRUE_FALSE", difficulty: "EASY", count: 1, points: 1 },
  { kind: "MULTIPLE_CHOICE", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "SHORT_ANSWER", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "MATCHING", difficulty: "MEDIUM", count: 1, points: 2 },
  { kind: "ESSAY", difficulty: "HARD", count: 1, points: 2 },
];

function chapterQuestions(chapter: (typeof chapters)[number]) {
  const rows: {
    kind: LearnQuestionKind;
    difficulty: LearnDifficulty;
    prompt: string;
    definition: Prisma.InputJsonValue;
  }[] = [];
  const add = (
    kind: LearnQuestionKind,
    difficulty: LearnDifficulty,
    prompt: string,
    definition: Definition,
  ) => rows.push({ kind, difficulty, prompt, definition: json(definition) });
  const pairs = chapter.concepts.map(({ term, meaning }) => ({
    left: term,
    right: meaning,
  }));
  for (const [index, { term, meaning }] of chapter.concepts.entries()) {
    const options = chapter.concepts.map(({ term }) => term);
    const next = chapter.concepts[(index + 1) % chapter.concepts.length]!;
    add(
      "SINGLE_CHOICE",
      "EASY",
      `Which term fits this description? ${meaning}`,
      { options, correct: [index] },
    );
    add(
      "TRUE_FALSE",
      "EASY",
      `In this chapter, "${term}" means: ${index % 2 ? next.meaning : meaning}`,
      { options: ["True", "False"], correct: [index % 2] },
    );
    add(
      "SHORT_ANSWER",
      "MEDIUM",
      `Write the Python term or identifier described here: ${meaning}`,
      { accepted: [term, `${term}()`] },
    );
    add(
      "MULTIPLE_CHOICE",
      "MEDIUM",
      `Choose both terms that match these descriptions.\n1. ${meaning}\n2. ${next.meaning}`,
      { options, correct: [index, (index + 1) % options.length] },
    );
    add("MATCHING", "MEDIUM", "Match each term to its meaning.", {
      pairs: pairs.filter((_, position) => position !== index),
    });
  }
  for (const { prompt, rubric } of chapter.scenarios)
    add("ESSAY", "HARD", prompt, { rubric });
  return rows;
}

async function migrateLegacyExercises(tx: Prisma.TransactionClient) {
  const quizzes = await tx.quiz.findMany({
    where: { sessionId: { not: null }, session: { learnExercise: null } },
    include: { questions: { include: { answers: true } }, attempts: true },
  });
  for (const quiz of quizzes) {
    if (!quiz.sessionId) continue;
    const questions = quiz.questions.flatMap((question) => {
      const options = question.answers.map(({ text }) => text);
      const correct = question.answers.flatMap((answer, index) =>
        answer.isCorrect ? [index] : [],
      );
      if (!correct.length) return [];
      const kind: LearnQuestionKind =
        question.type === "TEXT"
          ? "SHORT_ANSWER"
          : correct.length === 1
            ? "SINGLE_CHOICE"
            : "MULTIPLE_CHOICE";
      return [
        {
          kind,
          difficulty: "EASY" as const,
          prompt: question.text,
          definition: json(
            kind === "SHORT_ANSWER"
              ? { accepted: correct.map((index) => options[index]) }
              : { options, correct },
          ),
        },
      ];
    });
    if (!questions.length) continue;
    const rules: Rule[] = [...new Set(questions.map(({ kind }) => kind))].map(
      (kind) => ({
        kind,
        difficulty: "EASY",
        count: Math.min(
          5,
          questions.filter((question) => question.kind === kind).length,
        ),
        points: 1,
      }),
    );
    await tx.learnTestBank.upsert({
      where: { sessionId: quiz.sessionId },
      update: {},
      create: {
        sessionId: quiz.sessionId,
        title: quiz.title,
        questions: { create: questions },
      },
    });
    await tx.learnExercise.create({
      data: {
        sessionId: quiz.sessionId,
        seconds: Math.max(
          300,
          rules.reduce((sum, { count }) => sum + count, 0) * 60,
        ),
        blueprint: json(rules),
        attempts: {
          create: quiz.attempts.map((attempt) => ({
            id: `legacy-${attempt.id}`,
            userId: attempt.userId,
            startedAt: attempt.attemptedAt,
            deadlineAt: new Date(attempt.attemptedAt.getTime() + 60_000),
            submittedAt: attempt.attemptedAt,
            score: attempt.score / 10,
            questions: [],
          })),
        },
      },
    });
  }
}

async function main() {
  await db.$transaction(
    async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('learn-initial-content-v1'))`;
      const [designated] = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "User" WHERE "emailVerified" IS NOT NULL
      AND encode(sha256(convert_to(lower("email"), 'UTF8')), 'hex') = ${adminFingerprint}
      LIMIT 1
    `;
      const grant = await tx.learnProvisioning.findUnique({
        where: { key: "initial-learn-admin" },
      });
      if (designated && !grant) {
        await tx.user.update({
          where: { id: designated.id },
          data: { canManageLearn: true },
        });
        await tx.learnProvisioning.create({
          data: { key: "initial-learn-admin" },
        });
      }

      const courseSeed = await tx.learnProvisioning.findUnique({
        where: { key: pythonFinance.id },
      });
      const author =
        designated ??
        (await tx.user.findFirst({
          where: { roles: { has: "ADMIN" }, emailVerified: { not: null } },
          orderBy: { createdAt: "asc" },
          select: { id: true },
        }));
      if (!courseSeed && author) {
        const course = await tx.course.create({
          data: {
            ...pythonFinance,
            authorId: author.id,
            isPublished: true,
            learnIcon: "python-finance",
          },
        });
        for (const [index, chapter] of chapters.entries()) {
          const module = await tx.module.create({
            data: {
              courseId: course.id,
              title: chapter.title,
              order: index + 1,
            },
          });
          await tx.session.createMany({
            data: [
              {
                moduleId: module.id,
                order: 1,
                type: "LESSON_TEXT",
                title: chapter.title,
                content: chapter.lesson,
              },
              {
                moduleId: module.id,
                order: 2,
                type: "EXERCISE_CODING",
                title: chapter.lab.title,
                content: chapter.lab.prompt,
                initialCode: chapter.lab.code,
                expectedOutput: chapter.lab.output,
                codingLanguage: "python",
              },
            ],
          });
          await tx.session.create({
            data: {
              moduleId: module.id,
              order: 3,
              type: "EXERCISE_QUIZ",
              title: `${chapter.title} exercise`,
              learnExercise: {
                create: {
                  seconds: chapter.hours === 6 ? 900 : 720,
                  blueprint: json(blueprint),
                },
              },
              learnBank: {
                create: {
                  title: `${chapter.title} question bank`,
                  questions: { create: chapterQuestions(chapter) },
                },
              },
            },
          });
        }
        await tx.learnProvisioning.create({ data: { key: pythonFinance.id } });
      } else if (!courseSeed) {
        console.warn(
          "Learning Hub course provisioning requires a verified course author.",
        );
      }
      if (!designated && !grant)
        console.warn(
          "Learning Hub admin provisioning is waiting for the verified account.",
        );

      await provisionPythonFinanceCurriculum(tx, blueprint);
      await migrateLegacyExercises(tx);
      const courses = await tx.course.findMany({
        orderBy: { createdAt: "asc" },
        select: { id: true, title: true, learnIcon: true },
      });
      const available = new Set(Object.keys(courseIcons));
      for (const course of courses)
        if (course.learnIcon) available.delete(course.learnIcon);
      for (const course of courses.filter(({ learnIcon }) => !learnIcon)) {
        const preferred = getCourseIcon(null, course.title);
        const icon =
          [...available].find(
            (key) => courseIcons[key as keyof typeof courseIcons] === preferred,
          ) ?? available.values().next().value;
        if (icon) {
          await tx.course.update({
            where: { id: course.id },
            data: { learnIcon: icon },
          });
          available.delete(icon);
        }
      }
    },
    { timeout: 60_000 },
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
