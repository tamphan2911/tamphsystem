import assert from "node:assert/strict";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { investmentFinalScope } from "../packages/db/prisma/learning-content/financial-investment/exams";
import { investmentAuditAdditions } from "./provision-investment-manual-audit";

test("Financial Investment teaches matched bilingual cases and preserves graded preparation scope", () => {
  const additions = investmentAuditAdditions();
  assert.equal(additions.size, 44);
  const theory = [...additions].filter(([id]) => id.includes("-textbook-"));
  assert.equal(theory.length, 33);
  for (const [, { after }] of theory) {
    assert.notEqual(after[0], after[1]);
    for (const text of after) assert.deepEqual(readingBlocks(text).map(({ kind }) => kind), ["text", "answer"]);
  }
  for (const module of investmentFinalScope) {
    assert.ok(additions.get(`${module}-review`)!.after.every((text) => text.includes(`${module}-textbook-chapter-practice-v1`) && !text.includes("::reading-answer")));
  }
  for (const [kind, count] of [["midterm", 6], ["final", 8], ["capstone", 3]] as const) assert.ok(additions.get(`financial-investment-${kind}`)!.after.every((text) => (text.match(/chapter-practice-v1/g) ?? []).length === count));
});
