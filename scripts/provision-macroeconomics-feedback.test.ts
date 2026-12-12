import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient, type Prisma } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  readCompletionCheck,
  selfCheckFeedback,
} from "../apps/web/sites/learn/lib/completionRules";
import {
  macroCalculations,
  type MacroChapterKey,
} from "../packages/db/prisma/learning-content/macroeconomics/calculations";
import {
  applyMacroFeedback,
  macroAllFeedback,
  macroFeedbackTargets,
  provisionMacroeconomicsFeedback,
} from "./provision-macroeconomics-feedback";

const courseId = "macroeconomics-1";
const clinics = new Map(
  (Object.keys(macroCalculations) as MacroChapterKey[]).flatMap((unit, index) =>
    (["a", "b"] as const).map(
      (variant, step) =>
        [
          `${courseId}-${unit}-guided-calculation-${variant}`,
          macroCalculations[unit][step].caseAt(index + (step ? 18 : 9)).steps[2]
            .answer,
        ] as const,
    ),
  ),
);

test("the 128 new quick-check explanations cover all eight sections", () => {
  assert.equal(clinics.size, 16);
  assert.equal(macroFeedbackTargets.size, 128);
  assert.deepEqual(
    [...macroFeedbackTargets.keys()]
      .map((id) => id.slice(courseId.length + 1))
      .sort(),
    Object.keys(macroAllFeedback).sort(),
  );
  const all = Object.values(macroAllFeedback).flat();
  assert.ok(all.every((text) => text.trim()));
  assert.equal(new Set(all).size, 256);
});

const url = process.env.MACRO_FEEDBACK_TEST_DATABASE_URL;
test(
  "applies 128 feedback pairs without changing keys, bank draws or completion data",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Macroeconomics I feedback rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
                include: { learnExercise: true },
              });
            const questions = () =>
              tx.learnBankQuestion.findMany({
                where: { bank: { session: { module: { courseId } } } },
                orderBy: { id: "asc" },
              });
            const stock = await sessions();
            const beforeQuestions = await questions();
            const customBody = stock.find(
              (row) => row.id === courseId + "-overview-aggregate-curves",
            )!;
            const customCheck = stock.find(
              (row) => row.id === courseId + "-measurement-gdp",
            )!;
            const saved = stock.find(
              (row) => row.id === courseId + "-overview-potential",
            )!;
            await tx.session.update({
              where: { id: customBody.id },
              data: {
                contentVi: customBody.contentVi + "\n\nGhi chú của giảng viên.",
              },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck: {
                  ...(customCheck.completionCheck as Prisma.JsonObject),
                  explanationVi: "Phản hồi riêng.",
                },
              },
            });
            const before = await sessions();
            const learner = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: learner.id, progressPercentage: 25 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: learner.id,
                sessionId: saved.id,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: learner.id,
                sessionId: saved.id,
                selfCheckAnswer: 1,
              },
            });
            const final = before.find((row) => row.assessmentKind === "FINAL")!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.learnExercise!.id,
                userId: learner.id,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ prompt: "Frozen exam question" }],
                answers: {},
              },
            });
            assert.equal(await provisionMacroeconomicsFeedback(tx), 126);
            assert.equal(await provisionMacroeconomicsFeedback(tx), 0);
            const after = await sessions();
            const originalChecks = after.filter((row) =>
              readCompletionCheck(row.completionCheck),
            );
            assert.equal(originalChecks.length, 137);
            assert.equal(
              originalChecks.filter((row) => {
                const check = readCompletionCheck(row.completionCheck)!;
                return check.explanation && check.explanationVi;
              }).length,
              135,
            );
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              const target = macroFeedbackTargets.get(row.id);
              const expectedValue = clinics.get(row.id);
              const check = readCompletionCheck(row.completionCheck);
              if (expectedValue !== undefined) {
                assert.ok(check, row.id);
                assert.ok(
                  Math.abs(
                    Number(check.options[check.correct]) - expectedValue,
                  ) < 0.0051,
                  row.id,
                );
              }
              if (
                !target ||
                row.id === customBody.id ||
                row.id === customCheck.id
              ) {
                assert.deepEqual(row, prior);
                continue;
              }
              const [explanation, explanationVi] = target.pair;
              assert.deepEqual(row, {
                ...prior,
                completionCheck: applyMacroFeedback(
                  row.id,
                  prior.completionCheck as Prisma.JsonObject,
                ),
              });
              assert.ok(check);
              const original = readCompletionCheck(prior.completionCheck)!;
              assert.deepEqual(check.options, original.options);
              assert.deepEqual(check.optionsVi, original.optionsVi);
              assert.equal(check.correct, original.correct);
              if (row.id.endsWith("-measurement-basket-audit")) {
                assert.match(check.prompt, /basket A/);
                assert.match(check.promptVi!, /giỏ A/);
              }
              if (row.id.endsWith("-overview-quarterly-policy-case-v1")) {
                assert.doesNotMatch(check.prompt, /500|ports|delivery/);
                assert.doesNotMatch(check.promptVi!, /500|cảng|giao hàng/);
              }
              assert.equal(
                selfCheckFeedback(check, check.correct)?.explanation,
                explanation,
              );
              assert.equal(
                selfCheckFeedback(
                  check,
                  (check.correct + 1) % check.options.length,
                )?.explanationVi,
                explanationVi,
              );
            }
            assert.deepEqual(await questions(), beforeQuestions);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId: learner.id, sessionId: saved.id },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            await tx.session.update({
              where: { id: customBody.id },
              data: { contentVi: customBody.contentVi },
            });
            await tx.session.update({
              where: { id: customCheck.id },
              data: {
                completionCheck:
                  customCheck.completionCheck as Prisma.InputJsonObject,
              },
            });
            assert.equal(await provisionMacroeconomicsFeedback(tx), 2);
            assert.ok(
              (await sessions()).every((row) => {
                const check = readCompletionCheck(row.completionCheck);
                return (
                  !check || Boolean(check.explanation && check.explanationVi)
                );
              }),
            );
            await validateCourseAssessments(tx, courseId);
            throw rollback;
          },
          { timeout: 30_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
