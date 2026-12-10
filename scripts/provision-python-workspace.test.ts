import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { PrismaClient } from "@prisma/client";
import { isLessonPracticeFile } from "../apps/web/sites/learn/lib/lessonDownloads";
import { pythonFinance } from "../packages/db/prisma/learning-content/python-finance";
import {
  firstNotebook,
  pythonSetupBody,
  pythonSetupTitles,
} from "../packages/db/prisma/learning-content/python-finance-lessons/notebook-setup";
import { provisionPythonWorkspace } from "./provision-python-workspace";

const notebookFile = fileURLToPath(
  new URL("../apps/web/public" + firstNotebook, import.meta.url),
);
const setupId = "python-finance-setup-desktop-setup";

test("the same downloadable notebook supports both language paths and all three workspaces", () => {
  assert(isLessonPracticeFile(firstNotebook));
  const nb = JSON.parse(readFileSync(notebookFile, "utf8"));
  assert.equal(nb.metadata.kernelspec.name, "python3");
  const code = nb.cells.filter(
    (cell: { cell_type: string }) => cell.cell_type === "code",
  );
  assert.equal(code.length, 3);
  assert(
    code.every(
      (cell: { outputs: unknown[]; execution_count: number | null }) =>
        !cell.outputs.length && cell.execution_count === null,
    ),
  );
  const source = code
    .map((cell: { source: string[] }) => cell.source.join("\n"))
    .join("\n");
  for (const [input, output] of [
    [150, "1350"],
    [200, "1400"],
  ] as const) {
    const run = spawnSync(
      process.env.PYTHON_BIN ?? "python",
      ["-c", source.replace("deposit = 150", "deposit = " + input)],
      { encoding: "utf8", timeout: 8000 },
    );
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
    assert.equal(run.stdout.trim().split(/\r?\n/).at(-1), output);
  }
  for (const body of pythonSetupBody) {
    const positions = [
      "Jupyter Notebook",
      "Anaconda Navigator",
      firstNotebook,
      "VS Code",
      "PyCharm",
    ].map((s) => body.indexOf(s));
    assert(positions.every((p, i) => p >= 0 && (!i || p > positions[i - 1]!)));
    assert.equal(body.split(firstNotebook).length, 2);
    assert(body.includes("Learning Hub") && body.includes("python -m tkinter"));
  }
});

test(
  "the notebook executes top to bottom from a fresh Jupyter kernel",
  { skip: process.env.LEARN_PYTHON_NOTEBOOK_TEST !== "1" },
  () => {
    const runner = [
      "import sys, nbformat",
      "from nbclient import NotebookClient",
      "from jupyter_client import KernelManager",
      "for deposit, expected in ((150, '1350'), (200, '1400')):",
      "    nb = nbformat.read(sys.argv[1], as_version=4)",
      "    nbformat.validate(nb)",
      "    inputs = next(c for c in nb.cells if c.id == 'inputs')",
      "    inputs.source = inputs.source.replace('deposit = 150', f'deposit = {deposit}')",
      "    km = KernelManager(kernel_name='python3')",
      "    km.kernel_spec.argv[0] = sys.executable",
      "    NotebookClient(nb, km=km, timeout=30).execute()",
      "    result = next(c for c in nb.cells if c.id == 'result')",
      "    assert result.outputs[0].text.strip() == expected",
    ].join("\n");
    const run = spawnSync(
      process.env.PYTHON_BIN ?? "python",
      ["-c", runner, notebookFile],
      { encoding: "utf8", timeout: 60000 },
    );
    assert.equal(run.status, 0, run.error?.message ?? run.stderr);
  },
);

const url = process.env.LEARN_PYTHON_WORKSPACE_DATABASE_URL;
test(
  "rename and notebook guidance preserve the existing catalog IDs, lesson and learner records",
  { skip: !url },
  async () => {
    assert.equal(new URL(url!).hostname, "127.0.0.1", "Use local PostgreSQL");
    const db = new PrismaClient({ datasourceUrl: url });
    class Rollback extends Error {}
    try {
      await assert.rejects(
        db.$transaction(
          async (tx) => {
            const course = await tx.course.findUniqueOrThrow({
              where: { id: pythonFinance.id },
            });
            const lesson = await tx.session.findUniqueOrThrow({
              where: { id: setupId },
            });
            const student = await tx.user.create({
              data: {
                email: "notebook-workspace@example.test",
                passwordHash: "not-a-login",
              },
            });
            const enrollment = await tx.enrollment.create({
              data: {
                userId: student.id,
                courseId: course.id,
                progressPercentage: 9,
              },
            });
            const completion = await tx.sessionCompletion.create({
              data: {
                userId: student.id,
                courseId: course.id,
                sessionId: lesson.id,
                method: "READING_TIME",
              },
            });
            const count = await tx.session.count({
              where: { module: { courseId: course.id } },
            });
            const untouched = "Hướng dẫn riêng của giảng viên.";
            await tx.session.update({
              where: { id: setupId },
              data: { contentVi: untouched },
            });
            await provisionPythonWorkspace(tx);
            assert.equal(
              (await tx.session.findUniqueOrThrow({ where: { id: setupId } }))
                .contentVi,
              untouched,
            );
            await tx.session.update({
              where: { id: setupId },
              data: { contentVi: lesson.contentVi },
            });
            await provisionPythonWorkspace(tx);
            const renamed = await tx.course.findUniqueOrThrow({
              where: { id: course.id },
            });
            assert.equal(renamed.title, "Introduction to Python");
            assert.equal(renamed.titleVi, "Nhập môn Python");
            assert(renamed.description?.includes("Jupyter Notebook"));
            assert(renamed.descriptionVi?.includes("Anaconda Navigator"));
            assert.equal(
              renamed.updatedAt.getTime(),
              course.updatedAt.getTime(),
            );
            const setup = await tx.session.findUniqueOrThrow({
              where: { id: setupId },
            });
            assert.deepEqual(
              [setup.title, setup.titleVi, setup.content, setup.contentVi],
              [...pythonSetupTitles, ...pythonSetupBody],
            );
            assert.deepEqual(
              [setup.moduleId, setup.order, setup.type],
              [lesson.moduleId, lesson.order, lesson.type],
            );
            for (const [courseId, id] of [
              [
                "financial-software-python",
                "financial-software-python-python-environment-concept",
              ],
              ["machine-learning", "machine-learning-learning-learning-brief"],
              [
                "large-scale-data-analytics",
                "large-scale-data-analytics-sql-and-exploration-notebook-check-scan-coverage",
              ],
            ] as const) {
              const guide = await tx.session.findFirstOrThrow({
                where: { id, module: { courseId } },
              });
              for (const body of [guide.content!, guide.contentVi!]) {
                assert(
                  body.includes("Jupyter Notebook") &&
                    body.includes("Anaconda Navigator"),
                  id,
                );
                if (courseId === "large-scale-data-analytics") {
                  assert(body.includes("jupyter notebook"));
                  assert(!body.includes("jupyterlab"));
                }
              }
            }
            await provisionPythonWorkspace(tx);
            assert.deepEqual(
              await tx.course.findUnique({ where: { id: course.id } }),
              renamed,
            );
            assert.deepEqual(
              await tx.session.findUnique({ where: { id: setupId } }),
              setup,
            );
            assert.equal(
              await tx.session.count({
                where: { module: { courseId: course.id } },
              }),
              count,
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
            throw new Rollback();
          },
          { timeout: 20000 },
        ),
        Rollback,
      );
    } finally {
      await db.$disconnect();
    }
  },
);
