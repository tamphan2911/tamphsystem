"use server";
import { isAptisCourse } from "@repo/db/prisma/learning-content/aptis/access";
import { readCoursePrograms } from "@/sites/learn/lib/courseCatalog";

import {
  Prisma,
  prisma,
  SessionType,
  type LearnDifficulty,
  type LearnQuestionKind,
} from "@repo/db";
import { requireLearnAdmin } from "@/sites/learn/lib/adminAccess";
import { courseIcons } from "@/sites/learn/lib/courseIcons";
import { isCourseLevel } from "@/sites/learn/lib/courseLevels";
import { createEnrollmentCode } from "@/sites/learn/lib/enrollmentCodes";
import {
  courseAssessmentMessage,
  prepareAssessmentSessions,
  validateCourseAssessments,
} from "@/sites/learn/lib/assessmentStructure";
import { isDeepStrictEqual } from "node:util";
import {
  BANK_NOT_READY,
  difficulties,
  hasRotationCapacity,
  isProgressive,
  QUESTION_ROTATION,
  questionKinds,
  slotKey,
  validPoolKey,
  validRules,
  type Definition,
} from "@/sites/learn/lib/exerciseRules";
import { safeResourceUrl } from "@/sites/learn/lib/resources";
import { maxEstimatedMinutes } from "@/sites/learn/lib/sessionDuration";
import {
  isMedia,
  isAcknowledgment,
  isReading,
  maxTestOutput,
  parseCodingTests,
  readCompletionCheck,
} from "@/sites/learn/lib/completionRules";
import { revalidatePath } from "next/cache";
import { gradeProject } from "@/sites/learn/lib/projectStore";
import { projectRubric } from "@/sites/learn/lib/projectRules";
import {
  AiGradingError,
  checkLearnGradingApi,
} from "@/sites/learn/lib/aiGrader";
import { retryGradingJob } from "@/sites/learn/lib/gradingWorker";
import {
  attemptWrittenQuestions,
  gradeWrittenAttempt,
} from "@/sites/learn/lib/attemptStore";

const string = (form: FormData, key: string) =>
  String(form.get(key) ?? "").trim();
const lines = (form: FormData, key: string) =>
  string(form, key)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
const optional = (form: FormData, key: string) => string(form, key) || null;
const json = (value: unknown) => value as Prisma.InputJsonValue;

function required(form: FormData, key: string, max = 200) {
  const value = string(form, key);
  if (!value || value.length > max)
    throw new Error(`Enter a valid ${key} (up to ${max} characters).`);
  return value;
}

function integer(form: FormData, key: string, limit: number) {
  const value = Number(string(form, key));
  if (!Number.isInteger(value) || value < 1 || value > limit)
    throw new Error(`Enter a ${key} between 1 and ${limit}.`);
  return value;
}

function resource(form: FormData, key: string) {
  const value = optional(form, key);
  if (value && !safeResourceUrl(value))
    throw new Error("Use an HTTPS or site-relative resource URL.");
  return value;
}

async function timedSession(id: string) {
  const session = await prisma.session.findUnique({
    where: { id },
    select: { type: true },
  });
  if (session?.type !== "EXERCISE_QUIZ" && session?.type !== "EXERCISE_ESSAY") {
    throw new Error("Choose a timed exercise or essay session.");
  }
}

