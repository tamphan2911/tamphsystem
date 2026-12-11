import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import baselines from "../packages/db/prisma/learning-content/uel/ml-applied-notebook-stock.json";
import {
  mlAppliedBody,
  mlAppliedCompanion,
  mlAppliedNotebooks,
} from "../packages/db/prisma/learning-content/uel/ml-applied-notebooks";
import { mlWalkthroughs } from "../packages/db/prisma/learning-content/uel/ml-walkthroughs";
import { provisionMlAppliedNotebooks } from "./provision-ml-applied-notebooks";

const plans = new Map(
  mlAppliedNotebooks.flatMap((plan) =>
    plan.lessons.map((lesson) => [lesson.id, { plan, lesson }] as const),
  ),
);
const heavy = process.env.LEARN_ML_APPLIED_PYTHON === "1";
const runPython = (source: string) => {
  const run = spawnSync(
    process.env.PYTHON_BIN ?? "python",
    ["-X", "utf8", "-"],
    {
      input: source,
      encoding: "utf8",
      timeout: 45000,
      env: {
        ...process.env,
        OPENBLAS_NUM_THREADS: "1",
        OMP_NUM_THREADS: "1",
        MKL_NUM_THREADS: "1",
      },
    },
  );
  assert.equal(run.status, 0, run.stderr || run.error?.message);
  return run.stdout.trimEnd().replaceAll("\r\n", "\n");
};

test("112 notebooks stay on their own lessons and expose only the correct localized links", () => {
  assert.equal(mlAppliedNotebooks.length, 28);
  assert.deepEqual([...plans.keys()].sort(), Object.keys(baselines).sort());
  for (const plan of mlAppliedNotebooks) {
    for (const lang of [0, 1] as const) {
      const companion = mlAppliedCompanion(plan);
      const starterPath = companionPath(companion, lang);
      const solutionPath = companionPath(companion, lang, true);
      for (const { role } of plan.lessons) {
        const prior =
          role === "memo"
            ? "Memo\n\n::reading-answer\n\nPrevious answer\n\n::end-reading-answer"
            : role === "lab"
              ? "::study-lab fixture"
              : "Original content";
        const blocks = readingBlocks(mlAppliedBody(plan, role, prior, lang));
        assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1);
        assert(
          blocks.some(
            ({ kind, content }) =>
              kind === "answer" && content.includes(solutionPath),
          ),
        );
        assert(
          blocks.some(
            ({ kind, content }) =>
              kind === "text" && content.includes(starterPath),
          ),
        );
        assert(
          !blocks.some(
            ({ kind, content }) =>
              kind !== "answer" && content.includes(solutionPath),
          ),
        );
        assert(!blocks.some(({ content }) => content.includes(".csv")));
        if (role === "lab")
          assert(blocks.some(({ kind }) => kind === "directive"));
      }
      for (const path of [starterPath, solutionPath]) {
        const solution = path === solutionPath;
        const notebook = JSON.parse(
          readFileSync("apps/web/public" + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(notebook.nbformat, 4, path);
        assert(notebook.cells[0]?.source.includes(plan.title[lang]), path);
        const code = notebook.cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.deepEqual(
          code,
          [plan.setup, solution ? plan.solution : plan.starter].filter(Boolean),
          path,
        );
        if (!plan.packages) {
          const output = runPython(code.join("\n\n"));
          if (solution && plan.reference)
            assert.equal(output, plan.reference, path);
          if (plan.key.endsWith("-studio")) {
            const key = plan.key.slice(
              0,
              -"-studio".length,
            ) as keyof typeof mlWalkthroughs;
            const expected = mlWalkthroughs[key].outputs.slice(
              0,
              solution ? 3 : 2,
            );
            const actual = output
              .split("\n")
              .map((line) => Number(line.split(" ").at(-1)));
            assert.equal(actual.length, solution ? 4 : 2, path);
            for (const [i, scalar] of expected.entries())
              assert(Math.abs(actual[i]! - scalar) <= 0.00005, path);
          }
        }
      }
    }
  }
});

test(
  "all ten scientific Python labs reproduce their baseline and pass controlled-change assertions",
  { skip: !heavy },
  () => {
    for (const plan of mlAppliedNotebooks.filter(({ packages }) => packages)) {
      const worked = runPython(plan.setup!);
      assert(worked.length > 0, plan.key);
      const result = runPython(plan.setup + "\n\n" + plan.solution);
      assert(
        result.startsWith(worked + "\n") && result.length > worked.length,
        plan.key,
      );
    }
  },
);

const database = process.env.LEARN_ML_APPLIED_DATABASE_URL;
test(
  "updates the 52 stock lessons in place without changing keyed answers or learner history",
  { skip: !database },
  async () => {
    const target = new URL(database!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/(intro_python_.*review|ml_.*review)$/);
    const db = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error(
      "rollback Machine Learning applied notebook rehearsal",
    );
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const courseId = "machine-learning";
            const sessions = () =>
              tx.session.findMany({
                where: { module: { courseId } },
                include: { learnExercise: true },
                orderBy: { id: "asc" },
              });
            const before = await sessions();
            const edited = before.find(
              ({ id }) => id === "machine-learning-linear-linear-decision-memo",
            )!;
            await tx.session.update({
              where: { id: edited.id },
              data: { content: "Instructor's own investigation." },
            });
            const student = await tx.user.create({
              data: {
                email: "ml-applied-notebooks-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 38 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId: edited.id,
                method: "READING_CHECK",
              },
            });
            const attempt = await tx.learnExerciseAttempt.create({
              data: {
                exerciseId: before.find(
                  ({ assessmentKind }) => assessmentKind === "FINAL",
                )!.learnExercise!.id,
                userId: student.id,
                deadlineAt: new Date("2027-05-02Z"),
                questions: [{ id: "saved" }],
              },
            });
            assert.equal(await provisionMlAppliedNotebooks(tx), 51);
            assert.equal(
              (await tx.session.findUnique({ where: { id: edited.id } }))
                ?.content,
              "Instructor's own investigation.",
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { content: edited.content },
            });
            assert.equal(await provisionMlAppliedNotebooks(tx), 1);
            assert.equal(await provisionMlAppliedNotebooks(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [
              i,
              { content, contentVi, completionCheck, ...same },
            ] of after.entries()) {
              const prior = before[i]!;
              const item = plans.get(prior.id);
              assert.deepEqual(
                {
                  ...same,
                  content: prior.content,
                  contentVi: prior.contentVi,
                  completionCheck: prior.completionCheck,
                },
                prior,
              );
              if (!item) {
                assert.deepEqual(
                  { content, contentVi, completionCheck },
                  {
                    content: prior.content,
                    contentVi: prior.contentVi,
                    completionCheck: prior.completionCheck,
                  },
                );
                continue;
              }
              const { plan, lesson } = item;
              assert.equal(
                content,
                mlAppliedBody(plan, lesson.role, prior.content!, 0),
                prior.id,
              );
              assert.equal(
                contentVi,
                mlAppliedBody(plan, lesson.role, prior.contentVi!, 1),
                prior.id,
              );
              if (lesson.feedback)
                assert.deepEqual(completionCheck, {
                  ...(prior.completionCheck as object),
                  explanation: lesson.feedback[0],
                  explanationVi: lesson.feedback[1],
                });
              else assert.deepEqual(completionCheck, prior.completionCheck);
            }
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
