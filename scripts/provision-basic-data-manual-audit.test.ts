import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { dataAudit, dataAuditPdf, type DataAuditUnit } from "../packages/db/prisma/learning-content/uel/basic-data-manual-audit";
import { basicDataAuditUpdates } from "./provision-basic-data-manual-audit";

const id = "basic-data-analysis-";
test("openings assign existing excerpts and practical exercises keep their answers behind the disclosure", () => {
  const changes = basicDataAuditUpdates();
  assert.equal(changes.size, 117);
  for (const unit of Object.keys(dataAudit) as DataAuditUnit[]) {
    const pdf = dataAuditPdf(unit);
    assert.ok(existsSync("apps/web/public" + pdf));
    for (const lang of [0, 1] as const) {
      assert.ok(changes.get(id + unit + "-textbook-introduction-v1")!("Theory", lang).includes(pdf));
      const render = changes.get(id + unit + "-uel-basic-data-" + unit + "-practice")!;
      const derived = render("Practice", lang);
      assert.equal(readingBlocks(derived).filter(({ kind }) => kind === "answer").length, 1);
      assert.equal(render(derived, lang), derived);
    }
  }
});

test("probability lab introduces expected cost in both languages and preserves the live graph", () => {
  const edit = basicDataAuditUpdates().get(id + "probability-uel-basic-data-probability-lab")!;
  for (const lang of [0, 1] as const) {
    const result = edit("Old theory\n\nCompare **first** and **second**.\n\n::study-lab uel-basic-data-probability", lang);
    assert.ok(result.includes(lang ? "chi phí kỳ vọng" : "expected cost"));
    assert.ok(!result.includes("Old theory"));
    assert.ok(readingBlocks(result).some(({ kind }) => kind === "directive"));
    assert.equal(edit(result, lang), result);
  }
});

test("the booking case reconciles the three denominators without exposing the result in the prompt", () => {
  const edit = basicDataAuditUpdates().get(id + "classification-classification-decision-memo")!;
  for (const lang of [0, 1] as const) {
    const body = edit(lang ? "## Nhiệm vụ\n\nCũ\n\n## Tiêu chí đối chiếu\n\nCũ" : "## Deliverable\n\nOld\n\n## Review criteria\n\nOld", lang);
    const blocks = readingBlocks(body);
    assert.equal(blocks.at(-1)?.kind, "answer");
    for (const v of ["30/120", "12/24", "12/30"]) {
      assert.ok(blocks.at(-1)!.content.includes(v));
      assert.ok(!blocks[0]!.content.includes(v));
    }
    assert.equal(edit(body, lang), body);
  }
});
