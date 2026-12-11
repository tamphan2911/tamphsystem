import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import {
  mlLessonCompanion,
  mlLessonNotebooks,
  mlNotebookLessonUpdates,
} from "../packages/db/prisma/learning-content/uel/ml-lesson-notebooks";
import { provisionMlLessonNotebooks } from "./provision-ml-lesson-notebooks";

const publicRoot = "apps/web/public";
const mlAssets = publicRoot + "/course-materials/practice/machine-learning";
const plans = mlNotebookLessonUpdates();
const byId = new Map(plans.map((plan) => [plan.id, plan]));

test("all 128 language and solution variants execute on matching data", () => {
  assert.equal(mlLessonNotebooks.length, 32);
  assert.equal(plans.length, 64);
  assert.equal(new Set(plans.map(({ id }) => id)).size, plans.length);
  assert.deepEqual(
    mlLessonNotebooks
      .flatMap(({ source }) => (source ? [source.split("/").at(-1)] : []))
      .sort(),
    readdirSync(mlAssets)
      .filter((file) => file.endsWith(".csv"))
      .sort(),
  );
  for (const plan of mlLessonNotebooks) {
    for (const lang of [0, 1] as const) {
      for (const solution of [false, true]) {
        const path = companionPath(mlLessonCompanion(plan), lang, solution);
        const { nbformat, cells } = JSON.parse(
          readFileSync(publicRoot + path, "utf8"),
        ) as {
          nbformat: number;
          cells: { cell_type: string; source: string }[];
        };
        assert.equal(nbformat, 4, path);
        assert(cells[0]?.source.includes(plan.title[lang]), path);
        assert.equal(
          cells.filter(({ cell_type }) => cell_type === "markdown").length,
          4,
          path,
        );
        const sources = cells
          .filter(({ cell_type }) => cell_type === "code")
          .map(({ source }) => source);
        assert.deepEqual(
          sources,
          [
            plan.setup,
            plan.worked.code,
            solution ? plan.solution.code : plan.starter,
          ],
          path,
        );
        assert.equal(
          cells.some(
            ({ source }) =>
              source.includes(".csv](") || source.includes(".csv)"),
          ),
          !!plan.source,
          path,
        );
        const run = spawnSync(
          process.env.PYTHON_BIN ?? "python",
          ["-X", "utf8", "-"],
          {
            input: sources.join("\n\n"),
            encoding: "utf8",
            timeout: 6000,
            ...(solution && plan.source ? { cwd: mlAssets } : {}),
          },
        );
        assert.equal(run.status, 0, path + ": " + (run.stderr || run.error));
        assert.equal(
          run.stdout.trimEnd().replaceAll("\r\n", "\n"),
          plan.worked.expected +
            (solution ? "\n" + plan.solution.expected : ""),
          path,
        );
      }
    }
  }
});

test("worked examples do not reveal solutions or assign unrelated data", () => {
  for (const plan of plans) {
    const practice = plan.id.endsWith("-practice");
    for (const content of [plan.content, plan.contentVi]) {
      const blocks = readingBlocks(content);
      const paths = blocks.flatMap(({ kind, content }) =>
        [...content.matchAll(/\]\((\/course-materials\/[^)]+)\)/g)].map(
          (m) => ({ kind, path: m[1]! }),
        ),
      );
      const visible = paths.filter(({ kind }) => kind === "text");
      assert.equal(
        visible.filter(({ path }) => path.endsWith(".ipynb")).length,
        1,
        plan.id,
      );
      assert(
        paths
          .filter(
            ({ path }) => path.includes("-solution-") || path.endsWith(".pdf"),
          )
          .every(({ kind }) => kind === "answer"),
        plan.id,
      );
      assert.equal(
        paths.some(({ path }) => path.includes("-solution-")),
        practice,
        plan.id,
      );
      assert(
        !visible.some(({ path }) => path.endsWith(".csv") && !practice),
        plan.id,
      );
    }
  }
});

const database = process.env.LEARN_ML_LESSON_NOTEBOOKS_DATABASE_URL;
test(
  "only replaces 64 stock lesson bodies and retains assessments and learner history",
  { skip: !database },
  async () => {
    const target = new URL(database!);
    assert.equal(target.hostname, "127.0.0.1");
    assert.match(target.pathname, /^\/(intro_python_.*review|ml_.*review)$/);
    const db = new PrismaClient({ datasourceUrl: database });
    const rollback = new Error("rollback Machine Learning notebook rehearsal");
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
              ({ id }) => id === "machine-learning-learning-sources-practice",
            )!;
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: "Ghi chú riêng cho lớp." },
            });
            const student = await tx.user.create({
              data: {
                email: "machine-learning-notebook-review@example.invalid",
                passwordHash: "fixture",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: { courseId, userId: student.id, progressPercentage: 22 },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                courseId,
                userId: student.id,
                sessionId: edited.id,
                method: "READING_TIME",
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
            assert.equal(await provisionMlLessonNotebooks(tx), 63);
            assert.equal(
              (await tx.session.findUnique({ where: { id: edited.id } }))
                ?.contentVi,
              "Ghi chú riêng cho lớp.",
            );
            await tx.session.update({
              where: { id: edited.id },
              data: { contentVi: edited.contentVi },
            });
            assert.equal(await provisionMlLessonNotebooks(tx), 1);
            assert.equal(await provisionMlLessonNotebooks(tx), 0);
            const after = await sessions();
            assert.equal(after.length, before.length);
            for (const [
              i,
              { content, contentVi, ...unchanged },
            ] of after.entries()) {
              const prior = before[i]!;
              const plan = byId.get(prior.id);
              assert.deepEqual(
                {
                  ...unchanged,
                  content: prior.content,
                  contentVi: prior.contentVi,
                },
                prior,
              );
              assert.equal(
                content,
                plan ? plan.content : prior.content,
                prior.id,
              );
              assert.equal(
                contentVi,
                plan ? plan.contentVi : prior.contentVi,
                prior.id,
              );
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
