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
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { handoffCode, handoffOutput } from "./dataframe-handoff";
import { handoffCoding } from "./handoff-coding";
import { rawTextCode, rawTextOutput } from "./raw-text";

const fixtures = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");

function withFixture(
  filename: string,
  check: (cwd: string, file: string) => void,
) {
  const cwd = mkdtempSync(join(tmpdir(), "analytics-workflow-"));
  try {
    const file = join(cwd, filename);
    copyFileSync(new URL(filename, fixtures), file);
    check(cwd, file);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}
function execute(code: string, cwd?: string, input?: string) {
  return execFileSync(python!, ["-c", code], {
    cwd,
    input,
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

test("both new executable lessons have recorded outputs and raw text is a supported download", () => {
  assert.equal(
    verifiedLessonOutcome("python", rawTextCode)?.output,
    rawTextOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", handoffCode)?.output,
    handoffOutput,
  );
  assert(
    isLessonPracticeFile(
      "/course-materials/practice/large-scale-data-analytics/scanner-console.txt",
    ),
  );
});

test(
  "Spark raw text audit distinguishes syntax from business rules",
  { skip: !spark },
  () => {
    withFixture("scanner-console.txt", (cwd, file) => {
      assert.equal(execute(rawTextCode, cwd), rawTextOutput);
      const baseline = readFileSync(file, "utf8").trimEnd();
      const changed = baseline.replace(
        "id=010 hub=SOUTH status=DELIVERED",
        "id=010 hub=SOUTH status=IN_TRANSIT",
      );
      writeFileSync(
        file,
        changed +
          "\nSCAN id=020 hub=SOUTH status=DELIVERED hours=5 operator note\n",
      );
      assert.equal(
        execute(rawTextCode, cwd),
        [
          "accepted:6",
          "negative_hours:1",
          "not_a_scan:3",
          "unknown_status:1",
          "negative_hours | SCAN id=009 hub=NORTH status=DELIVERED hours=-3",
          "unknown_status | SCAN id=011 hub=EAST status=UNKNOWN hours=3",
        ].join("\n"),
      );
    });
  },
);

test(
  "Spark handoff validates keys, preserves missing gaps and does not overwrite a prior export",
  { skip: !spark },
  () => {
    withFixture("shipments.csv", (cwd, file) => {
      assert.equal(execute(handoffCode, cwd), handoffOutput);
      const original = readFileSync(file, "utf8").trimEnd();
      const exported = join(cwd, "service-summary.csv");
      const csv = readFileSync(exported);
      assert.throws(() => execute(handoffCode, cwd), /FileExistsError/);
      assert(csv.equals(readFileSync(exported)));
      writeFileSync(file, original + "\n001,NORTH,express,24,22\n");
      assert.throws(
        () => execute(handoffCode, cwd),
        /unexpected shipment keys or values/,
      );
    });
    withFixture("shipments.csv", (cwd, file) => {
      const original = readFileSync(file, "utf8");
      writeFileSync(
        file,
        original.replace("001,NORTH,express,24,22", "001,NORTH,express,24,"),
      );
      assert.equal(
        execute(handoffCode, cwd),
        handoffOutput
          .replace("input:8,8,6", "input:8,8,5")
          .replace("NORTH,express:2,1,0,-2", "NORTH,express:2,0,0,NA"),
      );
      assert.match(
        readFileSync(join(cwd, "service-summary.csv"), "utf8"),
        /NORTH,express,2,0,0,\r?\n/,
      );
    });
  },
);

test(
  "the signed gap exercise accepts code, but rejects clipping and zero imputation",
  { skip: !python },
  () => {
    const solution = `${handoffCoding.initialCode}
from collections import defaultdict

counts = defaultdict(lambda: [0, 0, 0, 0])
for row in rows:
    values = counts[row["hub"], row["service"]]
    values[0] += 1
    raw_hours = row["elapsed_hours"]
    if raw_hours:
        gap = int(raw_hours) - int(row["promised_hours"])
        values[1] += 1
        values[2] += gap > 0
        values[3] += gap
for (hub, service), (total, measured, late, gap_sum) in sorted(counts.items()):
    print(f"{hub},{service}:{total},{measured},{late},{gap_sum if measured else 'NA'}")
if not counts:
    print("NO SHIPMENTS")`;
    const tests = parseCodingTests(handoffCoding.completionTests);
    assert.equal(tests.length, 5);
    assert.equal(
      execute(solution, undefined, ""),
      "EAST,express:2,2,1,0\nEAST,standard:1,0,0,NA",
    );
    const runAll = (code: string) =>
      tests.map(({ input }) => execute(code, undefined, input));
    assert(passesCodingTests(tests, runAll(solution)));
    assert(
      !passesCodingTests(
        tests,
        runAll(
          solution.replace("values[3] += gap", "values[3] += max(0, gap)"),
        ),
      ),
    );
    assert(
      !passesCodingTests(
        tests,
        runAll(solution.replace("gap_sum if measured else 'NA'", "gap_sum")),
      ),
    );
  },
);
