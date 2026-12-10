import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { projectSlotsFor } from "../../../../../apps/web/sites/learn/lib/projectRules";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { analyticsCapstone } from "./capstone";
import { analyticsReport, readingReport } from "./reproducibility";
import { reportCode, reportOutput } from "./report-code";
import { reconcileCoding } from "./reconcile-coding";
import {
  reportActionSensitivityCode,
  reportActionSensitivityOutput,
} from "./report-action-sensitivity";
import {
  readingReportFlagOverlap,
  reportFlagOverlapCode,
  reportFlagOverlapOutput,
} from "./report-flag-overlap";
import {
  reportChangeAuditCode,
  reportChangeAuditOutput,
} from "./report-change-audit";
import {
  reportCleanRoomCode,
  reportCleanRoomOutput,
} from "./report-clean-room";
import {
  reportDecisionRulesCode,
  reportDecisionRulesOutput,
} from "./report-decision-rules";
import {
  reportDecisionTableCode,
  reportDecisionTableOutput,
} from "./report-decision-table";
import { reportEvidenceCoding } from "./report-evidence-coding";
import {
  reportFormatParityCode,
  reportFormatParityOutput,
} from "./report-format-parity";
import { reportHeadCoding } from "./report-head-coding";
import {
  reportIndependentCheckCode,
  reportIndependentCheckOutput,
} from "./report-independent-check";
import {
  reportNegativeControlsCode,
  reportNegativeControlsOutput,
} from "./report-negative-controls";
import {
  reportPublishCasCode,
  reportPublishCasOutput,
} from "./report-publish-cas";
import { reportRetentionCode, reportRetentionOutput } from "./report-retention";
import { reportRollupCoding } from "./report-rollup-coding";
import {
  reportRollupParityCode,
  reportRollupParityOutput,
} from "./report-rollup-parity";
import { reportShiftCoding } from "./report-shift-coding";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodideDir = process.env.COURSE_ANALYTICS_PYODIDE;
const files = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const demo = ["shipments.csv", "shipment-scans.jsonl", "routes.csv"];
const project = [
  "project-manifest.csv",
  "project-scans.jsonl",
  "project-routes.csv",
];

const reconciliationSolution = `${reconcileCoding.initialCode}
from collections import defaultdict

def main():
    manifest = {row[0]: row[1:] for row in data["manifest"]}
    scans = {row[0]: row[1:] for row in data["scans"]}
    if len(manifest) != len(data["manifest"]):
        print("DUPLICATE MANIFEST")
        return
    if len(scans) != len(data["scans"]):
        print("DUPLICATE SCAN")
        return
    totals = defaultdict(lambda: [0] * 7)
    for ident, (hub, promise) in manifest.items():
        current = totals[hub]
        current[0] += 1
        if ident not in scans:
            current[4] += 1
            continue
        scan_hub, status, hours = scans[ident]
        if (status not in ("delivered", "in_transit")
                or (hours is not None and hours < 0)
                or (status == "delivered" and hours is None)):
            current[5] += 1
        elif scan_hub != hub:
            current[6] += 1
        elif status == "in_transit":
            current[3] += 1
        else:
            current[1] += 1
            current[2] += hours <= promise
    for hub, values in sorted(totals.items()):
        print(hub + ":" + ",".join(map(str, values)))
    print("SCAN_ONLY:" + (",".join(sorted(scans.keys() - manifest.keys())) or "NONE"))

main()`;

