import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { mixtapeExcerpt, mixtapeExcerptUnits, staggeredGuide } from "../packages/db/prisma/learning-content/econometrics-2/audit-readings";
import { econometricsTwoAuditAdditions } from "./provision-econometrics-two-manual-audit";

test("Econometrics II binds nine downloadable readings and the live staggered guide to their own openings", () => {
  const additions = econometricsTwoAuditAdditions();
  assert.equal(additions.size, 75);
  const theory = [...additions].filter(([id]) => id.includes("-textbook-"));
  assert.equal(theory.length, 53);
  for (const [, { after }] of theory) {
    assert.notEqual(after[0], after[1]);
    for (const text of after) assert.deepEqual(readingBlocks(text).map(({ kind }) => kind), ["text", "answer"]);
  }
  for (const unit of mixtapeExcerptUnits) {
    const module = `econometrics-2-${unit}`;
    const { pdf } = mixtapeExcerpt(unit);
    assert.ok(existsSync(`apps/web/public${pdf}`));
    const group = courseReadingsWithNotes("econometrics-2", [module]).groups.find(({ id }) => id === "econometrics-ii-textbook-excerpts");
    assert.deepEqual(group?.items.map(({ pdf }) => pdf), [pdf]);
    assert.ok(additions.get(`${module}-introduction`)!.after.every((text) => text.includes(pdf)));
  }
  assert.ok(additions.get("econometrics-2-staggered-adoption-introduction")!.after.every((text) => text.includes(staggeredGuide) && !text.includes(".pdf")));
  assert.ok(additions.get("econometrics-2-applied-time-series-introduction")!.after.every((text) => text.includes("econometrics-hanck-time.pdf")));
  for (const [kind, count] of [["midterm", 7], ["final", 10]] as const) assert.ok(additions.get(`econometrics-2-${kind}`)!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === count));
});
