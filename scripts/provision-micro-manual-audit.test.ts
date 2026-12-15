import assert from "node:assert/strict";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { microLabChecks } from "../packages/db/prisma/learning-content/microeconomics/manual-audit-checks";
import { microManualAuditAdditions } from "./provision-micro-manual-audit";

test("the practice cases include all three worked solution steps, separated from the prompt", () => {
  const rows = microManualAuditAdditions();
  assert.equal(rows.size, 33);
  const drills = [...rows.values()].filter(({ given }) => given);
  assert.equal(drills.length, 9);
  for (const { given, addition } of drills) for (const lang of [0, 1] as const) {
    assert.ok(given![lang].trim());
    const blocks = readingBlocks(given![lang] + "\n\n" + addition.after![lang]);
    assert.deepEqual(blocks.map(({ kind }) => kind), ["text", "answer"]);
    assert.equal([...blocks[1]!.content.matchAll(/^### /gm)].length, 3);
  }
  assert.ok(microLabChecks["micro-elastic-revenue"][1][0].includes(((55 - 60) / 57.5 / (4 / 22)).toFixed(2).replace("-", "−")));
});

test("the midterm ends at monopoly, and the final includes all ten separate practice links", () => {
  for (const [kind, count] of [["midterm", 7], ["final", 10]] as const) {
    for (const body of microManualAuditAdditions().get(`microeconomics-${kind}-v1`)!.addition.after!) {
      assert.equal([...body.matchAll(/-textbook-chapter-practice-v1\)/g)].length, count);
      assert.ok(body.includes("-monopoly-textbook"));
      assert.equal(body.includes("-imperfect-textbook"), kind === "final");
      assert.equal(body.includes("-review-textbook"), kind === "final");
      assert.ok(!body.includes("::reading-answer"));
    }
  }
});
