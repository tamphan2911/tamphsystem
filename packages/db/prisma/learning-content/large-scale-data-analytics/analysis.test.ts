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
import { pathToFileURL } from "node:url";
import { test } from "node:test";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { alertGatesCoding } from "./alert-gates-coding";
import { alertHoldoutCode, alertHoldoutOutput } from "./alert-holdout";
import { alertScoringCoding } from "./alert-scoring-coding";
import { alertWorkloadCode, alertWorkloadOutput } from "./alert-workload";
import {
  alertWorkloadCoding,
  workloadPlaceholder,
} from "./alert-workload-coding";
import { allocationCoding } from "./allocation-coding";
import { allocationCode, allocationOutput } from "./allocation-revisions";
import { analyticsAnalysis } from "./analysis";
import { businessDayCode, businessDayOutput } from "./business-day";
import { chargeCoding } from "./charge-coding";
import { chargeCode, chargeOutput } from "./charge-shares";
import { clockCoding } from "./clock-coding";
import { clockCoverageCode, clockCoverageOutput } from "./clock-coverage";
import { clockCode, clockOutput } from "./clock-windows";
import { correlationCoding } from "./correlation-coding";
import { snapshotCode, snapshotOutput } from "./dock-snapshots";
import { dockCode, dockOutput } from "./dock-validation";
import { extractMembershipCoding } from "./extract-membership-coding";
import { fleetBoundsCoding } from "./fleet-bounds-coding";
import { followupPriorityCoding } from "./followup-priority-coding";
import { followupCoding } from "./followup-coding";
import { followupCode, followupOutput } from "./followup-sample";
import { handoffCoding } from "./handoff-coding";
import { cohortAuditCode, cohortAuditOutput } from "./independent-alert-cohort";
import {
  triangulationCode,
  triangulationOutput,
} from "./incident-triangulation";
import { intervalCoding } from "./interval-coding";
import { intervalCode, intervalOutput } from "./interval-coverage";
import { joinCode, joinOutput } from "./joins";
import {
  monitoringIntervalsCode,
  monitoringIntervalsOutput,
} from "./monitoring-intervals";
import { nestedItemsCode, nestedItemsOutput } from "./nested-items";
import { observationCode, observationOutput } from "./observation-window";
import { pairedCaptureCode, pairedCaptureOutput } from "./paired-capture";
import { pairedInfluenceCode, pairedInfluenceOutput } from "./paired-influence";
import { pairedCode, pairedOutput } from "./paired-exploration";
import { routeCoding } from "./route-coding";
import { rowContractCode, rowContractOutput } from "./row-contract";
import { scanPanelCode, scanPanelOutput } from "./scan-coverage-panel";
import { scanPanelCoding, scanPanelPlaceholder } from "./scan-panel-coding";
import { rollupCode, rollupOutput } from "./service-rollup";
import { snapshotCoding } from "./snapshot-coding";
import { sqlCoding, sqlStarter } from "./sql-coding";
import { grainParityCode, grainParityOutput } from "./sql-grain-parity";
import { sqlParityCoding, sqlParityPlaceholder } from "./sql-parity-coding";
import { rateMixCode, rateMixOutput } from "./sql-rate-mix";
import { readinessStarter, sqlReadiness } from "./sql-readiness";
import { sqlReportCode, sqlReportOutput } from "./sql-report";
import { stratifiedPairsCode, stratifiedPairsOutput } from "./stratified-pairs";
import { tagBridgeCode, tagBridgeOutput } from "./tag-bridge";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodideDir = process.env.COURSE_ANALYTICS_PYODIDE;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const files = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);

const routeSolution = `${routeCoding.initialCode}
from collections import defaultdict

routes = {}
for hub, service, km in data["routes"]:
    if (hub, service) in routes:
        print("DUPLICATE ROUTE")
        break
    routes[hub, service] = km
else:
    counts = defaultdict(lambda: [0,0,0,0,0])
    for sid, hub, service, promise, actual in data["shipments"]:
        key = (hub, service)
        counter = counts[hub]
        counter[0] += 1
        counter[1] += key in routes
        counter[2] += routes.get(key) is not None
        counter[3] += actual is not None
        counter[4] += actual is not None and actual <= promise
    for hub, values in sorted(counts.items()):
        print(hub + ":" + ",".join(map(str, values)))
    if not counts:
        print("NO SHIPMENTS")`;

const query = `SELECT hub, service, COUNT(*), COUNT(elapsed_hours),
           SUM(CASE WHEN elapsed_hours <= promised_hours THEN 1 ELSE 0 END)
    FROM shipments
    GROUP BY hub, service
    ORDER BY hub, service`;
const sqlSolution = sqlStarter.replace(
  "SELECT hub, service, 0, 0, 0 FROM shipments WHERE 1 = 0",
  query,
);

const paritySolution = sqlParityCoding.initialCode.replace(
  sqlParityPlaceholder,
  `
    WITH tagged AS (
        SELECT 0 AS side, hub, service, on_time FROM reference
        UNION ALL
        SELECT 1 AS side, hub, service, on_time FROM candidate
    ), grains AS (
        SELECT 0 AS level, side, hub, service, on_time FROM tagged
        UNION ALL
        SELECT 1 AS level, side, hub, NULL AS service, on_time FROM tagged
    ), counts AS (
        SELECT level, hub, service,
               COUNT(CASE WHEN side = 0 THEN 1 END) AS rt,
               COUNT(CASE WHEN side = 0 THEN on_time END) AS rm,
               COUNT(CASE WHEN side = 0 AND on_time = 1 THEN 1 END) AS ro,
               COUNT(CASE WHEN side = 1 THEN 1 END) AS ct,
               COUNT(CASE WHEN side = 1 THEN on_time END) AS cm,
               COUNT(CASE WHEN side = 1 AND on_time = 1 THEN 1 END) AS co
        FROM grains GROUP BY level, hub, service
    )
    SELECT level, hub, service, rt, rm, ro, ct, cm, co
    FROM counts WHERE rt <> ct OR rm <> cm OR ro <> co
    ORDER BY level, hub, service`,
);

