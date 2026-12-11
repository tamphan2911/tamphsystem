import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  courseSequence,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  slotKey,
  validRules,
  type BankQuestion,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  cumulativeAssetPractice,
  cumulativeReadingRevisions,
} from "../packages/db/prisma/learning-content/microeconomics/cumulative-reading-revisions";
import { provisionMicroeconomicsFirmBank } from "./provision-microeconomics-firm-bank";
import {
  provisionMicroeconomicsChapterPractice,
  provisionMicroeconomicsInherited,
} from "./provision-microeconomics-inherited";

const courseId = "microeconomics";
const id = (key: string) => `${courseId}-${key}`;
const chapter = id("review-textbook-chapter-practice-v1");
const drill = id("review-new-calculation-practice");

test("cumulative practice leaves a complete solution closed and preserves the numeric key", () => {
  for (const { body } of [
    ...Object.values(cumulativeReadingRevisions),
    cumulativeAssetPractice,
  ]) {
    for (const text of body) {
      const parts = readingBlocks(text);
      assert.equal(parts.filter(({ kind }) => kind === "answer").length, 1);
      assert.ok(text.startsWith("## "));
      assert.ok(
        text.indexOf("::reading-answer") < text.indexOf("::end-reading-answer"),
      );
    }
  }
  const rent = (intercept: number) => intercept - 19;
  const pv = 594 / 1.1;
  assert.deepEqual([rent(68), rent(73) - 46, pv, pv - 525], [49, 8, 540, 15]);
  for (const text of cumulativeAssetPractice.body) {
    const answer = readingBlocks(text).find(({ kind }) => kind === "answer")!;
    for (const result of [49, 8, 540, 15]) {
      assert.match(answer.content, new RegExp(`\\b${result}\\b`));
    }
  }
});

const url = process.env.MICRO_CUMULATIVE_TEST_DATABASE_URL;
test(
  "the cumulative rollout preserves completed work and every prior exam question",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    const prisma = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("roll back cumulative rehearsal");
    try {
      await assert.rejects(
        prisma.$transaction(
          async (tx) => {
            const sequence = await courseSequence(tx, courseId);
            const { id: userId } = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const key = { userId, sessionId: drill };
            const saved = await tx.session.findUniqueOrThrow({
              where: { id: drill },
            });
            const progress = await tx.learnSessionProgress.upsert({
              where: { userId_sessionId: key },
              create: { ...key, readingSeconds: 73, selfCheckAnswer: 1 },
              update: { selfCheckAnswer: 1 },
            });
            const complete = await tx.sessionCompletion.upsert({
              where: { userId_sessionId: key },
              create: { ...key, courseId, method: "LEGACY" },
              update: {},
            });
            const custom = await tx.session.update({
              where: { id: id("review-production-to-labor") },
              data: { contentVi: "Bản giảng viên biên tập." },
            });
            const banks = () =>
              tx.session.findMany({
                where: {
                  id: {
                    in: [
                      id("midterm-v1"),
                      id("final-v1"),
                      id("review-section-review-v1"),
                    ],
                  },
                },
                select: {
                  id: true,
                  learnExercise: true,
                  learnBank: {
                    select: { questions: { orderBy: { id: "asc" } } },
                  },
                },
                orderBy: { id: "asc" },
              });
            const before = await banks();
            const final = before.find(
              (s) => s.id === id("final-v1"),
            )!.learnExercise!;
            const frozenAttempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId,
                deadlineAt: new Date(Date.now() + 60_000),
                questions: [{ id: "frozen-cumulative" }],
                answers: { "frozen-cumulative": "1" },
              },
            });
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), [
              id("review-reading-method"),
            ]);
            assert.deepEqual(await provisionMicroeconomicsInherited(tx), []);
            assert.deepEqual(
              await provisionMicroeconomicsChapterPractice(tx),
              [drill, chapter].sort(),
            );
            assert.deepEqual(
              await provisionMicroeconomicsChapterPractice(tx),
              [],
            );
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 30);
            assert.equal(await provisionMicroeconomicsFirmBank(tx), 0);
            const updated = await tx.session.findUniqueOrThrow({
              where: { id: drill },
            });
            assert.deepEqual(updated.completionCheck, saved.completionCheck);
            assert.equal(updated.type, saved.type);
            assert.equal(updated.contentVi, cumulativeAssetPractice.body[1]);
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: custom.id } }),
              custom,
            );
            const practice = await tx.session.findUniqueOrThrow({
              where: { id: chapter },
            });
            for (const body of [practice.content, practice.contentVi])
              assert.equal(
                readingBlocks(body ?? "").filter(
                  ({ kind }) => kind === "answer",
                ).length,
                6,
              );
            for (const [i, bank] of (await banks()).entries()) {
              const prior = before[i]!;
              const blueprint = bank.learnExercise!.blueprint;
              assert.ok(validRules(blueprint));
              assert.deepEqual(bank.learnExercise, prior.learnExercise);
              const questions = bank.learnBank!.questions;
              const ids = new Set(prior.learnBank!.questions.map((q) => q.id));
              const additions = questions.filter((q) => !ids.has(q.id));
              assert.deepEqual(
                questions.filter((q) => ids.has(q.id)),
                prior.learnBank!.questions,
              );
              assert.equal(
                additions.length,
                bank.id === id("final-v1")
                  ? 12
                  : bank.id === id("midterm-v1")
                    ? 0
                    : 18,
              );
              for (const q of additions) {
                assert.equal(q.poolKey, id("review"));
                assert.equal(q.difficulty, "HARD");
                assert.ok(
                  blueprint.some((rule) => slotKey(rule) === slotKey(q)),
                );
              }
              if (!additions.length) continue;
              const recent = new Set<string>();
              const seenAdded = new Set<string>();
              for (let draw = 0; draw < 10; draw++) {
                const attempt = drawQuestions(
                  blueprint,
                  questions as unknown as BankQuestion[],
                  recent,
                  (q) => q.reverse(),
                );
                for (const q of attempt) {
                  assert.ok(!recent.has(q.id));
                  recent.add(q.id);
                  if (!ids.has(q.id)) seenAdded.add(q.id);
                }
              }
              assert.ok(seenAdded.size > 0);
            }
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(await courseSequence(tx, courseId), sequence);
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: { userId_sessionId: key },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { userId_sessionId: key },
              }),
              complete,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: frozenAttempt.id },
              }),
              frozenAttempt,
            );
            throw rollback;
          },
          { timeout: 60_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await prisma.$disconnect();
    }
  },
);
