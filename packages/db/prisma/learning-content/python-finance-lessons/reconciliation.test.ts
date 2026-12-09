import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import {
  beginnerReconciliationUpdates,
  cleanSummary,
  ledgerExport,
  ledgerSample,
  reconcileCode,
  reviewedSummary,
} from "./reconciliation";

const scriptPattern = /\x60{3}python\n([\s\S]+?)\n\x60{3}/g;
const relativePublic = "../../../../../apps/web/public";

function runPython(code: string, cwd?: string) {
  const result = spawnSync(process.env.PYTHON || "python", ["-"], {
    input: code,
    cwd,
    encoding: "utf8",
    timeout: 25000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.replaceAll("\r\n", "\n").trim();
}

test("published walkthroughs run on exactly the assigned datasets in both languages", () => {
  const [baseline, boundary] = beginnerReconciliationUpdates();
  for (const lang of ["content", "contentVi"] as const) {
    assert.ok(
      baseline![lang].includes(ledgerSample) &&
        !baseline![lang].includes(ledgerExport),
    );
    assert.ok(
      boundary![lang].includes(ledgerExport) &&
        !boundary![lang].includes(ledgerSample),
    );
    for (const [lesson, uri, expected] of [
      [baseline!, ledgerSample, cleanSummary],
      [boundary!, ledgerExport, reviewedSummary],
    ] as const) {
      const check = readCompletionCheck(lesson.completionCheck);
      assert.ok(check?.promptVi && check.explanationVi);
      const [practice, answer] = lesson[lang].split("::reading-answer");
      assert.ok(answer?.includes(expected));
      assert.ok(!practice?.includes(expected));
      const citedCode = Array.from(
        answer!.matchAll(scriptPattern),
        (match) => match[1]!,
      ).join("\n\n");
      const csv = new URL(relativePublic + uri, import.meta.url);
      assert.equal(
        runPython(
          reconcileCode + "\n\n" + citedCode,
          dirname(fileURLToPath(csv)),
        ),
        expected,
      );
    }
  }
});

test("new input distinguishes missing fields, corrected rows, numeric format, and quoted fields", () => {
  const result = runPython(`${reconcileCode}
from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as tmp:
    path = Path(tmp) / "fixture.csv"
    path.write_text('id,memo,amount_cents\\n001,"memo, with comma",\\n001,valid,+120\\n001,repeated,120\\n002,zero,0\\n01,distinct,-20\\n003,extra,4,x\\n004,short\\n005,spaces,  30  \\n006,invalid,1_000\\n007,"line one\\nline two",1\\n', encoding='utf-8')
    assert reconcile(path) == (5,151,20,131,[(2,'invalid amount'),(4,'duplicate ID'),(7,'wrong column count'),(8,'wrong column count'),(10,'invalid amount')])

    for header in ('id,id,amount_cents', 'id,amount_cents'):
        path.write_text(header + '\\n', encoding='utf-8')
        try:
            reconcile(path)
        except ValueError as error:
            assert 'Expected id, memo and amount_cents' in str(error)
        else:
            raise AssertionError('Invalid headers were accepted')
print('verified')`);
  assert.equal(result, "verified");
});