const panelSolution = scanPanelCoding.initialCode.replace(
  scanPanelPlaceholder,
  `
    WITH flags AS (
        SELECT shipment_id,
               MAX(CASE WHEN stage = 'start' THEN 1 ELSE 0 END) AS s,
               MAX(CASE WHEN stage = 'end' THEN 1 ELSE 0 END) AS e
        FROM events GROUP BY shipment_id
    ), cohort AS (
        SELECT m.hub, m.shift, COALESCE(f.s, 0) AS s, COALESCE(f.e, 0) AS e
        FROM manifest m LEFT JOIN flags f ON f.shipment_id = m.shipment_id
    )
    SELECT hub, shift, COUNT(*),
           COUNT(CASE WHEN s = 1 AND e = 1 THEN 1 END),
           COUNT(CASE WHEN s = 1 AND e = 0 THEN 1 END),
           COUNT(CASE WHEN s = 0 AND e = 1 THEN 1 END),
           COUNT(CASE WHEN s = 0 AND e = 0 THEN 1 END)
    FROM cohort GROUP BY hub, shift ORDER BY hub, shift`,
);

const snapshotSolution = `${snapshotCoding.initialCode}
def index(rows):
    result = {}
    for key, capacity, occupied in rows:
        if key is None or key in result:
            raise ValueError("invalid IDs")
        result[key] = (capacity, occupied)
    return result

try:
    old, new = index(data["before"]), index(data["after"])
except ValueError:
    print("INVALID IDS")
else:
    keys = old.keys() | new.keys()
    if not keys:
        print("NO SLOTS")
    for key in sorted(keys):
        if key not in old:
            status = "added"
        elif key not in new:
            status = "removed"
        elif old[key] == new[key]:
            status = "unchanged"
        else:
            status = "changed"
        print(f"{key}:{status}")`;

const clockSolution = `${clockCoding.initialCode}
if not data["queries"]:
    print("NO QUERIES")
for zone, minute in data["queries"]:
    records = [waiting for z, t, waiting in data["observations"]
               if z == zone and minute - data["width"] <= t < minute]
    measured = [waiting for waiting in records if waiting is not None]
    total = sum(measured) if measured else "NA"
    print(f"{zone},{minute}:{len(records)},{len(measured)},{total}")`;

const allocationSolution = `${allocationCoding.initialCode}
def latest_active(data):
    visible = {}
    for key, revision, received, operation, bays in data["records"]:
        if received > data["cutoff"]:
            continue
        version = (key, revision)
        payload = (operation, bays)
        if version in visible and visible[version] != payload:
            return ["CONFLICT"]
        visible[version] = payload
    latest = {}
    for (key, revision), payload in visible.items():
        if key not in latest or revision > latest[key][0]:
            latest[key] = (revision, *payload)
    return [f"{key}:{r},{bays if bays is not None else 'NA'}"
            for key, (r, op, bays) in sorted(latest.items()) if op == "set"] or ["NO ACTIVE BOOKINGS"]

print("\\n".join(latest_active(data)))`;

const chargeSolution = `${chargeCoding.initialCode}
if not loads:
    print("NO LOADS")
for load in sorted(loads, key=lambda row: row["id"]):
    key, charge, weights = load["id"], load["charge"], load["weights"]
    total = sum(weight for _, weight in weights)
    if total == 0:
        print(f"{key}:unallocated,{charge}")
        continue
    shares = {category: divmod(charge * weight, total) for category, weight in weights}
    left = charge - sum(whole for whole, _ in shares.values())
    order = sorted(shares, key=lambda k: (-shares[k][1], k))
    extra = set(order[:left])
    for category in sorted(shares):
        print(f"{key},{category}:{shares[category][0] + (category in extra)}")`;

const intervalSolution = `${intervalCoding.initialCode}
from collections import defaultdict
groups = defaultdict(list)
for hub, start, end in reports:
    groups[hub].append((start, end))
if not groups:
    print("NO INTERRUPTIONS")
for hub, intervals in sorted(groups.items()):
    spans = []
    for start, end in sorted(intervals):
        if spans and start <= spans[-1][1]:
            spans[-1] = (spans[-1][0], max(spans[-1][1], end))
        else:
            spans.append((start, end))
    for start, end in spans:
        print(f"{hub}:{start}-{end}")
    print(f"{hub}:total={sum(end - start for start, end in spans)}")`;

const followupSolution = `${followupCoding.initialCode}
if not rows:
    print("NO FRAME")
else:
    resolved = lower = upper = Fraction(0)
    total = sum(size for _, size, _, _, _ in rows)
    for _, size, sampled, on_time, unknown in rows:
        weight = Fraction(size, sampled)
        resolved += weight * (sampled - unknown)
        lower += weight * on_time
        upper += weight * (on_time + unknown)
    print(f"resolved:{resolved / total}")
    print(f"estimate:{lower / total}..{upper / total}")`;

const correlationSolution = `${correlationCoding.initialCode}
from collections import defaultdict

def report(label, rows):
    pairs = [(x, y) for x, y in rows if x is not None and y is not None]
    value = "NA"
    if len(pairs) >= 3:
        x, y = zip(*pairs)
        if len(set(x)) > 1 and len(set(y)) > 1:
            value = f"{correlation(x, y):.3f}"
            if value == "-0.000":
                value = "0.000"
    print(f"{label}:{len(pairs)}/{len(rows)},r={value}")

groups = defaultdict(list)
for label, x, y in shipments:
    groups[label].append((x, y))
if not groups:
    print("NO SHIPMENTS")
else:
    for label, rows in sorted(groups.items()):
        report(label, rows)
    report("ALL", [(x, y) for _, x, y in shipments])`;

const alertSolution = `${alertScoringCoding.initialCode}
keys = ["TP", "FP", "FN", "TN", "low_support", "pending", "pending_alert"]
counts = dict.fromkeys(keys, 0)
for total, incomplete, actual in data["weeks"]:
    if total < data["minimum"]:
        counts["low_support"] += 1
        continue
    alert = incomplete * 10000 >= data["threshold_bps"] * total
    if actual is None:
        counts["pending"] += 1
        counts["pending_alert"] += alert
    else:
        group = {(True, 1): "TP", (True, 0): "FP", (False, 1): "FN", (False, 0): "TN"}
        counts[group[alert, actual]] += 1
print(",".join(f"{key}={counts[key]}" for key in keys))`;

