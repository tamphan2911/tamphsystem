import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { bisAuditAdditions, bisEvidence } from "../packages/db/prisma/learning-content/business-information-systems/audit-evidence";
import { bisCourseId } from "../packages/db/prisma/learning-content/business-information-systems/model";
import { bisExcerpts } from "../packages/db/prisma/learning-content/business-information-systems/open-excerpts";
import { applyBisAuditAddition } from "./provision-bis-manual-audit";
import { buildBusinessInformationSystemsModules } from "./provision-business-information-systems";

test("all 28 published concept IDs get topic-specific practice and all eight introductions link the right UEL unit", () => {
  const additions = bisAuditAdditions();
  const modules = buildBusinessInformationSystemsModules();
  const sessions = modules.flatMap(({ sessions }) => sessions.create);
  const theory = sessions.filter(({ type }) => type === "LESSON_TEXT");
  const openings = sessions.filter(({ type }) => type === "LESSON_INTRODUCTION");
  assert.equal(theory.length, 28);
  assert.equal(openings.length, 8);
  assert.equal(Object.keys(additions).length, 37);
  assert.equal(Object.keys(bisEvidence).length, theory.length);
  for (const { id, content, contentVi } of theory) {
    const updates = additions[id!.slice(bisCourseId.length + 1)];
    assert.ok(updates, id);
    for (const lang of [0, 1] as const) {
      const old = (lang ? contentVi : content)!;
      const updated = applyBisAuditAddition(old, updates[lang], false, lang);
      assert.ok(updated.startsWith(old));
      assert.equal(applyBisAuditAddition(updated, updates[lang], false, lang), updated);
      const blocks = readingBlocks(updated);
      assert.equal(blocks.filter(({ kind }) => kind === "answer").length, 1, id);
    }
  }
  for (const open of openings) {
    const routes = additions[open.id!.slice(bisCourseId.length + 1)];
    for (const route of routes) {
      const ids = [...route.matchAll(/\/sessions\/([a-z-\d]+)/g)].map((x) => x[1]);
      assert.ok(ids.length >= 4);
      assert.ok(ids.every((id) => sessions.some((s) => s.id === id)));
    }
  }
  const groups = courseReadingsWithNotes(bisCourseId, modules.map(({ id }) => id)).groups;
  const excerpts = groups.find(({ id }) => id === "bis-open-textbook-excerpts")!;
  assert.equal(excerpts.items.length, 3);
  for (const [_, file] of Object.entries(bisExcerpts)) {
    const bytes = readFileSync("apps/web/public" + file.pdf);
    assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
    assert.ok(Object.values(additions).some((pair) => pair.every((text) => text.includes(file.pdf))));
  }
  const dryRun = additions["integration-textbook-chapter-practice-v1"];
  assert.ok(dryRun.every((text) => text.includes("GR-40") && !text.includes("GR-990")));
  assert.ok(!additions["cutover-capstone"]);
});