const reportingChecks = [
  [
    "show-which-new-evidence-would-change-the-investigation",
    reportActionSensitivityCode,
    reportActionSensitivityOutput,
  ],
  [
    "verify-detail-subtotal-and-fleet-report-counts",
    reportRollupParityCode,
    reportRollupParityOutput,
  ],
  [
    "build-a-decision-table-with-visible-denominators",
    reportDecisionTableCode,
    reportDecisionTableOutput,
  ],
  [
    "route-dispatch-investigations-with-declared-evidence-rules",
    reportDecisionRulesCode,
    reportDecisionRulesOutput,
  ],
  [
    "rehearse-a-clean-room-handoff-with-an-explicit-input-path",
    reportCleanRoomCode,
    reportCleanRoomOutput,
  ],
  [
    "separate-report-format-changes-from-changes-in-meaning",
    reportFormatParityCode,
    reportFormatParityOutput,
  ],
  [
    "reconcile-report-evidence-against-an-independent-reference",
    reportIndependentCheckCode,
    reportIndependentCheckOutput,
  ],
  [
    "test-report-release-checks-with-deliberately-bad-input",
    reportNegativeControlsCode,
    reportNegativeControlsOutput,
  ],
  [
    "compare-clean-report-runs-against-an-approved-correction",
    reportChangeAuditCode,
    reportChangeAuditOutput,
  ],
  [
    "prevent-stale-writers-from-replacing-a-newer-report",
    reportPublishCasCode,
    reportPublishCasOutput,
  ],
  [
    "retain-report-versions-for-in-flight-readers-and-rollback",
    reportRetentionCode,
    reportRetentionOutput,
  ],
] as const;

test("release audit labs have equivalent bilingual code and no unrelated downloads", () => {
  for (const [key, code, output] of reportingChecks) {
    const lesson = analyticsReport.lessons.find((entry) => entry.key === key);
    assert(lesson, key);
    for (const content of [lesson.content, lesson.contentVi]) {
      assert(content.includes(code), key);
      assert(content.includes(output), key);
      assert(!content.includes("/course-materials/"), key);
    }
    assert.equal(verifiedLessonOutcome("python", code)?.output, output);
  }
});

test(
  "Python verifies report counts, decision boundaries, release scenarios and clean-room handoff",
  { skip: !python },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
        timeout: 30_000,
      })
        .replace(/\r+\n/g, "\n")
        .trimEnd();
    for (const [, code, output] of reportingChecks)
      assert.equal(run(code), output);
    assert.match(
      run(
        reportActionSensitivityCode + "\nprint(action(11, 2), action(10, 3))",
      ),
      /monitor review-route$/,
    );
    assert.match(
      run(reportRollupParityCode.replace('"S": (10, 5, 3)', '"S": (7, 5, 3)')),
      /same count rollups: False/,
    );
    assert.throws(
      () => run(reportRollupParityCode + "\naggregate(detail + detail[:1])"),
      /invalid detail grain/,
    );
    assert.match(
      run(
        reportDecisionTableCode.replace(
          '("LAKE", 8, 0, 0)',
          '("LAKE", 8, 0, 2), ("EMPTY", 0, 0, 0)',
        ),
      ),
      /EMPTY \| 0\/0 \| NA \| 0\/0 \| NA \| 0[\s\S]*LAKE \| 2\/8 \| 1\/4 \| 0\/2 \| 0 \| 6/,
    );
    assert.equal(
      run(
        reportDecisionRulesCode.replace(
          '("PIER", 20, 14, 10)',
          '("PIER", 20, 15, 10)',
        ),
      ),
      reportDecisionRulesOutput.replace(
        "PIER:check-evidence",
        "PIER:review-delivery",
      ),
    );
    assert.match(
      run(
        reportCleanRoomCode.replace(
          'json.dumps(["ON"])',
          'json.dumps(["UNKNOWN", "LATE", "ON", "ON"])',
        ),
      ),
      /relative run agrees: True$/,
    );
    assert.throws(
      () =>
        run(
          reportCleanRoomCode.replace(
            '    decoy = run("shift.json", desk)',
            '    (desk / "shift.json").unlink()\n    decoy = run("shift.json", desk)',
          ),
        ),
      /CalledProcessError/,
    );
    assert.throws(
      () =>
        run(
          reportFormatParityCode + '\nread_counts(NEW + "0.3333,1,3,N,9\\n")',
        ),
      /invalid row: N/,
    );
    assert.equal(
      run(
        reportIndependentCheckCode +
          '\ndifferences(reference, [*candidate[:2], candidate[3], ("099", "S", "UNKNOWN")])',
      )
        .split("\n")
        .slice(-4)
        .join("\n"),
      "004: N/ON -> N/LATE\n015: S/UNKNOWN -> ABSENT\n099: ABSENT -> S/UNKNOWN\n4: N/LATE -> N/ON",
    );
    assert.throws(
      () =>
        run(
          reportNegativeControlsCode.replace(
            "if measured < minimum_measured:",
            "if False:",
          ),
        ),
      /missing-evidence: expected coverage, got publish/,
    );
    assert.equal(
      run(reportChangeAuditCode + '\ncheck("not-applied", prior)')
        .split("\n")
        .slice(-2)
        .join("\n"),
      "not-applied:fleet_delta=(0, 0, 0);status=hold\nN:observed=(0, 0, 0);expected=(0, 1, 1)",
    );
    assert.throws(
      () =>
        run(reportChangeAuditCode + '\ncheck("missing", {"N": (10, 8, 6)})'),
      /hub scope differs/,
    );
    const newer = run(
      reportPublishCasCode.replaceAll("revision=41", "revision=43"),
    );
    assert.equal(
      newer.split("\n").slice(2).join("\n"),
      "B:stale-head\nB-refreshed:published\nA-retry:stale-head\nend:g10:earlier:r43",
    );
    assert.equal(
      run(
        reportRetentionCode +
          '\nshow(120)\nleases.append(("v1", 125))\nshow(120)',
      )
        .split("\n")
        .slice(-2)
        .join("\n"),
      "minute 120: v1=eligible, v2=eligible, v3=rollback\nminute 120: v1=reader, v2=eligible, v3=rollback",
    );
  },
);

