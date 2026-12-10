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
import { temporalCode, temporalOutput } from "./temporal-join";
import { temporalCoding } from "./temporal-coding";
import { historyCoding } from "./window-coding";
import { windowCode, windowOutput } from "./window-history";

const fixtures = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

function withFiles(names: string[], check: (cwd: string) => void) {
  const cwd = mkdtempSync(join(tmpdir(), "analytics-temporal-"));
  try {
    for (const name of names)
      copyFileSync(new URL(name, fixtures), join(cwd, name));
    check(cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}
function run(cwd: string, code: string) {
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

test("both temporal lessons have recorded Spark outputs and five distinct browser inputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", temporalCode)?.output,
    temporalOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", windowCode)?.output,
    windowOutput,
  );
  for (const exercise of [temporalCoding, historyCoding]) {
    const cases = parseCodingTests(exercise.completionTests);
    assert.equal(cases.length, 5);
    assert.equal(new Set(cases.map(({ input }) => input)).size, 5);
  }
});

test(
  "Spark preserves exact boundaries and rejects overlaps and invalid end times",
  { skip: !spark },
  () => {
    withFiles(["dated-dispatches.csv", "route-versions.csv"], (cwd) => {
      const source = join(cwd, "route-versions.csv");
      const routes = readFileSync(source, "utf8");
      assert.equal(run(cwd, temporalCode), temporalOutput);
      writeFileSync(
        source,
        routes.replace("c-st-new,2026-04-04", "c-st-new,2026-04-03"),
      );
      assert.equal(
        run(cwd, temporalCode),
        temporalOutput.replace("0005:NO ROUTE,NA", "0005:c-st-new,140"),
      );
      writeFileSync(source, routes.replace("12:00:00Z,72", "12:01:00Z,72"));
      assert.throws(
        () => run(cwd, temporalCode),
        /overlapping route intervals/,
      );
      writeFileSync(source, routes.replace("12:00:00Z,72", "00:00:00Z,72"));
      assert.throws(() => run(cwd, temporalCode), /invalid route interval/);
    });
  },
);

test(
  "Spark retrospective and as-of windows react differently to earlier availability",
  { skip: !spark },
  () => {
    withFiles(["release-history.csv"], (cwd) => {
      const file = join(cwd, "release-history.csv");
      const source = readFileSync(file, "utf8");
      assert.equal(run(cwd, windowCode), windowOutput);
      writeFileSync(
        file,
        source.replace("0002,COAST,2,8,9,5", "0002,COAST,2,8,9,3"),
      );
      assert.equal(
        run(cwd, windowCode),
        windowOutput
          .replace("0003:2,1,1/1", "0003:2,2,1/2")
          .replace("0004:2,1,1/1", "0004:2,2,1/2"),
      );
    });
  },
);

test(
  "Learn's Python runtime grades interval validation and point-in-time histories",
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
    const temporal = `${temporalCoding.initialCode}
from collections import defaultdict

def report():
    groups = defaultdict(list)
    for hub, service, version, start, end, km in data["routes"]:
        if end is not None and end <= start:
            print("INVALID INTERVAL")
            return
        groups[hub, service].append((start, end, version, km))
    for versions in groups.values():
        versions.sort(key=lambda row: row[0])
        for before, after in zip(versions, versions[1:]):
            if before[1] is None or before[1] > after[0]:
                print("OVERLAP")
                return
    if not data["shipments"]:
        print("NO SHIPMENTS")
    for ident, hub, service, at in sorted(data["shipments"]):
        matches = [(version, km) for start, end, version, km in groups[hub, service]
                   if start <= at and (end is None or at < end)]
        version, km = matches[0] if matches else ("NO ROUTE", None)
        print(f"{ident}:{version},{km if km is not None else 'NA'}")

report()`;
    const history = `${historyCoding.initialCode}
from collections import defaultdict

groups = defaultdict(list)
for row in rows:
    groups[row[1]].append(row)
result = {}
for dispatches in groups.values():
    dispatches.sort(key=lambda row: row[2])
    for idx, (ident, _, seq, own_promise, _, _) in enumerate(dispatches):
        available = [(elapsed, promise) for _, _, _, promise, elapsed, known_seq
                     in dispatches[max(idx-3, 0):idx]
                     if elapsed is not None and known_seq <= seq]
        result[ident] = (len(available), sum(elapsed <= promise for elapsed, promise in available))
for ident, (known, on_time) in sorted(result.items()):
    print(f"{ident}:{known},{on_time}")
if not rows:
    print("NO SHIPMENTS")`;
    assert.equal(await execute(temporal, ""), "001:old,75\n002:new,NA");
    assert.equal(await execute(history, ""), "001:0,0\n002:1,1");
    for (const [exercise, correct, mutations] of [
      [
        temporalCoding,
        temporal,
        [
          temporal.replace("at < end", "at <= end"),
          temporal.replace("km is not None", "km"),
          temporal.replace(
            "before[1] is None or before[1] > after[0]",
            "False",
          ),
        ],
      ],
      [
        historyCoding,
        history,
        [
          history.replace(" and known_seq <= seq", ""),
          history.replace("max(idx-3, 0)", "0"),
          history.replace("elapsed <= promise", "elapsed <= own_promise"),
        ],
      ],
    ] as const) {
      const cases = parseCodingTests(exercise.completionTests);
      async function outputs(code: string) {
        const all = [];
        for (const { input } of cases) all.push(await execute(code, input));
        return all;
      }
      assert.deepEqual(
        await outputs(correct),
        cases.map(({ expectedOutput }) => expectedOutput),
      );
      for (const wrong of mutations)
        assert(!passesCodingTests(cases, await outputs(wrong)));
    }
  },
);
