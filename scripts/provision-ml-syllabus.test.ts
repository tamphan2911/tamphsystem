import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import {
  assessmentPlacement,
  validateCourseAssessments,
} from "../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
  slotKey,
  type BankQuestion,
  type Rule,
} from "../apps/web/sites/learn/lib/exerciseRules";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { buildBank } from "../packages/db/prisma/learning-content/uel/bank";
import { buildUelCourse } from "../packages/db/prisma/learning-content/uel";
import { machineLearningModules } from "../packages/db/prisma/learning-content/uel/machine-learning";
import { machineLearningBank } from "../packages/db/prisma/learning-content/uel/machine-learning-remaster-bank";
import { mlBankEvidence } from "../packages/db/prisma/learning-content/uel/ml-bank-evidence";
import { mlAppliedCompanion } from "../packages/db/prisma/learning-content/uel/ml-applied-notebooks";
import { mlRegressionBank } from "../packages/db/prisma/learning-content/uel/ml-regression-bank";
import {
  mlArimaOrdersNotebook,
  mlSyllabusLessons,
} from "../packages/db/prisma/learning-content/uel/ml-regression-coverage";
import { provisionMlRegressionBank } from "./provision-ml-evidence-bank";
import { provisionMlSyllabusLessons } from "./provision-ml-syllabus-lessons";

const courseId = "machine-learning";
const { modules } = buildUelCourse(courseId, machineLearningModules);
const placement = assessmentPlacement(modules)!;
const linear = modules.find(({ id }) => id === "machine-learning-linear")!;
const banks = [
  [linear.id + "-section-review-v1", [linear], "SECTION_REVIEW"],
  [
    courseId + "-midterm-v1",
    modules.filter(({ id }) => placement.midtermScope.includes(id)),
    "MIDTERM",
  ],
  [courseId + "-final-v1", modules, "FINAL"],
] as const;
const stockBank = ([id, scope, kind]: (typeof banks)[number]) =>
  machineLearningBank(id, buildBank(id, scope.slice(), kind).blueprint);

function python(source: string) {
  const run = spawnSync(
    process.env.PYTHON_BIN ?? "python",
    ["-X", "utf8", "-"],
    {
      input: source,
      encoding: "utf8",
      timeout: 30000,
      env: { ...process.env, OPENBLAS_NUM_THREADS: "1", OMP_NUM_THREADS: "1" },
    },
  );
  assert.equal(run.status, 0, run.stderr || run.error?.message);
  return run.stdout.trimEnd().replaceAll("\r\n", "\n");
}

test("the regression review, midterm and final each keep rotation and add 36 bilingual ARIMA/CAPM items", () => {
  const examples = [];
  for (const group of banks) {
    const { blueprint, questions } = stockBank(group);
    const evidence = new Map(
      mlBankEvidence(questions).map(({ stock, data }) => [stock.id, data]),
    );
    const changes = mlRegressionBank(questions);
    assert.equal(changes.length, 36);
    assert.equal(new Set(changes.map(({ data }) => data.prompt)).size, 36);
    assert.equal(new Set(changes.map(({ data }) => data.promptVi)).size, 36);
    assert.equal(
      changes.filter(({ data }) => /ARIMA/.test(data.prompt)).length,
      18,
    );
    for (const { stock, data } of changes) {
      assert(!evidence.has(stock.id));
      evidence.set(stock.id, data);
      assert.equal(stock.poolKey, linear.id);
      assert.deepEqual(data.definition.correct, data.definitionVi.correct);
      const rule = blueprint.find((rule) => slotKey(rule) === slotKey(stock))!;
      const [frozen] = drawQuestions(
        [{ ...rule, count: 1 }],
        [{ ...stock, ...data }],
        new Set(),
        (values) => values,
      );
      const correct = data.definition.correct[0]!;
      assert(frozen?.vi);
      assert.equal(scoreAttempt([frozen], { [stock.id]: String(correct) }), 10);
      assert.equal(
        scoreAttempt([frozen], { [stock.id]: String((correct + 1) % 3) }),
        0,
      );
      const code = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m.exec(
        data.prompt,
      )?.[1];
      if (code && group[2] === "SECTION_REVIEW") {
        assert(data.promptVi.includes(code));
        examples.push({ code, options: data.definition.options, correct });
      }
    }
    assert(
      hasRotationCapacity(
        blueprint,
        questions.map((stock) => ({ ...stock, ...evidence.get(stock.id) })),
      ),
    );
  }
  assert.equal(examples.length, 18);
  python(`import contextlib, io, json
for item in json.loads(${JSON.stringify(JSON.stringify(examples))}):
    program, correct, options = item['code'], item['correct'], item['options']
    env = {}
    stream = io.StringIO()
    with contextlib.redirect_stdout(stream):
        exec(program, env)
    if 'expected_market' in env:
        target = f"{env['rf'] + env['beta'] * (env['expected_market'] - env['rf']):.1f}"
        matches = [i for i, x in enumerate(options) if x == target]
        assert stream.getvalue().strip() == target
    else:
        if 'levels' in env:
            target = env['levels'][:-1]
        else:
            target = [(market - rf, asset - rf) for t, market, asset, rf in env['rows'][:-1]]
        matches = [i for i, x in enumerate(options) if eval(x, env) == target]
    assert matches == [correct], (options, matches, correct)`);
});

