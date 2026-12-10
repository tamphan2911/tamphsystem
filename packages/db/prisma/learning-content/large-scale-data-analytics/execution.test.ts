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
import { approxAuditCoding } from "./approx-audit-coding";
import { approxCustomersCode, approxCustomersOutput } from "./approx-customers";
import { approxRankCode, approxRankOutput } from "./approx-rank";
import { distinctMergeCode, distinctMergeOutput } from "./distinct-merge";
import { executionAuditCoding } from "./execution-audit-coding";
import { executionGrainCode, executionGrainOutput } from "./execution-grain";
import { executionReuseCode, executionReuseOutput } from "./execution-reuse";
import { percentileFrequencyCoding } from "./percentile-frequency-coding";
import {
  pooledPercentileCode,
  pooledPercentileOutput,
} from "./pooled-percentiles";
import { layoutWorkloadCoding } from "./layout-workload-coding";
import {
  lineageCheckpointCode,
  lineageCheckpointOutput,
} from "./lineage-checkpoint";
import { publishVersionCoding } from "./publish-version-coding";
import {
  publishVersionCode,
  publishVersionOutput,
  readingPublishVersion,
} from "./publish-version";
import { layoutWorkloadCode, layoutWorkloadOutput } from "./layout-workload";
import { shuffleWorkloadCode, shuffleWorkloadOutput } from "./shuffle-workload";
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
  assert.equal(
    verifiedLessonOutcome("python", layoutWorkloadCode)?.output,
    layoutWorkloadOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", shuffleWorkloadCode)?.output,
    shuffleWorkloadOutput,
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

test("the recovery labs have recorded outcomes and publication needs no fixture", () => {
  assert.equal(
    verifiedLessonOutcome("python", lineageCheckpointCode)?.output,
    lineageCheckpointOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", publishVersionCode)?.output,
    publishVersionOutput,
  );
  for (const text of [
    readingPublishVersion.content,
    readingPublishVersion.contentVi,
    publishVersionCoding.content,
    publishVersionCoding.contentVi,
  ]) {
    assert.doesNotMatch(text, /\/course-materials\/practice\//);
  }
});

test(
  "Spark changes reported counts without changing the checkpoint transition",
  { skip: !spark },
  () => {
    assert.equal(runSpark(lineageCheckpointCode), lineageCheckpointOutput);
    assert.equal(
      runSpark(lineageCheckpointCode.replace("row[1] <= 6", "row[1] < 6")),
      lineageCheckpointOutput.replace("report:N=1,S=2", "report:N=1,S=1"),
    );
  },
);

test(
  "an invalid publish never changes the reader and rollback only changes the pointer",
  { skip: !python },
  () => {
    assert.equal(runSpark(publishVersionCode), publishVersionOutput);
    const rollback =
      publishVersionCode +
      `
    all_files = [root / v / filename for v in ("v1", "v2") for filename in (*FILES, "manifest.json")]
    before = [p.read_bytes() for p in all_files]
    activate(root, "v1")
    assert before == [p.read_bytes() for p in all_files]
    print("rollback:" + read_visible(root))`;
    assert.equal(
      runSpark(rollback),
      publishVersionOutput + "\nrollback:v1:N,6,3;close",
    );
  },
);

test("approximation labs record the executed Spark outputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", approxCustomersCode)?.output,
    approxCustomersOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", approxRankCode)?.output,
    approxRankOutput,
  );
});

test(
  "approximate customer errors stay fixed when a policy threshold moves",
  { skip: !spark },
  () => {
    assert.equal(runSpark(approxCustomersCode), approxCustomersOutput);
    assert.equal(
      runSpark(
        approxCustomersCode.replace(
          '"NORTH": 2000, "SOUTH": 210',
          '"NORTH": 2001, "SOUTH": 210',
        ),
      ),
      approxCustomersOutput
        .replace("threshold=2000", "threshold=2001")
        .replaceAll("hold,changed", "hold,same"),
    );
  },
);

