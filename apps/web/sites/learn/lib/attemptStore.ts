import { randomInt } from "node:crypto";
import { prisma, type Prisma, type LearnExerciseAttempt } from "@repo/db";
import { recordSessionCompletion, recordSessionStarted } from "./progress";
import {
  drawQuestions,
  BANK_NOT_READY,
  hasRotationCapacity,
  PASS_SCORE,
  QUESTION_ROTATION,
  publicQuestions,
  scoreAttempt,
  validAnswer,
  validRules,
  type Answer,
  type Answers,
  type BankQuestion,
  type FrozenQuestion,
} from "./exerciseRules";

type Tx = Prisma.TransactionClient;
export type AttemptCommand =
  | { action: "read" | "start" }
  | { action: "save"; attemptId: string; questionId: string; answer: unknown }
  | { action: "submit"; attemptId: string };

const asJson = (value: unknown) => value as Prisma.InputJsonValue;
const questionsOf = (attempt: LearnExerciseAttempt) =>
  attempt.questions as unknown as FrozenQuestion[];
const answersOf = (attempt: LearnExerciseAttempt) => attempt.answers as Answers;

function shuffle<T>(items: T[]) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = randomInt(index + 1);
    [result[index], result[swap]] = [result[swap]!, result[index]!];
  }
  return result;
}

