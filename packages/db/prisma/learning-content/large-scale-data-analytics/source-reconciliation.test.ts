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
import {
  delayDistributionCode,
  delayDistributionFigure,
  delayDistributionOutput,
} from "./delay-distribution";
import { sourceReconciliationCoding } from "./source-reconciliation-coding";
import {
  sourceReconciliationCode,
  sourceReconciliationOutput,
} from "./source-reconciliation";

const assets = new URL(
  "../../../../../apps/web/public/course-materials/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("the reconciler and the chart show verified outputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", sourceReconciliationCode)?.output,
    sourceReconciliationOutput,
  );
  const chart = verifiedLessonOutcome("python", delayDistributionCode);
  assert.equal(chart?.kind, "visual");
  assert.deepEqual(chart?.figures, [delayDistributionFigure]);
});

test(
  "local reconciliation preserves conflict and verifies zero as a real duration",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-source-"));
    try {
      for (const source of ["dispatches", "gate", "proof"]) {
        const name = `source-${source}.csv`;
        copyFileSync(
          new URL("practice/large-scale-data-analytics/" + name, assets),
          join(cwd, name),
        );
      }
      const run = (code: string) =>
        execFileSync(python!, ["-c", code], {
          cwd,
          encoding: "utf8",
          stdio: ["pipe", "pipe", "pipe"],
        })
          .replace(/\r+\n/g, "\n")
          .trimEnd();
      assert.equal(run(sourceReconciliationCode), sourceReconciliationOutput);
      const proof = join(cwd, "source-proof.csv");
      const original = readFileSync(proof, "utf8").trimEnd();
      writeFileSync(proof, original + "\n0003,0\n");
      assert.equal(
        run(sourceReconciliationCode),
        sourceReconciliationOutput.replace(
          "NORTH:total=5,agree=2,conflict=1,gate_only=1,proof_only=0,no_measurement=1,verified_on_time=1/2",
          "NORTH:total=5,agree=3,conflict=1,gate_only=0,proof_only=0,no_measurement=1,verified_on_time=2/3",
        ),
      );
      writeFileSync(proof, original + "\n0004,115\n");
      assert.throws(
        () => run(sourceReconciliationCode),
        /invalid or repeated shipment ID/,
      );
      writeFileSync(proof, original + "\n0003,-1\n");
      assert.throws(() => run(sourceReconciliationCode), /negative duration/);
      writeFileSync(proof, original + "\n,0\n");
      assert.throws(
        () => run(sourceReconciliationCode),
        /invalid or repeated shipment ID/,
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "the ECDF counts equality at the promise and a strict late tail",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-delay-"));
    try {
      const run = (code: string) =>
        execFileSync(python!, ["-c", code], { cwd, encoding: "utf8" })
          .replace(/\r+\n/g, "\n")
          .trimEnd();
      assert.equal(run(delayDistributionCode), delayDistributionOutput);
      const generated = readFileSync(join(cwd, "verified-delays.png"));
      const published = readFileSync(
        new URL("code-output/" + delayDistributionFigure, assets),
      );
      assert.equal(generated.readUInt32BE(0), 0x89504e47);
      assert.deepEqual(generated.subarray(16, 24), published.subarray(16, 24));
      const chartProbe = delayDistributionCode.replace(
        'fig.savefig("verified-delays.png", dpi=150)',
        "print([line.get_label() for line in ax.lines])\nprint(list(map(float, ax.lines[1].get_xdata())))",
      );
      assert.equal(
        run(chartProbe),
        delayDistributionOutput +
          "\n['NORTH: 2/5 verified', 'SOUTH: 3/5 verified', 'Promised time', '15 min late']\n[-60.0, -60.0, 0.0, 25.0]",
      );
      const withExtra = (elapsed: number) =>
        delayDistributionCode.replace("(60, 0)]", `(60, 0), (60, ${elapsed})]`);
      assert.match(
        run(withExtra(75)),
        /SOUTH:verified=4\/5,on_time=2\/4,over_15_min=1\/4$/,
      );
      assert.match(
        run(withExtra(78)),
        /SOUTH:verified=4\/5,on_time=2\/4,over_15_min=2\/4$/,
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "the browser exercise requires a dispatch denominator and exact source agreement",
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
    const solution = `${sourceReconciliationCoding.initialCode}
from collections import defaultdict

gate, proof = dict(data["gate"]), dict(data["proof"])
report = defaultdict(lambda: [0] * 7)
for ident, hub, promise in data["dispatch"]:
    a, b = gate.get(ident), proof.get(ident)
    counts = report[hub]
    counts[0] += 1
    if a is not None and b is not None:
        if a == b:
            counts[1] += 1
            counts[6] += a <= promise
        else:
            counts[2] += 1
    elif a is not None:
        counts[3] += 1
    elif b is not None:
        counts[4] += 1
    else:
        counts[5] += 1
for hub, counts in sorted(report.items()):
    fraction = f"{counts[6]}/{counts[1]}" if counts[1] else "NA"
    print(f"{hub}:" + ",".join(map(str, counts[:6])) + "," + fraction)
if not report:
    print("NO DISPATCHES")`;
    assert.equal(await run(solution, ""), "WEST:3,1,1,0,0,1,1/1");
    const cases = parseCodingTests(sourceReconciliationCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["solution", solution, true],
      [
        "only compare lateness flags",
        solution.replace("a == b", "(a <= promise) == (b <= promise)"),
        false,
      ],
      [
        "drop dispatches missing from both sources",
        solution.replace(
          'in data["dispatch"]:',
          'in data["dispatch"]:\n    if ident not in gate and ident not in proof:\n        continue',
        ),
        false,
      ],
      [
        "zero treated as missing",
        solution
          .replaceAll("a is not None", "a")
          .replaceAll("b is not None", "b"),
        false,
      ],
      [
        "read IDs as numbers",
        solution.replace(
          "a, b = gate.get(ident), proof.get(ident)",
          "a, b = (next((v for k, v in src.items() if int(k) == int(ident)), None) for src in (gate, proof))",
        ),
        false,
      ],
      [
        "exclude exact promise",
        solution.replace("a <= promise", "a < promise"),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected, name);
    }
  },
);
