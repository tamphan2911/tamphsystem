import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { webAuditReadings } from "../packages/db/prisma/learning-content/web-design-and-security/audit-readings";
import { webOpeningId } from "../packages/db/prisma/learning-content/web-design-and-security/opening-depth";
import { webManualAuditAdditions } from "./provision-web-manual-audit";

test("the defensive Web course openings assign the relevant local MDN excerpts", () => {
  const changes = webManualAuditAdditions();
  assert.equal(changes.size, 18);
  for (const key of Object.keys(webAuditReadings) as (keyof typeof webAuditReadings)[]) {
    const { href, source } = webAuditReadings[key];
    assert.ok(existsSync("apps/web/public" + href));
    assert.match(source, /^https:\/\/developer\.mozilla\.org\//);
    assert.ok(changes.get(webOpeningId(key))!.after.every((body) => body.includes(href)));
  }
});

test("the midterm and final link only separate chapter practice in scope", () => {
  const changes = webManualAuditAdditions();
  for (const [kind, count] of [["midterm", 5], ["final", 8]] as const) {
    for (const body of changes.get(`web-design-and-security-${kind}`)!.after) {
      assert.equal([...body.matchAll(/-practice\)/g)].length, count);
      assert.ok(!body.includes("::reading-answer"));
    }
  }
});
