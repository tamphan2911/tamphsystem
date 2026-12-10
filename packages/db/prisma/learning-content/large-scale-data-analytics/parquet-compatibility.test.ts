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
import {
  parquetEvolutionCode,
  parquetEvolutionOutput,
} from "./parquet-evolution";
import { rowGroupPruningCoding } from "./row-group-pruning-coding";
import {
  rowGroupPruningCode,
  rowGroupPruningOutput,
} from "./row-group-pruning";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("both Parquet labs have verified outputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", parquetEvolutionCode)?.output,
    parquetEvolutionOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", rowGroupPruningCode)?.output,
    rowGroupPruningOutput,
  );
});

function runLocal(code: string) {
  return execFileSync(python!, ["-c", code], {
    encoding: "utf8",
    timeout: 10000,
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

test(
  "Parquet normalization accepts a safe boundary and rejects negative or incompatible values",
  { skip: !python },
  () => {
    assert.equal(runLocal(parquetEvolutionCode), parquetEvolutionOutput);
    const inside = parquetEvolutionCode.replace("[2**31]", "[2**31 - 1]");
    assert.equal(
      runLocal(inside),
      parquetEvolutionOutput
        .replace("overflow:rejected:ArrowInvalid", "overflow:accepted:1")
        .replace("1:0,A,v2", "004:2147483647,None,v2\n1:0,A,v2"),
    );
    const negative = parquetEvolutionCode.replace("[2**31]", "[-1]");
    assert.equal(
      runLocal(negative),
      parquetEvolutionOutput.replace(
        "overflow:rejected:ArrowInvalid",
        "overflow:rejected:ValueError",
      ),
    );
    const fractional = parquetEvolutionCode.replace("[2**31]", "[0.25]");
    assert.equal(
      runLocal(fractional),
      parquetEvolutionOutput.replace(
        "overflow:rejected:ArrowInvalid",
        "overflow:rejected:ValueError",
      ),
    );
  },
);

test(
  "Parquet statistics prune groups without changing rows at inclusive or empty cutoffs",
  { skip: !python },
  () => {
    assert.equal(runLocal(rowGroupPruningCode), rowGroupPruningOutput);
    assert.equal(
      runLocal(rowGroupPruningCode.replace("LIMIT = 9", "LIMIT = 12")),
      rowGroupPruningOutput.replaceAll("N04:9,N05:12,N07:15", "N05:12,N07:15"),
    );
    assert.equal(
      runLocal(rowGroupPruningCode.replace("LIMIT = 9", "LIMIT = 20")),
      rowGroupPruningOutput
        .replace("groups=2,3", "groups=none")
        .replaceAll("N04:9,N05:12,N07:15", "none"),
    );
  },
);

test(
  "browser metadata pruning retains groups when a statistic is not known",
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
        await runtime.runPythonAsync(code, { globals });
        return output.join("\n");
      } finally {
        globals.destroy();
      }
    }
    const ref = `${rowGroupPruningCoding.initialCode}
total = 0
for name, hub, groups in sorted(data["files"]):
    if hub is not None and hub != data["hub"]:
        print(f"{name}:SKIP_FILE")
        continue
    retained = []
    for index, (rows, null_count, maximum) in enumerate(groups):
        if rows == 0 or null_count == rows:
            continue
        if maximum is not None and maximum < data["minimum"]:
            continue
        retained.append(str(index))
    total += len(retained)
    print(f"{name}:" + (",".join(retained) or "NONE"))
print(f"total_candidates:{total}")`;
    assert.equal(
      await run(ref, ""),
      "match:1,2\nother:SKIP_FILE\ntotal_candidates:2",
    );
    const cases = parseCodingTests(rowGroupPruningCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, ok] of [
      ["reference", ref, true],
      [
        "drop unknown hub",
        ref.replace(
          'hub is not None and hub != data["hub"]',
          'hub != data["hub"]',
        ),
        false,
      ],
      [
        "drop unknown maximum",
        ref.replace(
          'maximum is not None and maximum < data["minimum"]',
          'maximum is None or maximum < data["minimum"]',
        ),
        false,
      ],
      [
        "use strict predicate",
        ref.replace('maximum < data["minimum"]', 'maximum <= data["minimum"]'),
        false,
      ],
      [
        "keep all-null groups",
        ref.replace("rows == 0 or null_count == rows", "rows == 0"),
        false,
      ],
      [
        "keep empty groups",
        ref.replace("rows == 0 or null_count == rows", "null_count == rows"),
        false,
      ],
      [
        "return one-based indices",
        ref.replace("str(index)", "str(index + 1)"),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), ok, name);
    }
  },
);