async function lock(tx: Tx, userId: string, exerciseId: string) {
  const key = `learn-attempt:${userId}:${exerciseId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
}

async function finish(
  tx: Tx,
  attempt: LearnExerciseAttempt,
  courseId: string,
  sessionId: string,
  now: Date,
) {
  if (attempt.submittedAt) return;
  const submittedAt = now > attempt.deadlineAt ? attempt.deadlineAt : now;
  const score = scoreAttempt(questionsOf(attempt), answersOf(attempt));
  await tx.learnExerciseAttempt.update({
    where: { id: attempt.id },
    data: { score, submittedAt },
  });
  if (score >= PASS_SCORE) {
    const enrolled = await tx.enrollment.findUnique({
      where: { userId_courseId: { userId: attempt.userId, courseId } },
      select: { id: true },
    });
    if (enrolled)
      await recordSessionCompletion(
        tx,
        attempt.userId,
        courseId,
        sessionId,
        "TIMED_EXERCISE",
        submittedAt,
      );
  }
}

export class AttemptProblem extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message);
  }
}

export async function accessExercise(
  userId: string,
  sessionId: string,
  command: AttemptCommand,
) {
  return prisma.$transaction(async (tx) => {
    if (command.action === "start") {
      const key = `learn-bank:${sessionId}`;
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock_shared(hashtext(${key}))`;
    }
    const exercise = await tx.learnExercise.findUnique({
      where: { sessionId },
      include: {
        session: {
          select: {
            module: {
              select: {
                courseId: true,
                course: { select: { isPublished: true } },
              },
            },
          },
        },
      },
    });
    if (!exercise || !exercise.session.module.course.isPublished)
      throw new AttemptProblem("Exercise not found.", 404);
    const { courseId } = exercise.session.module;
    const enrollment = await tx.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { id: true },
    });
    if (!enrollment)
      throw new AttemptProblem(
        "Enroll in the course to access this exercise.",
        403,
      );

    await lock(tx, userId, exercise.id);
    const now = new Date();
    const scope = { userId, exerciseId: exercise.id };
    let attempt = await tx.learnExerciseAttempt.findFirst({
      where: { ...scope, submittedAt: null },
      orderBy: { startedAt: "desc" },
    });
    if (attempt && attempt.deadlineAt <= now) {
      await finish(tx, attempt, courseId, sessionId, now);
      attempt = null;
    }
    if (command.action === "start" && !attempt) {
      if (!validRules(exercise.blueprint))
        throw new AttemptProblem("The exercise is not ready yet.", 409);
      const bank = await tx.learnTestBank.findUnique({
        where: { sessionId },
        include: { questions: true },
      });
      if (!bank)
        throw new AttemptProblem(
          "The exercise test bank is not ready yet.",
          409,
        );
      if (!hasRotationCapacity(exercise.blueprint, bank.questions))
        throw new AttemptProblem(BANK_NOT_READY, 409);
      const recent = await tx.learnExerciseAttempt.findMany({
        where: scope,
        orderBy: [{ startedAt: "desc" }, { id: "desc" }],
        select: { questions: true },
        take: QUESTION_ROTATION - 1,
      });
      let questions: FrozenQuestion[];
      try {
        questions = drawQuestions(
          exercise.blueprint,
          bank.questions as unknown as BankQuestion[],
          new Set(
            recent.flatMap(({ questions }) =>
              (questions as FrozenQuestion[]).map(({ id }) => id),
            ),
          ),
          shuffle,
        );
      } catch (error) {
        throw new AttemptProblem(
          error instanceof Error
            ? error.message
            : "The test bank is incomplete.",
          409,
        );
      }
      const startedAt = new Date();
      await recordSessionStarted(tx, userId, sessionId);
      attempt = await tx.learnExerciseAttempt.create({
        data: {
          ...scope,
          startedAt,
          deadlineAt: new Date(startedAt.getTime() + exercise.seconds * 1000),
          questions: asJson(questions),
        },
      });
    }
    if (command.action === "save" && attempt?.id === command.attemptId) {
      const question = questionsOf(attempt).find(
        ({ id }) => id === command.questionId,
      );
      if (!question || !validAnswer(question, command.answer))
        throw new AttemptProblem("Invalid answer.");
      attempt = await tx.learnExerciseAttempt.update({
        where: { id: attempt.id },
        data: {
          answers: asJson({
            ...answersOf(attempt),
            [question.id]: command.answer as Answer,
          }),
        },
      });
    }
    if (command.action === "submit" && attempt?.id === command.attemptId) {
      await finish(tx, attempt, courseId, sessionId, now);
      attempt = null;
    }

    const history = await tx.learnExerciseAttempt.findMany({
      where: { ...scope, submittedAt: { not: null } },
      orderBy: { startedAt: "desc" },
      select: {
        id: true,
        startedAt: true,
        submittedAt: true,
        deadlineAt: true,
        score: true,
      },
    });
    return {
      serverNow: Date.now(),
      seconds: exercise.seconds,
      questionCount: validRules(exercise.blueprint)
        ? exercise.blueprint.reduce((sum, row) => sum + row.count, 0)
        : 0,
      active: attempt
        ? {
            id: attempt.id,
            deadlineAt: attempt.deadlineAt.toISOString(),
            questions: publicQuestions(questionsOf(attempt)),
            answers: answersOf(attempt),
          }
        : null,
      history: history.map((entry) => ({
        ...entry,
        startedAt: entry.startedAt.toISOString(),
        submittedAt: entry.submittedAt!.toISOString(),
        expired: entry.submittedAt!.getTime() === entry.deadlineAt.getTime(),
      })),
    };
  });
}

export type ExerciseState = Awaited<ReturnType<typeof accessExercise>>;

export async function finishExpiredExercises() {
  const now = new Date();
  const expired = await prisma.learnExerciseAttempt.findMany({
    where: { submittedAt: null, deadlineAt: { lte: now } },
    orderBy: { deadlineAt: "asc" },
    take: 100,
    select: {
      id: true,
      userId: true,
      exerciseId: true,
      exercise: {
        select: {
          sessionId: true,
          session: { select: { module: { select: { courseId: true } } } },
        },
      },
    },
  });
  for (const row of expired) {
    await prisma.$transaction(async (tx) => {
      await lock(tx, row.userId, row.exerciseId);
      const attempt = await tx.learnExerciseAttempt.findUnique({
        where: { id: row.id },
      });
      if (attempt)
        await finish(
          tx,
          attempt,
          row.exercise.session.module.courseId,
          row.exercise.sessionId,
          now,
        );
    });
  }
}