test("new localized notebooks match the on-page task; solutions are separate and collapsed", () => {
  const plan = mlArimaOrdersNotebook;
  const syllabus = mlSyllabusLessons();
  const lesson = syllabus.find(({ id }) => id === plan.lessons[0]!.id)!;
  for (const lang of [0, 1] as const) {
    assert(
      syllabus.every(({ stock, published }) => stock[lang] !== published[lang]),
    );
    const companion = mlAppliedCompanion(plan);
    const blocks = readingBlocks(lesson.published[lang]);
    for (const solution of [false, true]) {
      const path = companionPath(companion, lang, solution);
      assert.deepEqual(
        blocks
          .filter(({ content }) => content.includes(path))
          .map(({ kind }) => kind),
        [solution ? "answer" : "text"],
      );
      const file = JSON.parse(readFileSync("apps/web/public" + path, "utf8"));
      const code = file.cells
        .filter(({ cell_type }: { cell_type: string }) => cell_type === "code")
        .map(({ source }: { source: string }) => source);
      assert.deepEqual(code, [
        plan.setup,
        solution ? plan.solution : plan.starter,
      ]);
      assert(
        file.cells.some(({ source }: { source: string }) =>
          source.includes(plan.task[lang]),
        ),
      );
      assert.equal(
        file.cells.some(({ source }: { source: string }) =>
          source.includes(plan.answer[lang]),
        ),
        solution,
      );
    }
  }
});

test(
  "statsmodels runs both seeded comparisons, returns paired forecasts and checks for leakage",
  { skip: process.env.LEARN_ML_APPLIED_PYTHON !== "1" },
  () => {
    const plan = mlArimaOrdersNotebook;
    const sample = python(plan.setup + "\n\n" + plan.starter);
    const output = python(plan.setup + "\n\n" + plan.solution);
    assert(output.startsWith(sample + "\n"));
    const scores = [...output.matchAll(/^MAE: \[(.*?)\]$/gm)].map((match) =>
      match[1]!.trim().split(/\s+/).map(Number),
    );
    assert.equal(scores.length, 2);
    for (const [i, expected] of [
      [1.0951, 0.3709, 0.5622],
      [2.6011, 1.2525, 1.2439],
    ].entries()) {
      assert(
        scores[i]!.every((value, j) => Math.abs(value - expected[j]!) < 0.003),
      );
    }
  },
);