const gateSolution = `${alertGatesCoding.initialCode}
from collections import Counter

weekly = Counter()
eligible = tp = known_alerts = known_incidents = 0
for week, total, incomplete, actual in rows:
    if total < 20:
        continue
    eligible += 1
    alert = incomplete * 5 >= total
    weekly[week] += alert
    if actual is not None:
        known_alerts += alert
        known_incidents += actual == 1
        tp += alert and actual == 1

def gate(name, n, d, floor_n, floor_d):
    print(f"{name}:{n}/{d}" if d else f"{name}:NA")
    return d > 0 and n * floor_d >= d * floor_n

coverage = gate("coverage", eligible, len(rows), 4, 5)
recall = gate("recall", tp, known_incidents, 2, 3)
precision = gate("precision", tp, known_alerts, 2, 3)
peak = max(weekly.values(), default=0)
print(f"peak_alerts:{peak}")
print("decision:eligible_for_review" if all((coverage, recall, precision, peak <= 2)) else "decision:hold")`;

const extractSolution = `${extractMembershipCoding.initialCode}
from collections import defaultdict

def indexes(rows):
    values = {}
    for id, hub in rows:
        if id in values:
            raise ValueError("duplicate ID")
        values[id] = hub
    return values

try:
    old, revised = indexes(data["before"]), indexes(data["after"])
except ValueError:
    print("INVALID EXTRACT")
else:
    summary = defaultdict(lambda: [0] * 6)
    for hub in old.values():
        summary[hub][0] += 1
    for hub in revised.values():
        summary[hub][1] += 1
    for id in old.keys() - revised.keys():
        summary[old[id]][3] += 1
    for id in revised.keys() - old.keys():
        summary[revised[id]][2] += 1
    for id in old.keys() & revised.keys():
        if old[id] != revised[id]:
            summary[old[id]][5] += 1
            summary[revised[id]][4] += 1
    if not summary:
        print("NO SHIPMENTS")
    for hub, values in sorted(summary.items()):
        print(f"{hub}:" + ",".join(map(str, values)))`;

const boundsSolution = `${fleetBoundsCoding.initialCode}
target = Fraction(*data["target"])

def report(hub, total, on_time, late):
    if total == 0:
        print(f"{hub}:measured=NA,bounds=NA,decision=unknown")
        return
    known = on_time + late
    measured = Fraction(on_time, known) if known else "NA"
    low, high = Fraction(on_time, total), Fraction(total - late, total)
    decision = "meets" if low >= target else "below" if high < target else "unresolved"
    print(f"{hub}:measured={measured},bounds={low}..{high},decision={decision}")

hubs = data["hubs"]
for row in sorted(hubs):
    report(*row)
report("ALL", *(sum(row[i] for row in hubs) for i in (1, 2, 3)))`;

const prioritySolution = `${followupPriorityCoding.initialCode}
hubs = data["hubs"]
num, den = data["target"]
total = sum(row[1] for row in hubs)
known = sum(row[2] for row in hubs)
unknown = total - known - sum(row[3] for row in hubs)
needed = (num * total + den - 1) // den

def decide(on_time, remaining):
    if on_time >= needed:
        return "meets"
    return "below" if on_time + remaining < needed else "unresolved"

if total == 0:
    print("ALL:needed=NA,status=unknown")
else:
    print(f"ALL:needed={needed},status={decide(known, unknown)}")
    for hub, size, on, late in sorted(hubs):
        here = size - on - late
        outside = unknown - here
        required = max(0, needed - known - outside)
        minimum = required if required <= here else "NA"
        print(f"{hub}:min_on_time={minimum},all_late={decide(known, outside)},"
              f"all_on_time={decide(known + here, outside)}")`;

const workloadSolution = alertWorkloadCoding.initialCode.replace(
  workloadPlaceholder,
  `
    WITH audited AS (
        SELECT hub, incident, CASE WHEN total >= 20 THEN 1 ELSE 0 END AS eligible,
               CASE WHEN total >= 20 AND 5 * incomplete >= total THEN 1 ELSE 0 END AS alert
        FROM activity
    ), grains AS (
        SELECT 0 AS level, hub, incident, eligible, alert FROM audited
        UNION ALL
        SELECT 1 AS level, 'ALL', incident, eligible, alert FROM audited
    )
    SELECT level, hub, COUNT(*), SUM(eligible), SUM(alert),
           COUNT(CASE WHEN alert = 1 AND incident IS NULL THEN 1 END),
           COUNT(CASE WHEN alert = 1 AND incident IS NOT NULL THEN 1 END),
           COUNT(CASE WHEN eligible = 1 AND incident = 1 THEN 1 END),
           COUNT(CASE WHEN alert = 1 AND incident = 1 THEN 1 END)
    FROM grains GROUP BY level, hub ORDER BY level, hub`,
);

