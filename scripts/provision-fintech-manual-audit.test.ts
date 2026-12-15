import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { fintechAuditFigures } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/audit-figures";
import { fintechAuditUnits, fintechExcerpt, fintechExcerptUnits } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/audit-readings";
import { fintechCourseId as id } from "../packages/db/prisma/learning-content/fintech-entrepreneurship/model";
import { buildFintechModules } from "./provision-fintech-entrepreneurship";
import { fintechAuditAdditions, placeFintechAuditFigure } from "./provision-fintech-manual-audit";

test("FinTech study links are scoped, bilingual, and point to existing excerpts or matching ungraded sessions", () => {
  const rows = new Map(buildFintechModules().flatMap(({ sessions }) => sessions.create).map((row) => [row.id, row]));
  const additions = fintechAuditAdditions();
  for (const unit of fintechAuditUnits) {
    const body = additions.get(`${id}-${unit}-introduction`)!.after;
    for (const language of body) assert.ok(readingBlocks(language).some(({ kind }) => kind === "answer"));
  }
  for (const [target, { after }] of additions) {
    assert.ok(rows.has(target));
    if (!(rows.get(target)?.assessmentKind || target.endsWith("capstone"))) continue;
    const paths = after.map((body) => [...body.matchAll(/\/sessions\/([^ )]+)/g)].map((link) => link[1]));
    assert.deepEqual(paths[0], paths[1]);
    assert.equal(paths[0]!.length, target.endsWith("midterm") ? 6 : target.endsWith("final") ? 8 : target.endsWith("capstone") ? 4 : 1);
    for (const path of paths[0]!) assert.equal(rows.get(path)?.type, "LESSON_EXPLORATION");
    assert.ok(!after.some((body) => body.includes("::reading-answer")));
  }
  for (const unit of fintechExcerptUnits) {
    const { pdf } = fintechExcerpt(unit);
    assert.ok(existsSync(`apps/web/public${pdf}`));
    assert.ok(additions.get(`${id}-${unit}-introduction`)!.after.every((body) => body.includes(pdf)));
  }
  const group = courseReadingsWithNotes(id, [id + "-funding"]).groups.find((item) => item.id === "fintech-open-textbook-excerpts");
  assert.deepEqual(group?.items.map((item) => item.pdf), [fintechExcerpt("funding").pdf]);
});

test("figures follow their worked examples in both languages", () => {
  const rows = new Map(buildFintechModules().flatMap(({ sessions }) => sessions.create).map((row) => [row.id, row]));
  for (const [key, figure] of Object.entries(fintechAuditFigures)) {
    const lesson = rows.get(figure.target.id)!;
    for (const lang of [0, 1] as const) {
      const text = placeFintechAuditFigure((lang ? lesson.contentVi : lesson.content)!, key, lang);
      const blocks = readingBlocks(text);
      const i = blocks.findIndex(({ kind, content }) => kind === "directive" && content.includes(key));
      assert.ok(i > 0);
      assert.match(blocks[i - 1]!.content, lang ? /Ví dụ có lời giải/ : /Worked example/);
      assert.equal(placeFintechAuditFigure(text, key, lang), text);
    }
  }
});