test(
  "small rank errors can admit widely separated values without a decision guarantee",
  { skip: !spark },
  () => {
    assert.equal(runSpark(approxRankCode), approxRankOutput);
    const extraTolerance = approxRankCode.replace(
      "0.1, 0.05, 0.005",
      "0.1, 0.05, 0.005, 0.01",
    );
    const expanded = runSpark(extraTolerance).split("\n");
    const variant = expanded.find((line) => line.startsWith("eps=0.01:"));
    assert.match(variant ?? "", /allowed=881-901;rank_check=True/);
    assert.deepEqual(
      expanded.filter((line) => line !== variant),
      approxRankOutput.split("\n"),
    );
    const [, slowFirst] = /^eps=0\.1:value=100;ranks=(\d+)-/.exec(
      expanded[1]!,
    )!;
    assert(Number(slowFirst) <= 901);
  },
);

test("the distinct and percentile labs have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", distinctMergeCode)?.output,
    distinctMergeOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", pooledPercentileCode)?.output,
    pooledPercentileOutput,
  );
});

test(
  "exact distinct counts preserve string IDs and still include unmeasured hubs",
  { skip: !spark },
  () => {
    assert.equal(runSpark(distinctMergeCode), distinctMergeOutput);
    const repeated = distinctMergeCode.replace(
      '("NORTH", "B", "002")',
      '("NORTH", "B", "1")',
    );
    assert.equal(
      runSpark(repeated),
      distinctMergeOutput.replace("sum_local=4;exact=3", "sum_local=4;exact=2"),
    );
  },
);

test(
  "Spark percentiles from pooled rows and weighted bins agree after a zero is observed",
  { skip: !spark },
  () => {
    assert.equal(runSpark(pooledPercentileCode), pooledPercentileOutput);
    const zero = pooledPercentileCode.replace(
      '("NORTH", "A", None)',
      '("NORTH", "A", 0)',
    );
    assert.equal(
      runSpark(zero),
      pooledPercentileOutput.replace(
        "NORTH:6/7;median,p90,mean_of_medians,weighted_medians=17.0,21.0,11.0,13.7",
        "NORTH:7/7;median,p90,mean_of_medians,weighted_medians=16.0,20.8,10.5,11.7",
      ),
    );
  },
);

test(
  "partitioned Parquet layouts preserve projected rows and prune different files",
  { skip: !python },
  () => {
    assert.equal(runSpark(layoutWorkloadCode), layoutWorkloadOutput);
    const twoDays = layoutWorkloadCode.replace(
      '("day", ds.field("day") == "2026-04-08")',
      '("day", ds.field("day") >= "2026-04-08")',
    );
    const original = layoutWorkloadOutput.split("\n");
    const expanded = runSpark(twoDays).split("\n");
    assert.deepEqual(
      expanded.filter((line) => line.startsWith("  day:")),
      [3, 2, 6].map(
        (candidate) => `  day:candidates=${candidate};rows=48;measured=36`,
      ),
    );
    assert.deepEqual(
      expanded.filter((line) => !line.startsWith("  day:")),
      original.filter((line) => !line.startsWith("  day:")),
    );
  },
);