const url = process.env.LEARN_ML_SYLLABUS_DATABASE_URL;
test(
  "the populated upgrade preserves enrollment, completion, frozen answers, hand edits and assessment policy",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1");
    assert.match(
      new URL(url!).pathname,
      /^\/(intro_python_.*review|ml_.*review)$/,
    );
    const db = new PrismaClient({ datasourceUrl: url });
    const rollback = new Error("rollback Machine Learning syllabus rehearsal");
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const rows = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                include: { learnExercise: true },
                orderBy: { id: "asc" },
              });
            const syllabus = new Map(
              mlSyllabusLessons().map((lesson) => [lesson.id, lesson]),
            );
            const before = await rows();
            assert.equal(
              before.filter(({ id, content, contentVi }) => {
                const lesson = syllabus.get(id);
                return (
                  lesson &&
                  content === lesson.stock[0] &&
                  contentVi === lesson.stock[1]
                );
              }).length,
              syllabus.size,
            );
            const revisedBank = mlRegressionBank(
              stockBank(banks[2]!).questions,
            );
            const handQuestion = revisedBank[0]!.stock.id;
            const capmId = "machine-learning-linear-capm-example-concept";
            await tx.learnBankQuestion.update({
              where: { id: handQuestion },
              data: { promptVi: "Bản câu hỏi riêng của giảng viên." },
            });
            await tx.session.update({
              where: { id: capmId },
              data: { contentVi: "Bản bài giảng riêng của giảng viên." },
            });
            const student = await tx.user.create({
              data: {
                email: "ml-syllabus-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 42 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId: capmId,
                method: "READING_CHECK",
              },
            });
            const final = before.find(
              ({ assessmentKind }) => assessmentKind === "FINAL",
            )!.learnExercise!;
            const stock = revisedBank[1]!.stock;
            const rule = (final.blueprint as Rule[]).find(
              (rule) => slotKey(rule) === slotKey(stock),
            )!;
            const snapshot = drawQuestions(
              [{ ...rule, count: 1 }],
              [stock],
              new Set(),
              (values) => values,
            );
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: final.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: JSON.parse(JSON.stringify(snapshot)),
                answers: { [stock.id]: "1" },
              },
            });
            assert.equal(await provisionMlSyllabusLessons(tx), 3);
            assert.equal(await provisionMlSyllabusLessons(tx), 0);
            assert.equal(await provisionMlRegressionBank(tx), 107);
            assert.equal(await provisionMlRegressionBank(tx), undefined);
            await validateCourseAssessments(tx, courseId);
            const after = await rows();
            assert.equal(after.length, before.length);
            for (const [
              i,
              { content, contentVi, ...same },
            ] of after.entries()) {
              const { content: old, contentVi: oldVi, ...prior } = before[i]!;
              assert.deepEqual(same, prior);
              const lesson = syllabus.get(same.id);
              if (!lesson) assert.deepEqual([content, contentVi], [old, oldVi]);
              else if (same.id === capmId)
                assert.deepEqual(
                  [content, contentVi],
                  [old, "Bản bài giảng riêng của giảng viên."],
                );
              else assert.deepEqual([content, contentVi], lesson.published);
            }
            const active = await tx.session.findMany({
              where: { module: { courseId }, assessmentKind: { not: null } },
              include: {
                learnExercise: true,
                learnBank: { include: { questions: true } },
              },
            });
            assert.equal(active.length, 10);
            let activeCount = 0;
            for (const { learnExercise, learnBank } of active) {
              const slots = new Set(
                (learnExercise!.blueprint as Rule[]).map(slotKey),
              );
              const pool = learnBank!.questions.filter((q) =>
                slots.has(slotKey(q)),
              );
              assert(
                pool.every(
                  (q) =>
                    q.kind === "SINGLE_CHOICE" && q.promptVi && q.definitionVi,
                ),
              );
              activeCount += pool.length;
              assert(
                hasRotationCapacity(
                  learnExercise!.blueprint as Rule[],
                  pool as BankQuestion[],
                ),
              );
            }
            assert.equal(activeCount, 2640);
            assert.equal(
              (await tx.learnBankQuestion.findUnique({
                where: { id: handQuestion },
              }))!.promptVi,
              "Bản câu hỏi riêng của giảng viên.",
            );
            assert.equal(
              (await tx.learnBankQuestion.findUnique({
                where: { id: stock.id },
              }))!.prompt,
              revisedBank[1]!.data.prompt,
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
