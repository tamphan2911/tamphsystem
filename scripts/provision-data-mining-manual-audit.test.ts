import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { miningAuditExcerpt, miningAuditUnits } from "../packages/db/prisma/learning-content/mining-depth/manual-readings";
import { miningTextWorksheet } from "../packages/db/prisma/learning-content/mining-depth/manual-workflow";
import { miningManualAdditions, reviseMiningCutoff } from "./provision-data-mining-manual-audit";

test("Data Mining openings, new checks and assessments stay scoped and bilingual", () => {
  const additions = miningManualAdditions();
  const ids = miningAuditUnits.map((unit) => "data-mining-" + unit);
  const library = courseReadingsWithNotes("data-mining", ids);
  const group = library.groups.find(({ id }) => id === "data-mining-textbook-excerpts");
  assert.equal(group?.items.length, 9);
  for (const unit of miningAuditUnits) {
    const { source, pdf } = miningAuditExcerpt(unit);
    assert.ok(existsSync("apps/web/public" + pdf));
    for (const lang of [0, 1] as const) {
      const update = additions.get(`data-mining-${unit}-${unit}-brief`)!;
      const base = `Read\n\n## ${lang ? "Tài liệu đọc và nguồn" : "Readings and sources"}`;
      const body = update(base, lang);
      assert.ok(body.includes(pdf) && body.includes(source));
      assert.equal(update(body, lang), body);
    }
  }
  const assessments = [
    ...ids.map((id) => [`${id}-section-review-v1`, [id]] as const),
    ["data-mining-midterm-v1", ids.slice(0, 6)],
    ["data-mining-final-v1", ids],
  ] as const;
  for (const [id, scope] of assessments) {
    for (const lang of [0, 1] as const) {
      const body = additions.get(id)!("Overview", lang);
      assert.deepEqual([...body.matchAll(/\/sessions\/([^\)]+)-textbook-chapter-practice-v1/g)].map((m) => m[1]), scope);
      assert.ok(readingBlocks(body).every(({ kind }) => kind === "text"));
    }
  }
  for (const [id, update] of additions) {
    if (!/-textbook-|-watch-|-partition-concept$/.test(id)) continue;
    for (const lang of [0, 1] as const)
      assert.equal(readingBlocks(update("Theory", lang)).filter(({ kind }) => kind === "answer").length, 1, id);
  }
});

test("the text worksheet keeps the added counts in its solution and the cutoff respects edited theory", () => {
  const update = miningManualAdditions().get("data-mining-text-uel-mining-text-code")!;
  for (const lang of [0, 1] as const) {
    const { before, old } = miningTextWorksheet;
    const text = update(`${before[lang]}\n\n::reading-answer\n${old[lang]}\n::end-reading-answer`, lang);
    assert.ok(readingBlocks(text).find(({ kind }) => kind === "answer")?.content.includes("[1, 1, 0]"));
    assert.ok(readingBlocks(text).find(({ kind }) => kind === "text")?.content.includes("not charge again"));
    assert.equal(update(text, lang), text);
    const custom = lang ? "Chỉnh sửa riêng\n\n## Ví dụ và bài kiểm tra nhanh" : "Instructor edit\n\n## Worked examples and checks";
    assert.equal(reviseMiningCutoff(custom, lang), custom);
  }
});