async function lockBank(tx: Prisma.TransactionClient, sessionId: string) {
  const key = `learn-bank:${sessionId}`;
  await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${key}))`;
}

async function protectBankSlot(
  tx: Prisma.TransactionClient,
  bankId: string,
  id: string,
  replacement?: {
    kind: LearnQuestionKind;
    difficulty: LearnDifficulty;
    poolKey: string | null;
  },
) {
  const { sessionId } = await tx.learnTestBank.findUniqueOrThrow({
    where: { id: bankId },
    select: { sessionId: true },
  });
  await lockBank(tx, sessionId);
  const current = await tx.learnBankQuestion.findUniqueOrThrow({
    where: { id, bankId },
    select: { kind: true, difficulty: true, poolKey: true },
  });
  if (replacement && slotKey(current) === slotKey(replacement)) return;
  const exercise = await tx.learnExercise.findUnique({
    where: { sessionId },
    select: {
      blueprint: true,
      session: {
        select: {
          module: { select: { course: { select: { isPublished: true } } } },
        },
      },
    },
  });
  if (
    !exercise?.session.module.course.isPublished ||
    !validRules(exercise.blueprint)
  )
    return;
  const required =
    QUESTION_ROTATION *
    exercise.blueprint
      .filter((rule) => slotKey(rule) === slotKey(current))
      .reduce((total, rule) => total + rule.count, 0);
  if (
    required &&
    (await tx.learnBankQuestion.count({
      where: { id: { not: id }, bankId, ...current },
    })) < required
  )
    throw new Error(BANK_NOT_READY);
}

function questionDefinition(
  form: FormData,
  kind: LearnQuestionKind,
): Definition {
  if (kind === "SHORT_ANSWER") {
    const accepted = lines(form, "accepted");
    if (!accepted.length)
      throw new Error("Enter at least one accepted answer.");
    return { accepted };
  }
  if (kind === "ESSAY") {
    const rubric = lines(form, "rubric").map((line) =>
      line
        .split("|")
        .map((part) => part.trim())
        .filter(Boolean),
    );
    if (
      !rubric.length ||
      rubric.some(
        (row) =>
          !row.length || row.some((value) => !/[\p{L}\p{N}]/u.test(value)),
      )
    ) {
      throw new Error("Enter at least one valid rubric criterion.");
    }
    return { rubric };
  }
  if (kind === "MATCHING") {
    const pairs = lines(form, "pairs").map((line) => {
      const [left, right, ...rest] = line.split("|").map((part) => part.trim());
      if (!left || !right || rest.length)
        throw new Error("Enter one left | right pair per line.");
      return { left, right };
    });
    if (
      pairs.length < 2 ||
      pairs.length > 12 ||
      new Set(pairs.map(({ left }) => left)).size !== pairs.length ||
      new Set(pairs.map(({ right }) => right)).size !== pairs.length
    )
      throw new Error("Enter 2–12 unique matching pairs.");
    return { pairs };
  }
  const options =
    kind === "TRUE_FALSE" ? ["True", "False"] : lines(form, "options");
  if (
    options.length < 2 ||
    options.length > 12 ||
    new Set(options).size !== options.length
  )
    throw new Error("Enter 2–12 distinct options.");
  const indices = string(form, "correct")
    .split(/[\s,]+/)
    .filter(Boolean);
  const correct = indices.map((entry) => Number(entry) - 1);
  if (
    !correct.length ||
    indices.some((entry) => !/^\d+$/.test(entry)) ||
    correct.some((value) => value < 0 || value >= options.length) ||
    new Set(correct).size !== correct.length ||
    (kind !== "MULTIPLE_CHOICE" && correct.length !== 1)
  )
    throw new Error("Enter the number of each correct option, starting at 1.");
  return { options, correct };
}

export type ManageResult = { error?: string; message?: string };

export async function manageLearn(
  _previous: ManageResult,
  form: FormData,
): Promise<ManageResult> {
  const adminId = await requireLearnAdmin();
  const id = string(form, "id");
  const parent = string(form, "parent");
  if (isAptisCourse(id) || isAptisCourse(parent)) return { error: "This private course is managed in code." };
  try {
    switch (string(form, "operation")) {
      case "verify-grading-api":
        try {
          await checkLearnGradingApi();
          return {
            message:
              "OpenAI grading and the numeric partial-credit check passed.",
          };
        } catch (error) {
          if (error instanceof AiGradingError) {
            if (error.reason === "missing-key")
              return { error: "The OpenAI key is not configured." };
            if (["http-401", "http-403"].includes(error.reason))
              return {
                error:
                  "OpenAI rejected the configured credentials or permissions.",
              };
            if (["http-400", "http-404"].includes(error.reason))
              return { error: "OpenAI rejected the grading model or request." };
            if (error.reason === "http-429")
              return { error: "OpenAI reported a rate or quota limit." };
            if (/^http-5\d\d$/.test(error.reason))
              return {
                error: "OpenAI returned a temporary server error. Try again.",
              };
            if (error.reason === "network-or-timeout")
              return {
                error: "The grading server could not reach OpenAI in time.",
              };
            if (error.reason === "invalid-response")
              return {
                error:
                  "OpenAI responded, but the feedback did not match the grading format.",
              };
            if (
              error.reason === "incomplete-response" ||
              error.reason === "model-review"
            )
              return {
                error: "OpenAI responded but did not return a complete grade.",
              };
            if (error.reason === "unexpected-probe-grade")
              return {
                error:
                  "OpenAI responded but did not grade the known example correctly.",
              };
          }
          return {
            error: "OpenAI could not complete the test grade. Try again.",
          };
        }
      case "retry-grade":
        if (!(await retryGradingJob(id)))
          return { error: "This submission is not available for an AI retry." };
        break;
      case "grade-written-attempt": {
        const attempt = await prisma.learnExerciseAttempt.findUnique({
          where: { id },
          select: { questions: true, answers: true },
        });
        if (!attempt) return { error: "Attempt not found." };
        const scores = attemptWrittenQuestions(attempt).map(({ question }) => {
          const key = question.id;
          const raw = string(form, `score-${key}`);
          return {
            id: key,
            fraction: raw ? Number(raw) : null,
            feedback: {
              en: string(form, `en-${key}`),
              vi: string(form, `vi-${key}`),
            },
          };
        });
        const { courseId, sessionId } = await prisma.$transaction((tx) =>
          gradeWrittenAttempt(tx, id, scores, { graderId: adminId }),
        );
        revalidatePath(`/learn/courses/${courseId}/sessions/${sessionId}`);
        break;
      }
      case "grade-project": {
        const scores = Object.fromEntries(
          projectRubric.map(({ key }) => {
            const raw = string(form, key);
            return [key, raw ? Number(raw) : undefined];
          }),
        );
        const { courseId, sessionId } = await prisma.$transaction((tx) =>
          gradeProject(tx, id, adminId, scores, string(form, "feedback")),
        );
        revalidatePath(`/learn/manage/projects/${sessionId}`);
        revalidatePath(`/learn/manage/projects/${sessionId}/${id}`);
        revalidatePath(`/learn/courses/${courseId}/sessions/${sessionId}`);
        break;
      }
      case "course": {
        const title = required(form, "title");
        const learnIcon = required(form, "icon");
        if (!Object.hasOwn(courseIcons, learnIcon))
          throw new Error("Select an available course icon.");
        const level = string(form, "level");
        if (!isCourseLevel(level)) throw new Error("Select a course level.");
        const programs = readCoursePrograms(form);
        const data = {
          title,
          titleVi: optional(form, "titleVi"),
          description: optional(form, "description"),
          descriptionVi: optional(form, "descriptionVi"),
          learnIcon,
          level,
          ...(programs ? { programs } : {}),
          isPublished: form.has("published"),
        };
        if (id) {
          await prisma.$transaction(async (tx) => {
            if (data.isPublished) await validateCourseAssessments(tx, id);
            await tx.course.update({ where: { id }, data });
          });
        } else {
          if (data.isPublished) throw new Error(courseAssessmentMessage);
          await prisma.course.create({
            data: {
              ...data,
              authorId: adminId,
              enrollmentCodes: {
                create: {
                  code: createEnrollmentCode(),
                  label: "Default enrollment code",
                },
              },
            },
          });
        }
        break;
      }
      case "prepare-assessments":
        await prisma.$transaction(
          (tx) => prepareAssessmentSessions(tx, parent),
          { timeout: 15000 },
        );
        break;
      case "course-delete":
        await prisma.$transaction(async (tx) => {
          if (await tx.enrollment.count({ where: { courseId: id } }))
            throw new Error(
              "Unpublish a course with student enrollments to retain its records.",
            );
          await tx.course.delete({ where: { id } });
        });
        break;
      case "enrollment-code": {
        const expiry = optional(form, "expiresOn");
        let expiresAt: Date | null = null;
        if (expiry) {
          const day = new Date(`${expiry}T00:00:00Z`);
          if (
            !/^\d{4}-\d\d-\d\d$/.test(expiry) ||
            !Number.isFinite(day.getTime()) ||
            day.toISOString().slice(0, 10) !== expiry
          )
            throw new Error("Choose a valid expiration date.");
          expiresAt = new Date(`${expiry}T23:59:59.999+07:00`);
          if (expiresAt <= new Date())
            throw new Error("Choose a future expiration date.");
        }
        await prisma.learnEnrollmentCode.create({
          data: {
            courseId: parent,
            code: createEnrollmentCode(),
            label: required(form, "label", 80),
            expiresAt,
            maxUses: optional(form, "maxUses")
              ? integer(form, "maxUses", 100000)
              : null,
          },
        });
        break;
      }
      case "revoke-enrollment-code":
        await prisma.learnEnrollmentCode.updateMany({
          where: { id, courseId: parent, revokedAt: null },
          data: { revokedAt: new Date() },
        });
        break;
      case "section": {
        const data = {
          title: required(form, "title"),
          titleVi: optional(form, "titleVi"),
          order: integer(form, "order", 999),
        };
        if (id) {
          await prisma.$transaction(async (tx) => {
            const previous = await tx.module.findUniqueOrThrow({
              where: { id },
              select: {
                order: true,
                course: { select: { id: true, isPublished: true } },
              },
            });
            await tx.module.update({ where: { id }, data });
            if (previous.course.isPublished && previous.order !== data.order)
              await validateCourseAssessments(tx, previous.course.id);
          });
        } else {
          if (
            await prisma.course.count({
              where: { id: parent, isPublished: true },
            })
          )
            throw new Error(
              "Unpublish the course before adding a section so its assessment can be prepared.",
            );
          await prisma.module.create({ data: { ...data, courseId: parent } });
        }
        break;
      }
      case "section-delete":
        if (
          await prisma.module.count({
            where: { id, course: { isPublished: true } },
          })
        )
          throw new Error("Unpublish the course before removing a section.");
        await prisma.module.delete({ where: { id } });
        break;
      case "session": {
        const type = string(form, "type") as SessionType;
        if (!Object.values(SessionType).includes(type))
          throw new Error("Select a session type.");
        const existing = id
          ? await prisma.session.findUnique({
              where: { id },
              select: { assessmentKind: true, type: true, order: true },
            })
          : null;
        if (existing?.assessmentKind && type !== existing.type)
          throw new Error("Course assessments must remain timed exercises.");
        if (
          (type === "PROJECT" || existing?.type === "PROJECT") &&
          existing?.type !== type
        )
          throw new Error("Keep the final project session type.");
        const coding = type === "EXERCISE_CODING";
        const canCheck =
          !isAcknowledgment(type) && (isReading(type) || isMedia(type));
        const codingLanguage =
          string(form, "codingLanguage") === "r" ? "r" : "python";
        const expectedOutput = optional(form, "expectedOutput");
        const testsJson =
          coding || canCheck ? optional(form, "completionTests") : null;
        let completionTests = null;
        if (testsJson) {
          try {
            completionTests = parseCodingTests(JSON.parse(testsJson));
          } catch {
            /* Invalid JSON receives the same error as an invalid test. */
          }
          if (
            !completionTests?.length ||
            (codingLanguage === "r" &&
              completionTests.some(({ input }) => input !== ""))
          ) {
            throw new Error(
              "Enter 1–5 valid test cases. R test cases must have empty input.",
            );
          }
        } else if (
          coding &&
          expectedOutput &&
          expectedOutput.length > maxTestOutput
        ) {
          throw new Error("Expected output must be at most 8,000 characters.");
        }
        const prompt = optional(form, "completionPrompt");
        const options = lines(form, "completionOptions");
        const promptVi = optional(form, "completionPromptVi");
        const optionsVi = lines(form, "completionOptionsVi");
        const correct = optional(form, "completionCorrect");
        const explanation = optional(form, "completionExplanation");
        const explanationVi = optional(form, "completionExplanationVi");
        const notesCheck =
          isMedia(type) && optional(form, "mediaCheckSource") === "lesson-notes";
        const content = optional(form, "content");
        const contentVi = optional(form, "contentVi");
        if (
          [explanation, explanationVi].some(
            (value) => (value?.length ?? 0) > 1200,
          )
        )
          throw new Error(
            "Self-check explanations must be at most 1,200 characters.",
          );
        let completionCheck = null;
        if (
          canCheck &&
          !completionTests &&
          (prompt ||
            options.length ||
            promptVi ||
            optionsVi.length ||
            correct ||
            explanation ||
            explanationVi)
        ) {
          completionCheck = readCompletionCheck({
            prompt,
            options,
            correct: correct ? Number(correct) - 1 : -1,
            promptVi,
            optionsVi,
            explanation,
            explanationVi,
            ...(notesCheck && { source: "lesson-notes" }),
          });
          if (
            !completionCheck ||
            ((promptVi || optionsVi.length) &&
              !(completionCheck.promptVi && completionCheck.optionsVi))
          ) {
            throw new Error(
              "Enter a self-check question, 2–6 choices, and the correct choice number. Translated choices must match the original order.",
            );
          }
          if (notesCheck && !(content || contentVi))
            throw new Error("Add lesson notes before enabling their self-check.");
        }
        const data = {
          title: required(form, "title"),
          titleVi: optional(form, "titleVi"),
          order:
            existing && (existing.assessmentKind || existing.type === "PROJECT")
              ? existing.order
              : integer(form, "order", 999),
          type,
          content,
          contentVi,
          estimatedMinutes: optional(form, "estimatedMinutes")
            ? integer(form, "estimatedMinutes", maxEstimatedMinutes)
            : null,
          videoUrl: resource(form, "videoUrl"),
          resourceUrl: resource(form, "resourceUrl"),
          codingLanguage,
          initialCode: optional(form, "initialCode"),
          expectedOutput,
          completionCheck: completionCheck
            ? json(completionCheck)
            : Prisma.DbNull,
          completionTests: completionTests
            ? json(completionTests)
            : Prisma.DbNull,
          transcriptUrl: isMedia(type) ? resource(form, "transcriptUrl") : null,
          transcriptUrlVi: isMedia(type)
            ? resource(form, "transcriptUrlVi")
            : null,
        };
        await prisma.$transaction(async (tx) => {
          if (id) {
            if (type !== "EXERCISE_ESSAY" && type !== "EXERCISE_QUIZ") {
              if (
                await tx.learnExerciseAttempt.count({
                  where: { exercise: { sessionId: id } },
                })
              ) {
                throw new Error(
                  "Keep the exercise session type to preserve student attempts.",
                );
              }
              await tx.learnExercise.deleteMany({ where: { sessionId: id } });
              await tx.learnTestBank.deleteMany({ where: { sessionId: id } });
            }
          }
          const select = {
            module: {
              select: { course: { select: { id: true, isPublished: true } } },
            },
          } as const;
          const {
            module: { course },
          } = id
            ? await tx.session.update({ where: { id }, data, select })
            : await tx.session.create({
                data: { ...data, moduleId: parent },
                select,
              });
          if (
            course.isPublished &&
            (!existing ||
              existing.order !== data.order ||
              existing.type !== type)
          )
            await validateCourseAssessments(tx, course.id);
        });
        break;
      }
      case "session-delete":
        await prisma.$transaction(async (tx) => {
          const session = await tx.session.findUniqueOrThrow({
            where: { id },
            select: {
              assessmentKind: true,
              type: true,
              module: {
                select: { course: { select: { id: true, isPublished: true } } },
              },
              learnExercise: {
                select: { _count: { select: { attempts: true } } },
              },
            },
          });
          const { course } = session.module;
          if (session.type === "PROJECT")
            throw new Error("The final project cannot be removed from here.");
          if (session.assessmentKind && course.isPublished)
            throw new Error(
              "Unpublish the course before removing a required assessment.",
            );
          if (session.assessmentKind && session.learnExercise?._count.attempts)
            throw new Error(
              "Keep the exercise session type to preserve student attempts.",
            );
          await tx.session.delete({ where: { id } });
          if (course.isPublished)
            await validateCourseAssessments(tx, course.id);
        });
        break;
      case "bank": {
        await timedSession(parent);
        const title = required(form, "title");
        const titleVi = optional(form, "titleVi");
        await prisma.learnTestBank.upsert({
          where: { sessionId: parent },
          update: { title, titleVi },
          create: { title, titleVi, sessionId: parent },
        });
        break;
      }
      case "bank-delete":
        await prisma.$transaction(async (tx) => {
          const { sessionId } = await tx.learnTestBank.findUniqueOrThrow({
            where: { id },
            select: { sessionId: true },
          });
          await lockBank(tx, sessionId);
          const inUse = await tx.learnExercise.count({
            where: {
              sessionId,
              session: { module: { course: { isPublished: true } } },
            },
          });
          if (inUse)
            throw new Error(
              "Unpublish the course before deleting a configured test bank.",
            );
          await tx.learnTestBank.delete({ where: { id } });
        });
        break;
      case "question": {
        const kind = string(form, "kind") as LearnQuestionKind;
        const difficulty = string(form, "difficulty") as LearnDifficulty;
        if (!questionKinds.includes(kind) || !difficulties.includes(difficulty))
          throw new Error("Select a question type and difficulty.");
        const poolKey = optional(form, "poolKey");
        if (poolKey) {
          const bank = await prisma.learnTestBank.findUniqueOrThrow({
            where: { id: parent },
            select: {
              session: { select: { module: { select: { courseId: true } } } },
            },
          });
          if (
            !validPoolKey(poolKey) ||
            !(await prisma.module.count({
              where: { id: poolKey, courseId: bank.session.module.courseId },
            }))
          )
            throw new Error(
              "Choose a section from this course for the question pool.",
            );
        }
        const definition = questionDefinition(form, kind);
        const promptVi = optional(form, "promptVi");
        const localizedOptions = lines(form, "optionsVi");
        const localizedAnswers = lines(form, "acceptedVi");
        const localizedRubric = lines(form, "rubricVi").map((line) =>
          line
            .split("|")
            .map((term) => term.trim())
            .filter(Boolean),
        );
        const localizedPairs = lines(form, "pairsVi").map((line) => {
          const [left, right, extra] = line
            .split("|")
            .map((part) => part.trim());
          if (!left || !right || extra !== undefined)
            throw new Error("Use one Vietnamese left | right pair per line.");
          return { left, right };
        });
        if (
          localizedOptions.length &&
          localizedOptions.length !== definition.options?.length
        )
          throw new Error(
            "Keep the same number and order of options in both languages.",
          );
        if (
          localizedPairs.length &&
          localizedPairs.length !== definition.pairs?.length
        )
          throw new Error(
            "Keep the same number and order of matching pairs in both languages.",
          );
        if (
          localizedRubric.length &&
          (localizedRubric.length !== definition.rubric?.length ||
            localizedRubric.some(
              (row) =>
                !row.length || row.some((term) => !/[\p{L}\p{N}]/u.test(term)),
            ))
        )
          throw new Error(
            "Keep one valid Vietnamese rubric row for each English row.",
          );
        const definitionVi: Definition = {
          ...(kind === "TRUE_FALSE"
            ? { options: ["Đúng", "Sai"] }
            : localizedOptions.length
              ? { options: localizedOptions }
              : {}),
          ...(localizedAnswers.length ? { accepted: localizedAnswers } : {}),
          ...(localizedRubric.length ? { rubric: localizedRubric } : {}),
          ...(localizedPairs.length ? { pairs: localizedPairs } : {}),
        };
        const data = {
          kind,
          difficulty,
          poolKey,
          prompt: required(form, "prompt", 8000),
          promptVi,
          definition: json(definition),
          definitionVi: promptVi ? json(definitionVi) : Prisma.DbNull,
        };
        if (id)
          await prisma.$transaction(async (tx) => {
            await protectBankSlot(tx, parent, id, data);
            await tx.learnBankQuestion.update({
              where: { id, bankId: parent },
              data,
            });
          });
        else
          await prisma.learnBankQuestion.create({
            data: { ...data, bankId: parent },
          });
        break;
      }
      case "question-delete":
        await prisma.$transaction(async (tx) => {
          await protectBankSlot(tx, parent, id);
          await tx.learnBankQuestion.delete({ where: { id, bankId: parent } });
        });
        break;
      case "blueprint": {
        await timedSession(parent);
        const seconds = integer(form, "minutes", 180) * 60;
        const rules = JSON.parse(required(form, "blueprint", 10_000));
        if (!validRules(rules))
          throw new Error(
            "Provide ordered question rules with a maximum of 40 total questions.",
          );
        if (!isProgressive(rules))
          throw new Error(
            "Start with easy questions, then increase difficulty and end with hard questions.",
          );
        await prisma.$transaction(async (tx) => {
          await lockBank(tx, parent);
          const bank = await tx.learnTestBank.findUnique({
            where: { sessionId: parent },
            select: {
              questions: {
                select: { kind: true, difficulty: true, poolKey: true },
              },
            },
          });
          if (!hasRotationCapacity(rules, bank?.questions ?? []))
            throw new Error(BANK_NOT_READY);
          const existing = await tx.learnExercise.findUnique({
            where: { sessionId: parent },
            select: {
              seconds: true,
              blueprint: true,
              _count: { select: { attempts: true } },
              session: { select: { assessmentKind: true } },
            },
          });
          if (existing?.session.assessmentKind && existing._count.attempts) {
            if (
              seconds !== existing.seconds ||
              !isDeepStrictEqual(rules, existing.blueprint)
            )
              throw new Error(
                "The assessment structure and timer are locked after the first attempt.",
              );
            return;
          }
          const saved = await tx.learnExercise.upsert({
            where: { sessionId: parent },
            update: { seconds, blueprint: json(rules) },
            create: { sessionId: parent, seconds, blueprint: json(rules) },
            select: {
              session: {
                select: {
                  assessmentKind: true,
                  module: {
                    select: {
                      course: { select: { id: true, isPublished: true } },
                    },
                  },
                },
              },
            },
          });
          const { course } = saved.session.module;
          if (saved.session.assessmentKind && course.isPublished)
            await validateCourseAssessments(tx, course.id);
        });
        break;
      }
      case "enroll-student": {
        const email = required(form, "email", 254).toLowerCase();
        await prisma.$transaction(async (tx) => {
          const user = await tx.user.findFirst({
            where: {
              email: { equals: email, mode: "insensitive" },
              emailVerified: { not: null },
            },
            select: { id: true },
          });
          if (!user)
            throw new Error("No verified account found for that email.");
          await tx.user.updateMany({
            where: { id: user.id, NOT: { activeSites: { has: "learn" } } },
            data: { activeSites: { push: "learn" } },
          });
          await tx.enrollment.upsert({
            where: { userId_courseId: { userId: user.id, courseId: parent } },
            update: {},
            create: { userId: user.id, courseId: parent },
          });
        });
        break;
      }
      case "remove-enrollment":
        await prisma.enrollment.delete({ where: { id } });
        break;
      default:
        return { error: "Unknown action." };
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002")
        return { error: "That icon is already assigned to another course." };
      if (error.code === "P2003" || error.code === "P2014")
        return {
          error: "This item has student records and cannot be deleted.",
        };
      if (error.code === "P2025")
        return { error: "This item no longer exists." };
      return { error: "The change could not be saved." };
    }
    return {
      error:
        error instanceof Error && !(error instanceof SyntaxError)
          ? error.message
          : "The change could not be saved.",
    };
  }
  revalidatePath("/learn/manage", "layout");
  revalidatePath("/learn/courses", "layout");
  return { message: "Saved." };
}
