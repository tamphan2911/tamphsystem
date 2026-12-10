import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import {
  provisionMacroTwoTextbookPath,
  provisionTextbookPaths,
  textbookPaths,
} from "./provision-textbook-path";

const paths = Object.values(textbookPaths).flat();
test("each textbook section has original bilingual theory sessions and independently disclosed answers", () => {
  assert.equal(paths.length, 35);
  for (const section of paths) {
    assert.equal(new Set(section.coreKeys).size, section.coreKeys.length);
    assert.ok(section.concepts.length > 0);
    for (const concept of section.concepts) {
      assert.ok(
        section.introKey === concept.after ||
          section.coreKeys.includes(concept.after),
      );
      assert.ok(concept.theory.length >= 3);
      assert.equal(new URL(concept.passage[1]).protocol, "https:");
    }
    assert.ok(section.review.length >= 3);
    assert.ok(section.reviewLinks.length > 0);
    const { texts, review } = lessonRows(section);
    for (const field of ["content", "contentVi"] as const) {
      for (const lesson of texts) {
        assert.match(lesson[field], /^## /);
        assert.doesNotMatch(
          lesson[field],
          /^## (Worked example|Ví dụ có lời giải)/m,
        );
      }
      assert.equal(
        readingBlocks(review[field]).filter((part) => part.kind === "answer")
          .length,
        section.review.length,
      );
      assert.equal(
        review[field].match(/^### \d+\./gm)?.length,
        section.review.length,
      );
    }
  }
});

const database = process.env.TEXTBOOK_PATH_TEST_DATABASE_URL;
test(
  "release rehearsal preserves stock assessments, saved attempts, and passed sections",
  { skip: !database },
  async () => {
    const p = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("roll back rehearsal");
    const macro = "macroeconomics-1";
    const micro = "microeconomics";
    const overview = macro + "-overview";
    const existingReview = overview + "-section-review-v1";
    const intro = "microeconomics-foundations-campus-introduction-v1";
    try {
      await assert.rejects(
        p.$transaction(
          async (tx) => {
            const scopes = await Promise.all(
              [macro, micro].map((id) => courseSequence(tx, id)),
            );
            const first = await tx.user.findFirstOrThrow({
              select: { id: true },
            });
            const edited = await tx.session.update({
              where: { id: intro },
              data: { content: "Instructor note to preserve." },
            });
            await tx.enrollment.upsert({
              where: { userId_courseId: { userId: first.id, courseId: macro } },
              create: { userId: first.id, courseId: macro },
              update: { progressPercentage: 0, completedAt: null },
            });
            const passed = await tx.sessionCompletion.upsert({
              where: {
                userId_sessionId: {
                  userId: first.id,
                  sessionId: existingReview,
                },
              },
              create: {
                userId: first.id,
                courseId: macro,
                sessionId: existingReview,
                method: "TIMED_EXERCISE",
              },
              update: {},
            });
            const nextReading = overview + "-indicators";
            const progress = await tx.learnSessionProgress.upsert({
              where: {
                userId_sessionId: { userId: first.id, sessionId: nextReading },
              },
              create: {
                userId: first.id,
                sessionId: nextReading,
                readingSeconds: 90,
              },
              update: {},
            });
            const exercise = await tx.learnExercise.findFirstOrThrow({
              where: {
                session: {
                  assessmentKind: "MIDTERM",
                  module: { courseId: macro },
                },
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: exercise.id,
                userId: first.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ question: "Frozen question" }],
                answers: { q1: 2 },
              },
            });

            assert.equal(await provisionTextbookPaths(tx), 37);
            assert.equal(await provisionTextbookPaths(tx), 0);
            for (const [index, courseId] of [macro, micro].entries()) {
              const before = scopes[index]!;
              const after = await courseSequence(tx, courseId);
              assert.deepEqual(
                assessmentPlacement(after)?.midtermScope,
                assessmentPlacement(before)?.midtermScope,
              );
              for (const [i, module] of after.entries()) {
                const original = before[i]!;
                const plan = paths.find((row) => row.moduleId === module.id)!;
                const id = (key: string) => module.id + "-" + key;
                const expected = [
                  id(plan.introKey),
                  ...plan.coreKeys.flatMap((key) => [
                    id(key),
                    ...plan.concepts
                      .filter((concept) => concept.after === key)
                      .map((concept) => id(`textbook-${concept.key}-v1`)),
                  ]),
                ];
                assert.deepEqual(
                  module.sessions
                    .slice(0, expected.length)
                    .map((row) => row.id),
                  expected,
                );
                const assessments = module.sessions
                  .filter((row) => row.assessmentKind)
                  .map(({ id, assessmentKind }) => [id, assessmentKind]);
                assert.deepEqual(
                  assessments,
                  original.sessions
                    .filter((row) => row.assessmentKind)
                    .map(({ id, assessmentKind }) => [id, assessmentKind]),
                );
                assert.ok(
                  original.sessions.every((old) =>
                    module.sessions.some((row) => row.id === old.id),
                  ),
                );
                const reviewIndex = module.sessions.findIndex(
                  (row) => row.assessmentKind === "SECTION_REVIEW",
                );
                assert.equal(
                  module.sessions[reviewIndex - 1]?.id,
                  id("textbook-chapter-practice-v1"),
                );
                assert.equal(
                  module.sessions[reviewIndex - 1]?.type,
                  "LESSON_EXPLORATION",
                );
              }
            }
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: intro } }))
                .content,
              edited.content,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: passed.id },
              }),
              passed,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: {
                    userId: first.id,
                    sessionId: nextReading,
                  },
                },
              }),
              progress,
            );
            const carried = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: {
                  userId: first.id,
                  sessionId: overview + "-textbook-stocks-and-flows-v1",
                },
              },
            });
            assert.equal(
              carried.completedAt.toISOString(),
              passed.completedAt.toISOString(),
            );
            assert.equal(carried.method, "LEGACY");
            throw rollback;
          },
          { timeout: 20_000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await p.$disconnect();
    }
  },
);

