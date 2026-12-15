import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { companionPath } from "../packages/db/prisma/learning-content/coding-companions";
import { analyticsCapstone } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone";
import { dispatchProjectPlan, renderDispatchProject } from "../packages/db/prisma/learning-content/large-scale-data-analytics/capstone-companion";
import { bigDataAuditReadings } from "../packages/db/prisma/learning-content/large-scale-data-analytics/audit-readings";
import { bigDataAuditAdditions } from "./provision-big-data-manual-audit";

test("all openings have a versioned offline reading and assessments link to separate practice", () => {
  const changes = bigDataAuditAdditions();
  assert.equal(changes.size, 14);
  for (const [unit, reading] of Object.entries(bigDataAuditReadings)) {
    assert.ok(existsSync("apps/web/public" + reading.href));
    assert.match(reading.source, /\/3\.5\.10\//);
    assert.ok(changes.get(`large-scale-data-analytics-${unit}-introduction`)!.after.every((value) => value.includes(reading.href)));
  }
  assert.equal([...changes].filter(([key]) => key.endsWith("-review")).length, 6);
});

test("the Big Data graded project keeps only its starter and links separate practice", () => {
  for (const lang of [0, 1] as const) {
    const provided = lang ? analyticsCapstone.contentVi : analyticsCapstone.content;
    const rendered = renderDispatchProject(analyticsCapstone.id, provided, lang);
    assert.equal(renderDispatchProject(analyticsCapstone.id, rendered, lang), rendered);
    assert.deepEqual(readingBlocks(rendered).map(({ kind }) => kind), ["directive", "text"]);
    assert.ok(rendered.includes(companionPath(dispatchProjectPlan, lang)));
    assert.match(rendered, /rehearse-the-dispatch-brief-and-reproducibility-appendix/);
    assert.ok(!existsSync("apps/web/public" + companionPath(dispatchProjectPlan, lang, true)));
  }
});
