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
import { boundedBackfillCoding } from "./bounded-backfill-coding";
import { boundedBackfillCode, boundedBackfillOutput } from "./bounded-backfill";
import {
  parquetCompactionCode,
  parquetCompactionOutput,
} from "./parquet-compaction";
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

test("compaction and backfill examples have verified outcomes", () => {
  assert.equal(
    verifiedLessonOutcome("python", parquetCompactionCode)?.output,
    parquetCompactionOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", boundedBackfillCode)?.output,
    boundedBackfillOutput,
  );
});

test(
  "compaction can resize groups but rejects a changed value at the same row count",
  { skip: !python },
  () => {
    assert.equal(runLocal(parquetCompactionCode), parquetCompactionOutput);
    assert.equal(
      runLocal(
        parquetCompactionCode.replace("row_group_size=2", "row_group_size=3"),
      ),
      parquetCompactionOutput.replaceAll("row_groups=3->3", "row_groups=3->2"),
    );
    const corrupt = parquetCompactionCode.replace(
      'pq.write_table(before, target / "compacted.parquet", row_group_size=2)',
      'changed = before.set_column(1, "minutes", pa.array([99] + before["minutes"].to_pylist()[1:], pa.int32()))\n        pq.write_table(changed, target / "compacted.parquet", row_group_size=2)',
    );
    assert.throws(
      () =>
        execFileSync(python!, ["-c", corrupt], {
          encoding: "utf8",
          stdio: "pipe",
        }),
      /row values changed for NORTH/,
    );
  },
);

test(
  "backfill checks the exclusive end before building an independent candidate",
  { skip: !python },
  () => {
    assert.equal(runLocal(boundedBackfillCode), boundedBackfillOutput);
    const extended = boundedBackfillCode.replace(
      'END = "2026-04-03", "2026-04-05"',
      'END = "2026-04-03", "2026-04-06"',
    );
    assert.equal(
      runLocal(extended),
      boundedBackfillOutput
        .replace("rejected:dispatch outside backfill\n", "")
        .replace("outside_unchanged:001,004", "outside_unchanged:001"),
    );
    const duplicate = boundedBackfillCode.replace(
      '[("1", 6), ("004", 2)]',
      '[("1", 6), ("1", 2)]',
    );
    assert.equal(
      runLocal(duplicate),
      boundedBackfillOutput.replace(
        "dispatch outside backfill",
        "patch IDs must be known and unique",
      ),
    );
  },
);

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

test(
  "browser backfill validation checks both snapshots and every affected key",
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
    const ref = `${boundedBackfillCoding.initialCode}
from collections import Counter

def main():
    old_rows, new_rows = data["baseline"], data["candidate"]
    duplicate = {key for rows in (old_rows, new_rows)
                 for key, n in Counter(row[0] for row in rows).items() if n > 1}
    if duplicate:
        print("DUPLICATE:" + ",".join(sorted(duplicate)))
        return
    old = {row[0]: row[1:] for row in old_rows}
    new = {row[0]: row[1:] for row in new_rows}
    invalid = old.keys() ^ new.keys()
    changed = set()
    for ident in old.keys() & new.keys():
        before, after = old[ident], new[ident]
        if before[:2] != after[:2]:
            invalid.add(ident)
        elif before[2] != after[2]:
            if data["start"] <= before[0] < data["end"]:
                changed.add(ident)
            else:
                invalid.add(ident)
    if invalid:
        print("FAIL:" + ",".join(sorted(invalid)))
    else:
        print("PASS:" + (",".join(sorted(changed)) or "NONE"))

main()`;
    assert.equal(await run(ref, ""), "PASS:2");
    const cases = parseCodingTests(boundedBackfillCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", ref, true],
      [
        "compare only row counts",
        ref.replace("invalid = old.keys() ^ new.keys()", "invalid = set()"),
        false,
      ],
      [
        "include end date",
        ref.replace('before[0] < data["end"]', 'before[0] <= data["end"]'),
        false,
      ],
      [
        "lose leading zeros",
        ref.replaceAll("row[0]", 'row[0].lstrip("0")'),
        false,
      ],
      [
        "ignore duplicate IDs",
        ref.replace("if duplicate:", "if False:"),
        false,
      ],
      [
        "ignore changed hub",
        ref.replace("before[:2] != after[:2]", "before[0] != after[0]"),
        false,
      ],
      [
        "count null as zero",
        ref.replace(
          "before[2] != after[2]",
          "(before[2] or 0) != (after[2] or 0)",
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
