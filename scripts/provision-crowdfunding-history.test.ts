import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { courseSequence } from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { historyAndAccessPlans } from "../packages/db/prisma/learning-content/crowdfunding/history-and-access";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { provisionCrowdfundingHistory } from "./provision-crowdfunding-history";

test("history and access teach their distinctions before the retained stock cases", () => {
  const expected = [
    /^## .*fundraising moved online\?/m,
    /^## .*Visibility, eligibility and access/m,
  ];
  for (const [
    index,
    { original, replacement },
  ] of historyAndAccessPlans.entries()) {
    assert.match(replacement.content, expected[index]!);
    for (const locale of ["content", "contentVi"] as const) {
      assert.ok(replacement[locale].endsWith(original[locale]));
      const theory = replacement[locale].slice(0, -original[locale].length);
      assert.match(theory, new RegExp(`978-3-030-46309-0_${10 + index}`));
      assert.equal(
        readingBlocks(theory).filter(({ kind }) => kind === "answer").length,
        index === 0 ? 1 : 0,
      );
    }
    const { explanation, explanationVi, ...check } =
      replacement.completionCheck;
    assert.ok(explanation && explanationVi);
    assert.deepEqual(check, original.completionCheck);
  }
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the history and access rollout is idempotent and leaves learner and assessment records intact",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback history and access rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const ids = historyAndAccessPlans.map(
              ({ moduleId, original }) => `${moduleId}-${original.key}`,
            );
            const access = await tx.session.findUniqueOrThrow({
              where: { id: ids[1] },
            });
            const edit =
              access.contentVi + "\n\nNội dung riêng của giảng viên.";
            await tx.session.update({
              where: { id: access.id },
              data: { contentVi: edit },
            });
            const snapshot = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId: crowdCourseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const banks = await snapshot();
            const sequence = await courseSequence(tx, crowdCourseId);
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
                progressPercentage: 21,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                sessionId: ids[0]!,
                courseId: crowdCourseId,
                method: "READING_CHECK",
              },
            });
            const read = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: ids[0]!,
                readingSeconds: 400,
                selfCheckAnswer: 0,
              },
            });
            const exercise = await tx.learnExercise.findUniqueOrThrow({
              where: { sessionId: `${crowdCourseId}-final` },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: user.id,
                exerciseId: exercise.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ prompt: "Frozen final question" }],
                answers: {},
              },
            });

            assert.deepEqual(await provisionCrowdfundingHistory(tx), {
              lessons: 1,
              questions: 3,
            });
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: access.id } }))
                .contentVi,
              edit,
            );
            await tx.session.update({
              where: { id: access.id },
              data: { contentVi: access.contentVi },
            });
            assert.deepEqual(await provisionCrowdfundingHistory(tx), {
              lessons: 1,
              questions: 3,
            });
            assert.deepEqual(await provisionCrowdfundingHistory(tx), {
              lessons: 0,
              questions: 0,
            });
            const after = await snapshot();
            const additions = after.flatMap(({ questions }) =>
              questions.filter(({ id }) =>
                /-EASY-(online-market-history|platform-access-infrastructure)-/.test(
                  id,
                ),
              ),
            );
            assert.equal(additions.length, 6);
            assert.equal(
              new Set(additions.map(({ bankId }) => bankId)).size,
              4,
            );
            assert.deepEqual(
              after.map(({ questions, ...bank }) => ({
                ...bank,
                questions: questions.filter(
                  ({ id }) => !additions.some((item) => item.id === id),
                ),
              })),
              banks,
            );
            assert.deepEqual(await courseSequence(tx, crowdCourseId), sequence);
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
                  userId_sessionId: { userId: user.id, sessionId: ids[0]! },
                },
              }),
              read,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 60000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
