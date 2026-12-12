import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { courseSequence } from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  bankingCases,
  bankingLessonId,
  bankingPassage,
  bankingReading,
  previousBankingPassage,
} from "../packages/db/prisma/learning-content/crowdfunding/banking-partnership";
import { readingLendingServicing } from "../packages/db/prisma/learning-content/crowdfunding/lending-servicing";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { provisionCrowdfundingBanking } from "./provision-crowdfunding-banking";

test("the banking foundation precedes the existing case and keeps its practice and completion contract", () => {
  for (const [i, body] of [
    bankingReading.content,
    bankingReading.contentVi,
  ].entries()) {
    const original = i
      ? readingLendingServicing.contentVi
      : readingLendingServicing.content;
    assert.ok(body.endsWith(original));
    assert.ok(
      body.indexOf("Banking as a Service (BaaS)") < body.indexOf(original),
    );
    assert.match(
      body.slice(0, body.indexOf(original)),
      /\/chapter\/10\.1007\/978-3-030-46309-0_4/,
    );
    assert.match(body, /federalreserve\.gov/);
    assert.deepEqual(
      readingBlocks(body).filter((block) => block.kind === "answer"),
      readingBlocks(original).filter((block) => block.kind === "answer"),
    );
  }
  const { explanation, explanationVi, ...check } =
    bankingReading.completionCheck;
  assert.ok(explanation && explanationVi);
  assert.deepEqual(check, readingLendingServicing.completionCheck);
  const cases = Object.values(bankingCases).flat();
  assert.equal(new Set(cases.map(({ prompt }) => prompt[0])).size, 6);
  assert.equal(new Set(cases.map(({ prompt }) => prompt[1])).size, 6);
  for (const { correct, wrong } of cases) {
    assert.equal(correct.length, 1);
    assert.equal(wrong.length, 3);
    for (const lang of [0, 1] as const)
      assert.equal(
        new Set([...correct, ...wrong].map((choice) => choice[lang])).size,
        4,
      );
  }
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the rollout protects instructor text, existing questions, progress and frozen attempts",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback banking rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const before = await courseSequence(tx, crowdCourseId);
            const lesson = await tx.session.findUniqueOrThrow({
              where: { id: bankingLessonId },
            });
            assert.equal(lesson.content, readingLendingServicing.content);
            await tx.session.update({
              where: { id: lesson.id },
              data: { contentVi: "Nội dung riêng của giảng viên." },
            });
            assert.deepEqual(await provisionCrowdfundingBanking(tx), {
              lessons: 0,
              questions: 0,
            });
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: lesson.id } }))
                .contentVi,
              "Nội dung riêng của giảng viên.",
            );
            await tx.session.update({
              where: { id: lesson.id },
              data: { contentVi: lesson.contentVi },
            });

            const user = await tx.user.create({
              data: {
                email: `${randomUUID()}@example.test`,
                passwordHash: "unused",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                progressPercentage: 17,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                sessionId: lesson.id,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: lesson.id,
                readingSeconds: 320,
                selfCheckAnswer: 0,
              },
            });
            const midterm = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${crowdCourseId}-midterm` },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: midterm.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ prompt: "Frozen question" }],
                answers: {},
              },
            });

            const loadBanks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId: crowdCourseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const banks = await loadBanks();
            assert.deepEqual(await provisionCrowdfundingBanking(tx), {
              lessons: 1,
              questions: 6,
            });
            assert.deepEqual(await provisionCrowdfundingBanking(tx), {
              lessons: 0,
              questions: 0,
            });
            await tx.session.update({
              where: { id: bankingLessonId },
              data: {
                content: bankingReading.content.replace(
                  bankingPassage,
                  previousBankingPassage,
                ),
                contentVi: bankingReading.contentVi.replace(
                  bankingPassage,
                  previousBankingPassage,
                ),
              },
            });
            assert.deepEqual(await provisionCrowdfundingBanking(tx), {
              lessons: 1,
              questions: 0,
            });
            const after = await loadBanks();
            const newQuestions = after.flatMap(({ questions }) =>
              questions.filter(({ id }) =>
                id.includes("-EASY-banking-partnership-"),
              ),
            );
            assert.equal(newQuestions.length, 6);
            assert.equal(
              new Set(newQuestions.map(({ bankId }) => bankId)).size,
              3,
            );
            assert.deepEqual(
              after.map(({ questions, ...bank }) => ({
                ...bank,
                questions: questions.filter(
                  ({ id }) =>
                    !newQuestions.some((question) => question.id === id),
                ),
              })),
              banks,
            );
            assert.deepEqual(await courseSequence(tx, crowdCourseId), before);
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
                  userId_sessionId: { userId: user.id, sessionId: lesson.id },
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
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
