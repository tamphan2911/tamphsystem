import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { validateCourseAssessments } from "../apps/web/sites/learn/lib/assessmentStructure";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { miningPracticeAidUpdates } from "../packages/db/prisma/learning-content/uel/data-mining-practice-aids";
import { provisionDataMiningPracticeAids } from "./provision-data-mining-practice-aids";

const courseId = "data-mining";
const revisions = miningPracticeAidUpdates();
test("all nine guided exercises and nine tool workshops keep the task visible and hide the bilingual answer", () => {
  assert.equal(revisions.length, 18);
  const local = new Set<string>();
  for (const { id, updated, stock, stockCheck } of revisions) {
    for (const lang of [0, 1] as const) {
      const blocks = readingBlocks(updated[lang]);
      assert.equal(
        blocks.filter(({ kind }) => kind === "answer").length,
        1,
        id,
      );
      assert(blocks[0]?.kind === "text" && blocks[0].content.length > 100, id);
      assert.notEqual(updated[lang], stock[0]![lang], id);
      assert.doesNotMatch(updated[lang], /\x60{3}(python|r|sql)/i);
      if (stockCheck) {
        assert.match(
          updated[lang],
          /^(## Try it yourself|## Tự luyện tập)/,
          id,
        );
      }
      for (const { content, kind } of blocks) {
        for (const [, href] of content.matchAll(
          /\]\((\/course-materials\/practice\/[^)]+)\)/g,
        )) {
          assert(isLessonPracticeFile(href), href);
          const file = readFileSync("apps/web/public" + href);
          assert(file.length > 30, href);
          if (href.endsWith(".xlsx")) {
            assert.equal(file.subarray(0, 2).toString(), "PK", href);
            assert(href.endsWith(lang === 0 ? "-en.xlsx" : "-vi.xlsx"), href);
            assert.equal(kind === "answer", href.includes("-solution-"), href);
            local.add(href);
          }
        }
      }
    }
  }
  assert.equal(local.size, 16);
});

const url = process.env.LEARN_MINING_PRACTICE_DATABASE_URL;
test(
  "published course keeps lesson positions, edited copy, check answers, progress and frozen banks",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(intro_python_.*review|mining_.*review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Data Mining practice rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const custom = revisions[0]!;
            const localizedEdit = "Ghi chú bổ sung của giảng viên.";
            const beforeLesson = await tx.session.findUniqueOrThrow({
              where: { id: custom.id },
            });
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: localizedEdit },
            });
            const all = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                orderBy: { id: "asc" },
              });
            const banks = () =>
              tx.learnTestBank.findMany({
                where: {
                  session: {
                    module: { courseId },
                    assessmentKind: { not: null },
                  },
                },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
                orderBy: { id: "asc" },
              });
            const before = await all();
            const oldBanks = await banks();
            assert.equal(oldBanks.length, 11);
            const student = await tx.user.create({
              data: {
                email: "mining-published-practice@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId, progressPercentage: 29 },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId: student.id,
                sessionId: custom.id,
                readingSeconds: 84,
                selfCheckAnswer: 2,
              },
            });
            const done = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId,
                sessionId: custom.id,
                method: "READING_CHECK",
              },
            });
            const midterm = oldBanks.find(({ sessionId }) =>
              sessionId.endsWith("-midterm-v1"),
            )!.session.learnExercise!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId: student.id,
                exerciseId: midterm.id,
                questions: [{ id: "saved", prompt: "Frozen question" }],
                answers: { saved: "2" },
                deadlineAt: new Date("2027-04-02Z"),
              },
            });
            assert.equal(await provisionDataMiningPracticeAids(tx), 17);
            assert.equal(await provisionDataMiningPracticeAids(tx), 0);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: custom.id } }))
                .contentVi,
              localizedEdit,
            );
            await tx.session.update({
              where: { id: custom.id },
              data: { contentVi: beforeLesson.contentVi },
            });
            assert.equal(await provisionDataMiningPracticeAids(tx), 1);
            const after = await all();
            assert.equal(after.length, before.length);
            const plans = new Map(revisions.map((plan) => [plan.id, plan]));
            let feedbackCount = 0;
            for (const [
              i,
              { content, contentVi, completionCheck, ...same },
            ] of after.entries()) {
              const {
                content: old,
                contentVi: oldVi,
                completionCheck: oldCheck,
                ...prior
              } = before[i]!;
              assert.deepEqual(same, prior);
              const plan = plans.get(prior.id);
              if (plan) assert.deepEqual([content, contentVi], plan.updated);
              else assert.deepEqual([content, contentVi], [old, oldVi]);
              if (plan?.feedback) {
                assert.deepEqual(completionCheck, {
                  ...(oldCheck as object),
                  explanation: plan.feedback[0],
                  explanationVi: plan.feedback[1],
                });
                feedbackCount++;
              } else assert.deepEqual(completionCheck, oldCheck);
            }
            assert.equal(feedbackCount, 9);
            assert.deepEqual(await banks(), oldBanks);
            await validateCourseAssessments(tx, courseId);
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: student.id,
                    sessionId: custom.id,
                  },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: { id: done.id } }),
              done,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            throw rollback;
          },
          { timeout: 30000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