test("transformation and exploration lessons have verified outcomes and exact fixture links", () => {
  const downloads = new Map([
    [
      "evaluate-expansion-on-an-independent-alert-cohort",
      ["followup-cohort-audit.csv"],
    ],
    [
      "separate-review-workload-from-alert-accuracy",
      ["hub-alert-workload.csv"],
    ],
    [
      "choose-an-alert-threshold-before-checking-later-weeks",
      ["weekly-alert-audit.csv"],
    ],
    [
      "compare-pooled-and-service-specific-correlations",
      ["service-pair-audit.csv"],
    ],
    [
      "locate-missing-scan-stages-before-comparing-rates",
      ["scan-audit-events.csv", "scan-audit-manifest.csv"],
    ],
    ["audit-load-totals-after-expanding-items", ["nested-load-items.jsonl"]],
    ["protect-shipment-grain", ["routes.csv", "shipments.csv"]],
    ["sql-and-dataframe-parity", ["shipments.csv"]],
    ["explore-the-paired-sample", ["routes.csv", "shipments.csv"]],
    ["profile-transform-and-verify-export", ["shipments.csv"]],
    [
      "notebook-check-scan-coverage",
      ["dispatch-audit.py", "dispatch-exploration.ipynb", "dispatch-weeks.csv"],
    ],
    [
      "match-the-route-effective-at-dispatch",
      ["dated-dispatches.csv", "route-versions.csv"],
    ],
    ["use-only-outcomes-known-at-dispatch", ["release-history.csv"]],
    [
      "audit-coverage-against-changing-check-schedules",
      ["cold-room-observations.csv", "cold-room-schedule.csv"],
    ],
  ]);
  const embedded = new Set([
    "classify-dock-capacity-with-nulls",
    "audit-two-dock-snapshots-by-key",
    "compare-row-and-clock-windows",
    "resolve-allocation-revisions-at-a-cutoff",
    "gate-a-candidate-against-an-independent-row-contract",
    "allocate-a-charge-without-losing-rounding-units",
    "assign-business-days-from-utc-events",
    "merge-interruptions-without-double-counting-minutes",
    "separate-tag-membership-from-shipment-totals",
    "label-rollup-rows-without-hiding-missing-categories",
    "test-sql-parity-at-detail-and-subtotal-grains",
    "compare-observed-rates-at-a-common-service-mix",
    "compare-capture-methods-on-the-same-shipments",
    "compare-confirmations-at-fixed-shipment-ages",
    "draw-and-weight-a-stratified-followup-sample",
    "audit-influential-pairs-with-leave-one-out",
    "test-competing-scan-failure-explanations",
    "show-uncertainty-in-held-out-alert-rates",
  ]);
  for (const { key, lessons } of analyticsAnalysis) {
    assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
    assert.equal(
      lessons.filter((lesson) => lesson.type === "EXERCISE_CODING").length,
      key === "dataframe-transforms" ? 9 : 8,
    );
    for (const lesson of lessons) {
      const fences = (body: string) =>
        Array.from(
          body.matchAll(/\x60\x60\x60python\n([\s\S]*?)\n\x60\x60\x60/g),
          ([, code]) => code!,
        );
      assert.notEqual(lesson.content, lesson.contentVi);
      assert.deepEqual(fences(lesson.content), fences(lesson.contentVi));
      for (const body of [lesson.content, lesson.contentVi]) {
        const references = Array.from(
          body.matchAll(/\]\((\/course-materials\/practice\/[^)]+)\)/g),
          ([, url]) => url!,
        );
        assert(references.every(isLessonPracticeFile));
        assert.deepEqual(
          references.map((url) => url.split("/").at(-1)).sort(),
          downloads.get(lesson.key) ?? [],
        );
      }
      assert.equal(
        fences(lesson.content).length,
        embedded.has(lesson.key) ||
          (downloads.has(lesson.key) &&
            lesson.key !== "notebook-check-scan-coverage")
          ? 1
          : 0,
      );
      for (const code of fences(lesson.content))
        assert(verifiedLessonOutcome("python", code), lesson.key);
    }
  }
  for (const exercise of [
    routeCoding,
    sqlCoding,
    sqlParityCoding,
    scanPanelCoding,
    followupCoding,
    correlationCoding,
    alertScoringCoding,
    alertWorkloadCoding,
    alertGatesCoding,
    handoffCoding,
    snapshotCoding,
    clockCoding,
    allocationCoding,
    chargeCoding,
    intervalCoding,
  ]) {
    assert.equal(parseCodingTests(exercise.completionTests).length, 5);
  }
});

