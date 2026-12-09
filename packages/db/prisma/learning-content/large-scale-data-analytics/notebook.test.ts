import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { readingNotebook, readingNotebookToScript } from "./notebook-lab";

const fixtures = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const jupyter = Boolean(
  python && process.env.COURSE_ANALYTICS_NOTEBOOK === "1",
);
const inputName = "dispatch-weeks.csv";
const scriptName = "dispatch-audit.py";
const notebookName = "dispatch-exploration.ipynb";

function withFixtures(run: (cwd: string) => void) {
  const cwd = mkdtempSync(join(tmpdir(), "analytics-notebook-"));
  try {
    for (const name of [inputName, scriptName, notebookName])
      copyFileSync(new URL(name, fixtures), join(cwd, name));
    run(cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function execute(cwd: string, args: string[]) {
  return execFileSync(python!, args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, PYTHONUTF8: "1", PYTHONDONTWRITEBYTECODE: "1" },
    stdio: ["pipe", "pipe", "pipe"],
    timeout: 60_000,
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

test("both languages link the right notebook or script inputs", () => {
  for (const [lesson, expected] of [
    [readingNotebook, [scriptName, notebookName, inputName]],
    [readingNotebookToScript, [scriptName, inputName]],
  ] as const) {
    for (const content of [lesson.content, lesson.contentVi]) {
      const links = Array.from(
        content.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
        ([, href]) => href!,
      );
      assert(links.every(isLessonPracticeFile));
      const names = links.map((link) => link.split("/").at(-1)!).sort();
      assert.deepEqual(names, [...expected].sort());
      assert(names.every((name) => existsSync(new URL(name, fixtures))));
    }
  }
});

const report =
  "report:144 shipments,24 groups\nDELTA,3,night:1/6 coverage; 1/1 on time among measured\nfollowup:3 shipments";
const sample =
  "shipment_id,stratum,population,sample_size\n0084,measured,1,1\n0080,missing,5,2\n0083,missing,5,2";
test(
  "CLI reproduces summaries, preserves stable sampling, and flags an invalid schema",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      const read = (directory: string, name: string) =>
        readFileSync(join(cwd, directory, name), "utf8").trimEnd();
      const run = (out: string, filename = inputName, args: string[] = []) =>
        execute(cwd, [scriptName, filename, out, ...args]);
      assert.equal(run("first"), report);
      assert.equal(run("second"), report);
      for (const name of ["summary.csv", "followup.csv", "run.json"])
        assert.equal(read("first", name), read("second", name));
      assert.equal(read("first", "followup.csv"), sample);
      assert.match(read("first", "summary.csv"), /^DELTA,3,night,6,1,1,/m);
      const png = readFileSync(join(cwd, "first", "diagnostic.png"));
      assert.equal(png.readUInt32BE(0), 0x89504e47);
      const audit = JSON.parse(read("first", "run.json"));
      const source = readFileSync(join(cwd, inputName));
      assert.equal(
        audit.sha256,
        createHash("sha256").update(source).digest("hex"),
      );
      assert.throws(() => run("first"), /FileExistsError/);
      assert.equal(run("new-seed", inputName, ["--seed", "23"]), report);
      assert.equal(
        read("first", "summary.csv"),
        read("new-seed", "summary.csv"),
      );
      assert.notEqual(
        read("first", "followup.csv"),
        read("new-seed", "followup.csv"),
      );
      const [header, ...lines] = source
        .toString("utf8")
        .trimEnd()
        .split(/\r?\n/);
      writeFileSync(
        join(cwd, "reordered.csv"),
        [header, ...lines.reverse()].join("\n") + "\n",
      );
      assert.equal(run("reordered", "reordered.csv"), report);
      assert.equal(
        read("first", "summary.csv"),
        read("reordered", "summary.csv"),
      );
      assert.equal(
        read("first", "followup.csv"),
        read("reordered", "followup.csv"),
      );
      assert.notEqual(
        JSON.parse(read("reordered", "run.json")).sha256,
        audit.sha256,
      );
      const noNightMeasurement = source
        .toString("utf8")
        .replace(
          /^0084,3,DELTA,night,standard,24,\d+/m,
          "0084,3,DELTA,night,standard,24,",
        );
      assert.notEqual(noNightMeasurement, source.toString("utf8"));
      writeFileSync(join(cwd, "outage.csv"), noNightMeasurement);
      assert.match(
        run("outage", "outage.csv"),
        /DELTA,3,night:0\/6 coverage; NA on time among measured/,
      );
      assert.match(
        read("outage", "summary.csv"),
        /^DELTA,3,night,6,0,0,0\.0,NA$/m,
      );
      writeFileSync(
        join(cwd, "renamed.csv"),
        source.toString("utf8").replace("elapsed_hours", "actual_hours"),
      );
      assert.throws(
        () => run("invalid", "renamed.csv"),
        /unexpected manifest columns/,
      );
      assert(!existsSync(join(cwd, "invalid")));
    });
  },
);

test(
  "notebook starts a clean kernel, displays a plot and agrees with the CLI",
  { skip: !jupyter },
  () => {
    withFixtures((cwd) => {
      const runner = `import json, os, sys
from jupyter_client import KernelManager
from jupyter_client.kernelspec import KernelSpecManager
from nbclient import NotebookClient
import nbformat

manager = KernelSpecManager()
nb = nbformat.read("dispatch-exploration.ipynb", as_version=4)
nbformat.validate(nb)
assert all(not cell.get("outputs") for cell in nb.cells)
kernel = KernelManager(kernel_name="python3", kernel_spec_manager=manager)
kernel.kernel_spec.argv[0] = sys.executable
client = NotebookClient(nb, km=kernel, timeout=35, resources={"metadata": {"path": os.getcwd()}})
with client.setup_kernel():
    for index, cell in enumerate(nb.cells):
        client.execute_cell(cell, index, execution_count=None)
    probe = nbformat.v4.new_code_cell("print(summary.to_csv(index=False, na_rep='NA', lineterminator=chr(10)), end='')", id="summary-export")
    nb.cells.append(probe)
    client.execute_cell(probe, len(nb.cells) - 1, execution_count=None)
result = {}
for cell in nb.cells:
    result[cell.id] = [
        output.get("text", "") if output.output_type == "stream" else list(output.get("data", {}).keys())
        for output in cell.get("outputs", [])
    ]
print(json.dumps(result))`;
      const raw = execute(cwd, ["-c", runner]);
      const outputs = JSON.parse(raw);
      assert.equal(outputs.load.join(""), "rows=144, unique_ids=144\n");
      assert.match(outputs.summary.join(""), /3\s+night\s+6\s+1\s+1/);
      assert(
        outputs.chart.some((keys: string[]) => keys.includes("image/png")),
      );
      const notebookSample = outputs.sample.join("").trimEnd();
      assert.equal(notebookSample, sample);
      assert.equal(execute(cwd, [scriptName, inputName, "report"]), report);
      assert.equal(
        readFileSync(join(cwd, "report", "summary.csv"), "utf8"),
        outputs["summary-export"].join(""),
      );
      assert.equal(
        readFileSync(join(cwd, "report", "followup.csv"), "utf8").trimEnd(),
        notebookSample,
      );
    });
  },
);
