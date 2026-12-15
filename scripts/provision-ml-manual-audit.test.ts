import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { mlAuditPdf, mlAuditReadings, type MlAuditUnit } from "../packages/db/prisma/learning-content/uel/ml-audit-readings";
import { mlManualAuditAdditions } from "./provision-ml-manual-audit";

test("all eight machine learning openings link the offline reading in both languages", () => {
  const changes = mlManualAuditAdditions();
  assert.equal(changes.size, 74);
  for (const key of Object.keys(mlAuditReadings) as MlAuditUnit[]) {
    const pdf = mlAuditPdf(key);
    assert.ok(existsSync("apps/web/public" + pdf));
    assert.ok(changes.get(`machine-learning-${key}-${key}-brief`)!.after!.every((body) => body.includes(pdf)));
  }
});

test("preparation links target independent studios only and respect the midterm boundary", () => {
  const changes = mlManualAuditAdditions();
  for (const [kind, count] of [["midterm", 6], ["final", 8]] as const) {
    for (const body of changes.get(`machine-learning-${kind}-v1`)!.after!) {
      assert.equal([...body.matchAll(/-practice\)/g)].length, count);
      assert.equal(body.includes("trees-uel-"), kind === "final");
      assert.ok(!body.includes("-code)") && !body.includes("::reading-answer"));
    }
  }
});
