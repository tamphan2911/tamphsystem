import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { industryAndEnforcement } from "../packages/db/prisma/learning-content/crowdfunding/intermediation-and-enforcement";
import { crowdCourseId } from "../packages/db/prisma/learning-content/crowdfunding/model";
import { provisionCrowdfundingFeedback } from "./provision-crowdfunding-feedback";
import { provisionCrowdfundingIndustry } from "./provision-crowdfunding-industry";

test("the two lessons add textbook-backed theory and independent practice before the existing cases", () => {
  for (const [
    i,
    { original, replacement },
  ] of industryAndEnforcement.entries()) {
    for (const locale of ["content", "contentVi"] as const) {
      assert.ok(replacement[locale].endsWith(original[locale]));
      const theory = replacement[locale].slice(0, -original[locale].length);
      assert.match(
        theory,
        new RegExp(`978-3-030-46309-0_${i === 0 ? 11 : 8}\\b`),
      );
      const solutions = readingBlocks(theory).filter(
        ({ kind }) => kind === "answer",
      );
      assert.equal(solutions.length, 1);
    }
  }
  assert.match(
    industryAndEnforcement[0].replacement.content,
    /Platform referral.*Same bank lends/,
  );
  assert.match(
    industryAndEnforcement[1].replacement.content,
    /restriction on new listings does not cancel existing duties/,
  );
});

const url = process.env.CROWD_BANKING_TEST_DATABASE_URL;
test(
  "the upgrade protects instructor edits and only adds questions to the eligible existing banks",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback industry and enforcement rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            await provisionCrowdfundingFeedback(tx);
            const ids = industryAndEnforcement.map(
              ({ moduleId, original }) => `${moduleId}-${original.key}`,
            );
            const sessions = () =>
              Promise.all(
                ids.map((id) =>
                  tx.session.findUniqueOrThrow({ where: { id } }),
                ),
              );
            const [platform, governance] = await sessions();
            const customVi =
              governance!.contentVi + "\n\nNội dung bổ sung của giảng viên.";
            await tx.session.update({
              where: { id: governance!.id },
              data: { contentVi: customVi },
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
                progressPercentage: 31,
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: user.id,
                sessionId: platform!.id,
                selfCheckAnswer: 0,
                readingSeconds: 420,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: user.id,
                courseId: crowdCourseId,
                sessionId: platform!.id,
                method: "READING_CHECK",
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
                questions: [{ prompt: "Previously drawn final" }],
                answers: {},
              },
            });

            assert.deepEqual(await provisionCrowdfundingIndustry(tx), {
              lessons: 1,
              questions: 3,
            });
            const visible = await sessions();
            assert.deepEqual(visible, [
              { ...platform, ...industryAndEnforcement[0].replacement },
              { ...governance, contentVi: customVi },
            ]);
            assert.deepEqual(await provisionCrowdfundingIndustry(tx), {
              lessons: 0,
              questions: 0,
            });
            await tx.session.update({
              where: { id: governance!.id },
              data: { contentVi: governance!.contentVi },
            });
            assert.deepEqual(await provisionCrowdfundingIndustry(tx), {
              lessons: 1,
              questions: 2,
            });
            assert.deepEqual(await provisionCrowdfundingIndustry(tx), {
              lessons: 0,
              questions: 0,
            });
            assert.deepEqual(await sessions(), [
              { ...platform, ...industryAndEnforcement[0].replacement },
              { ...governance, ...industryAndEnforcement[1].replacement },
            ]);
            const after = await snapshot();
            const isNew = ({ id }: { id: string }) =>
              /-EASY-(change-market-intermediary|hold-correction-or-sanction)-/.test(
                id,
              );
            for (const [kind, count] of [
              ["SECTION_REVIEW", 2],
              ["MIDTERM", 1],
              ["FINAL", 2],
            ] as const) {
              const items = after
                .filter(({ session }) =>
                  session.learnExercise?.sessionId.endsWith(
                    kind === "SECTION_REVIEW"
                      ? "-review"
                      : "-" + kind.toLowerCase(),
                  ),
                )
                .flatMap(({ questions }) => questions.filter(isNew));
              assert.equal(items.length, count);
              for (const {
                prompt,
                promptVi,
                definition,
                definitionVi,
              } of items) {
                assert.ok(prompt && promptVi && definition && definitionVi);
              }
            }
            assert.deepEqual(
              after.map(({ questions, ...bank }) => ({
                ...bank,
                questions: questions.filter((question) => !isNew(question)),
              })),
              banks,
            );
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
                  userId_sessionId: {
                    userId: user.id,
                    sessionId: platform!.id,
                  },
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