test(
  "the reporting exercises grade state transitions, ID checks and dispatch decisions in the editor runtime",
  { skip: !pyodideDir },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodideDir!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodideDir });
    const solution = `${reportHeadCoding.initialCode}
generation, version, revision = data["head"]
requests = data["requests"]
if not requests:
    print(f"no-requests:g{generation}:{version}:r{revision}")
for expected, candidate, incoming in requests:
    if (candidate, incoming) == (version, revision):
        result = "already-current"
    elif expected != generation:
        result = "stale-head"
    elif incoming <= revision:
        result = "old-evidence"
    else:
        version, revision = candidate, incoming
        generation += 1
        result = "published"
    print(f"{result}:g{generation}:{version}:r{revision}")`;
    async function execute(code: string, input: string) {
      const lines = input.split(/\r?\n/);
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
    async function grade(
      code: string,
      fixtures = reportHeadCoding.completionTests,
    ) {
      const cases = parseCodingTests(fixtures);
      assert.equal(cases.length, 5);
      const results: string[] = [];
      for (const { input } of cases) results.push(await execute(code, input));
      return passesCodingTests(cases, results);
    }
    assert(await grade(solution));
    for (const wrong of [
      solution.replace(
        "(candidate, incoming) == (version, revision)",
        "candidate == version",
      ),
      solution.replace("expected != generation", "False"),
      solution.replace("incoming <= revision", "incoming < revision"),
      solution.replace("incoming <= revision", "False"),
    ])
      assert(!(await grade(wrong)));
    const reconcile = `${reportEvidenceCoding.initialCode}
def main():
    sides = []
    for source in ("reference", "report"):
        rows = data[source]
        mapped = dict(rows)
        if len(mapped) != len(rows):
            print("INVALID:" + source)
            return
        sides.append(mapped)
    old, new = sides
    changed = False
    for key in sorted(old.keys() | new.keys()):
        left, right = old.get(key, "ABSENT"), new.get(key, "ABSENT")
        if left != right:
            print(f"{key}:{left}->{right}")
            changed = True
    if not changed:
        print("MATCH")

main()`;
    assert(await grade(reconcile, reportEvidenceCoding.completionTests));
    assert.equal(
      await execute(reconcile, '{"reference":[],"report":[]}'),
      "MATCH",
    );
    for (const wrong of [
      reconcile.replace(
        "mapped = dict(rows)",
        'mapped = {key.lstrip("0"): value for key, value in rows}',
      ),
      reconcile.replace("old.keys() | new.keys()", "old.keys() & new.keys()"),
      reconcile.replace(
        'old.get(key, "ABSENT"), new.get(key, "ABSENT")',
        'old.get(key, "UNKNOWN"), new.get(key, "UNKNOWN")',
      ),
      reconcile.replace("if len(mapped) != len(rows):", "if False:"),
    ])
      assert(!(await grade(wrong, reportEvidenceCoding.completionTests)));
    const triage = `${reportShiftCoding.initialCode}
coverage_n, coverage_d = data["coverage"]
timely_n, timely_d = data["on_time"]
if not data["hubs"]:
    print("NO HUBS")
for hub, total, timely, late in sorted(data["hubs"]):
    measured = timely + late
    if total == 0:
        decision = "no-dispatches"
    elif coverage_d * measured < coverage_n * total:
        decision = "check-evidence"
    elif measured < data["minimum_measured"]:
        decision = "insufficient-support"
    elif timely_d * timely < timely_n * measured:
        decision = "review-delivery"
    else:
        decision = "monitor"
    print(f"{hub}:{measured}/{total},{timely}/{measured},{decision}")`;
    assert(await grade(triage, reportShiftCoding.completionTests));
    for (const wrong of [
      triage.replace(
        "coverage_d * measured < coverage_n * total",
        "coverage_d * measured <= coverage_n * total",
      ),
      triage.replace(
        "timely_d * timely < timely_n * measured",
        "timely_d * timely < timely_n * total",
      ),
      triage.replace('measured < data["minimum_measured"]', "False"),
      triage.replace(
        'coverage_n, coverage_d = data["coverage"]',
        "coverage_n, coverage_d = 3, 4",
      ),
    ])
      assert(!(await grade(wrong, reportShiftCoding.completionTests)));
    const rollup =
      reportRollupCoding.initialCode +
      "\n" +
      [
        'expected = {"ALL": [0, 0, 0]}',
        'for hub, _, *values in data["detail"]:',
        '    for group in (hub, "ALL"):',
        "        counts = expected.setdefault(group, [0, 0, 0])",
        "        for i, value in enumerate(values):",
        "            counts[i] += value",
        'claimed = {hub: row for hub, *row in data["claimed"]}',
        "def fmt(row):",
        '    return "ABSENT" if row is None else ",".join(map(str, row))',
        "changed = False",
        "for hub in sorted(expected.keys() | claimed.keys()):",
        "    left, right = expected.get(hub), claimed.get(hub)",
        "    if left != right:",
        '        print(f"{hub}:expected={fmt(left)};claimed={fmt(right)}")',
        "        changed = True",
        "if not changed:",
        '    print("MATCH")',
      ].join("\n");
    assert(await grade(rollup, reportRollupCoding.completionTests));
    for (const wrong of [
      rollup.replace(
        "expected.keys() | claimed.keys()",
        "expected.keys() & claimed.keys()",
      ),
      rollup.replace(
        "expected.get(hub), claimed.get(hub)",
        "expected.get(hub, [0, 0, 0]), claimed.get(hub, [0, 0, 0])",
      ),
      rollup.replace("counts[i] += value", "counts[i] = value"),
    ])
      assert(!(await grade(wrong, reportRollupCoding.completionTests)));
  },
);