test(
  "the editor's Pyodide runtime accepts correct computations and rejects common mistakes",
  { skip: !pyodideDir },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodideDir!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodideDir });
    async function execute(code: string, input: string) {
      const lines = input.split(/\r?\n/);
      const output: string[] = [];
      runtime.setStdin({ stdin: () => lines.shift() });
      runtime.setStdout({ batched: (line: string) => output.push(line) });
      const globals = runtime.toPy({});
      try {
        const result = await runtime.runPythonAsync(code, { globals });
        assert.equal(result, undefined);
        return output.join("\n");
      } finally {
        globals.destroy();
      }
    }
    for (const [exercise, correct, wrong] of [
      [
        followupPriorityCoding,
        prioritySolution,
        prioritySolution.replace(
          "(num * total + den - 1) // den",
          "num * total // den",
        ),
      ],
      [
        followupPriorityCoding,
        prioritySolution,
        prioritySolution.replace("needed - known - outside", "needed - known"),
      ],
      [
        fleetBoundsCoding,
        boundsSolution,
        boundsSolution.replace("high < target", "high <= target"),
      ],
      [
        fleetBoundsCoding,
        boundsSolution,
        boundsSolution.replace(
          "Fraction(total - late, total)",
          "Fraction(on_time, total)",
        ),
      ],
      [
        extractMembershipCoding,
        extractSolution,
        extractSolution
          .replace("if id in values:", "if id.lstrip('0') in values:")
          .replace("values[id] = hub", "values[id.lstrip('0')] = hub"),
      ],
      [
        extractMembershipCoding,
        extractSolution,
        extractSolution.replace("if old[id] != revised[id]:", "if False:"),
      ],
      [
        alertGatesCoding,
        gateSolution,
        gateSolution.replace(
          "weekly[week] += alert",
          "weekly[week] += alert and actual is not None",
        ),
      ],
      [
        alertGatesCoding,
        gateSolution,
        gateSolution.replace(
          "n * floor_d >= d * floor_n",
          "n * floor_d > d * floor_n",
        ),
      ],
      [
        alertWorkloadCoding,
        workloadSolution,
        workloadSolution.replace(
          "alert = 1 AND incident IS NOT NULL",
          "alert = 1",
        ),
      ],
      [
        alertWorkloadCoding,
        workloadSolution,
        workloadSolution.replace(
          "eligible = 1 AND incident = 1",
          "incident = 1",
        ),
      ],
      [
        alertScoringCoding,
        alertSolution,
        alertSolution.replace(
          'incomplete * 10000 >= data["threshold_bps"] * total',
          'round(incomplete * 10000 / total) >= data["threshold_bps"]',
        ),
      ],
      [
        alertScoringCoding,
        alertSolution,
        alertSolution
          .replace("if actual is None:", "if False:")
          .replace("group[alert, actual]", "group[alert, actual or 0]"),
      ],
      [
        correlationCoding,
        correlationSolution,
        correlationSolution.replace(
          "if x is not None and y is not None]",
          "if x and y]",
        ),
      ],
      [
        correlationCoding,
        correlationSolution,
        correlationSolution.replace(
          "if x is not None and y is not None]",
          "if x is not None and y is not None]\n    pairs = sorted(set(pairs))",
        ),
      ],
      [
        correlationCoding,
        correlationSolution,
        correlationSolution.replace('value = "NA"', 'value = "0.000"'),
      ],
      [
        followupCoding,
        followupSolution,
        followupSolution.replace(
          "weight = Fraction(size, sampled)",
          "weight = Fraction(1)",
        ),
      ],
      [
        followupCoding,
        followupSolution,
        followupSolution.replace(
          "upper += weight * (on_time + unknown)",
          "upper += weight * on_time",
        ),
      ],
      [
        scanPanelCoding,
        panelSolution,
        panelSolution.replace("LEFT JOIN flags", "JOIN flags"),
      ],
      [
        scanPanelCoding,
        panelSolution,
        panelSolution.replace(
          "f.shipment_id = m.shipment_id",
          "CAST(f.shipment_id AS INTEGER) = CAST(m.shipment_id AS INTEGER)",
        ),
      ],
      [
        sqlParityCoding,
        paritySolution,
        paritySolution.replace(
          "SELECT 0 AS side, hub, service, on_time FROM reference\n        UNION ALL",
          "SELECT 0 AS side, hub, service, on_time FROM reference\n        UNION",
        ),
      ],
      [
        sqlParityCoding,
        paritySolution,
        paritySolution.replace(
          "WHERE rt <> ct OR rm <> cm OR ro <> co",
          "WHERE level = 1 AND (rt <> ct OR rm <> cm OR ro <> co)",
        ),
      ],
      [
        intervalCoding,
        intervalSolution,
        intervalSolution.replace(
          "start <= spans[-1][1]",
          "start < spans[-1][1]",
        ),
      ],
      [
        intervalCoding,
        intervalSolution,
        intervalSolution.replace("max(spans[-1][1], end)", "end"),
      ],
      [
        chargeCoding,
        chargeSolution,
        chargeSolution.replace(
          "(-shares[k][1], k)",
          "(-shares[k][1], -list(shares).index(k))",
        ),
      ],
      [
        chargeCoding,
        chargeSolution,
        chargeSolution.replace(
          "divmod(charge * weight, total)",
          "(int(charge * weight / total), (charge * weight / total) % 1)",
        ),
      ],
      [
        allocationCoding,
        allocationSolution,
        allocationSolution.replace(
          'if received > data["cutoff"]:',
          'if received > data["cutoff"] or operation == "cancel":',
        ),
      ],
      [
        allocationCoding,
        allocationSolution,
        allocationSolution.replace(
          "if key not in latest or revision > latest[key][0]:",
          "if True:",
        ),
      ],
      [
        sqlCoding,
        sqlSolution,
        sqlSolution.replace("COUNT(elapsed_hours)", "COUNT(*)"),
      ],
      [
        routeCoding,
        routeSolution,
        routeSolution.replace(
          "counter[1] += key in routes",
          "counter[1] += routes.get(key) is not None",
        ),
      ],
      [
        snapshotCoding,
        snapshotSolution,
        snapshotSolution.replace(
          "old.keys() | new.keys()",
          "old.keys() & new.keys()",
        ),
      ],
      [
        clockCoding,
        clockSolution,
        clockSolution.replace("<= t < minute]", "<= t <= minute]"),
      ],
      [
        clockCoding,
        clockSolution,
        clockSolution.replace("if waiting is not None]", "if waiting]"),
      ],
      [
        snapshotCoding,
        snapshotSolution,
        snapshotSolution.replace(
          "(capacity, occupied)",
          "(capacity, occupied or 0)",
        ),
      ],
    ] as const) {
      const tests = parseCodingTests(exercise.completionTests);
      const correctOutputs = [];
      const wrongOutputs = [];
      for (const { input } of tests) {
        correctOutputs.push(await execute(correct, input));
        wrongOutputs.push(await execute(wrong, input));
      }
      assert.deepEqual(
        correctOutputs,
        tests.map(({ expectedOutput }) => expectedOutput),
        exercise.key,
      );
      assert(passesCodingTests(tests, correctOutputs), exercise.key);
      assert(!passesCodingTests(tests, wrongOutputs), exercise.key);
    }
    assert.equal(await execute(sqlStarter, ""), "NO SHIPMENTS");
    assert.equal(
      await execute(boundsSolution, ""),
      "N:measured=1,bounds=4/5..1,decision=meets\nS:measured=1/2,bounds=2/5..3/5,decision=below\nALL:measured=3/4,bounds=3/5..4/5,decision=unresolved",
    );
    assert.equal(
      await execute(extractSolution, ""),
      "N:2,2,1,0,0,1\nS:1,1,0,1,1,0",
    );
    assert.equal(
      await execute(gateSolution, ""),
      "coverage:4/5\nrecall:2/2\nprecision:2/3\npeak_alerts:3\ndecision:hold",
    );
    assert.equal(
      await execute(workloadSolution, ""),
      "N:coverage=2/2,alerts=2/2,pending=1,precision=1/1,recall=1/1\nS:coverage=0/1,alerts=0/1,pending=0,precision=NA,recall=NA\nALL:coverage=2/3,alerts=2/3,pending=1,precision=1/1,recall=1/1",
    );
    assert.equal(
      await execute(alertSolution, ""),
      "TP=1,FP=0,FN=1,TN=0,low_support=1,pending=1,pending_alert=1",
    );
    assert.equal(
      await execute(correlationSolution, ""),
      "local:3/4,r=1.000\nremote:0/1,r=NA\nALL:3/5,r=1.000",
    );
    assert.equal(
      await execute(followupSolution, ""),
      "resolved:2/3\nestimate:1/2..5/6",
    );
    assert.equal(
      await execute(panelSolution, ""),
      "N,day:2,1,1,0,0\nS,night:1,0,0,0,1",
    );
    assert.equal(
      await execute(paritySolution, ""),
      "0,N,local:1,1,1|1,1,0\n0,N,regional:1,1,0|1,1,1",
    );
    assert.equal(await execute(sqlSolution, ""), "EAST,express:3,2,1");
    assert.equal(await execute(routeSolution, ""), "EAST:1,1,0,1,1");
    assert.equal(await execute(allocationSolution, ""), "B:1,0");
    assert.equal(await execute(chargeSolution, ""), "L8,A:4\nL8,B:3\nL8,C:3");
    assert.equal(
      await execute(intervalSolution, ""),
      "N:0-10\nN:total=10\nS:5-7\nS:total=2",
    );
    assert.equal(
      await execute(clockSolution, ""),
      "A,20:2,1,0\nB,20:1,1,9\nA,21:2,1,5",
    );
    assert.equal(
      await execute(snapshotSolution, ""),
      "01:changed\n02:unchanged\n04:removed\n07:added",
    );
    assert.equal(await execute(readinessStarter, ""), "");
    const readiness = readinessStarter.replace(
      "SELECT hub, 0, 0 FROM manifest WHERE 1 = 0",
      "SELECT m.hub, COUNT(*), COUNT(s.elapsed_hours) FROM manifest m LEFT JOIN scans s ON m.id = s.id GROUP BY m.hub ORDER BY m.hub",
    );
    assert.equal(await execute(readiness, ""), "EAST:3,2\nWEST:1,0");
    assert.equal(
      await execute(readiness.replace("LEFT JOIN", "JOIN"), ""),
      "EAST:2,2",
    );
    assert.equal(
      await execute(
        readiness.replace("COUNT(s.elapsed_hours)", "COUNT(*)"),
        "",
      ),
      "EAST:3,3\nWEST:1,1",
    );
    assert.equal(
      await execute(
        readiness.replace("('004',8);", "('004',8), ('003',12);"),
        "",
      ),
      "EAST:3,2\nWEST:1,1",
    );
    assert.equal(sqlReadiness.type, "LESSON_EXPLORATION");
  },
);

