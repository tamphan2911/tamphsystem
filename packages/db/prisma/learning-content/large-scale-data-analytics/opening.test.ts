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
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { planCode, planOutput } from "./architecture";
import { baselineCode, baselineOutput } from "./baseline";
import {
  baselineGroupAuditCode,
  baselineGroupAuditOutput,
} from "./baseline-group-audit";
import { baselineLagCode, baselineLagOutput } from "./baseline-lag";
import { coverageCode, coverageFigure } from "./coverage";
import {
  extractMembershipCode,
  extractMembershipOutput,
} from "./extract-membership";
import { extractRateCode, extractRateOutput } from "./extract-rate-parity";
import { fleetBoundsCode, fleetBoundsOutput } from "./fleet-bounds";
import {
  followupPriorityCode,
  followupPriorityOutput,
} from "./followup-priority";
import { ingestionCode, ingestionOutput } from "./ingestion";
import { scanCoding } from "./ingestion-coding";
import { analyticsOpening } from "./opening";
import { partialsCoding } from "./partials";
import {
  revisedFleetEvidenceCode,
  revisedFleetEvidenceOutput,
} from "./revised-fleet-evidence";
import { shipmentCoding } from "./shipments-coding";
import { parquetCode, parquetOutput } from "./storage";
import { taskSpillCode, taskSpillOutput } from "./task-spill";
import {
  verificationHandoffCode,
  verificationHandoffOutput,
} from "./verification-handoff";
import {
  verificationPolicyCode,
  verificationPolicyOutput,
} from "./verification-policy";

const publicDir = new URL("../../../../../apps/web/public/", import.meta.url);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const fixtures = ["shipments.csv", "shipment-scans.jsonl"];
const extractFixtures = [
  "dispatch-extract-first.csv",
  "dispatch-extract-corrected.csv",
];

