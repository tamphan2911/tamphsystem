import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { cohortCoding } from "./cohort-coding";
import { cohortCode, cohortOutput } from "./cohort-cutoff";
import { revisionChartCode, revisionFigure } from "./revision-visual";

const publicAssets = new URL(
  "../../../../../apps/web/public/course-materials/",
  import.meta.url,
);
const practice = new URL("practice/large-scale-data-analytics/", publicAssets);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

function withWorkspace(check: (cwd: string) => void) {
  const cwd = mkdtempSync(join(tmpdir(), "analytics-cohort-"));
  try {
    for (const name of ["week-dispatch-cutoff.csv", "week-scan-cutoff.csv"])
      copyFileSync(new URL(name, practice), join(cwd, name));
    check(cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}
function run(cwd: string, code: string) {
  return execFileSync(python!, ["-c", code], {
    cwd,
    encoding: "utf8",
    env: { ...process.env, PYTHONUTF8: "1" },
    stdio: ["pipe", "pipe", "pipe"],
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

test("the cohort lab and figure have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", cohortCode)?.output,
    cohortOutput,
  );
  assert.deepEqual(
    verifiedLessonOutcome("python", revisionChartCode)?.figures,
    [revisionFigure],
  );
});

test(
  "pandas distinguishes the cohort window, reporting cut-off and timestamp offsets",
  { skip: !python },
  () => {
    withWorkspace((cwd) => {
      const filename = join(cwd, "week-scan-cutoff.csv");
      const source = readFileSync(filename, "utf8");
      assert.equal(run(cwd, cohortCode), cohortOutput);
      writeFileSync(
        filename,
        source.replace(
          "0006,2026-04-13T00:00:00+07:00",
          "0006,2026-04-12T17:00:00Z",
        ),
      );
      assert.equal(run(cwd, cohortCode), cohortOutput);
      writeFileSync(
        filename,
        source.replace(
          "0006,2026-04-13T00:00:00+07:00",
          "0006,2026-04-12T23:59:00+07:00",
        ),
      );
      assert.equal(
        run(cwd, cohortCode),
        cohortOutput.replace("close,DELTA:3,1,1/1", "close,DELTA:3,2,1/2"),
      );
      writeFileSync(
        filename,
        source.replace(
          "0006,2026-04-13T00:00:00+07:00",
          "0006,2026-04-12T05:59:00+07:00",
        ),
      );
      assert.throws(
        () => run(cwd, cohortCode),
        /scan availability precedes dispatch/,
      );
      writeFileSync(
        filename,
        source.replace(
          "0006,2026-04-13T00:00:00+07:00",
          "0006,2026-04-13T00:00:00",
        ),
      );
      assert.throws(
        () => run(cwd, cohortCode),
        /timestamp must have an explicit offset/,
      );
      writeFileSync(
        filename,
        source.trimEnd() + "\n0006,2026-04-13T10:00:00+07:00,14\n",
      );
      assert.throws(
        () => run(cwd, cohortCode),
        /missing or repeated shipment ID/,
      );
    });
  },
);

test(
  "revision chart shows a real zero separately from an undefined rate",
  { skip: !python },
  () => {
    withWorkspace((cwd) => {
      assert.equal(run(cwd, revisionChartCode), "");
      const generated = readFileSync(join(cwd, "cohort-revision.png"));
      const staged = readFileSync(
        new URL("code-output/" + revisionFigure, publicAssets),
      );
      assert.equal(generated.readUInt32BE(0), 0x89504e47);
      assert.deepEqual(generated.subarray(16, 24), staged.subarray(16, 24));
      const probe = revisionChartCode.replace(
        'fig.savefig("cohort-revision.png", dpi=140)',
        `import math
print([float(v) for v in axes[0].lines[2].get_ydata()])
print(["missing" if math.isnan(v) else float(v) for v in axes[1].lines[2].get_ydata()])`,
      );
      assert.equal(run(cwd, probe), "[0.0, 0.0]\n['missing', 'missing']");
      assert.equal(
        run(
          cwd,
          probe.replace("[(2, 0, 0), (2, 0, 0)]", "[(2, 0, 0), (2, 1, 0)]"),
        ),
        "[0.0, 0.5]\n['missing', 0.0]",
      );
    });
  },
);

test(
  "Learn's Python runtime rejects inclusive cut-offs and scan-based populations",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodide });
    async function execute(code: string, input: string) {
      const lines = input ? input.split(/\r?\n/) : [];
      const output: string[] = [];
      runtime.setStdin({ stdin: () => lines.shift() });
      runtime.setStdout({ batched: (line: string) => output.push(line) });
      const globals = runtime.toPy({});
      try {
        assert.equal(
          await runtime.runPythonAsync(code, { globals }),
          undefined,
        );
        return output.join("\n");
      } finally {
        globals.destroy();
      }
    }
    const correct = `${cohortCoding.initialCode}
from collections import defaultdict

scans = {ident: (at, elapsed) for ident, at, elapsed in data["scans"]}
cohort = [(ident, hub, promise) for ident, hub, dispatch, promise in data["manifest"]
          if data["start"] <= dispatch < data["end"]]
for cutoff in data["cutoffs"]:
    summary = defaultdict(lambda: [0, 0, 0])
    for ident, hub, promise in cohort:
        counts = summary[hub]
        counts[0] += 1
        if ident in scans:
            at, elapsed = scans[ident]
            if at < cutoff:
                counts[1] += 1
                counts[2] += elapsed <= promise
    for hub, counts in sorted(summary.items()):
        print(f"{cutoff},{hub}:" + ",".join(map(str, counts)))
if not cohort:
    print("NO DISPATCHES")`;
    assert.equal(await execute(correct, ""), "7,EAST:2,1,1\n14,EAST:2,2,1");
    const cases = parseCodingTests(cohortCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, valid] of [
      ["reference", correct, true],
      [
        "inclusive dispatch end",
        correct.replace('dispatch < data["end"]', 'dispatch <= data["end"]'),
        false,
      ],
      [
        "inclusive availability cut-off",
        correct.replace("at < cutoff", "at <= cutoff"),
        false,
      ],
      [
        "scan-only denominator",
        correct.replace(
          'if data["start"] <= dispatch < data["end"]',
          'if ident in scans and data["start"] <= dispatch < data["end"]',
        ),
        false,
      ],
      [
        "zero treated as missing",
        correct.replace(
          "elapsed <= promise",
          "bool(elapsed) and elapsed <= promise",
        ),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await execute(code, input));
      if (valid)
        assert.deepEqual(
          outputs,
          cases.map(({ expectedOutput }) => expectedOutput),
        );
      assert.equal(passesCodingTests(cases, outputs), valid, name);
    }
  },
);
