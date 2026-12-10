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
import { correctionLedgerCoding } from "./correction-ledger-coding";
import {
  correctionLedgerCode,
  correctionLedgerOutput,
} from "./correction-ledger";
import {
  correctionSnapshotCode,
  correctionSnapshotOutput,
} from "./correction-snapshot";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("both correction labs have verified outputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", correctionLedgerCode)?.output,
    correctionLedgerOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", correctionSnapshotCode)?.output,
    correctionSnapshotOutput,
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
  "SQLite preserves historical totals after a valid withdrawal and rejects repeated IDs",
  { skip: !python },
  () => {
    assert.equal(runLocal(correctionLedgerCode), correctionLedgerOutput);
    const approveThird = correctionLedgerCode
      .replace('("001", 1, 7)', '("001", 2, 7)')
      .replace("(first, next_seq)", "(first, next_seq, 3)");
    assert.equal(
      runLocal(approveThird),
      [
        "releases:initial,corrected,bad",
        "asof1,NORTH:2,2,1",
        "asof1,SOUTH:1,0,0",
        "asof2,NORTH:2,2,2",
        "asof2,SOUTH:1,1,1",
        "asof3,NORTH:2,1,0",
        "asof3,SOUTH:1,1,1",
        "001_history:8,4,7",
      ].join("\n"),
    );
    const duplicate = correctionLedgerCode.replace(
      '("001", 1, 7)',
      '("1", 2, 7)',
    );
    assert.equal(
      runLocal(duplicate),
      correctionLedgerOutput.replace(
        "stale:001:expected=1,current=2",
        "duplicate correction: 1",
      ),
    );
  },
);

test(
  "the open read transaction is stable across a writer commit and later rollback",
  { skip: !python },
  () => {
    assert.equal(runLocal(correctionSnapshotCode), correctionSnapshotOutput);
    const commit = correctionSnapshotCode.replace(
      'writer.execute("ROLLBACK")',
      'writer.execute("COMMIT")',
    );
    assert.equal(
      runLocal(commit),
      correctionSnapshotOutput.replace(
        "reader_after_rollback:release=2;001=4,002=0",
        "reader_after_rollback:release=3;001=4,002=NA",
      ),
    );
  },
);

test(
  "the browser grader requires atomicity, version checks and exact historical cutoffs",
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
    const ref = `${correctionLedgerCoding.initialCode}
from collections import defaultdict

current = {ident: (0, None) for ident, _, _ in data["dispatch"]}
snapshots = [current.copy()]
status = []
for batch in data["batches"]:
    proposed = {}
    valid = True
    for ident, expected, minutes in batch:
        if ident not in current or ident in proposed or current[ident][0] != expected:
            valid = False
            break
        proposed[ident] = (expected + 1, minutes)
    if valid:
        current.update(proposed)
    status.append("OK" if valid else "REJECT")
    snapshots.append(current.copy())
print("batches:" + ",".join(status))
for cutoff in data["cutoffs"]:
    state = snapshots[cutoff]
    totals = defaultdict(lambda: [0, 0, 0])
    for ident, hub, promise in data["dispatch"]:
        counts = totals[hub]
        counts[0] += 1
        _, minutes = state[ident]
        if minutes is not None:
            counts[1] += 1
            counts[2] += minutes <= promise
    for hub, totals_row in sorted(totals.items()):
        print(f"{cutoff},{hub}:" + ",".join(map(str, totals_row)))`;
    assert.equal(
      await run(ref, ""),
      "batches:OK,OK,REJECT\n1,N:1,1,0\n2,N:1,1,1\n3,N:1,1,1",
    );
    const cases = parseCodingTests(correctionLedgerCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", ref, true],
      [
        "partially apply rejected batch",
        ref.replace(
          "    if valid:\n        current.update",
          "    if True:\n        current.update",
        ),
        false,
      ],
      [
        "ignore stale revisions",
        ref.replace(" or current[ident][0] != expected", ""),
        false,
      ],
      [
        "accept two changes for the same shipment",
        ref.replace(
          " or ident in proposed or current[ident][0] != expected",
          " or proposed.get(ident, current[ident])[0] != expected",
        ),
        false,
      ],
      [
        "report current rows at every cutoff",
        ref.replace("state = snapshots[cutoff]", "state = current"),
        false,
      ],
      [
        "ignore missing withdrawals",
        ref.replace(
          "current.update(proposed)",
          "current.update({i: item for i, item in proposed.items() if item[1] is not None})",
        ),
        false,
      ],
      [
        "treat zero as missing",
        ref.replace("if minutes is not None:", "if minutes:"),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected, name);
    }
  },
);