function withFixtures(check: (cwd: string) => void) {
  const cwd = mkdtempSync(join(tmpdir(), "course-analytics-"));
  try {
    for (const fixture of fixtures) {
      copyFileSync(
        new URL(
          "course-materials/practice/large-scale-data-analytics/" + fixture,
          publicDir,
        ),
        join(cwd, fixture),
      );
    }
    check(cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function run(code: string, cwd: string, input?: string, args: string[] = []) {
  return execFileSync(python!, ["-c", code, ...args], {
    cwd,
    input,
    encoding: "utf8",
    env: {
      ...process.env,
      PYTHONUTF8: "1",
      PYSPARK_PYTHON: python,
      SPARK_LOCAL_IP: "127.0.0.1",
    },
    stdio: ["pipe", "pipe", "pipe"],
    timeout: 90_000,
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

const solutions = [
  `import csv, sys
from collections import defaultdict
buckets = defaultdict(lambda: [0,0,0,0])
for r in csv.DictReader(sys.stdin):
    a = buckets[r["hub"]]
    a[0] += 1
    if r["elapsed_hours"] == "":
        a[3] += 1
    else:
        a[1] += 1
        a[2] += int(r["elapsed_hours"]) <= int(r["promised_hours"])
for k, counts in sorted(buckets.items()):
    print(k + ":" + ",".join(map(str, counts)))
if not buckets:
    print("NO SHIPMENTS")`,
  `import csv, sys
from collections import defaultdict
buckets = defaultdict(lambda: [0,0,0])
for r in csv.DictReader(sys.stdin):
    for i, k in enumerate(["on_time", "measured", "total"]):
        buckets[r["hub"]][i] += int(r[k])
for k, (n, d, t) in sorted(buckets.items()):
    on_time = f"{n}/{d}" if d else "NA"
    print(f"{k}:{on_time},{d}/{t}")
if not buckets:
    print("NO PARTIALS")`,
  `import json, sys
from collections import Counter
buckets = Counter()
for line in sys.stdin:
    if not line.strip():
        continue
    r = json.loads(line)
    scan = r.get("scan") or {}
    status, hours = scan.get("status"), scan.get("hours")
    if r.get("shipment_id") is None:
        key = "missing_id"
    elif r.get("hub") is None:
        key = "missing_hub"
    elif status not in {"delivered", "in_transit"}:
        key = "unknown_status"
    elif hours is not None and hours < 0:
        key = "negative_hours"
    elif status == "delivered" and hours is None:
        key = "missing_delivered_hours"
    else:
        key = "accepted"
    buckets[key] += 1
for k, count in sorted(buckets.items()):
    print(f"{k}:{count}")
if not buckets:
    print("NO EVENTS")`,
];

const exercises = [shipmentCoding, partialsCoding, scanCoding];

test("opening has unique bilingual sessions with verified code and relevant downloads", () => {
  const links = new Map([
    ...extractFixtures.map((file): [string, string[]] => [
      "/course-materials/practice/large-scale-data-analytics/" + file,
      [
        "reconcile-membership-in-two-dispatch-extracts",
        "compare-same-dispatches-across-extract-revisions",
      ],
    ]),
    [
      "/course-materials/practice/large-scale-data-analytics/shipments.csv",
      [
        "counts-before-scaling",
        "chart-coverage-and-delivery",
        "explain-before-running",
        "project-columns-prune-partitions",
      ],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/shipment-scans.jsonl",
      ["classify-nested-scan-records"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/scanner-console.txt",
      ["parse-scanner-console"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/scan-batch-hours.csv",
      ["normalize-versions-before-reconciling"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/scan-batch-minutes.jsonl",
      ["normalize-versions-before-reconciling"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/staged-shift-one.jsonl",
      ["commit-batch-and-ledger-together"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/staged-shift-two.jsonl",
      ["commit-batch-and-ledger-together"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/week-dispatch-cutoff.csv",
      ["freeze-dispatch-cohort-before-revising"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/week-scan-cutoff.csv",
      ["freeze-dispatch-cohort-before-revising"],
    ],
    ...["source-dispatches.csv", "source-gate.csv", "source-proof.csv"].map(
      (file): [string, string[]] => [
        "/course-materials/practice/large-scale-data-analytics/" + file,
        ["verify-two-sources-before-counting"],
      ],
    ),
    [
      "/course-materials/practice/large-scale-data-analytics/execution-batches.csv",
      [
        "compare-shuffle-keys-and-partitions",
        "trace-materialized-reuse-and-release",
      ],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/mixed-unit-feed.csv",
      ["classify-exact-units-before-rounding"],
    ],
    [
      "/course-materials/practice/large-scale-data-analytics/verification-handoff.csv",
      ["hand-off-and-independently-rerun-a-local-verification-report"],
    ],
  ]);
  const scores = new Set<string>();
  let snippets = 0;
  for (const { key, lessons } of analyticsOpening) {
    assert.equal(lessons[0].type, "LESSON_INTRODUCTION");
    assert.equal(lessons.at(-1)?.type, "EXERCISE_CODING");
    for (const lesson of lessons) {
      const id = key + ":" + lesson.key;
      assert(!scores.has(id));
      scores.add(id);
      assert(lesson.content && lesson.contentVi);
      assert.notEqual(lesson.content, lesson.contentVi);
      for (const [file, keys] of links) {
        for (const localized of [lesson.content, lesson.contentVi]) {
          assert.equal(localized.includes(file), keys.includes(lesson.key), id);
        }
      }
      const fences = (body: string) =>
        Array.from(
          body.matchAll(/\x60\x60\x60python\n([\s\S]*?)\n\x60\x60\x60/g),
          ([, code]) => code!,
        );
      const shown = fences(lesson.content);
      assert.deepEqual(shown, fences(lesson.contentVi), id);
      for (const code of shown) {
        snippets++;
        assert(verifiedLessonOutcome("python", code), id);
      }
    }
  }
  assert.equal(snippets, 46);
  for (const exercise of exercises) {
    const tests = parseCodingTests(exercise.completionTests);
    assert.equal(tests.length, 5);
    assert.equal(new Set(tests.map(({ input }) => input)).size, 5);
    assert(
      !passesCodingTests(
        tests,
        tests.map(() => tests[0]!.expectedOutput),
      ),
    );
  }
});

test(
  "Python verifies equal dispatch ages, hub-shift parity and independent spill metrics",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      assert.equal(run(baselineLagCode, cwd), baselineLagOutput);
      assert.match(
        run(
          baselineLagCode.replace(
            "for horizon in (10, 20):",
            "for horizon in (21,):",
          ),
          cwd,
        ),
        /21 min night: 2\/2 \(1\)/,
      );
      assert.equal(run(baselineGroupAuditCode, cwd), baselineGroupAuditOutput);
      assert.match(
        run(baselineGroupAuditCode + "\ncompare(candidate[:-1])", cwd),
        /S\/night: expected=\(1, 0, 0\), report=ABSENT/,
      );
      assert.throws(
        () =>
          run(
            baselineGroupAuditCode + "\ncompare(candidate + candidate[:1])",
            cwd,
          ),
        /duplicate hub-shift group/,
      );
      assert.equal(run(taskSpillCode, cwd), taskSpillOutput);
      assert.match(
        run(taskSpillCode.replace("208, 96, 5100", "208, 0, 5100"), cwd),
        /task 2: read=208,disk_spill=0,time=5100,peer/,
      );
    });
  },
);

test(
  "Python compares verification rules and checks fixed-roster fleet bounds",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      assert.equal(run(verificationPolicyCode, cwd), verificationPolicyOutput);
      const crossing = verificationPolicyCode.replace(
        '("03", 40, 39, 40)',
        '("03", 40, 39, 42)',
      );
      assert.notEqual(crossing, verificationPolicyCode);
      assert.equal(
        run(crossing, cwd),
        verificationPolicyOutput
          .replace(
            "duration_dispute=3,boundary_dispute=1",
            "duration_dispute=2,boundary_dispute=2",
          )
          .replace(
            "resolved=4/8,on_time=3/4,duration_dispute=1,boundary_dispute=1",
            "resolved=3/8,on_time=2/3,duration_dispute=1,boundary_dispute=2",
          )
          .replace("accepted:01,02,03,07", "accepted:01,02,07")
          .replace(
            "resolved=5/8,on_time=4/5,duration_dispute=0,boundary_dispute=1",
            "resolved=4/8,on_time=3/4,duration_dispute=0,boundary_dispute=2",
          )
          .replace("accepted:01,02,03,07,08", "accepted:01,02,07,08"),
      );
      assert.equal(run(fleetBoundsCode, cwd), fleetBoundsOutput);
      const late = fleetBoundsCode.replace(
        '(\"W\", 20, 0, 0)',
        '(\"W\", 20, 0, 20)',
      );
      assert.notEqual(late, fleetBoundsCode);
      assert.equal(
        run(late, cwd),
        fleetBoundsOutput
          .replace(
            "W:measured_rate=NA,bounds=0..1,decision=unresolved",
            "W:measured_rate=0,bounds=0..0,decision=below",
          )
          .replace(
            "ALL:measured_rate=111/125,bounds=37/60..83/90",
            "ALL:measured_rate=111/145,bounds=37/60..73/90",
          ),
      );
    });
  },
);

test(
  "Python traces withdrawals and corrections and checks follow-up sensitivity",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      assert.equal(
        run(revisedFleetEvidenceCode, cwd),
        revisedFleetEvidenceOutput,
      );
      assert.equal(
        run(
          revisedFleetEvidenceCode.replace(
            '("correction", {"02": "L"})',
            '("correction", {"02": "?"})',
          ),
          cwd,
        ),
        revisedFleetEvidenceOutput.replace(
          "correction:02:O->L;7/10..4/5 to 3/5..7/10;below",
          "correction:02:O->?;7/10..4/5 to 3/5..4/5;unresolved",
        ),
      );
      assert.throws(
        () =>
          run(revisedFleetEvidenceCode.replace('"09": "O"', '"11": "O"'), cwd),
        /same nonempty roster/,
      );
      assert.equal(run(followupPriorityCode, cwd), followupPriorityOutput);
      assert.equal(
        run(
          followupPriorityCode.replace(
            "(4 * total + 4) // 5",
            "(78 * total + 99) // 100",
          ),
          cwd,
        ).split("\n")[1],
        "A:unknown=6,minimum=2,if_all_late=below,if_all_on_time=meets",
      );
    });
  },
);

test(
  "Python independently reruns the local handoff and rejects invalid evidence",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      const source = "verification-handoff.csv";
      copyFileSync(
        new URL(
          "course-materials/practice/large-scale-data-analytics/" + source,
          publicDir,
        ),
        join(cwd, source),
      );
      const raw = readFileSync(join(cwd, source), "utf8");
      const make = (input: string, output: string, denominator = "4") =>
        run(verificationHandoffCode, cwd, undefined, [
          input,
          output,
          "3",
          denominator,
        ]);
      const first = "first/evidence.json";
      const rerun = "rerun/evidence.json";
      assert.equal(make(source, first), verificationHandoffOutput);
      assert.equal(make(source, rerun), verificationHandoffOutput);
      const original = readFileSync(join(cwd, first), "utf8");
      assert.equal(readFileSync(join(cwd, rerun), "utf8"), original);
      assert.throws(() => make(source, first), /FileExistsError/);
      assert.equal(readFileSync(join(cwd, first), "utf8"), original);
      const [header, ...rows] = raw.trimEnd().split(/\r?\n/);
      writeFileSync(
        join(cwd, "reordered.csv"),
        [header, ...rows.reverse(), ""].join("\n"),
      );
      assert.equal(
        make("reordered.csv", "reordered.json"),
        verificationHandoffOutput,
      );
      const reordered = JSON.parse(
        readFileSync(join(cwd, "reordered.json"), "utf8"),
      );
      const reference = JSON.parse(original);
      assert.match(reference.input_sha256, /^[a-f0-9]{64}$/);
      assert.notEqual(reference.input_sha256, reordered.input_sha256);
      assert.deepEqual(reordered, {
        ...reference,
        input_sha256: reordered.input_sha256,
      });
      assert.deepEqual(reference.counts, {
        total: 8,
        on_time: 5,
        late: 1,
        unresolved: 2,
      });

      writeFileSync(
        join(cwd, "corrected.csv"),
        raw.replace("006,S,?", "006,S,O"),
      );
      assert.equal(
        make("corrected.csv", "corrected.json"),
        "8 shipments; bounds 3/4..7/8; meets",
      );
      const corrected = JSON.parse(
        readFileSync(join(cwd, "corrected.json"), "utf8"),
      );
      assert.notEqual(reference.input_sha256, corrected.input_sha256);
      writeFileSync(join(cwd, "distinct.csv"), raw + "1,N,L\n");
      assert.equal(
        make("distinct.csv", "distinct.json"),
        "9 shipments; bounds 5/9..7/9; unresolved",
      );
      writeFileSync(join(cwd, "duplicate.csv"), raw + "001,N,L\n");
      assert.throws(
        () => make("duplicate.csv", "rejected/evidence.json"),
        /duplicate shipment/,
      );
      assert.throws(
        () => readFileSync(join(cwd, "rejected/evidence.json")),
        /ENOENT/,
      );
      assert.throws(
        () => make(source, "invalid-target.json", "0"),
        /invalid target/,
      );
    });
  },
);

test(
  "pandas reconciles successive dispatch extracts and excludes changed promises from the paired view",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      for (const file of extractFixtures) {
        copyFileSync(
          new URL(
            "course-materials/practice/large-scale-data-analytics/" + file,
            publicDir,
          ),
          join(cwd, file),
        );
      }
      assert.equal(run(extractMembershipCode, cwd), extractMembershipOutput);
      assert.equal(run(extractRateCode, cwd), extractRateOutput);
      const corrected = join(cwd, extractFixtures[1]!);
      const source = readFileSync(corrected, "utf8");
      const moved = source.replace("\n1,S,40,35", "\n1,N,40,35");
      assert.notEqual(moved, source);
      writeFileSync(corrected, moved);
      assert.equal(
        run(extractMembershipCode, cwd),
        extractMembershipOutput
          .replace("moved:1,N->S\n", "")
          .replace(
            "N:3->3,added=1,removed=0,moved_in=0,moved_out=1",
            "N:3->4,added=1,removed=0,moved_in=0,moved_out=0",
          )
          .replace(
            "S:2->2,added=0,removed=1,moved_in=1,moved_out=0",
            "S:2->1,added=0,removed=1,moved_in=0,moved_out=0",
          ),
      );
      const promised = source.replace("002,N,45,40", "002,N,50,40");
      assert.notEqual(promised, source);
      writeFileSync(corrected, promised);
      assert.equal(
        run(extractRateCode, cwd),
        extractRateOutput
          .replace("promise_revised=0", "promise_revised=1")
          .replace(
            "paired_before:orders=2,measured=2,on_time=1",
            "paired_before:orders=1,measured=1,on_time=1",
          )
          .replace(
            "paired_after:orders=2,measured=2,on_time=2\nchanged_status:002,late->on_time",
            "paired_after:orders=1,measured=1,on_time=1",
          ),
      );
      writeFileSync(corrected, source.trimEnd() + "\n002,N,45,40\n");
      assert.throws(
        () => run(extractMembershipCode, cwd),
        /not a one-to-one merge|not unique/,
      );
      assert.throws(() => run(extractRateCode, cwd), /invalid shipment IDs/);
    });
  },
);