test("Macro II follows the selected CORE Econ units and links to actual exercise anchors", () => {
  const units = [[1, 2], [3], [4], [5], [6], [7], [8], [9]];
  for (const [index, section] of textbookPaths["macroeconomics-2"].entries()) {
    assert.equal(section.review.length, 3);
    const pages = [
      ...section.concepts.map(({ passage }) => passage),
      ...section.reviewLinks,
    ];
    for (const [, url] of pages) {
      const parsed = new URL(url);
      assert.equal(parsed.hostname, "books.core-econ.org");
      const unit = Number(parsed.pathname.split("/").at(-1)?.split("-")[0]);
      assert.ok(units[index]!.includes(unit), url);
    }
    for (const [, url] of section.reviewLinks) {
      assert.match(new URL(url).hash, /^#(exercise|question)-/);
    }
  }
});

const macroTwoDatabase = process.env.MACRO_TWO_TEXTBOOK_TEST_DATABASE_URL;
test(
  "Macro II textbook rollout preserves the published learner path, banks and exam attempts",
  { skip: !macroTwoDatabase },
  async () => {
    assert.equal(new URL(macroTwoDatabase!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: macroTwoDatabase });
    const courseId = "macroeconomics-2";
    const labor = courseId + "-labor";
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const snapshotBanks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId } } },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const prior = await courseSequence(tx, courseId);
            const banks = await snapshotBanks();
            assert.equal(banks.length, 10);
            const exam = banks.find(
              (bank) => bank.sessionId === courseId + "-midterm",
            )?.session.learnExercise;
            assert.ok(exam);
            assert.equal(
              (await tx.course.findUniqueOrThrow({ where: { id: courseId } }))
                .isPublished,
              true,
            );
            const student = await tx.user.create({
              data: {
                email: "macro-two-textbook@example.test",
                passwordHash: "not-a-login",
              },
            });
            const userId = student.id;
            const enrollment = await tx.enrollment.create({
              data: { userId, courseId },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId,
                courseId,
                sessionId: labor + "-review",
                method: "TIMED_EXERCISE",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: {
                userId,
                sessionId: labor + "-wage-setting",
                readingSeconds: 60,
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: exam.id,
                deadlineAt: new Date(Date.now() + 600_000),
                questions: [{ question: "Frozen question" }],
                answers: { q1: 1 },
              },
            });
            const instructor = await tx.session.update({
              where: { id: labor + "-introduction" },
              data: { contentVi: "Lời giới thiệu do giảng viên biên soạn." },
            });

            assert.equal(await provisionMacroTwoTextbookPath(tx), 22);
            assert.equal(await provisionMacroTwoTextbookPath(tx), 0);
            const after = await courseSequence(tx, courseId);
            for (const key of [
              "midtermModuleId",
              "midtermAfterSessionId",
              "midtermScope",
              "finalModuleId",
            ] as const) {
              assert.deepEqual(
                assessmentPlacement(after)?.[key],
                assessmentPlacement(prior)?.[key],
              );
            }
            assert.deepEqual(await snapshotBanks(), banks);
            for (const [i, module] of after.entries()) {
              const section = textbookPaths[courseId][i]!;
              const id = (key: string) => module.id + "-" + key;
              const first = [section.introKey, ...section.coreKeys].flatMap(
                (key) => [
                  id(key),
                  ...section.concepts
                    .filter(({ after }) => after === key)
                    .map(({ key }) => id("textbook-" + key + "-v1")),
                ],
              );
              assert.deepEqual(
                module.sessions.slice(0, first.length).map(({ id }) => id),
                first,
              );
              const reviewIndex = module.sessions.findIndex(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              );
              assert.equal(
                module.sessions[reviewIndex - 1]?.id,
                id("textbook-chapter-practice-v1"),
              );
              assert.equal(
                module.sessions[reviewIndex - 1]?.type,
                "LESSON_EXPLORATION",
              );
              assert.ok(
                prior[i]!.sessions.every(({ id }) =>
                  module.sessions.some((row) => row.id === id),
                ),
              );
            }
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: instructor.id },
                })
              ).contentVi,
              instructor.contentVi,
            );
            assert.match(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: courseId + "-demand-introduction" },
                })
              ).content!,
              /CORE Econ Unit 3/,
            );
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({
                where: {
                  userId_sessionId: { userId, sessionId: progress.sessionId },
                },
              }),
              progress,
            );
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({
                where: { id: completion.id },
              }),
              completion,
            );
            assert.equal(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt.getTime(),
              enrollment.enrolledAt.getTime(),
            );
            const carry = await tx.sessionCompletion.findMany({
              where: {
                userId,
                courseId,
                sessionId: { contains: "-textbook-" },
              },
              select: { sessionId: true, method: true },
              orderBy: { sessionId: "asc" },
            });
            assert.deepEqual(carry, [
              {
                sessionId: labor + "-textbook-labor-force-denominators-v1",
                method: "LEGACY",
              },
              {
                sessionId: labor + "-textbook-labor-policy-curves-v1",
                method: "LEGACY",
              },
              {
                sessionId: labor + "-textbook-wage-price-equilibrium-v1",
                method: "LEGACY",
              },
            ]);
            throw new Rollback();
          },
          { timeout: 30_000 },
        ),
        (error) => error instanceof Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
