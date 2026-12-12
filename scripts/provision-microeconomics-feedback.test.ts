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
  applyMicroFeedback,
  microAllFeedback,
  microFeedbackTargets,
  provisionMicroeconomicsFeedback,
} from "./provision-microeconomics-feedback";

const courseId = "microeconomics";
const expectedDrills = {
  foundations: (122 - 102) / (15 - 5),
  markets: Number(((120 - 129) / 124.5 / ((10 - 7) / 8.5)).toFixed(2)),
  consumer: (272 / 4) ** 2 - (272 / 8) * (272 / 4),
  production: 6 * 35 + 24 * 8.75,
  costs: Math.min(47 + 6 * 39, 191 + 2 * 39),
  competition: ((66 - 4) / 2) ** 2 - 1369,
  monopoly: (98 - 12) ** 2 / 8,
  imperfect: ((478 - 10 - 117) / 2) ** 2 - (478 - 10 - 234) * 117,
  factors: 5 + (248 - 5) / 3,
  review: 594 / 1.1,
};

test("distinct bilingual explanations cover every stock target", () => {
  assert.equal(microFeedbackTargets.size, 135);
  assert.deepEqual(
    [...microFeedbackTargets.keys()]
      .map((id) => id.slice(courseId.length + 1))
      .sort(),
    Object.keys(microAllFeedback).sort(),
  );
  const all = Object.values(microAllFeedback).flat();
  assert.equal(new Set(all).size, 270);
  assert.ok(all.every((text) => text.trim()));
});

const url = process.env.MICRO_FEEDBACK_TEST_DATABASE_URL;
test(
  "checks all ten drill keys and preserves existing content, bank and saved attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("Microeconomics feedback rehearsal");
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
              (row) => row.id === courseId + "-markets-surplus",
            )!;
            const customCheck = stock.find(
              (row) => row.id === courseId + "-consumer-optimal-bundle",
            )!;
            const saved = stock.find(
              (row) => row.id === courseId + "-foundations-scarcity",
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
              data: { courseId, userId: learner.id, progressPercentage: 27 },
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
            assert.equal(
              await provisionMicroeconomicsFeedback(tx),
              microFeedbackTargets.size - 2,
            );
            assert.equal(await provisionMicroeconomicsFeedback(tx), 0);
            const after = await sessions();
            for (const [key, value] of Object.entries(expectedDrills)) {
              const row = after.find(
                (x) => x.id === `${courseId}-${key}-new-calculation-practice`,
              )!;
              const check = readCompletionCheck(row.completionCheck)!;
              assert.ok(
                Math.abs(Number(check.options[check.correct]) - value) < 0.0051,
                row.id,
              );
            }
            for (const [i, row] of after.entries()) {
              const prior = before[i]!;
              const target = microFeedbackTargets.get(row.id);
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
                completionCheck: applyMicroFeedback(
                  row.id,
                  prior.completionCheck as Prisma.JsonObject,
                ),
              });
              const check = readCompletionCheck(row.completionCheck)!;
              const original = readCompletionCheck(prior.completionCheck)!;
              assert.deepEqual(check.options, original.options);
              assert.deepEqual(check.optionsVi, original.optionsVi);
              assert.equal(check.correct, original.correct);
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
            const workshop = readCompletionCheck(
              after.find(
                (row) => row.id === courseId + "-foundations-concept-workshop",
              )?.completionCheck,
            )!;
            assert.match(workshop.prompt, /cannot be refunded or resold/);
            assert.match(workshop.promptVi!, /không được hoàn hoặc bán lại/);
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
            assert.equal(await provisionMicroeconomicsFeedback(tx), 2);
            const updated = (await sessions()).flatMap((row) => {
              const check = readCompletionCheck(row.completionCheck);
              return check ? [check] : [];
            });
            assert.equal(updated.length, 141);
            assert.ok(
              updated.every(
                (check) => check.explanation && check.explanationVi,
              ),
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
