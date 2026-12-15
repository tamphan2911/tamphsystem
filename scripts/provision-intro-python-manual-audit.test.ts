import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { tkinterAuditPdf } from "../packages/db/prisma/learning-content/python-finance-lessons/intro-audit-reading";
import { introPythonManualAuditAdditions } from "./provision-intro-python-manual-audit";

test("the Tkinter opening links a local reference without requiring a GUI in the notebook", () => {
  const rows = introPythonManualAuditAdditions();
  assert.equal(rows.size, 11);
  assert.ok(existsSync("apps/web/public" + tkinterAuditPdf));
  const opening = rows.get("python-finance-tkinter-ledger-intro-v1")!.after!;
  assert.ok(opening.every((text) => text.includes(tkinterAuditPdf) && text.includes("Jupyter")));
});

test("introductory Python exams link only prior ungraded exercises", () => {
  const rows = introPythonManualAuditAdditions();
  for (const [kind, count] of [["midterm", 5], ["final", 8]] as const) {
    const reading = rows.get(`introduction-to-python-in-finance-${kind}-v1`)!.after!;
    for (const text of reading) {
      assert.equal([...text.matchAll(/-practice\)/g)].length, count);
      assert.equal(text.includes("gui-validation"), kind === "final");
      assert.ok(!text.includes("::reading-answer"));
    }
  }
});