test(
  "the reconciliation exercise requires code that distinguishes absent, invalid and conflicting scans",
  { skip: !python },
  () => {
    const cases = parseCodingTests(reconcileCoding.completionTests);
    assert.equal(cases.length, 5);
    const run = (code: string, input: string) =>
      execFileSync(python!, ["-c", code], {
        input,
        encoding: "utf8",
      })
        .replace(/\r+\n/g, "\n")
        .trimEnd();
    assert.equal(
      run(reconciliationSolution, ""),
      "NORTH:1,1,1,0,0,0,0\nSCAN_ONLY:099",
    );
    assert(
      passesCodingTests(
        cases,
        cases.map(({ input }) => run(reconciliationSolution, input)),
      ),
    );
    for (const wrong of [
      reconciliationSolution.replace("hours <= promise", "hours < promise"),
      reconciliationSolution.replace("scan_hub != hub", "False"),
      reconciliationSolution.replace(
        "sorted(scans.keys() - manifest.keys())",
        "sorted(scans.keys())",
      ),
    ])
      assert(
        !passesCodingTests(
          cases,
          cases.map(({ input }) => run(wrong, input)),
        ),
      );
  },
);

test("report and capstone link only to the inputs for their own case in both languages", () => {
  for (const [lesson, names] of [
    [readingReport, demo],
    [readingReportFlagOverlap, ["project-rehearsal-flags.csv"]],
    [analyticsCapstone, project],
  ] as const) {
    for (const body of [lesson.content, lesson.contentVi]) {
      const links = Array.from(
        body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
        ([, url]) => url!,
      );
      assert(links.every(isLessonPracticeFile));
      const assets = links.map((url) => url.split("/").at(-1)!).sort();
      assert.deepEqual(assets, [...names].sort());
      for (const name of assets)
        assert(readFileSync(new URL(name, files)).length > 0, name);
    }
  }
  assert.equal(
    verifiedLessonOutcome("python", reportCode)?.output,
    reportOutput,
  );
  assert.equal(projectSlotsFor(analyticsCapstone.id).length, 2);
});