test(
  "Python verifies the independent cohort and its decision gates",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(
      join(tmpdir(), "analytics-independent-alert-cohort-"),
    );
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        cwd,
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    try {
      const fixture = "followup-cohort-audit.csv";
      const file = join(cwd, fixture);
      copyFileSync(new URL(fixture, files), file);
      assert.equal(run(cohortAuditCode), cohortAuditOutput);
      const source = readFileSync(file, "utf8");
      assert(source.includes("4,N,40,12,"));
      const resolved = source.replace("4,N,40,12,", "4,N,40,12,1");
      writeFileSync(file, resolved);
      const updated = run(cohortAuditCode);
      assert.equal(
        updated,
        cohortAuditOutput
          .replace(
            "TP=3,FP=2,FN=1,TN=2;pending=2",
            "TP=4,FP=2,FN=1,TN=2;pending=1",
          )
          .replace("recall:3/4", "recall:4/5")
          .replace("precision:3/5,gate=hold", "precision:4/6,gate=pass"),
      );
      const moreCapacity = cohortAuditCode.replace(
        '"capacity": 2',
        '"capacity": 3',
      );
      assert.notEqual(moreCapacity, cohortAuditCode);
      assert.equal(
        run(moreCapacity),
        updated
          .replace(
            "week1:alerts=3,above_capacity=1",
            "week1:alerts=3,above_capacity=0",
          )
          .replace(
            "capacity:gate=hold\nexpansion:hold",
            "capacity:gate=pass\nexpansion:eligible_for_review",
          ),
      );
      writeFileSync(file, resolved.trimEnd() + "\n1,N,20,4,1\n");
      assert.throws(
        () => run(cohortAuditCode),
        /invalid or duplicate hub-week/,
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Python reproduces Wilson intervals and separates alert review workload from accuracy",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-alert-workload-"));
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        cwd,
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    try {
      assert.equal(run(monitoringIntervalsCode), monitoringIntervalsOutput);
      const narrower = monitoringIntervalsCode.replace(
        '("N", 4, 1, 0, 8)',
        '("N", 4, 1, 0, 80)',
      );
      assert.notEqual(narrower, monitoringIntervalsCode);
      assert.equal(
        run(narrower),
        monitoringIntervalsOutput.replace(
          "0/8,0.0%,95%=[0.0,32.4]",
          "0/80,0.0%,95%=[0.0,4.6]",
        ),
      );
      const fixture = "hub-alert-workload.csv";
      const file = join(cwd, fixture);
      copyFileSync(new URL(fixture, files), file);
      assert.equal(run(alertWorkloadCode), alertWorkloadOutput);
      const data = readFileSync(file, "utf8");
      assert(data.includes("N,3,80,20,"));
      writeFileSync(file, data.replace("N,3,80,20,", "N,3,80,20,0"));
      assert.equal(
        run(alertWorkloadCode),
        alertWorkloadOutput
          .replace(
            "pending_alerts=1,precision=1/2",
            "pending_alerts=0,precision=1/3",
          )
          .replace(
            "pending_alerts=1,precision=2/3",
            "pending_alerts=0,precision=2/4",
          ),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Python keeps the alert threshold frozen and distinguishes independent evidence states",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-holdout-"));
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        cwd,
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    try {
      const fixture = "weekly-alert-audit.csv";
      const file = join(cwd, fixture);
      copyFileSync(new URL(fixture, files), file);
      assert.equal(run(alertHoldoutCode), alertHoldoutOutput);
      const moreSupport = run(
        alertHoldoutCode.replace("minimum=20", "minimum=10"),
      );
      assert.match(
        moreSupport,
        /frozen:20%\nlater:TP=2,FP=1,FN=1,TN=1,low_support=0,pending=1,pending_alert=1$/,
      );
      const data = readFileSync(file, "utf8");
      assert(data.includes("8,100,19,1"));
      writeFileSync(file, data.replace("8,100,19,1", "8,100,19,0"));
      assert.equal(
        run(alertHoldoutCode),
        alertHoldoutOutput.replace(
          "later:TP=1,FP=1,FN=1,TN=1",
          "later:TP=1,FP=1,FN=0,TN=2",
        ),
      );
      assert.equal(run(triangulationCode), triangulationOutput);
      const backup = triangulationCode.replace(
        '("05", "night", 0, None, 1)',
        '("05", "night", 0, 0, 1)',
      );
      assert.notEqual(backup, triangulationCode);
      assert.equal(
        run(backup),
        triangulationOutput
          .replace("night,backup_unknown:1(05)\n", "")
          .replace(
            "night,no_record_in_either_feed:1(09)",
            "night,no_record_in_either_feed:2(05,09)",
          ),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Python checks the full and leave-one-out correlations when the influential point changes",
  { skip: !python },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    assert.equal(run(pairedInfluenceCode), pairedInfluenceOutput);
    const variation = pairedInfluenceCode.replace(
      '("005", 85, 8)',
      '("005", 85, 62.5)',
    );
    assert.notEqual(variation, pairedInfluenceCode);
    const result = run(variation);
    assert.equal(result.match(/r=\+1\.000/g)?.length, 6);
    assert.match(result, /delta=0\.000,sign_flip=0$/);
  },
);

test(
  "Spark shows the service reversal and retains sparse groups in the coverage denominator",
  { skip: !spark },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-stratified-pairs-"));
    const run = () =>
      execFileSync(python!, ["-c", stratifiedPairsCode], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    try {
      const fixture = "service-pair-audit.csv";
      const file = join(cwd, fixture);
      copyFileSync(new URL(fixture, files), file);
      assert.equal(run(), stratifiedPairsOutput);
      const data = readFileSync(file, "utf8");
      assert(data.includes("001,express,100,50"));
      writeFileSync(
        file,
        data.replace("001,express,100,50", "001,express,100,"),
      );
      assert.match(
        run(),
        /^express:pairs=2\/4,r=NA\n.*\n.*\nall:pairs=5\/9,r=-/,
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Python verifies fixed observation windows and the stratified follow-up case",
  { skip: !python },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    assert.equal(run(observationCode), observationOutput);
    const later = observationCode.replace("cutoff = 180", "cutoff = 190");
    assert.notEqual(later, observationCode);
    assert.equal(
      run(later),
      observationOutput
        .replace(
          "N,30:known=1/3,late_log=0,unconfirmed=2",
          "N,30:known=2/3,late_log=1,unconfirmed=1",
        )
        .replace(
          "N,60:known=2/3,late_log=1,unconfirmed=1",
          "N,60:known=3/3,late_log=2,unconfirmed=0",
        ),
    );
    assert.equal(run(followupCode), followupOutput);
    const resolved = followupCode.replace('"D07": "unknown"', '"D07": "late"');
    assert.notEqual(resolved, followupCode);
    assert.equal(
      run(resolved),
      followupOutput
        .replace("weight=4,on_time=1,unknown=1", "weight=4,on_time=1,unknown=0")
        .replace("weighted_resolved:8/12", "weighted_resolved:12/12")
        .replace("1/2..5/6", "1/2..1/2"),
    );
    assert.throws(
      () => run(followupCode.replace('"D07": "unknown"', '"D08": "unknown"')),
      /evidence does not match sampled IDs/,
    );
  },
);

test(
  "Python reproduces the scan coverage and paired-capture checks and their variants",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-missing-stages-"));
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        cwd,
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 30_000,
      })
        .trim()
        .replace(/\r\n/g, "\n");
    try {
      const manifest = "scan-audit-manifest.csv",
        events = "scan-audit-events.csv";
      for (const fixture of [manifest, events])
        copyFileSync(new URL(fixture, files), join(cwd, fixture));
      assert.equal(run(scanPanelCode), scanPanelOutput);
      const eventsPath = join(cwd, events);
      writeFileSync(
        eventsPath,
        readFileSync(eventsPath, "utf8").trimEnd() + "\n09,end\n",
      );
      assert.equal(
        run(scanPanelCode),
        scanPanelOutput.replace("S,night:2,0,0,0,2", "S,night:2,0,0,1,1"),
      );
      const manifestPath = join(cwd, manifest);
      writeFileSync(
        manifestPath,
        readFileSync(manifestPath, "utf8").trimEnd() + "\n01,N,night\n",
      );
      assert.throws(() => run(scanPanelCode), /UNIQUE constraint failed/);
      assert.equal(run(pairedCaptureCode), pairedCaptureOutput);
      const added = pairedCaptureCode.replace("(1, 1): 12", "(1, 1): 22");
      assert.notEqual(added, pairedCaptureCode);
      assert.equal(
        run(added),
        pairedCaptureOutput
          .replace("paired:28", "paired:38")
          .replace("old:14/28,new:21/28", "old:24/38,new:31/38")
          .replace("25.0 percentage", "18.4 percentage"),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Spark verifies both report grains and standardizes the service mix without imputing missing strata",
  { skip: !spark },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
        env: {
          ...process.env,
          PYTHONUTF8: "1",
          SPARK_LOCAL_IP: "127.0.0.1",
          PYSPARK_PYTHON: python,
        },
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        timeout: 100_000,
      })
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    assert.equal(run(grainParityCode), grainParityOutput);
    const bothOnTime = grainParityCode.replace(
      '("002", "N", "standard", 3, 4)',
      '("002", "N", "standard", 3, 3)',
    );
    assert.notEqual(bothOnTime, grainParityCode);
    assert.equal(
      run(bothOnTime),
      grainParityOutput
        .replace(
          "swapped,level=0:missing=2,extra=2",
          "swapped,level=0:missing=0,extra=0",
        )
        .replace("N,standard:1,1,0", "N,standard:1,1,1")
        .replace("N,all:4,3,2", "N,all:4,3,3"),
    );
    assert.equal(run(rateMixCode), rateMixOutput);
    const newMix = rateMixCode.replace('("local", 1)', '("local", 3)');
    assert.notEqual(newMix, rateMixCode);
    assert.equal(
      run(newMix),
      rateMixOutput.replace("75.0%", "82.5%").replace("65.0%", "72.5%"),
    );
  },
);

