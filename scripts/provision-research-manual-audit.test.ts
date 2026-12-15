import assert from "node:assert/strict";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { researchExcerptPdf, researchMethodsId as id } from "../packages/db/prisma/learning-content/research-methods/textbook";
import { researchAuditAdditions } from "./provision-research-manual-audit";

test("four video pages and nine workshops get bilingual standalone solutions", () => {
  const changes = researchAuditAdditions();
  assert.equal(changes.size, 36);
  const solved = [...changes].filter(([, { after }]) => after[0].includes("::reading-answer"));
  assert.equal(solved.length, 13);
  for (const [session, { after }] of solved) {
    assert.notEqual(after[0], after[1]);
    for (const body of after) assert.equal(readingBlocks(body).filter(({ kind }) => kind === "answer").length, 1, session);
  }
  assert.equal(solved.filter(([session]) => session.includes("-watch-")).length, 4);
});

test("method and ethics excerpts are placed at point of use and assessments have rehearsal links", () => {
  const changes = researchAuditAdditions();
  for (const lang of [0, 1] as const) {
    assert.ok(changes.get(`${id}-methods-method-choice`)!.after[lang].includes(researchExcerptPdf("experimental")));
    assert.ok(changes.get(`${id}-foundations-project-prep-access-ethics`)!.after[lang].includes(researchExcerptPdf("ethics")));
    for (const [key, count] of [["midterm-v1", 7], ["final-v1", 9], ["final-project-v1", 4]] as const) {
      const text = changes.get(`${id}-${key}`)!.after[lang];
      assert.equal([...text.matchAll(/-workshop\)/g)].length, count);
      assert.ok(!text.includes("::reading-answer"));
    }
  }
});
