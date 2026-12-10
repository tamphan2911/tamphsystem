import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { ingestionGateCoding } from "./ingestion-gate-coding";
import { ingestionGateCode, ingestionGateOutput } from "./ingestion-gate";
import { unitContractCode, unitContractOutput } from "./unit-contract";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;
const csv = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/mixed-unit-feed.csv",
  import.meta.url,
);

test("the unit and release-gate labs have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", unitContractCode)?.output,
    unitContractOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", ingestionGateCode)?.output,
    ingestionGateOutput,
  );
});

function runLocal(code: string, cwd?: string) {
  return execFileSync(python!, ["-c", code], {
    cwd,
    encoding: "utf8",
    timeout: 10000,
    stdio: "pipe",
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

test(
  "the source unit contract distinguishes exact comparisons, measured zero and missing values",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-unit-"));
    try {
      const source = readFileSync(csv, "utf8");
      const file = join(cwd, "mixed-unit-feed.csv");
      writeFileSync(file, source);
      assert.equal(runLocal(unitContractCode, cwd), unitContractOutput);
      writeFileSync(
        file,
        source
          .replace("1,scanner,60001,ms,60", "1,scanner,60001,ms,61")
          .replace("005,partner,,min,90", "005,partner,,,90"),
      );
      assert.equal(
        runLocal(unitContractCode, cwd),
        unitContractOutput
          .replace("1:late:60001/1000", "1:on_time:60001/1000")
          .replace("005:unmeasured", "005:wrong_unit")
          .replace(
            "accepted=6;quarantined=4;measured=5;on_time=3",
            "accepted=5;quarantined=5;measured=5;on_time=4",
          ),
      );
      writeFileSync(file, source.trimEnd() + "\n001,scanner,2,ms,60\n");
      assert.throws(
        () => runLocal(unitContractCode, cwd),
        /expected one input row per text ID/,
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "the SQL gate reacts to per-feed failures, missing data and unknown inputs",
  { skip: !python },
  () => {
    assert.equal(runLocal(ingestionGateCode), ingestionGateOutput);
    assert.equal(
      runLocal(
        ingestionGateCode.replace(
          '("partner", "wrong_unit")',
          '("partner", "measured")',
        ),
      ),
      ingestionGateOutput
        .replace(
          "partner:received=6;accepted=4;measured=3;rejects=2;OVER",
          "partner:received=6;accepted=5;measured=4;rejects=1;OK",
        )
        .replace(
          "global:2/46;OK\ndecision:HOLD:partner",
          "global:1/46;OK\ndecision:PUBLISH",
        ),
    );
    const noPartner = ingestionGateCode.replace(
      'db.executemany("INSERT INTO staging VALUES (?, ?)", ROWS)',
      'db.executemany("INSERT INTO staging VALUES (?, ?)", [row for row in ROWS if row[0] != "partner"])',
    );
    assert.equal(
      runLocal(noPartner),
      ingestionGateOutput
        .replace(
          "partner:received=6;accepted=4;measured=3;rejects=2;OVER",
          "partner:received=0;accepted=0;measured=0;rejects=0;MISSING",
        )
        .replace("global:2/46;OK", "global:0/40;OK"),
    );
    const unknown = ingestionGateCode.replace(
      '("partner", "wrong_unit")',
      '("unknown", "measured")',
    );
    assert.equal(
      runLocal(unknown),
      ingestionGateOutput
        .replace(
          "partner:received=6;accepted=4;measured=3;rejects=2;OVER",
          "partner:received=5;accepted=4;measured=3;rejects=1;OK",
        )
        .replace("decision:HOLD:partner", "decision:HOLD:unknown_feed"),
    );
    const noData = ingestionGateCode.replace(
      'db.executemany("INSERT INTO staging VALUES (?, ?)", ROWS)',
      'db.executemany("INSERT INTO staging VALUES (?, ?)", [])',
    );
    assert.match(
      runLocal(noData),
      /global:0\/0;NO_DATA\ndecision:HOLD:partner,scanner,global$/,
    );
  },
);

test(
  "the browser gate enforces per-source and overall limits without rounding",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const rt = await loadPyodide({ indexURL: pyodide });
    async function run(code: string, input: string) {
      const lines = input ? input.split(/\r?\n/) : [];
      const output: string[] = [];
      rt.setStdin({ stdin: () => lines.shift() });
      rt.setStdout({ batched: (line: string) => output.push(line) });
      const globals = rt.toPy({});
      try {
        await rt.runPythonAsync(code, { globals });
        return output.join("\n");
      } finally {
        globals.destroy();
      }
    }
    const ref = `${ingestionGateCoding.initialCode}
from collections import Counter

feeds = {name: (required, limit) for name, required, limit in data["feeds"]}
buckets = {name: Counter() for name in feeds}
unknown = 0
for name, kind, count in data["records"]:
    if name not in feeds:
        unknown += count
    else:
        buckets[name][kind] += count

block = unknown > 0
gross_received = gross_rejected = unknown
for name, (required, limit) in sorted(feeds.items()):
    counts = buckets[name]
    measured = counts["measured"]
    accepted = measured + counts["unmeasured"]
    rejected = counts["rejected"]
    received = accepted + rejected
    gross_received += received
    gross_rejected += rejected
    if not received:
        status = "MISSING" if required else "ABSENT"
    else:
        status = "OVER" if rejected * 10000 > received * limit else "OK"
    block |= status in ("MISSING", "OVER")
    print(f"{name}:{received},{accepted},{measured},{rejected},{status}")
if not gross_received:
    overall = "NO_DATA"
else:
    overall = "OVER" if gross_rejected * 10000 > gross_received * data["overall_limit"] else "OK"
print(f"global:{gross_rejected}/{gross_received},{overall}")
print("decision:" + ("HOLD" if block or overall != "OK" else "PUBLISH"))`;
    assert.equal(
      await run(ref, ""),
      "main:4,3,2,1,OK\nglobal:1/4,OK\ndecision:PUBLISH",
    );
    assert.equal(
      await run(
        ref,
        '{"feeds":[["fallback",false,10000]],"records":[],"overall_limit":10000}\n',
      ),
      "fallback:0,0,0,0,ABSENT\nglobal:0/0,NO_DATA\ndecision:HOLD",
    );
    const cases = parseCodingTests(ingestionGateCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", ref, true],
      [
        "ignore per-feed rejection limit",
        ref.replace(
          'block |= status in ("MISSING", "OVER")',
          'block |= status == "MISSING"',
        ),
        false,
      ],
      [
        "ignore the global rejection limit",
        ref.replace('or overall != "OK"', 'or overall == "NO_DATA"'),
        false,
      ],
      [
        "round the global rate first",
        ref.replace(
          'gross_rejected * 10000 > gross_received * data["overall_limit"]',
          'round(gross_rejected * 10000 / gross_received) > data["overall_limit"]',
        ),
        false,
      ],
      [
        "ignore missing required feed",
        ref.replace('"MISSING" if required else "ABSENT"', '"ABSENT"'),
        false,
      ],
      [
        "ignore unconfigured feeds",
        ref.replace("unknown += count", "pass"),
        false,
      ],
      [
        "flag unconfigured feed even with zero rows",
        ref.replace("unknown += count", "unknown += max(1, count)"),
        false,
      ],
      [
        "exclude equality from acceptable",
        ref.replace("10000 > received * limit", "10000 >= received * limit"),
        false,
      ],
      [
        "lose unmeasured accepted rows",
        ref.replace('measured + counts["unmeasured"]', "measured"),
        false,
      ],
      [
        "overwrite repeated categories",
        ref.replace(
          "buckets[name][kind] += count",
          "buckets[name][kind] = count",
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
