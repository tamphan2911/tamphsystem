import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { test } from "node:test";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { executionAuditCoding } from "./execution-audit-coding";
import { executionGrainCode, executionGrainOutput } from "./execution-grain";
import { executionReuseCode, executionReuseOutput } from "./execution-reuse";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("both execution labs have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", executionGrainCode)?.output,
    executionGrainOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", executionReuseCode)?.output,
    executionReuseOutput,
  );
});

function runSpark(code: string) {
  const cwd = fileURLToPath(
    new URL(
      "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
      import.meta.url,
    ),
  );
  return execFileSync(python!, ["-c", code], {
    cwd,
    encoding: "utf8",
    env: {
      ...process.env,
      PYTHONUTF8: "1",
      SPARK_LOCAL_IP: "127.0.0.1",
      PYSPARK_PYTHON: python,
    },
    stdio: ["pipe", "pipe", "pipe"],
    timeout: 90_000,
  })
    .replace(/\r+\n/g, "\n")
    .split("\n")
    .filter((line) => line && !line.startsWith("SUCCESS: "))
    .join("\n");
}

test(
  "Spark changes partitions independently of report grain and preserves counts across grains",
  { skip: !spark },
  () => {
    const expected = executionGrainOutput.split("\n");
    assert.equal(runSpark(executionGrainCode), executionGrainOutput);
    const byService = runSpark(
      executionGrainCode.replace('["hub", "service"])]:', '["service"])]:'),
    ).split("\n");
    assert.deepEqual(byService.slice(0, 4), expected.slice(0, 4));
    assert.deepEqual(byService.slice(4), [
      "service/4:exchange=service,4;partitions=4;groups=3",
      "BULK=3/4;EXPRESS=3/5;STANDARD=3/4",
    ]);
    for (const line of [...expected, ...byService].filter(
      (_, index) => index % 2,
    )) {
      let measured = 0;
      let dispatches = 0;
      for (const [, m, d] of line.matchAll(/=(\d+)\/(\d+)/g)) {
        measured += Number(m);
        dispatches += Number(d);
      }
      assert.deepEqual([measured, dispatches], [9, 13], line);
    }
  },
);

test(
  "Spark submits work separately from registering, warming and releasing a cache",
  { skip: !spark },
  () => {
    assert.equal(runSpark(executionReuseCode), executionReuseOutput);
    const noWarmup = executionReuseCode.replace(
      /^    label\("warm"\)\n    count = shared\.count\(\)\n    print\(.*\)\n/m,
      "",
    );
    assert.notEqual(noWarmup, executionReuseCode);
    assert.equal(
      runSpark(noWarmup),
      executionReuseOutput.replace("warm:jobs=present;measured=9\n", ""),
    );
  },
);

test(
  "the browser grader requires observed evidence and the original execution order",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodide });
    async function run(code: string, input: string) {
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
    const solution = `${executionAuditCoding.initialCode}
first = "none"
for name, cache_plan, jobs, cached, source in data["observations"]:
    plan = "cached" if cache_plan else "uncached"
    if jobs == 0:
        status = "not_run"
    elif cached is None or source is None:
        status = "unknown"
    elif cached and source:
        status = "mixed"
    elif cached:
        status = "cache_only"
    elif source:
        status = "source_only"
    else:
        status = "no_reads"
    print(f"{name}:{plan},{status}")
    if first == "none" and status in ("cache_only", "mixed"):
        first = name
print(f"first_cache_read:{first}")`;
    assert.equal(
      await run(solution, ""),
      "plan:cached,not_run\nwarm:cached,source_only\nreport:cached,cache_only\nfirst_cache_read:report",
    );
    const cases = parseCodingTests(executionAuditCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", solution, true],
      [
        "infer reads from plan",
        solution.replace('status in ("cache_only", "mixed")', "cache_plan"),
        false,
      ],
      [
        "require no source reads",
        solution.replace('("cache_only", "mixed")', '("cache_only",)'),
        false,
      ],
      [
        "treat missing as zero",
        solution.replace(
          "elif cached is None or source is None:",
          "elif False:",
        ),
        false,
      ],
      [
        "treat zero as missing",
        solution.replace(
          "cached is None or source is None",
          "not cached or not source",
        ),
        false,
      ],
      [
        "choose last observed read",
        solution.replace('first == "none" and ', ""),
        false,
      ],
      [
        "sort phase labels",
        solution.replace(
          'in data["observations"]:',
          'in sorted(data["observations"]):',
        ),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected, name);
    }
  },
);