test(
  "Spark validates interval unions, tag membership and subtotal levels",
  { skip: !spark },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    assert.equal(run(intervalCode), intervalOutput);
    const bridged = intervalCode.replace(
      '("N", 20, 25),',
      '("N", 20, 25), ("N", 14, 21),',
    );
    assert.notEqual(bridged, intervalCode);
    assert.equal(
      run(bridged),
      intervalOutput
        .replace("N:[0,15)=15\nN:[20,25)=5", "N:[0,25)=25")
        .replace("raw=27,covered=20", "raw=34,covered=25"),
    );
    assert.equal(run(tagBridgeCode), tagBridgeOutput);
    const moreTags = tagBridgeCode.replace(
      '("002", "cold"),',
      '("002", "cold"), ("002", "priority"),',
    );
    assert.notEqual(moreTags, tagBridgeCode);
    assert.equal(
      run(moreTags),
      tagBridgeOutput.replace("tag,priority:2,6", "tag,priority:3,13"),
    );
    assert.equal(run(rollupCode), rollupOutput);
    const measured = rollupCode.replace(
      '("N", "standard", None)',
      '("N", "standard", 0)',
    );
    assert.notEqual(measured, rollupCode);
    assert.equal(
      run(measured),
      rollupOutput
        .replace("standard:1,0,NA", "standard:1,1,0")
        .replace("[all services]:4,3,9", "[all services]:4,4,9")
        .replace("[all services]:6,5,14", "[all services]:6,6,14"),
    );
  },
);

