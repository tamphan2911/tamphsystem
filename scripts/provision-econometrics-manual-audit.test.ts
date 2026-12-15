import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { econometricsAuditExcerpt, econometricsAuditUnits } from "../packages/db/prisma/learning-content/econometrics/audit-readings";
import { econometricsAuditAdditions } from "./provision-econometrics-manual-audit";

test("Econometrics has an independent bilingual check per theory lesson and exact excerpts per opening", () => {
  const additions = econometricsAuditAdditions();
  assert.equal(additions.size, 63);
  const theory = [...additions].filter(([id]) => id.includes("-textbook-"));
  assert.equal(theory.length, 43);
  for (const [, { after }] of theory) {
    assert.notEqual(after[0], after[1]);
    for (const text of after) assert.deepEqual(readingBlocks(text).map(({ kind }) => kind), ["text", "answer"]);
  }
  for (const unit of econometricsAuditUnits) {
    const module = `econometrics-${unit}`;
    const { pdf } = econometricsAuditExcerpt(unit);
    assert.ok(existsSync(`apps/web/public${pdf}`));
    const sidebar = courseReadingsWithNotes("econometrics", [module]).groups.find(({ id }) => id === "econometrics-i-textbook-excerpts");
    assert.deepEqual(sidebar?.items.map(({ pdf }) => pdf), [pdf]);
    assert.ok(additions.get(`${module}-introduction`)!.after.every((text) => text.includes(pdf)));
    assert.ok(additions.get(`${module}-review`)!.after.every((text) => text.includes(`${module}-textbook-chapter-practice-v1`) && !text.includes("::reading-answer")));
  }
  assert.ok(additions.get("econometrics-midterm")!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === 6));
  assert.ok(additions.get("econometrics-final")!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === 9));
});
