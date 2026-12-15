import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { visualizationAuditUnits, visualizationExcerpt } from "../packages/db/prisma/learning-content/data-visualization/audit-readings";
import { dataVisualizationId as id } from "../packages/db/prisma/learning-content/data-visualization/model";
import { datavizAuditAdditions } from "./provision-dataviz-manual-audit";

test("Data Visualization pairs its six openings with matching excerpts and its 17 theory cases with solutions", () => {
  const additions = datavizAuditAdditions();
  assert.equal(additions.size, 31);
  assert.equal([...additions.keys()].filter((key) => key.includes("-textbook-")).length, 17);
  for (const unit of visualizationAuditUnits) {
    const module = `${id}-${unit}`;
    const { pdf } = visualizationExcerpt(unit);
    assert.ok(existsSync(`apps/web/public${pdf}`));
    for (const body of additions.get(module + "-introduction")!.after) {
      assert.ok(body.includes(pdf));
      assert.ok(body.includes("https://clauswilke.com/dataviz/"));
    }
    const group = courseReadingsWithNotes(id, [module]).groups.find(({ id }) => id === "data-visualization-textbook-excerpts");
    assert.deepEqual(group?.items.map(({ pdf }) => pdf), [pdf]);
  }
  for (const [key, { after }] of additions) {
    for (const text of after) {
      const graded = /-(review|midterm|final)$/.test(key);
      assert.equal(readingBlocks(text).some(({ kind }) => kind === "answer"), !graded);
      if (graded) assert.equal((text.match(/-textbook-chapter-practice-v1/g) ?? []).length, key.endsWith("midterm") ? 4 : key.endsWith("final") ? 6 : 1);
    }
  }
});