test(
  "Spark reproduces the nested, integer allocation and local calendar transformations",
  { skip: !spark },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-transform-grain-"));
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    try {
      const fixture = "nested-load-items.jsonl";
      const path = join(cwd, fixture);
      copyFileSync(new URL(fixture, files), path);
      assert.equal(run(nestedItemsCode), nestedItemsOutput);
      const rows = readFileSync(path, "utf8")
        .trim()
        .split(/\r?\n/)
        .map((line) => JSON.parse(line));
      rows.find((row) => row.load_id === "04").items[1].units = 0;
      writeFileSync(
        path,
        rows.map((row) => JSON.stringify(row)).join("\n") + "\n",
      );
      assert.equal(
        run(nestedItemsCode),
        nestedItemsOutput.replace("04:2,1,4,incomplete_lines", "04:2,2,4,ok"),
      );
      assert.equal(run(chargeCode), chargeOutput);
      const newCharge = chargeCode.replace('("L2", 7)', '("L2", 6)');
      assert.notEqual(newCharge, chargeCode);
      assert.equal(run(newCharge), chargeOutput.replace("L2,B:3", "L2,B:2"));
      assert.equal(run(businessDayCode), businessDayOutput);
      const newCutoff = businessDayCode.replace(
        "INTERVAL 6 HOURS",
        "INTERVAL 7 HOURS",
      );
      assert.notEqual(newCutoff, businessDayCode);
      assert.equal(
        run(newCutoff),
        businessDayOutput.replace(
          /06:00:00,2026-(01|07)-18/g,
          "06:00:00,2026-$1-17",
        ),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Spark rejects conflicting visible revisions and checks candidate types and copies",
  { skip: !spark },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");

    assert.equal(run(allocationCode), allocationOutput);
    const lateConflict = allocationCode.replace(
      '("004", 1, 25, "set", 1),',
      '("004", 1, 25, "set", 1), ("002", 2, 23, "set", 1),',
    );
    assert.notEqual(lateConflict, allocationCode);
    assert.equal(run(lateConflict), allocationOutput);
    assert.throws(
      () =>
        run(
          lateConflict.replace(
            "current_at(source, 22)",
            "current_at(source, 23)",
          ),
        ),
      /conflicting revision at cutoff/,
    );
    assert.equal(run(rowContractCode), rowContractOutput);
    const wrongType = rowContractCode.replace(
      'expected.select("bays", "zone")',
      'expected.select(F.col("bays").cast("string").alias("bays"), "zone")',
    );
    assert.notEqual(wrongType, rowContractCode);
    assert.throws(() => run(wrongType), /wrong output columns or types/);
  },
);

test(
  "Spark dock audit preserves zero and reports extract changes and duplicate IDs",
  { skip: !spark },
  () => {
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");

    assert.equal(run(dockCode), dockOutput);
    assert.equal(run(snapshotCode), snapshotOutput);
    const changedDock = dockCode.replace('("05", None, 3)', '("05", 0, 3)');
    assert.notEqual(changedDock, dockCode);
    assert.equal(
      run(changedDock),
      dockOutput
        .replace("05:unknown", "05:over_capacity")
        .replace("4/8", "5/8")
        .replace("1/4", "2/5"),
    );
    const duplicate = snapshotCode.replace(
      '("05", 5, 1), ("06", 6, None)',
      '("05", 5, 1), ("05", 5, 1), ("06", 6, None)',
    );
    assert.notEqual(duplicate, snapshotCode);
    assert.throws(() => run(duplicate), /invalid new slot IDs/);
  },
);

test(
  "Spark reproduces the join, SQL and paired results and rejects duplicate keys",
  { skip: !spark },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-joins-"));
    try {
      for (const fixture of ["shipments.csv", "routes.csv"])
        copyFileSync(new URL(fixture, files), join(cwd, fixture));
      const env = {
        ...process.env,
        PYTHONUTF8: "1",
        SPARK_LOCAL_IP: "127.0.0.1",
        PYSPARK_PYTHON: python,
      };
      const run = (code: string) =>
        execFileSync(python!, ["-c", code], {
          cwd,
          env,
          encoding: "utf8",
          stdio: ["pipe", "pipe", "pipe"],
          timeout: 90_000,
        })
          .replace(/\r+\n/g, "\n")
          .split("\n")
          .filter((line) => line && !line.startsWith("SUCCESS: "))
          .join("\n");

      assert.equal(run(joinCode), joinOutput);
      assert.equal(run(sqlReportCode), sqlReportOutput);
      assert.equal(run(pairedCode), pairedOutput);

      const routes = join(cwd, "routes.csv");
      const original = readFileSync(routes, "utf8").trimEnd();
      writeFileSync(routes, original + "\nSOUTH,standard,\n");
      assert.equal(run(joinCode), "NORTH:4,4,4\nSOUTH:4,4,2");
      writeFileSync(routes, original + "\nNORTH,express,120\n");
      assert.throws(
        () => run(joinCode),
        /routes must have one row per non-null hub and service/,
      );

      const shipments = join(cwd, "shipments.csv");
      const data = readFileSync(shipments, "utf8");
      assert(data.includes("001,NORTH,express,24,22"));
      writeFileSync(routes, original + "\n");
      writeFileSync(shipments, data.trimEnd() + "\n001,NORTH,express,24,22\n");
      assert.throws(
        () => run(joinCode),
        /shipments must have one row per non-null shipment ID/,
      );
      writeFileSync(
        shipments,
        data.replace("001,NORTH,express,24,22", "001,NORTH,express,24,"),
      );
      assert.equal(
        run(sqlReportCode),
        sqlReportOutput.replace(
          "NORTH,express:2,1,1/1",
          "NORTH,express:2,0,NA",
        ),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Spark uses the selected clock boundary and checks arrival against scheduled slots",
  { skip: !spark },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-clock-"));
    const run = (code: string) =>
      execFileSync(python!, ["-c", code], {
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
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("SUCCESS: "))
        .join("\n");
    try {
      for (const fixture of [
        "cold-room-schedule.csv",
        "cold-room-observations.csv",
      ])
        copyFileSync(new URL(fixture, files), join(cwd, fixture));
      assert.equal(run(clockCode), clockOutput);
      const boundary = clockCode.replace('"a6", 75', '"a6", 70');
      assert.notEqual(boundary, clockCode);
      assert.equal(
        run(boundary),
        clockOutput.replace("A,a6,75:3/3/68|0/0/NA", "A,a6,70:3/3/68|2/2/60"),
      );
      assert.equal(run(clockCoverageCode), clockCoverageOutput);

      const observations = join(cwd, "cold-room-observations.csv");
      const rows =
        readFileSync(observations, "utf8").trimEnd() + "\nCOLD-A,45,0\n";
      writeFileSync(observations, rows);
      assert.equal(
        run(clockCoverageCode),
        clockCoverageOutput.replace(
          "COLD-A,30-55:5,3,0,2",
          "COLD-A,30-55:5,2,0,3",
        ),
      );
      writeFileSync(observations, rows + "COLD-A,45,0\n");
      assert.throws(() => run(clockCoverageCode), /duplicate observation/);
      const schedule = join(cwd, "cold-room-schedule.csv");
      writeFileSync(
        schedule,
        readFileSync(schedule, "utf8").trimEnd() + "\nCOLD-A,15,18,1\n",
      );
      assert.throws(() => run(clockCoverageCode), /overlapping schedules/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);
