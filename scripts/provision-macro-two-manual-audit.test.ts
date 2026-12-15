import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { macroTwoAuditUnits, macroTwoExcerpt } from "../packages/db/prisma/learning-content/macroeconomics-2/audit-readings";
import { macroTwoAuditAdditions } from "./provision-macro-two-manual-audit";

test("Macroeconomics II assigns focused readings, localized transfer checks and preparation scoped to each assessment", () => {
  const additions = macroTwoAuditAdditions();
  assert.equal(additions.size, 40);
  const theory = [...additions].filter(([id]) => id.includes("-textbook-"));
  assert.equal(theory.length, 21);
  for (const [, { after }] of theory) {
    assert.notEqual(after[0], after[1]);
    for (const text of after) assert.deepEqual(readingBlocks(text).map(({ kind }) => kind), ["text", "answer"]);
  }
  for (const unit of macroTwoAuditUnits) {
    const module = `macroeconomics-2-${unit}`;
    const { pdf } = macroTwoExcerpt(unit);
    const group = courseReadingsWithNotes("macroeconomics-2", [module]).groups.find(({ id }) => id === "macroeconomics-ii-textbook-excerpts");
    assert.ok(existsSync(`apps/web/public${pdf}`));
    assert.deepEqual(group?.items.map(({ pdf }) => pdf), [pdf]);
    assert.ok(additions.get(`${module}-introduction`)!.after.every((text) => text.includes(pdf) && text.includes("books.core-econ.org") && !text.includes("0-3-contents.html")));
    assert.ok(additions.get(`${module}-review`)!.after.every((text) => text.includes(`${module}-textbook-chapter-practice-v1`) && !text.includes("::reading-answer")));
  }
  assert.ok(additions.get("macroeconomics-2-midterm")!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === 6 && !/crisis-textbook|growth-textbook/.test(text)));
  assert.ok(additions.get("macroeconomics-2-final")!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === 8));
  assert.ok(additions.get("macroeconomics-2-policy-memo")!.after.every((text) => text.includes("-growth-policy-memo-practice-v1") && !text.includes("::reading-answer")));
});
