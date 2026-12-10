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
import { adaptivePlanCode, adaptivePlanOutput } from "./adaptive-plan";
import { executionAuditCoding } from "./execution-audit-coding";
import { executionGrainCode, executionGrainOutput } from "./execution-grain";
import { executionReuseCode, executionReuseOutput } from "./execution-reuse";
import { taskAttemptCoding } from "./task-attempt-coding";
import { taskBytesCode, taskBytesOutput } from "./task-bytes";
import { taskRetryCode, taskRetryOutput } from "./task-retry";
import { partitionOccupancyCoding } from "./partition-occupancy-coding";
import {
  partitionOccupancyCode,
  partitionOccupancyOutput,
} from "./partition-occupancy";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("the plan, reuse and partition labs have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", executionGrainCode)?.output,
    executionGrainOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", executionReuseCode)?.output,
    executionReuseOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", adaptivePlanCode)?.output,
    adaptivePlanOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", partitionOccupancyCode)?.output,
    partitionOccupancyOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", taskRetryCode)?.output,
    taskRetryOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", taskBytesCode)?.output,
    taskBytesOutput,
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
  "the browser grader checks all totals, empty slots and both tie-break rules",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const solution = `${partitionOccupancyCoding.initialCode}
best = None
winner = "none"
for index, (name, slots, observed) in enumerate(data["layouts"]):
    loads = [0] * slots
    summary = [0, 0, 0]
    for pid, total, measured, on_time in observed:
        loads[pid] = total
        summary[0] += total
        summary[1] += measured
        summary[2] += on_time
    matches = summary == data["baseline"]
    occupancy = len(observed)
    display = ",".join(map(str, sorted(loads)))
    print(f"{name}:{occupancy}/{slots},{display}," + ("OK" if matches else "CHANGED"))
    candidate = (max(loads), slots, index)
    if matches and (best is None or candidate < best):
        best = candidate
        winner = name
print(f"least_peak:{winner}")`;
    assert.equal(
      await run(solution, ""),
      "raw:1/3,0,0,4,OK\nspread:2/2,2,2,OK\nleast_peak:spread",
    );
    const cases = parseCodingTests(partitionOccupancyCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", solution, true],
      [
        "display observed only",
        solution.replace("sorted(loads)", "sorted(x for x in loads if x)"),
        false,
      ],
      [
        "counts only rows",
        solution.replace(
          'summary == data["baseline"]',
          'summary[0] == data["baseline"][0]',
        ),
        false,
      ],
      [
        "counts only measured partitions",
        solution.replace(
          "len(observed)",
          "sum(row[2] > 0 for row in observed)",
        ),
        false,
      ],
      ["accept changed layout", solution.replace("matches and (", "("), false],
      [
        "ignore slot-count tie breaker",
        solution.replace("max(loads), slots, index", "max(loads), index"),
        false,
      ],
      [
        "pick last on a remaining tie",
        solution.replace(
          "max(loads), slots, index",
          "max(loads), slots, -index",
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
  "Spark compares adaptive plans before and after execution and preserves group counts",
  { skip: !spark },
  () => {
    assert.equal(runSpark(adaptivePlanCode), adaptivePlanOutput);
    const eight = adaptivePlanCode.replace(
      '"spark.sql.shuffle.partitions", 12',
      '"spark.sql.shuffle.partitions", 8',
    );
    assert.equal(
      runSpark(eight),
      adaptivePlanOutput.replaceAll(
        "output_partitions=12",
        "output_partitions=8",
      ),
    );
  },
);

test(
  "Spark records empty slots without changing population when layout changes",
  { skip: !spark },
  () => {
    assert.equal(runSpark(partitionOccupancyCode), partitionOccupancyOutput);
    const smaller = runSpark(
      partitionOccupancyCode.replace("id < 36", "id < 24"),
    ).split("\n");
    assert.deepEqual(
      smaller.map((line) => line.split(";counts=")[0]),
      [
        "filtered:occupied=2/8;loads=0,0,0,0,0,0,12,12",
        "coalesce_one:occupied=1/1;loads=24",
        "hash_shift:occupied=1/8;loads=0,0,0,0,0,0,0,24",
        "round_robin:occupied=4/4;loads=6,6,6,6",
      ],
    );
    const ids = Array.from({ length: 24 }, (_, i) => i);
    const measured = ids.filter((id) => id % 4 !== 0);
    const onTime = measured.filter((id) => id % 11 <= 6);
    assert(
      smaller.every((line) =>
        line.endsWith(`(24, ${measured.length}, ${onTime.length})`),
      ),
    );
  },
);

async function browserRunner() {
  const { loadPyodide } = await import(
    pathToFileURL(join(pyodide!, "pyodide.mjs")).href
  );
  const runtime = await loadPyodide({ indexURL: pyodide });
  return async function run(code: string, input: string) {
    const lines = input ? input.split(/\r?\n/) : [];
    const output: string[] = [];
    runtime.setStdin({ stdin: () => lines.shift() });
    runtime.setStdout({ batched: (line: string) => output.push(line) });
    const globals = runtime.toPy({});
    try {
      assert.equal(await runtime.runPythonAsync(code, { globals }), undefined);
      return output.join("\n");
    } finally {
      globals.destroy();
    }
  };
}

test(
  "Spark retries only the failing partition and retains the correct report",
  { skip: !spark },
  () => {
    assert.equal(runSpark(taskRetryCode), taskRetryOutput);
    const moved = taskRetryCode
      .replace("partition == 1 and attempt", "partition == 2 and attempt")
      .replace("reading partition 1", "reading partition 2");
    assert.equal(
      runSpark(moved),
      [
        "attempt:0.0=SUCCESS",
        "attempt:1.0=SUCCESS",
        "attempt:2.0=FAILED",
        "attempt:2.1=SUCCESS",
        "result:0.0=3,2,1",
        "result:1.0=3,2,1",
        "result:2.1=3,3,2",
        "report:9,7,4",
      ].join("\n"),
    );
  },
);

test(
  "Spark records a changed byte load without a changed row count",
  { skip: !spark },
  () => {
    assert.equal(runSpark(taskBytesCode), taskBytesOutput);
    const narrower = taskBytesCode.replace('("large", 800)', '("large", 400)');
    assert.equal(runSpark(narrower), taskBytesOutput.replace("9720", "4920"));
  },
);

test(
  "the browser grader requires exactly one accepted result per partition",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const solution = `${taskAttemptCoding.initialCode}
accepted = [[] for _ in range(data["partitions"])]
other = 0
for pid, attempt, status, rows, size in data["events"]:
    if status == "accepted":
        accepted[pid].append((rows, size))
    else:
        other += 1
def emit(report, ids):
    print(report + ":" + ",".join(map(str, ids)))

ambiguous = [pid for pid, group in enumerate(accepted) if len(group) > 1]
missing = [pid for pid, group in enumerate(accepted) if not group]
if ambiguous:
    emit("AMBIGUOUS", ambiguous)
elif missing:
    emit("INCOMPLETE", missing)
else:
    chosen = [group[0] for group in accepted]
    emit("report", [sum(x[0] for x in chosen), sum(x[1] for x in chosen)])
    emit("other_attempts", [other])
    top = min(range(len(chosen)), key=lambda pid: (-chosen[pid][1], pid), default="none")
    emit("heaviest", [top])`;
    assert.equal(
      await run(solution, ""),
      "report:4,240\nother_attempts:1\nheaviest:1",
    );
    const cases = parseCodingTests(taskAttemptCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", solution, true],
      [
        "discarded accepted",
        solution.replace('status == "accepted"', 'status != "failed"'),
        false,
      ],
      [
        "overwrite an existing accepted attempt",
        solution.replace(
          "accepted[pid].append((rows, size))",
          "accepted[pid] = [(rows, size)]",
        ),
        false,
      ],
      [
        "check missing before duplicates",
        solution
          .replaceAll("if ambiguous:", "if missing:")
          .replaceAll("elif missing:", "elif ambiguous:"),
        false,
      ],
      [
        "peak by rows",
        solution.replace("-chosen[pid][1]", "-chosen[pid][0]"),
        false,
      ],
      [
        "prefer larger partition on a tie",
        solution.replace("-chosen[pid][1], pid", "-chosen[pid][1], -pid"),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected, name);
    }
  },
);

test(
  "the browser grader requires observed evidence and the original execution order",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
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
