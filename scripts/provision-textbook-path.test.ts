import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  courseSequence,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { lessonRows } from "../packages/db/prisma/learning-content/textbook-path/model";
import { provisionMacroeconomicsTheoryReadings } from "./provision-macroeconomics-measurement-readings";
import {
  macroDetailedMeasurement,
  macroOverviewDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-measurement-depth";
import {
  macroOutcomesDepth,
  macroPolicyDepth,
} from "../packages/db/prisma/learning-content/textbook-path/macro-policy-depth";
import {
  provisionMacroTwoTextbookPath,
  provisionBasicDataTextbookPath,
  provisionTextbookPaths,
  textbookPaths,
} from "./provision-textbook-path";

const paths = Object.values(textbookPaths).flat();
const laterMacro = [...macroPolicyDepth, ...macroOutcomesDepth];
test("each textbook section has original bilingual theory sessions and independently disclosed answers", () => {
  assert.equal(paths.length, 51);
  for (const section of [...laterMacro, ...paths]) {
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
    assert.equal(new URL(database!).hostname, "127.0.0.1");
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

            assert.equal(await provisionTextbookPaths(tx), 55);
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
                const plan = [
                  macroOverviewDepth,
                  macroDetailedMeasurement,
                  ...laterMacro,
                  ...paths,
                ].find((row) => row.moduleId === module.id)!;
                const id = (key: string) => module.id + "-" + key;
                const anchors = [plan.introKey, ...plan.coreKeys];
                const standalone = (key: string) =>
                  plan.concepts
                    .filter((concept) => concept.after === key)
                    .map((concept) => id(`textbook-${concept.key}-v1`));
                const expected = laterMacro.includes(plan)
                  ? [
                      id(plan.introKey),
                      ...anchors.flatMap(standalone),
                      ...plan.coreKeys.map(id),
                    ]
                  : anchors.flatMap((key) => [id(key), ...standalone(key)]);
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
            const production = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: {
                  userId: first.id,
                  sessionId:
                    overview + "-textbook-scope-of-domestic-production-v1",
                },
              },
            });
            assert.equal(
              production.completedAt.getTime(),
              passed.completedAt.getTime(),
            );
            assert.equal(production.method, "LEGACY");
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

test("Macro I measurement distinguishes theory, source sequence and ungraded interpretation", () => {
  const overview = lessonRows(macroOverviewDepth);
  const measurement = lessonRows(macroDetailedMeasurement);
  const key = "textbook-measuring-output-with-common-prices-v1";
  const preview = overview.texts.find((row) => row.key === key)!;
  const detailed = measurement.texts.find((row) => row.key === key)!;
  assert.notEqual(preview.title, detailed.title);
  assert.notEqual(preview.content, detailed.content);
  assert.notEqual(preview.contentVi, detailed.contentVi);
  for (const content of [preview.content, preview.contentVi])
    assert.ok(
      content.includes(`/sessions/${macroDetailedMeasurement.moduleId}-${key}`),
    );
  assert.deepEqual(
    overview.texts.slice(0, 4).map(({ key }) => key),
    [
      "textbook-scope-of-domestic-production-v1",
      "textbook-measuring-output-with-common-prices-v1",
      "textbook-labor-market-indicator-scope-v1",
      "textbook-price-level-and-inflation-v1",
    ],
  );
  assert.deepEqual(macroDetailedMeasurement.coreKeys, [
    "gdp",
    "accounts",
    "jobs",
    "prices",
  ]);
  assert.equal(
    readingBlocks(overview.review.contentVi).filter(
      ({ kind }) => kind === "answer",
    ).length,
    8,
  );
  assert.equal(
    readingBlocks(measurement.review.content).filter(
      ({ kind }) => kind === "answer",
    ).length,
    8,
  );
});

const macroPreviewDatabase = process.env.MACRO_OVERVIEW_TEST_DATABASE_URL;
test(
  "Macro I revises only the stock duplicate in the overview",
  { skip: !macroPreviewDatabase },
  async () => {
    assert.equal(new URL(macroPreviewDatabase!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: macroPreviewDatabase });
    const rollback = Error("Macro I duplicate reading rehearsal");
    const key = "textbook-measuring-output-with-common-prices-v1";
    const id = `${macroOverviewDepth.moduleId}-${key}`;
    const detailId = `${macroDetailedMeasurement.moduleId}-${key}`;
    try {
      await assert.rejects(
        db.$transaction(async (tx) => {
          const lesson = (id: string) =>
            tx.session.findUniqueOrThrow({ where: { id } });
          const before = await lesson(id);
          const detail = await lesson(detailId);
          assert.equal(before.content, detail.content);
          await tx.session.update({
            where: { id },
            data: { contentVi: before.contentVi + "\n\nGhi chú riêng." },
          });
          assert.ok(
            !(
              await provisionMacroeconomicsTheoryReadings(tx, ["overview"])
            ).includes(id),
          );
          await tx.session.update({
            where: { id },
            data: { contentVi: before.contentVi },
          });
          assert.deepEqual(
            await provisionMacroeconomicsTheoryReadings(tx, ["overview"]),
            [id],
          );
          const { title, titleVi, content, contentVi } = lessonRows(
            macroOverviewDepth,
          ).texts.find((row) => row.key === key)!;
          assert.deepEqual(await lesson(id), {
            ...before,
            title,
            titleVi,
            content,
            contentVi,
          });
          assert.deepEqual(await lesson(detailId), detail);
          assert.deepEqual(
            await provisionMacroeconomicsTheoryReadings(tx, ["overview"]),
            [],
          );
          throw rollback;
        }),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);

const updatedDatabase = process.env.TEXTBOOK_UPDATED_TEST_DATABASE_URL;
test(
  "published textbook paths update in place and Foundations keeps all ten assessments",
  { skip: !updatedDatabase },
  async () => {
    assert.equal(new URL(updatedDatabase!).hostname, "127.0.0.1");
    const db = new PrismaClient({ datasourceUrl: updatedDatabase });
    const macro = "macroeconomics-1";
    const basic = "basic-data-analysis";
    const rollback = new Error("roll back textbook update rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const original = await courseSequence(tx, basic);
            assert.equal(original.length, 8);
            const banks = () =>
              tx.learnTestBank.findMany({
                where: {
                  session: { module: { courseId: { in: [macro, basic] } } },
                },
                orderBy: { id: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { select: { learnExercise: true } },
                },
              });
            const savedBanks = await banks();
            assert.equal(
              savedBanks.filter(({ sessionId }) =>
                sessionId.startsWith(basic + "-"),
              ).length,
              10,
            );
            const custom = await tx.session.update({
              where: {
                id: macro + "-measurement-textbook-chapter-practice-v1",
              },
              data: { contentVi: "Bộ câu hỏi do giảng viên biên soạn." },
            });
            const oldBrief = await tx.session.findUniqueOrThrow({
              where: { id: basic + "-classification-classification-brief" },
            });
            const student = await tx.user.create({
              data: {
                email: "textbook-update@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { userId: student.id, courseId: basic },
            });
            const review = original[0]!.sessions.find(
              (item) => item.assessmentKind === "SECTION_REVIEW",
            )!;
            const passed = await tx.sessionCompletion.create({
              data: {
                courseId: basic,
                userId: student.id,
                sessionId: review.id,
                method: "TIMED_EXERCISE",
              },
            });
            const priorMacro = await courseSequence(tx, macro);
            const changed = await tx.session.update({
              where: { id: macro + "-fiscal-textbook-chapter-practice-v1" },
              data: { contentVi: "Bài luyện tập riêng của giảng viên." },
            });
            assert.equal(await provisionTextbookPaths(tx), 18);
            assert.equal(await provisionBasicDataTextbookPath(tx), 25);
            assert.equal(await provisionTextbookPaths(tx), 0);
            assert.equal(await provisionBasicDataTextbookPath(tx), 0);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: custom.id } }))
                .contentVi,
              custom.contentVi,
            );
            const indicators = await tx.session.findUniqueOrThrow({
              where: { id: macro + "-overview-indicators" },
            });
            assert.match(indicators.content!, /Compare like with like/);
            assert.doesNotMatch(
              indicators.content!,
              /\| Indicator \||Worked example/,
            );
            const combined = await tx.session.findUniqueOrThrow({
              where: { id: macro + "-overview-textbook-chapter-practice-v1" },
            });
            assert.match(combined.contentVi!, /104\.000/);
            const revisedBrief = await tx.session.findUniqueOrThrow({
              where: { id: oldBrief.id },
            });
            assert.deepEqual(
              revisedBrief.completionCheck,
              oldBrief.completionCheck,
            );
            assert.equal(revisedBrief.content, oldBrief.content);
            assert.equal(revisedBrief.contentVi, oldBrief.contentVi);
            const next = await courseSequence(tx, basic);
            assert.deepEqual(
              assessmentPlacement(next)?.midtermScope,
              assessmentPlacement(original)?.midtermScope,
            );
            assert.deepEqual(await banks(), savedBanks);
            const nextMacro = await courseSequence(tx, macro);
            assert.deepEqual(
              assessmentPlacement(nextMacro)?.midtermScope,
              assessmentPlacement(priorMacro)?.midtermScope,
            );
            assert.equal(
              (
                await tx.session.findUniqueOrThrow({
                  where: { id: changed.id },
                })
              ).contentVi,
              changed.contentVi,
            );
            assert.match(
              (await tx.course.findUniqueOrThrow({ where: { id: macro } }))
                .description!,
              /Learn definitions, mechanisms and assumptions before/,
            );
            for (const plan of laterMacro) {
              const module = nextMacro.find(({ id }) => id === plan.moduleId)!;
              const practiceIndex = module.sessions.findIndex(({ id }) =>
                id.endsWith("-textbook-chapter-practice-v1"),
              );
              assert.equal(
                module.sessions[practiceIndex + 1]?.assessmentKind,
                "SECTION_REVIEW",
              );
              if (module.id.endsWith("-fiscal")) continue;
              const practice = await tx.session.findUniqueOrThrow({
                where: { id: module.sessions[practiceIndex]!.id },
              });
              const expected = plan.review.length;
              assert.equal(
                readingBlocks(practice.content!).filter(
                  ({ kind }) => kind === "answer",
                ).length,
                expected,
              );
              assert.equal(
                readingBlocks(practice.contentVi!).filter(
                  ({ kind }) => kind === "answer",
                ).length,
                expected,
              );
            }
            for (const [index, section] of textbookPaths[basic].entries()) {
              const after = next[index]!;
              const { texts, review } = lessonRows(section);
              const local = (key: string) => after.id + "-" + key;
              const sequence = [
                local("textbook-introduction-v1"),
                ...texts
                  .filter(({ after }) => after === section.introKey)
                  .map(({ key }) => local(key)),
                ...section.coreKeys.flatMap((anchor) => [
                  local(anchor),
                  ...texts
                    .filter(({ after }) => after === anchor)
                    .map(({ key }) => local(key)),
                ]),
              ];
              assert.deepEqual(
                after.sessions.slice(0, sequence.length).map(({ id }) => id),
                sequence,
              );
              const reviewIndex = after.sessions.findIndex(
                ({ assessmentKind }) => assessmentKind === "SECTION_REVIEW",
              );
              assert.equal(
                after.sessions[reviewIndex - 1]?.id,
                local(review.key),
              );
              const previous = new Set(
                original[index]!.sessions.map(({ id }) => id),
              );
              assert.deepEqual(
                after.sessions
                  .slice(sequence.length)
                  .filter(({ id }) => previous.has(id))
                  .map(({ id }) => id),
                original[index]!.sessions.filter(
                  ({ id }) => !sequence.includes(id),
                ).map(({ id }) => id),
              );
            }
            const credit = await tx.sessionCompletion.findUniqueOrThrow({
              where: {
                userId_sessionId: {
                  userId: student.id,
                  sessionId: basic + "-overview-textbook-introduction-v1",
                },
              },
            });
            assert.equal(
              credit.completedAt.getTime(),
              passed.completedAt.getTime(),
            );
            assert.equal(credit.method, "LEGACY");
            assert.equal(
              (
                await tx.enrollment.findUniqueOrThrow({
                  where: { id: enrollment.id },
                })
              ).enrolledAt.getTime(),
              enrollment.enrolledAt.getTime(),
            );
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
