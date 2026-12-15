import assert from "node:assert/strict";
import test from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { macroStudioInterpretation, type MacroStudioKey } from "../packages/db/prisma/learning-content/macroeconomics/studio-interpretation";
import { applyQualityAddition } from "./provision-learn-quality-pass";
import { macroOneManualAuditAdditions } from "./provision-macro-one-manual-audit";

test("each interactive lab stays intact and gains a distinct, expandable follow-up in both languages", () => {
  const additions = macroOneManualAuditAdditions();
  assert.equal(additions.size, 26);
  assert.equal([...additions.values()].filter((row) => row.practice).length, 16);
  for (const [id, addition] of additions) {
    if (!addition.practice) continue;
    const key = /-study-studios-v1-(macro-[a-z-]+)-lab$/.exec(id)![1] as MacroStudioKey;
    for (const lang of [0, 1] as const) {
      const { lab, practice } = macroStudioInterpretation(key, lang);
      const revised = applyQualityAddition(lab, addition, lang);
      assert.ok(revised.startsWith(lab));
      assert.equal(applyQualityAddition(revised, addition, lang), revised);
      const blocks = readingBlocks(revised);
      const answers = blocks.filter((block) => block.kind === "answer");
      assert.equal(answers.length, 1);
      assert.ok(!practice.includes(answers[0]!.content.trim()), key);
      assert.ok(blocks.some((block) => block.kind === "directive" && block.content === "::study-lab " + key));
    }
  }
});

test("each review and exam links only ungraded section practice in scope, not exam answers", () => {
  for (const [id, addition] of macroOneManualAuditAdditions()) {
    if (!addition.after) continue;
    const count = id.includes("midterm") ? 6 : id.includes("final") ? 8 : 1;
    for (const body of addition.after) {
      assert.equal([...body.matchAll(/-textbook-chapter-practice-v1\)/g)].length, count);
      assert.ok(!body.includes("::reading-answer"));
      if (count === 6) {
        assert.ok(!body.includes("-inflation-textbook"));
        assert.ok(!body.includes("-open-textbook"));
      }
      if (count === 1) assert.ok(body.includes(id.replace("-section-review-v1", "-textbook-chapter-practice-v1")));
    }
  }
});
