import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { skewCoding } from "./skew-coding";
import { rawTextCoding } from "./raw-text-coding";
import { skewCode, skewOutput } from "./skew-workshop";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("the skew lesson has a recorded Spark output and five distinct exercise inputs", () => {
  assert.equal(verifiedLessonOutcome("python", skewCode)?.output, skewOutput);
  const cases = parseCodingTests(skewCoding.completionTests);
  assert.equal(cases.length, 5);
  assert.equal(new Set(cases.map(({ input }) => input)).size, 5);
});

test(
  "Spark reproduces partition loads and keeps hub summaries after a changed input",
  { skip: !spark },
  () => {
    function run(code: string) {
      return execFileSync(python!, ["-c", code], {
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
        .filter((line) => line && !line.startsWith("SUCCESS: "));
    }
    const baseline = run(skewCode);
    assert.equal(baseline.join("\n"), skewOutput);
    const changed = run(skewCode.replace("< 760", "< 780"));
    assert.match(changed[2]!, /^CENTRAL:720,/);
    assert.match(changed[3]!, /^EAST:60,/);
    assert.match(changed[4]!, /^WEST:20,/);
    assert.equal(baseline[2], changed[2]);
    const constant = run(
      skewCode.replace('F.pmod(F.col("shipment_id"), F.lit(16))', "F.lit(0)"),
    );
    const largest = (rows: string[], index: number) =>
      Number(rows[index]!.split(",").at(-1));
    assert(largest(baseline, 1) < largest(baseline, 0));
    assert(largest(constant, 1) >= 720);
    assert.deepEqual(constant.slice(2), baseline.slice(2));
  },
);

test(
  "Learn runs the skew and raw-log exercises and rejects plausible implementation errors",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodide });
    const solution = `${skewCoding.initialCode}
from collections import defaultdict

loads = [0] * 4
hubs = defaultdict(lambda: [0, 0, 0])
for rec in records:
    counts = [int(rec[name]) for name in ("orders", "measured", "on_time")]
    loads[int(rec["partition"])] += counts[0]
    for i, value in enumerate(counts):
        hubs[rec["hub"]][i] += value
print("loads:" + ",".join(map(str, loads)))
print(f"largest:{loads.index(max(loads))}")
for hub, counts in sorted(hubs.items()):
    print(hub + ":" + ",".join(map(str, counts)))`;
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
    const cases = parseCodingTests(skewCoding.completionTests);
    assert.equal(
      await execute(solution, ""),
      "loads:3,0,0,8\nlargest:3\nNORTH:9,4,3\nSOUTH:2,0,0",
    );
    for (const [code, expected] of [
      [solution, true],
      [
        solution.replace(
          "loads.index(max(loads))",
          "max(i for i, n in enumerate(loads) if n == max(loads))",
        ),
        false,
      ],
      [
        solution.replace(
          'hubs[rec["hub"]][i] += value',
          'hubs[rec["hub"]][i] = value',
        ),
        false,
      ],
      [
        solution.replace("map(str, loads)", "map(str, filter(None, loads))"),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await execute(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected);
    }
    const parser = `${rawTextCoding.initialCode}
counts = Counter()
for raw in lines:
    match = pattern.fullmatch(raw)
    if match is None:
        reason = "not_a_scan"
    else:
        shipment, hub, status, hours = match.groups()
        if status not in {"DELIVERED", "IN_TRANSIT"}:
            reason = "unknown_status"
        elif hours != "NA" and int(hours) < 0:
            reason = "negative_hours"
        elif status == "DELIVERED" and hours == "NA":
            reason = "missing_delivery_hours"
        else:
            reason = "accepted"
    counts[reason] += 1
for reason in sorted(counts):
    print(f"{reason}:{counts[reason]}")
if not counts:
    print("NO LINES")`;
    const scanCases = parseCodingTests(rawTextCoding.completionTests);
    assert.equal(scanCases.length, 5);
    assert.equal(
      await execute(parser, ""),
      "accepted:1\nmissing_delivery_hours:1\nnot_a_scan:1",
    );
    for (const [code, expected] of [
      [parser, true],
      [
        parser.replace(
          "pattern.fullmatch(raw)",
          "pattern.fullmatch(raw.strip())",
        ),
        false,
      ],
      [
        parser.replace(
          'hours != "NA" and int(hours) < 0',
          'hours != "NA" and int(hours) <= 0',
        ),
        false,
      ],
      [
        parser.replace('reason = "unknown_status"', 'reason = "accepted"'),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of scanCases)
        outputs.push(await execute(code, input));
      if (expected)
        assert.deepEqual(
          outputs,
          scanCases.map(({ expectedOutput }) => expectedOutput),
        );
      assert.equal(passesCodingTests(scanCases, outputs), expected);
    }
  },
);
