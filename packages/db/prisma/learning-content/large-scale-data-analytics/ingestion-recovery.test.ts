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
import { deliveryManifestCoding } from "./delivery-manifest-coding";
import {
  deliveryManifestCode,
  deliveryManifestOutput,
} from "./delivery-manifest";
import {
  quarantineReplayCode,
  quarantineReplayOutput,
} from "./quarantine-replay";

const python = process.env.COURSE_ANALYTICS_PYTHON;
const pyodide = process.env.COURSE_ANALYTICS_PYODIDE;

function runLocal(code: string) {
  return execFileSync(python!, ["-c", code], {
    encoding: "utf8",
    timeout: 10000,
    stdio: "pipe",
  })
    .replace(/\r+\n/g, "\n")
    .trimEnd();
}

test("both intake recovery labs have verified outputs", () => {
  assert.equal(
    verifiedLessonOutcome("python", deliveryManifestCode)?.output,
    deliveryManifestOutput,
  );
  assert.equal(
    verifiedLessonOutcome("python", quarantineReplayCode)?.output,
    quarantineReplayOutput,
  );
});

test(
  "complete deliveries are accepted and conflicting copies are not",
  { skip: !python },
  () => {
    assert.equal(runLocal(deliveryManifestCode), deliveryManifestOutput);
    const complete = deliveryManifestCode
      .replace(
        '("scanner-2", "id,seconds\\n03,21\\n")',
        '("scanner-2", "id,seconds\\n03,20\\n")',
      )
      .replace(
        '("unlisted", "id,seconds\\n05,10\\n")',
        '("partner", "id,seconds\\n04,15\\n")',
      );
    assert.equal(
      runLocal(complete),
      "empty:OK;copies=1\npartner:OK;copies=1\nscanner-1:OK;copies=2\nscanner-2:OK;copies=1\nverified:4/4\ndecision:PUBLISH",
    );
    const conflict = complete.replace(
      "audit(EXPECTED, RECEIVED)",
      'audit(EXPECTED, RECEIVED + [("scanner-2", "id,seconds\\n03,21\\n")])',
    );
    assert.equal(
      runLocal(conflict),
      "empty:OK;copies=1\npartner:OK;copies=1\nscanner-1:OK;copies=2\nscanner-2:CONFLICT;copies=2\nverified:3/4\ndecision:HOLD",
    );
    const short = complete.replace(
      '("scanner-2", "id,seconds\\n03,20\\n")',
      '("scanner-2", "id,seconds\\n")',
    );
    assert.match(
      runLocal(short),
      /scanner-2:COUNT_MISMATCH;copies=1\nverified:3\/4\ndecision:HOLD$/,
    );
  },
);

test(
  "a repaired zero is accepted once while failed repairs retain original evidence",
  { skip: !python },
  () => {
    assert.equal(runLocal(quarantineReplayCode), quarantineReplayOutput);
    const approved = quarantineReplayCode.replace(
      '("r3", "003", -1)',
      '("r3", "003", 0)',
    );
    assert.equal(
      runLocal(approved),
      quarantineReplayOutput
        .replace(
          "r3,003:rejected:invalid corrected duration",
          "r3,003:accepted",
        )
        .replace("accepted:001=8,1=0", "accepted:001=8,003=0,1=0")
        .replace("open:001=conflict,003=bad_number", "open:001=conflict")
        .replace("repaired:1=r1", "repaired:003=r3,1=r1"),
    );
    const unrelated = quarantineReplayCode.replace(
      '("r3", "003", -1)',
      '("r3", "009", 0)',
    );
    assert.equal(
      runLocal(unrelated),
      quarantineReplayOutput.replace(
        "r3,003:rejected:invalid corrected duration",
        "r3,009:rejected:not quarantined",
      ),
    );
  },
);

test(
  "browser file audit rejects incomplete, mismatched, and conflicting receipts",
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
    const ref = `${deliveryManifestCoding.initialCode}
from collections import defaultdict

expected = {key: (count, digest) for key, count, digest in data["expected"]}
seen = defaultdict(set)
for key, count, digest in data["receipts"]:
    seen[key].add((count, digest))
verified = 0
unexpected = False
for key in sorted(expected.keys() | seen.keys()):
    if key not in expected:
        status = "UNEXPECTED"
        unexpected = True
    elif not seen[key]:
        status = "MISSING"
    elif len(seen[key]) > 1:
        status = "CONFLICT"
    else:
        count, digest = next(iter(seen[key]))
        target_count, target_digest = expected[key]
        if count != target_count:
            status = "COUNT_MISMATCH"
        elif digest != target_digest:
            status = "DIGEST_MISMATCH"
        else:
            status = "OK"
            verified += 1
    print(f"{key}:{status}")
print(f"verified:{verified}/{len(expected)}")
print("decision:" + ("PUBLISH" if verified == len(expected) and not unexpected else "HOLD"))`;
    assert.equal(await run(ref, ""), "main:OK\nverified:1/1\ndecision:PUBLISH");
    assert.equal(
      await run(ref, '{"expected":[],"receipts":[]}\n'),
      "verified:0/0\ndecision:PUBLISH",
    );
    const cases = parseCodingTests(deliveryManifestCoding.completionTests);
    assert.equal(cases.length, 5);
    for (const [name, code, expected] of [
      ["reference", ref, true],
      [
        "permit one matching copy in a conflict",
        ref.replace(
          "elif len(seen[key]) > 1:",
          "elif len(seen[key]) > 1 and expected[key] not in seen[key]:",
        ),
        false,
      ],
      [
        "compare digests but ignore row count",
        ref.replace("if count != target_count:", "if False:"),
        false,
      ],
      [
        "accept matching counts despite changed digest",
        ref.replace("elif digest != target_digest:", "elif False:"),
        false,
      ],
      [
        "treat empty file as missing",
        ref.replace(
          "elif not seen[key]:",
          "elif not seen[key] or expected[key][0] == 0:",
        ),
        false,
      ],
      [
        "ignore leading zero differences",
        ref
          .replace("expected = {key:", 'expected = {key.lstrip("0"):')
          .replace("seen[key].add", 'seen[key.lstrip("0")].add'),
        false,
      ],
      [
        "forget unexpected file when all expected match",
        ref.replace(" and not unexpected", ""),
        false,
      ],
    ] as const) {
      const outputs = [];
      for (const { input } of cases) outputs.push(await run(code, input));
      assert.equal(passesCodingTests(cases, outputs), expected, name);
    }
  },
);