test(
  "browser test inputs pass the reference but reject common errors",
  { skip: !python },
  () => {
    const wrong = [
      solutions[0]!.replace("<=", "<"),
      solutions[1]!.replace("] += int", "] = int"),
      solutions[2]!.replace("hours is None:", "not hours:"),
    ];
    withFixtures((cwd) => {
      for (const [index, exercise] of exercises.entries()) {
        const tests = parseCodingTests(exercise.completionTests);
        assert(
          passesCodingTests(
            tests,
            tests.map(({ input }) => run(solutions[index]!, cwd, input)),
          ),
        );
        assert(
          !passesCodingTests(
            tests,
            tests.map(({ input }) => run(wrong[index]!, cwd, input)),
          ),
        );
      }
    });
  },
);

test(
  "pandas, Parquet and the chart match their documented results",
  { skip: !python },
  () => {
    withFixtures((cwd) => {
      assert.equal(run(baselineCode, cwd), baselineOutput);
      assert.equal(run(parquetCode, cwd), parquetOutput);
      assert.equal(
        run(parquetCode.replaceAll('"SOUTH"', '"NORTH"'), cwd),
        "NORTH_fragments:1\n001:22\n002:49\n005:48\n008:missing",
      );
      assert.equal(run(coverageCode, cwd), "");
      const image = readFileSync(join(cwd, "hub-coverage.png"));
      const published = readFileSync(
        new URL("course-materials/code-output/" + coverageFigure, publicDir),
      );
      assert.equal(image.readUInt32BE(0), 0x89504e47);
      assert.deepEqual(image.subarray(16, 24), published.subarray(16, 24));
      const csv = join(cwd, "shipments.csv");
      writeFileSync(
        csv,
        readFileSync(csv, "utf8").trimEnd() +
          "\n101,WEST,standard,12,\n102,WEST,standard,12,\n",
      );
      const probe = coverageCode.replace(
        'fig.savefig("hub-coverage.png", dpi=160)',
        "print([label.get_text() for label in axes[0].texts])\nprint([label.get_text() for label in axes[1].texts])",
      );
      assert.equal(
        run(probe, cwd),
        "['3/4', '3/4', '0/2']\n['2/3', '2/3', 'N/A']",
      );
    });
  },
);

