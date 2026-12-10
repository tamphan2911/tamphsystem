import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import {
  parseCodingTests,
  passesCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { verifiedLessonOutcome } from "../../../../../apps/web/sites/learn/lib/lessonCodeOutcomes";
import { incrementalCoding } from "./incremental-coding";
import { incrementalCode, incrementalOutput } from "./incremental-load";

const practice = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

test("incremental lesson has a recorded execution and varied coding inputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", incrementalCode)?.output,
    incrementalOutput,
  );
  const cases = parseCodingTests(incrementalCoding.completionTests);
  assert.equal(cases.length, 5);
  assert.equal(new Set(cases.map(({ input }) => input)).size, 5);
});

test(
  "SQLite commits ledger and events together across connections and retries",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-incremental-"));
    try {
      for (const name of ["staged-shift-one.jsonl", "staged-shift-two.jsonl"])
        copyFileSync(new URL(name, practice), join(cwd, name));
      const run = (code: string) =>
        execFileSync(python!, ["-c", code], {
          cwd,
          encoding: "utf8",
          env: { ...process.env, PYTHONUTF8: "1" },
          stdio: ["pipe", "pipe", "pipe"],
        })
          .replace(/\r+\n/g, "\n")
          .trimEnd();
      assert.equal(run(incrementalCode), incrementalOutput);
      const corrected = incrementalCode
        .replace('"minutes":99', '"minutes":62')
        .replace(
          '            load_batch(db, "shift-three", interrupted)',
          '            print("shift-three:" + load_batch(db, "shift-three", interrupted))',
        );
      assert.equal(
        run(corrected),
        incrementalOutput
          .replace(
            "shift-three:conflicting event: 004",
            "shift-three:inserted:1,replay:1",
          )
          .replace("committed_batches:2", "committed_batches:3")
          .replace("003,004,005", "003,004,005,009"),
      );
      const beforeSummary =
        '        committed = db.execute("SELECT COUNT(*) FROM loads").fetchone()[0]';
      const retry = incrementalCode.replace(
        beforeSummary,
        `        db.close()
        with closing(sqlite3.connect(database, isolation_level=None)) as check:
            assert check.execute("SELECT batch_id FROM loads WHERE batch_id = 'shift-three'").fetchone() is None
            assert check.execute("SELECT event_id FROM events WHERE event_id = '009'").fetchone() is None
            try:
                load_batch(check, "shift-one", shift_one + bytes([10]))
            except ValueError as error:
                print(f"changed:{error}")
            else:
                raise AssertionError("reused ID was accepted")
            fixed = interrupted.replace(b'"minutes":99', b'"minutes":62')
            print("retry:" + load_batch(check, "shift-three", fixed))
            print("retry again:" + load_batch(check, "shift-three", fixed))
            print("ids:" + ",".join(row[0] for row in check.execute("SELECT event_id FROM events ORDER BY event_id")))
            print("loads:" + ",".join(row[0] for row in check.execute("SELECT batch_id FROM loads ORDER BY batch_id")))
        raise SystemExit(0)
${beforeSummary}`,
      );
      assert.equal(
        run(retry),
        [
          ...incrementalOutput.split("\n").slice(0, 4),
          "changed:batch ID reused with changed content",
          "retry:inserted:1,replay:1",
          "retry again:skip",
          "ids:001,002,003,004,005,009",
          "loads:shift-one,shift-three,shift-two",
        ].join("\n"),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "a hard process exit does not expose an uncommitted load",
  { skip: !python },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-interruption-"));
    try {
      copyFileSync(
        new URL("staged-shift-one.jsonl", practice),
        join(cwd, "staged-shift-one.jsonl"),
      );
      const crash = `${incrementalCode.split("shift_one = Path")[0]}import os
db = sqlite3.connect("state.sqlite", isolation_level=None)
db.executescript("""
    CREATE TABLE loads(batch_id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL);
    CREATE TABLE events(event_id TEXT PRIMARY KEY, shipment_id TEXT, hub TEXT, minutes INTEGER);
""")
load_batch(db, "shift-one", Path("staged-shift-one.jsonl").read_bytes())
db.execute("BEGIN IMMEDIATE")
db.execute("INSERT INTO loads VALUES ('crash', 'uncommitted')")
db.execute("INSERT INTO events VALUES ('999', '0999', 'EAST', 14)")
os._exit(19)`;
      assert.throws(
        () => execFileSync(python!, ["-c", crash], { cwd, stdio: "pipe" }),
        (error: unknown) => (error as { status?: number }).status === 19,
      );
      const result = execFileSync(
        python!,
        [
          "-c",
          `import sqlite3
from contextlib import closing
with closing(sqlite3.connect("state.sqlite")) as db:
    print(",".join(row[0] for row in db.execute("SELECT batch_id FROM loads ORDER BY batch_id")))
    print(",".join(row[0] for row in db.execute("SELECT event_id FROM events ORDER BY event_id")))`,
        ],
        { cwd, encoding: "utf8" },
      );
      assert.equal(
        result.replace(/\r+\n/g, "\n").trimEnd(),
        "shift-one\n001,002,003",
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Learn's Python runtime rejects incomplete rollback, order-insensitive replay and null-as-zero",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodide });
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
    const correct = `${incrementalCoding.initialCode}
ledger, events = {}, {}
for batch_id, rows in batches:
    if batch_id in ledger:
        print(f"{batch_id}:" + ("SKIP" if ledger[batch_id] == rows else "CHANGED"))
        continue
    staged = events.copy()
    inserted = replayed = 0
    for event_id, minutes in rows:
        if event_id not in staged:
            staged[event_id] = minutes
            inserted += 1
        elif staged[event_id] == minutes:
            replayed += 1
        else:
            print(f"{batch_id}:CONFLICT")
            break
    else:
        events = staged
        ledger[batch_id] = rows
        print(f"{batch_id}:COMMIT:{inserted},{replayed}")
print("BATCHES:" + (",".join(sorted(ledger)) or "NONE"))
print("EVENTS:" + (",".join(sorted(events)) or "NONE"))`;
    assert.equal(
      await execute(correct, ""),
      "A:COMMIT:1,0\nB:CONFLICT\nB:COMMIT:1,1\nBATCHES:A,B\nEVENTS:1,2",
    );
    const cases = parseCodingTests(incrementalCoding.completionTests);
    for (const [code, valid] of [
      [correct, true],
      [correct.replace("staged = events.copy()", "staged = events"), false],
      [
        correct.replace(
          "ledger[batch_id] == rows",
          "sorted(ledger[batch_id]) == sorted(rows)",
        ),
        false,
      ],
      [
        correct.replace(
          "staged[event_id] == minutes",
          "(staged[event_id] or 0) == (minutes or 0)",
        ),
        false,
      ],
      [
        correct.replace(
          '            print(f"{batch_id}:CONFLICT")',
          '            ledger[batch_id] = rows\n            print(f"{batch_id}:CONFLICT")',
        ),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await execute(code, input));
      if (valid)
        assert.deepEqual(
          outputs,
          cases.map(({ expectedOutput }) => expectedOutput),
        );
      assert.equal(passesCodingTests(cases, outputs), valid);
    }
  },
);
