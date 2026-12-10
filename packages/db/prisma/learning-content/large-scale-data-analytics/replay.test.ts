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
import { replayCode, replayOutput } from "./batch-replay";
import { replayCoding } from "./replay-coding";

const fixtures = new URL(
  "../../../../../apps/web/public/course-materials/practice/large-scale-data-analytics/",
  import.meta.url,
);
const python = process.env.COURSE_ANALYTICS_PYTHON;
const spark = Boolean(python && process.env.COURSE_ANALYTICS_SPARK === "1");
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;
const hours = "scan-batch-hours.csv";
const minutes = "scan-batch-minutes.jsonl";

test("replay workshop has a recorded Spark outcome and distinct graded inputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", replayCode)?.output,
    replayOutput,
  );
  const cases = parseCodingTests(replayCoding.completionTests);
  assert.equal(cases.length, 5);
  assert.equal(new Set(cases.map(({ input }) => input)).size, 5);
});

test(
  "Spark reconciles replays and conflicts regardless of source row order",
  { skip: !spark },
  () => {
    const cwd = mkdtempSync(join(tmpdir(), "analytics-replay-"));
    try {
      for (const name of [hours, minutes])
        copyFileSync(new URL(name, fixtures), join(cwd, name));
      const run = () =>
        execFileSync(python!, ["-c", replayCode], {
          cwd,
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
      const lines = (name: string) =>
        readFileSync(join(cwd, name), "utf8").trimEnd().split(/\r?\n/);
      const write = (name: string, data: string[]) =>
        writeFileSync(join(cwd, name), data.join("\n") + "\n");
      assert.equal(run(), replayOutput);

      const [header, ...v1] = lines(hours);
      const v2 = lines(minutes);
      write(hours, [header!, ...v1.reverse()]);
      write(minutes, [...v2].reverse());
      assert.equal(run(), replayOutput);

      const events = v2.map((line) => JSON.parse(line));
      const conflict = events.find((event) => event.event_id === "e03");
      conflict.scan.duration_minutes = 60;
      events.push(events.find((event) => event.event_id === "e07"));
      write(
        minutes,
        events.map((event) => JSON.stringify(event)),
      );
      assert.equal(
        run(),
        replayOutput
          .replace("input:13", "input:14")
          .replace(
            "conflict_keys:1\nconflict_rows:2\nreplay_rows:3\naccepted:4",
            "conflict_keys:0\nconflict_rows:0\nreplay_rows:5\naccepted:5",
          )
          .replace("e06:0006", "e03:0003,SOUTH,delivered,60\ne06:0006"),
      );
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);

test(
  "Learn's Pyodide grader rejects unit, key, and replay classification bugs",
  { skip: !pyodide },
  async () => {
    const { loadPyodide } = await import(
      pathToFileURL(join(pyodide!, "pyodide.mjs")).href
    );
    const runtime = await loadPyodide({ indexURL: pyodide });
    const solution = `${replayCoding.initialCode}
from collections import defaultdict

groups = defaultdict(list)
rejected = 0
for field, scale in [("hours", 60), ("minutes", 1)]:
    for event, shipment, hub, status, duration in data[field]:
        if (None in (event, shipment, hub) or status not in {"delivered", "in_transit"}
                or (duration is not None and duration < 0)
                or (status == "delivered" and duration is None)):
            rejected += 1
            continue
        minutes_value = None if duration is None else duration * scale
        groups[event].append((shipment, hub, status, minutes_value))
accepted = {}
conflict_keys, conflict_rows, replay_rows = 0, 0, 0
for event, payloads in groups.items():
    if len(set(payloads)) > 1:
        conflict_keys += 1
        conflict_rows += len(payloads)
    else:
        accepted[event] = payloads[0][-1]
        replay_rows += len(payloads) - 1
assert sum(map(len, data.values())) == len(accepted) + replay_rows + conflict_rows + rejected
for key, value in [
    ("accepted", len(accepted)), ("replay_rows", replay_rows),
    ("conflict_keys", conflict_keys), ("conflict_rows", conflict_rows),
    ("rejected", rejected),
]:
    print(f"{key}:{value}")
for key, value in sorted(accepted.items()):
    print(f"{key}:{value if value is not None else 'NA'}")`;
    const cases = parseCodingTests(replayCoding.completionTests);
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
    const expected =
      "accepted:1\nreplay_rows:1\nconflict_keys:0\nconflict_rows:0\nrejected:0\n001:120";
    assert.equal(await run(solution, ""), expected);
    for (const [code, correct] of [
      [solution, true],
      [solution.replace("duration * scale", "duration"), false],
      [
        solution.replace("groups[event].append", "groups[shipment].append"),
        false,
      ],
      [solution.replace("if len(set(payloads)) > 1:", "if False:"), false],
      [
        solution.replace(
          "None if duration is None else duration * scale",
          "0 if duration is None else duration * scale",
        ),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      if (correct)
        assert.deepEqual(
          outputs,
          cases.map(({ expectedOutput }) => expectedOutput),
        );
      assert.equal(passesCodingTests(cases, outputs), correct);
    }
  },
);
