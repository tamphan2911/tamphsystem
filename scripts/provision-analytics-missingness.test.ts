import assert from "node:assert/strict";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
} from "../apps/web/sites/learn/lib/exerciseRules";
import {
  readingMeasurementBias,
  originalMeasurementBias,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/measurement-bias";
import {
  missingnessPool,
  missingnessQuestions,
} from "../packages/db/prisma/learning-content/large-scale-data-analytics/missingness-bank";
import {
  missingnessLessonId,
  provisionAnalyticsMissingness,
} from "./provision-analytics-missingness";

const course = "large-scale-data-analytics";

test("the missingness definitions precede the case; distinct review and exam cards assess the assumptions", () => {
  for (const [lang, copy] of [
    readingMeasurementBias.content,
    readingMeasurementBias.contentVi,
  ].entries()) {
    const blocks = readingBlocks(copy);
    assert.deepEqual(
      blocks.map(({ kind }) => kind),
      ["text", "answer", "text", "answer"],
    );
    for (const mechanism of ["MCAR", "MAR", "MNAR"])
      assert.ok(
        copy.indexOf(mechanism) <
          copy.indexOf(lang ? "Khái niệm và bối cảnh" : "Concept and context"),
      );
    assert.match(blocks[0]!.content, /COUNT\(elapsed_hours\)/);
    assert.ok(blocks[0]!.content.includes(lang ? "81,25%" : "81.25%"));
    assert.match(blocks[3]!.content, /MNAR/);
  }
  assert.equal((27 + 7) / (36 + 8), 34 / 44);
  assert.equal((27 / 36 + 7 / 8) / 2, 0.8125);
  const answers = readingMeasurementBias.completionCheck;
  assert.ok(answers.explanation && answers.explanationVi);
  assert.equal(
    answers.correct,
    originalMeasurementBias.completionCheck?.correct,
  );
  const ids = new Set<string>();
  let previous: string[] = [];
  for (const kind of ["SECTION_REVIEW", "FINAL"] as const) {
    const questions = missingnessQuestions(kind);
    assert.equal(questions.length, 10);
    const rules = [
      {
        kind: "MATCHING" as const,
        difficulty: questions[0]!.difficulty,
        poolKey: missingnessPool,
        count: 1,
        points: 2,
      },
    ];
    assert.ok(hasRotationCapacity(rules, questions));
    for (const question of questions) {
      assert.ok(!ids.has(question.id));
      ids.add(question.id);
      const pairs = question.definition.pairs!;
      assert.equal(pairs.length, 3);
      assert.equal(new Set(pairs.map(({ right }) => right)).size, 3);
      assert.equal(question.definitionVi?.pairs?.length, 3);
    }
    const scenarios = [
      ...new Set(
        questions.flatMap(({ definition }) =>
          definition.pairs!.map(({ left }) => left),
        ),
      ),
    ];
    assert.equal(scenarios.length, 5);
    assert.ok(scenarios.every((prompt) => !previous.includes(prompt)));
    previous = scenarios;
    const excluded = new Set<string>();
    for (let round = 0; round < 10; round++) {
      const [question] = drawQuestions(
        rules,
        questions,
        excluded,
        (values) => values,
      );
      assert.ok(question?.vi && !excluded.has(question.id));
      const answers = Object.fromEntries(
        question.matchIds.map((value, index) => [String(index), value]),
      );
      assert.equal(scoreAttempt([question], { [question.id]: answers }), 10);
      excluded.add(question.id);
    }
  }
});

const url = process.env.LEARN_ANALYTICS_MISSINGNESS_DATABASE_URL;
test(
  "stock lesson and two banks upgrade without editing instructor content, attempts or earned progress",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(macro_memo_release_review|analytics_.*review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = Error("rollback populated upgrade");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const get = () =>
              tx.session.findUniqueOrThrow({
                where: { id: missingnessLessonId },
              });
            const before = await get();
            const banks = () =>
              tx.learnTestBank.findMany({
                where: { session: { module: { courseId: course } } },
                orderBy: { sessionId: "asc" },
                include: {
                  questions: { orderBy: { id: "asc" } },
                  session: { include: { learnExercise: true } },
                },
              });
            const allBefore = await banks();
            assert.equal(allBefore.length, 8);
            await tx.session.update({
              where: { id: before.id },
              data: { contentVi: "Bản của giảng viên." },
            });
            assert.deepEqual(await provisionAnalyticsMissingness(tx), {
              lessons: 0,
              questions: 0,
            });
            assert.equal((await get()).contentVi, "Bản của giảng viên.");
            await tx.session.update({
              where: { id: before.id },
              data: { contentVi: before.contentVi },
            });
            const user = await tx.user.create({
              data: {
                email: "missingness-analytics-test@example.invalid",
                passwordHash: "fixture",
              },
            });
            const userId = user.id;
            const enrollment = await tx.enrollment.create({
              data: { courseId: course, userId, progressPercentage: 31 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId,
                courseId: course,
                sessionId: before.id,
                method: "READING_CHECK",
              },
            });
            const progress = await tx.learnSessionProgress.create({
              data: { userId, sessionId: before.id, selfCheckAnswer: 0 },
            });
            const exam = allBefore.find(
              ({ sessionId }) => sessionId === course + "-final",
            )!;
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                userId,
                exerciseId: exam.session.learnExercise!.id,
                deadlineAt: new Date("2027-01-01Z"),
                questions: [{ id: "preserved" }],
                answers: { preserved: "0" },
              },
            });
            assert.deepEqual(await provisionAnalyticsMissingness(tx), {
              lessons: 1,
              questions: 20,
            });
            assert.deepEqual(await provisionAnalyticsMissingness(tx), {
              lessons: 0,
              questions: 0,
            });
            assert.deepEqual(await get(), {
              ...before,
              content: readingMeasurementBias.content,
              contentVi: readingMeasurementBias.contentVi,
              completionCheck: readingMeasurementBias.completionCheck,
            });
            const after = await banks();
            for (const [index, row] of after.entries()) {
              const old = allBefore[index]!;
              assert.deepEqual(row.session, old.session);
              const current = new Map(
                row.questions.map((question) => [question.id, question]),
              );
              for (const q of old.questions)
                assert.deepEqual(current.get(q.id), q);
              assert.equal(
                row.questions.length - old.questions.length,
                [missingnessPool + "-review", course + "-final"].includes(
                  row.sessionId,
                )
                  ? 10
                  : 0,
              );
            }
            assert.deepEqual(
              await tx.learnExerciseAttempt.findUnique({
                where: { id: attempt.id },
              }),
              attempt,
            );
            assert.deepEqual(
              await tx.enrollment.findUnique({ where: { id: enrollment.id } }),
              enrollment,
            );
            const scope = {
              userId_sessionId: { userId, sessionId: before.id },
            };
            assert.deepEqual(
              await tx.sessionCompletion.findUnique({ where: scope }),
              completion,
            );
            assert.deepEqual(
              await tx.learnSessionProgress.findUnique({ where: scope }),
              progress,
            );
            throw rollback;
          },
          { timeout: 45000 },
        ),
        (error) => error === rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
