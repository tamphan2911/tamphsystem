import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readingBlocks } from "../../../../../apps/web/sites/learn/lib/readingBlocks";
import { withCodingLessonSupport } from "../coding-lesson-support";
import { analyticsAnalysis } from "./analysis";
import {
  analyticsNotebookPath,
  analyticsNotebookProgram,
} from "./notebook-companions";
import { analyticsNotebookGroups } from "./notebook-groups";
import { analyticsOpening } from "./opening";
import { analyticsReport } from "./reproducibility";

const course = "large-scale-data-analytics";
const publicRoot = new URL("../../../../../apps/web/public/", import.meta.url);
const file = (path: string) => new URL(path.slice(1), publicRoot);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const hasNotebook = python && process.env.COURSE_ANALYTICS_NOTEBOOK === "1";
const normalized = (input: string) => {
  try {
    return JSON.stringify(JSON.parse(input));
  } catch {
    return input.trim();
  }
};

const exercisesFor = (key: string) =>
  [...analyticsOpening, ...analyticsAnalysis, analyticsReport]
    .find((module) => module.key === key)!
    .lessons.filter((lesson) => lesson.type === "EXERCISE_CODING");

for (const group of analyticsNotebookGroups) {
  test(`${group.moduleKey}: every editor task has a scoped starter and collapsed solution in both languages`, () => {
    const moduleId = `${course}-${group.moduleKey}`;
    const exercises = exercisesFor(group.moduleKey);
    assert.ok(exercises.length > 0);
    assert.deepEqual(
      group.plans.map(({ exercise }) => exercise.key).sort(),
      exercises.map((row) => row.key).sort(),
    );
    for (const plan of group.plans) {
      const exercise = exercises.find(({ key }) => key === plan.exercise.key)!;
      const { key, initialCode } = exercise;
      assert.notEqual(plan.sample[0].trim(), "");
      assert.ok(
        !exercise.completionTests.some(
          ({ input }) => normalized(input) === normalized(plan.sample[0]),
        ),
      );
      for (const lang of [0, 1] as const) {
        const body = lang ? exercise.contentVi : exercise.content;
        const id = moduleId + "-" + key;
        const rendered = withCodingLessonSupport(
          course,
          moduleId,
          id,
          initialCode,
          body,
          lang,
        )!;
        const blocks = readingBlocks(rendered);
        assert.deepEqual(
          blocks.map(({ kind }) => kind),
          ["text", "answer"],
        );
        const practice = analyticsNotebookPath(group, key, lang);
        const solution = analyticsNotebookPath(group, key, lang, true);
        assert.ok(
          blocks[0]!.content.includes(practice) &&
            !blocks[0]!.content.includes(solution),
        );
        assert.ok(blocks[1]!.content.includes(solution));
        const sibling = lang ? 0 : 1;
        assert.ok(
          !rendered.includes(analyticsNotebookPath(group, key, sibling)),
        );
        assert.ok(
          !rendered.includes(analyticsNotebookPath(group, key, sibling, true)),
        );
        assert.equal(
          withCodingLessonSupport(
            course,
            moduleId,
            id,
            initialCode + "\n# edit",
            body,
            lang,
          ),
          body,
        );
        assert.equal(
          withCodingLessonSupport(
            course,
            `${course}-other`,
            id,
            initialCode,
            body,
            lang,
          ),
          body,
        );
        assert.equal(
          withCodingLessonSupport(
            course,
            moduleId,
            id,
            initialCode,
            body + "\ncustom edit",
            lang,
          ),
          body + "\ncustom edit",
        );
        for (const [path, solved] of [
          [practice, false],
          [solution, true],
        ] as const) {
          const nb = JSON.parse(readFileSync(file(path), "utf8"));
          const code = nb.cells.filter(
            (cell: { cell_type: string }) => cell.cell_type === "code",
          );
          assert.equal(nb.nbformat, 4);
          if (plan.walkthrough) {
            assert.ok(nb.cells[1].source.includes(plan.sample[1]));
            assert.equal(
              nb.cells[3].source.includes(plan.walkthrough[lang]),
              solved,
            );
          }
          assert.equal(code.length, 3);
          assert.ok(
            code.every((c: { outputs: unknown[] }) => c.outputs.length === 0),
          );
          assert.equal(
            code[1].source,
            `%%writefile "{program_file}"\n${analyticsNotebookProgram(plan, solved)}`.trim(),
          );
          assert.equal(code[1].source.includes(plan.program), solved);
          assert.equal(
            code[1].source.includes("raise NotImplementedError"),
            !solved && !plan.sql,
          );
          if (plan.sql) {
            assert.ok(code[1].source.includes("import sqlite3"));
            assert.ok(!code[1].source.includes("await loadPackage"));
            assert.equal(
              code[1].source.includes(plan.sql.placeholder),
              !solved,
            );
          }
          const otherNotebook = JSON.parse(
            readFileSync(
              file(analyticsNotebookPath(group, key, sibling, solved)),
              "utf8",
            ),
          );
          assert.deepEqual(
            code,
            otherNotebook.cells.filter(
              (c: { cell_type: string }) => c.cell_type === "code",
            ),
          );
          assert.notEqual(nb.cells[0].source, otherNotebook.cells[0].source);
        }
      }
    }
  });

  test(
    `${group.moduleKey}: fresh Jupyter kernels verify notebooks and reference programs satisfy independent browser inputs`,
    { skip: !hasNotebook },
    () => {
      const exercises = exercisesFor(group.moduleKey);
      const runner = `import json, subprocess, sys, tempfile
from pathlib import Path
from jupyter_client import KernelManager
from nbclient import NotebookClient
import nbformat

for item in json.load(sys.stdin):
    with tempfile.TemporaryDirectory(prefix="analytics-nb-test-") as directory:
        for path, solution in item["notebooks"]:
            nb = nbformat.read(path, as_version=4)
            nbformat.validate(nb)
            manager = KernelManager(kernel_name="python3")
            manager.kernel_spec.argv[0] = sys.executable
            client = NotebookClient(nb, km=manager, timeout=30, resources={"metadata":{"path":directory}})
            with client.setup_kernel(cleanup_kc=True):
                for index, cell in enumerate(nb.cells):
                    client.execute_cell(cell, index, execution_count=None)
            output = nb.cells[-1].outputs[0]["text"].rstrip("\\n")
            assert output == (item["output"] if solution else item["starter"]), (path, output)
            assert not (Path(directory) / "analytics_exercise.py").exists(), path
        runner = Path(directory) / "reference.py"
        runner.write_text(item["program"], encoding="utf-8")
        for case in item["cases"]:
            result = subprocess.run([sys.executable, str(runner)], input=case["input"], capture_output=True, text=True, timeout=10)
            assert result.returncode == 0, result.stderr
            assert result.stdout.rstrip("\\n") == case["expectedOutput"], (item["key"], result.stdout, case)
`;
      execFileSync(python!, ["-c", runner], {
        encoding: "utf8",
        input: JSON.stringify(
          group.plans.map((plan) => {
            const { exercise, sample, sql } = plan;
            return {
              key: exercise.key,
              output: sample[1],
              starter: sql?.starterOutput ?? "TODO",
              program: analyticsNotebookProgram(plan, true),
              cases: exercises.find(({ key }) => key === exercise.key)!
                .completionTests,
              notebooks: [
                ...([0, 1] as const).flatMap((lang) =>
                  [false, true].map((solved) => [
                    fileURLToPath(
                      file(
                        analyticsNotebookPath(
                          group,
                          exercise.key,
                          lang,
                          solved,
                        ),
                      ),
                    ),
                    solved,
                  ]),
                ),
              ],
            };
          }),
        ),
        env: { ...process.env, PYTHONUTF8: "1" },
        maxBuffer: 1024 * 1024,
        timeout: 150_000,
        stdio: ["pipe", "pipe", "pipe"],
      });
    },
  );
}
