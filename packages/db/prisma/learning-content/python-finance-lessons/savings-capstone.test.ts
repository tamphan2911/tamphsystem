import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  localizeSavingsCapstone,
  savingsCapstoneBody,
  savingsCapstoneDir,
  savingsCapstoneFiles,
  savingsCapstoneReference,
  savingsCapstoneReferenceDir,
  savingsCapstoneReferenceFiles,
} from "./savings-capstone";

const publicFiles = new URL("../../../../../apps/web/public/", import.meta.url);
const read = (name: string) =>
  readFileSync(new URL(`.${savingsCapstoneDir}/${name}`, publicFiles), "utf8");

test("both capstone lessons link to every project file once", () => {
  for (const body of savingsCapstoneBody) {
    assert.match(body, /python -m unittest -v/);
    assert.match(body, /python savings_app.py/);
    assert.doesNotMatch(body, /###? Key terms/);
    for (const name of savingsCapstoneFiles) {
      assert.equal(body.split(`](${savingsCapstoneDir}/${name})`).length, 2);
      assert.ok(read(name).length > 100);
    }
  }
  for (const solution of savingsCapstoneReference) {
    assert.match(solution, /^::reading-answer\b/);
    assert.match(solution, /::end-reading-answer$/);
    for (const file of savingsCapstoneReferenceFiles) {
      assert.equal(
        solution.split(`](${savingsCapstoneReferenceDir}/${file})`).length,
        2,
      );
      assert(
        !savingsCapstoneBody.some((body) =>
          body.includes(savingsCapstoneReferenceDir),
        ),
      );
    }
  }
  const vietnamese = localizeSavingsCapstone(savingsCapstoneBody[1] + "\n\n" + savingsCapstoneReference[1], 1);
  const [task, solution] = vietnamese.split("::reading-answer");
  for (const name of savingsCapstoneReferenceFiles) {
    const starterPath = savingsCapstoneDir + "/vi/" + name;
    const solutionPath = savingsCapstoneDir + "/vi/reference/" + name;
    assert.ok(task.includes(starterPath));
    assert.ok(!task.includes(solutionPath));
    assert.ok(solution.includes(solutionPath));
    assert.ok(isLessonPracticeFile(starterPath) && isLessonPracticeFile(solutionPath));
  }
  assert.equal(localizeSavingsCapstone(vietnamese, 1), vietnamese);
});

test("the downloadable suite fails the untouched starter and passes completed headless code", () => {
  const core = read("reference/savings_core.py");
  const app = read("reference/savings_app.py");

  const verify = (code: string, desktop: string) =>
    spawnSync(
      process.env.PYTHON_BIN ?? "python",
      [
        "-c",
        `
import json
import subprocess
import sys
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as directory:
    for name, content in json.load(sys.stdin.buffer).items():
        Path(directory, name).write_text(content, encoding="utf-8")
    sys.exit(subprocess.call([sys.executable, "-m", "unittest", "-v"], cwd=directory))
`,
      ],
      {
        input: JSON.stringify({
          "savings_core.py": code,
          "savings_app.py": desktop,
          "test_savings.py": read("test_savings.py"),
          "acceptance_cases.csv": read("acceptance_cases.csv"),
        }),
        encoding: "utf8",
        timeout: 15000,
      },
    );
  const unfinished = verify(read("savings_core.py"), read("savings_app.py"));
  assert.equal(
    unfinished.status,
    1,
    unfinished.error?.message ?? unfinished.stderr,
  );
  assert.match(unfinished.stderr, /NotImplementedError: Complete parse_inputs/);
  const completed = verify(core, app);
  assert.equal(
    completed.status,
    0,
    completed.error?.message ?? completed.stderr,
  );
  assert.match(completed.stderr, /Ran 4 tests/);
  const localizedApp = read("vi/savings_app.py");
  assert.match(localizedApp, /Gọi read_fields/);
  const unfinishedVi = verify(read("vi/savings_core.py"), localizedApp);
  assert.equal(unfinishedVi.status, 1, unfinishedVi.error?.message ?? unfinishedVi.stderr);
  assert.match(unfinishedVi.stderr, /NotImplementedError: Complete parse_inputs/);
  const completedVi = verify(read("vi/reference/savings_core.py"), read("vi/reference/savings_app.py"));
  assert.equal(completedVi.status, 0, completedVi.error?.message ?? completedVi.stderr);
  assert.match(completedVi.stderr, /Ran 4 tests/);
  const annualRounding = core.replace(
    "return unrounded.quantize(CENT, rounding=ROUND_HALF_UP)",
    `for _ in range(years):
            principal = (principal * factor).quantize(CENT, rounding=ROUND_HALF_UP)
        return principal.quantize(CENT, rounding=ROUND_HALF_UP)`,
  );
  const invalid = verify(annualRounding, app);
  assert.equal(invalid.status, 1, invalid.error?.message ?? invalid.stderr);
  assert.match(invalid.stderr, /case='round_once_not_annually'/);
  const lowPrecision = verify(
    core.replace("context.prec = 400", "context.prec = 24"),
    app,
  );
  assert.equal(lowPrecision.status, 1);
  assert.match(lowPrecision.stderr, /case='max_values'/);
});