test(
  "only the overlap rehearsal uses its CSV and independently verifies route and delivery states",
  { skip: !python },
  () => {
    const name = "project-rehearsal-flags.csv";
    const cwd = mkdtempSync(join(tmpdir(), "analytics-flags-"));
    try {
      const fixture = readFileSync(new URL(name, files), "utf8");
      const path = join(cwd, name);
      writeFileSync(path, fixture);
      const run = () =>
        execFileSync(python!, ["-c", reportFlagOverlapCode], {
          cwd,
          encoding: "utf8",
          stdio: ["ignore", "pipe", "pipe"],
        })
          .replace(/\r+\n/g, "\n")
          .trimEnd();
      assert.equal(run(), reportFlagOverlapOutput);
      assert.equal(
        verifiedLessonOutcome("python", reportFlagOverlapCode)?.output,
        reportFlagOverlapOutput,
      );
      for (const lesson of analyticsReport.lessons) {
        for (const body of [lesson.content, lesson.contentVi]) {
          assert.equal(
            body.includes(name),
            lesson.key === readingReportFlagOverlap.key,
          );
        }
      }
      writeFileSync(
        path,
        fixture.replace("M03,conflict,no_route", "M03,conflict,matched"),
      );
      assert.match(
        run(),
        /route issue: 3\nboth: 1 \[\('blank_distance', 1\)\]\neither: 5/,
      );
      writeFileSync(path, fixture + "M03,pending,matched\n");
      assert.throws(run, /invalid or duplicate shipment/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "verified report reconciles states, preserves bytes on a rerun and responds to a conflict",
  { skip: !spark },
  () => {
    const root = mkdtempSync(join(tmpdir(), "analytics-report-"));
    function directory(name: string, inputs = demo) {
      const cwd = join(root, name);
      mkdirSync(cwd);
      for (const file of inputs)
        copyFileSync(new URL(file, files), join(cwd, file));
      return cwd;
    }
    function run(cwd: string, code = reportCode) {
      return execFileSync(python!, ["-c", code], {
        cwd,
        env: {
          ...process.env,
          PYTHONUTF8: "1",
          SPARK_LOCAL_IP: "127.0.0.1",
          PYSPARK_PYTHON: python,
        },
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 90_000,
      })
        .replace(/\r+\n/g, "\n")
        .split("\n")
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    }
    const output = (cwd: string, filename: string) =>
      readFileSync(join(cwd, "report-output", filename));
    try {
      const first = directory("first");
      const second = directory("second");
      assert.equal(run(first), reportOutput);
      assert.equal(run(second), reportOutput);
      for (const name of ["by-hub.csv", "run.json"]) {
        assert(output(first, name).equals(output(second, name)), name);
      }
      const log = JSON.parse(output(first, "run.json").toString("utf8"));
      for (const name of demo) {
        const expected = createHash("sha256")
          .update(readFileSync(join(first, name)))
          .digest("hex");
        assert.equal(log.inputs[name], expected);
      }
      assert.deepEqual(log.scan_only, { invalid: 2 });
      assert.equal(log.spark, "3.5.10");

      const conflict = directory("conflict");
      const scans = join(conflict, demo[1]!);
      const content = readFileSync(scans, "utf8");
      writeFileSync(
        scans,
        content.replace(/"shipment_id":"003"[^\n]*/, (line) =>
          line.replace('"SOUTH"', '"NORTH"'),
        ),
      );
      assert.equal(
        run(conflict),
        reportOutput.replace("SOUTH,4,3,2,1,0,0,0,2", "SOUTH,4,2,1,1,0,0,1,2"),
      );
      assert.notDeepEqual(
        JSON.parse(output(conflict, "run.json").toString("utf8")).inputs,
        log.inputs,
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  },
);

test("independent capstone data checks distinct missingness states and the requested correction", () => {
  const routes = readFileSync(new URL(project[2]!, files), "utf8")
    .trimEnd()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(",") as [string, string, string]);
  const manifest = readFileSync(new URL(project[0]!, files), "utf8")
    .trimEnd()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(",") as [string, string, string, string]);
  type Scan = {
    shipment_id: string;
    hub: string;
    scan: { status: string; hours?: number };
  };
  const scans: Scan[] = readFileSync(new URL(project[1]!, files), "utf8")
    .trimEnd()
    .split(/\r?\n/)
    .map((line) => JSON.parse(line));
  assert.equal(new Set(manifest.map(([id]) => id)).size, 12);
  assert.deepEqual(
    scans
      .filter(({ shipment_id }) => !manifest.some(([id]) => id === shipment_id))
      .map(({ shipment_id }) => shipment_id),
    ["0999"],
  );
  function summarize(events: Scan[]) {
    return Object.fromEntries(
      ["COAST", "DELTA"].map((hub) => {
        const counts = {
          total: 0,
          measured: 0,
          onTime: 0,
          pending: 0,
          absent: 0,
          invalid: 0,
          conflict: 0,
          noRoute: 0,
          blankDistance: 0,
        };
        for (const [id, origin, service, promised] of manifest) {
          if (hub !== origin) continue;
          counts.total++;
          const route = routes.find(([h, s]) => h === hub && s === service);
          if (!route) counts.noRoute++;
          else if (!route[2]) counts.blankDistance++;
          const event = events.find(({ shipment_id }) => shipment_id === id);
          const status = event?.scan.status;
          const hours = event?.scan.hours;
          if (!event) counts.absent++;
          else if (
            (status !== "delivered" && status !== "in_transit") ||
            (hours ?? 0) < 0 ||
            (status === "delivered" && hours == null)
          )
            counts.invalid++;
          else if (event.hub !== hub) counts.conflict++;
          else if (status === "in_transit") counts.pending++;
          else {
            counts.measured++;
            if (hours! <= Number(promised)) counts.onTime++;
          }
        }
        return [hub, counts];
      }),
    );
  }
  const base = summarize(scans);
  assert.deepEqual(base, {
    COAST: {
      total: 6,
      measured: 2,
      onTime: 1,
      pending: 1,
      absent: 1,
      invalid: 1,
      conflict: 1,
      noRoute: 3,
      blankDistance: 0,
    },
    DELTA: {
      total: 6,
      measured: 5,
      onTime: 3,
      pending: 1,
      absent: 0,
      invalid: 0,
      conflict: 0,
      noRoute: 0,
      blankDistance: 3,
    },
  });
  const fixed = summarize(
    scans.map((event) =>
      event.shipment_id === "0907" ? { ...event, hub: "COAST" } : event,
    ),
  );
  assert.deepEqual(fixed, {
    ...base,
    COAST: { ...base.COAST, measured: 3, onTime: 2, conflict: 0 },
  });
});