test(
  "Spark executes the plan and ingestion lessons with their documented outputs",
  { skip: !spark },
  () => {
    withFixtures((cwd) => {
      const plan = run(planCode, cwd);
      assert.match(plan, /Exchange hashpartitioning\(hub/);
      const report = (stdout: string) =>
        stdout
          .split("\n")
          .filter((line) => /^[A-Za-z_]+:\d+$/.test(line))
          .join("\n");
      assert.equal(report(plan), planOutput);
      const late = planCode.replace(
        'F.col("elapsed_hours").isNotNull()',
        'F.col("elapsed_hours") > F.col("promised_hours")',
      );
      assert.equal(report(run(late, cwd)), "NORTH:1\nSOUTH:1");
      assert.equal(report(run(ingestionCode, cwd)), ingestionOutput);
      const scans = join(cwd, "shipment-scans.jsonl");
      const changed = readFileSync(scans, "utf8")
        .split("\n")
        .map((line) =>
          line.includes('"004"')
            ? line.replace('"in_transit"', '"delivered"')
            : line,
        )
        .join("\n");
      writeFileSync(scans, changed);
      assert.equal(
        report(run(ingestionCode, cwd)),
        "accepted:7\nmissing_delivered_hours:2\nnegative_hours:1",
      );
    });
  },
);