test(
  "Spark reports different shuffle work for equal results with no observed disk spill",
  { skip: !spark },
  () => {
    assert.equal(runSpark(shuffleWorkloadCode), shuffleWorkloadOutput);
    const fewerInputPartitions = shuffleWorkloadCode.replace(
      "range(240, numPartitions=4)",
      "range(240, numPartitions=2)",
    );
    assert.equal(
      runSpark(fewerInputPartitions),
      shuffleWorkloadOutput.replace("direct:records=16", "direct:records=8"),
    );
    const source = Array.from({ length: 240 }, (_, id) => id);
    const expected = Array.from({ length: 4 }, (_, hub) => {
      const dispatches = source.filter((id) => id % 4 === hub);
      const observed = dispatches.filter((id) => id % 5 !== 0);
      return `${hub}=${dispatches.length},${observed.length},${observed.filter((id) => id % 11 <= 6).length}`;
    }).join(";");
    assert.equal(shuffleWorkloadOutput.split("\n").at(-1), expected);
  },
);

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
  "report-version grading rejects partial, staged, unordered and duplicate evidence",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const reference = `${publishVersionCoding.initialCode}
from collections import defaultdict

required = set(data["required"])
observations = defaultdict(list)
for version, filename, checksum in data["observed"]:
    observations[version].append((filename, checksum))

visible = "NONE"
skipped = []
for version in reversed(data["commits"]):
    manifest = data["manifests"].get(version)
    found = observations[version]
    if (manifest is not None and set(manifest) == required
            and len(found) == len(required) and dict(found) == manifest):
        visible = version
        break
    skipped.append(version)
print("VISIBLE:" + visible)
print("SKIPPED:" + (",".join(skipped) or "NONE"))`;
    assert.equal(await run(reference, ""), "VISIBLE:v1\nSKIPPED:v2");
    const cases = parseCodingTests(publishVersionCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", reference, true],
      [
        "sort version strings",
        reference.replace(
          'reversed(data["commits"])',
          'sorted(data["commits"], reverse=True)',
        ),
        false,
      ],
      [
        "allow staged versions",
        reference.replace(
          'reversed(data["commits"])',
          'reversed(data["manifests"])',
        ),
        false,
      ],
      [
        "collapse duplicate observations",
        reference.replace(
          "len(found) == len(required)",
          "len(dict(found)) == len(required)",
        ),
        false,
      ],
      [
        "only compare filenames",
        reference.replace(
          "dict(found) == manifest",
          "set(dict(found)) == set(manifest)",
        ),
        false,
      ],
      [
        "allow a larger manifest",
        reference
          .replace("set(manifest) == required", "required <= set(manifest)")
          .replace(
            "len(found) == len(required)",
            "len(found) == len(manifest)",
          ),
        false,
      ],
      [
        "ignore unexpected observed names",
        reference.replace(
          "found = observations[version]",
          "found = [(f, h) for f, h in observations[version] if f in required]",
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
  "the approximation audit grader checks inclusive boundaries and avoids rounding",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const reference = `${approxAuditCoding.initialCode}
groups = data["groups"]
for name, exact, estimate, threshold, tolerance in sorted(groups):
    if exact == 0:
        status = "UNKNOWN"
    else:
        too_far = 10000 * abs(estimate - exact) > tolerance * exact
        changed = (exact >= threshold) != (estimate >= threshold)
        status = (("BOTH" if changed else "ERROR") if too_far
                  else ("DECISION" if changed else "PASS"))
    print(f"{name}:{status}")
if not groups:
    print("NO GROUPS")`;
    assert.equal(
      await run(reference, ""),
      "city:DECISION\nport:PASS\nunmeasured:UNKNOWN",
    );
    const cases = parseCodingTests(approxAuditCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", reference, true],
      [
        "tolerance excludes equality",
        reference.replace("> tolerance * exact", ">= tolerance * exact"),
        false,
      ],
      [
        "round before classifying",
        reference.replace(
          "10000 * abs(estimate - exact) > tolerance * exact",
          "round(10000 * abs(estimate - exact) / exact) > tolerance",
        ),
        false,
      ],
      [
        "only look at positive errors",
        reference.replace("abs(estimate - exact)", "(estimate - exact)"),
        false,
      ],
      [
        "exclude equality from review",
        reference.replaceAll(">= threshold", "> threshold"),
        false,
      ],
      [
        "do not separate decision failures",
        reference.replace('("DECISION" if changed else "PASS")', '"PASS"'),
        false,
      ],
      [
        "take approximate result at zero reference",
        reference.replace('"UNKNOWN"', '"PASS"'),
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
  "the browser percentile grader requires merged frequencies and interpolation at scale",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const reference = `${percentileFrequencyCoding.initialCode}
from collections import Counter

totals = Counter()
frequencies = {}
for hub, total, entries in data["batches"]:
    totals[hub] += total
    histogram = frequencies.setdefault(hub, Counter())
    for minute, frequency in entries:
        histogram[minute] += frequency

def percentile(bins, n, numerator):
    if not n:
        return "NA"
    left, remainder = divmod((n - 1) * numerator, 10)
    right = left + bool(remainder)
    def at(rank):
        cumulative = 0
        for minute, count in bins:
            cumulative += count
            if rank < cumulative:
                return minute
        raise ValueError("rank beyond observations")
    a, b = at(left), at(right)
    return f"{(10 * a + remainder * (b - a)) / 10:.1f}"

for hub in sorted(totals):
    bins = sorted(frequencies[hub].items())
    n = sum(count for _, count in bins)
    print(f"{hub}:{n}/{totals[hub]},{percentile(bins, n, 5)},{percentile(bins, n, 9)}")`;
    assert.equal(
      await run(reference, ""),
      "NORTH:4/5,11.0,19.4\nSOUTH:0/2,NA,NA",
    );
    const cases = parseCodingTests(percentileFrequencyCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", reference, true],
      [
        "overwrite repeated minute",
        reference.replace(
          "histogram[minute] += frequency",
          "histogram[minute] = frequency",
        ),
        false,
      ],
      [
        "interpolate from the wrong rank",
        reference.replace("right = left + bool(remainder)", "right = left"),
        false,
      ],
      [
        "treat rank as one-based",
        reference.replace("rank < cumulative", "rank <= cumulative"),
        false,
      ],
      [
        "estimate from distinct minute values only",
        reference.replace(
          "histogram[minute] += frequency",
          "histogram[minute] = 1",
        ),
        false,
      ],
      [
        "drop measured zeros",
        reference.replace(
          "histogram[minute] += frequency",
          "if minute:\n            histogram[minute] += frequency",
        ),
        false,
      ],
      [
        "lose days with no measurements",
        reference.replace("    print(f", "    if n:\n        print(f"),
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
  "the browser checker applies only shared keys and keeps the file budget and tie rules",
  { skip: !pyodide },
  async () => {
    const run = await browserRunner();
    const reference = `${layoutWorkloadCoding.initialCode}
eligible = []
for name, keys, files in data["layouts"]:
    weighted = 0
    for frequency, filters in data["queries"]:
        candidates = sum(all(key not in filters or filters[key] == value
                             for key, value in zip(keys, file)) for file in files)
        weighted += frequency * candidates
    n = len(files)
    within = n <= data["limit"]
    marker = "OK" if within else "OVER"
    print(f"{name}:{n},{weighted},{marker}")
    if within:
        eligible.append((weighted, n, name))
print("best:" + min(eligible, default=(0, 0, "none"))[2])`;
    assert.equal(
      await run(reference, ""),
      "hub:2,2,OK\nflat:1,2,OK\nbest:flat",
    );
    const cases = parseCodingTests(layoutWorkloadCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["correct", reference, true],
      [
        "exclude when a key is missing from metadata",
        reference.replace(
          "all(key not in",
          "set(filters) <= set(keys) and all(key not in",
        ),
        false,
      ],
      [
        "ignore query frequency",
        reference.replace("frequency * candidates", "candidates"),
        false,
      ],
      [
        "count unique partition paths instead of files",
        reference.replace(
          "for file in files)",
          "for file in {tuple(file) for file in files})",
        ),
        false,
      ],
      [
        "allow ineligible winner",
        reference.replace("if within:", "if True:"),
        false,
      ],
      [
        "sort by name before number of files",
        reference.replace(
          "min(eligible, default=",
          "min(eligible, key=lambda item: (item[0], item[2]), default=",
        ),
        false,
      ],
      [
        "break a full tie by row order",
        reference.replace(
          "min(eligible, default=",
          "min(eligible, key=lambda item: item[:2], default=",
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
