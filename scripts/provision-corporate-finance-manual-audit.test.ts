import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { courseReadingsWithNotes } from "../apps/web/sites/learn/lib/courseReadings";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { corporateAuditUnits, corporateExcerpt } from "../packages/db/prisma/learning-content/corporate-finance/audit-readings";
import { financeFinalScope, financeMidtermScope } from "../packages/db/prisma/learning-content/corporate-finance/exams";
import { corporateFinanceId as id } from "../packages/db/prisma/learning-content/corporate-finance/textbook";
import { corporateAuditAdditions } from "./provision-corporate-finance-manual-audit";
import {
  buildCorporateFinanceBudget, buildCorporateFinanceFoundations, buildCorporateFinanceLiquidity,
  buildCorporateFinanceRisk, buildCorporateFinanceStructure, buildCorporateFinanceTimeValue,
  buildCorporateFinanceValuation,
} from "./provision-corporate-finance";
import { applyQualityAddition } from "./provision-learn-quality-pass";

test("Corporate Finance teaching checks and excerpts match their actual unit routes", () => {
  const units = [
    buildCorporateFinanceFoundations(), buildCorporateFinanceTimeValue(), buildCorporateFinanceBudget(),
    buildCorporateFinanceRisk(), buildCorporateFinanceValuation(), buildCorporateFinanceStructure(),
    buildCorporateFinanceLiquidity(),
  ];
  const rows = units.flatMap(({ sessions }) => sessions!.create as {
    id: string; type: string; content: string; contentVi: string;
  }[]);
  const additions = corporateAuditAdditions();
  assert.equal(rows.length, 73);
  assert.equal(additions.size, 48);
  assert.equal(rows.filter(({ type }) => type === "LESSON_TEXT").length, 39);
  assert.equal(rows.filter(({ id, type }) => type === "LESSON_TEXT" && additions.has(id)).length, 32);
  const answers = (body: string) => readingBlocks(body).filter(({ kind }) => kind === "answer").length;
  for (const [target, addition] of additions) {
    if (target === `${id}-midterm` || target === `${id}-final`) continue;
    const row = rows.find((row) => row.id === target);
    assert.ok(row, target);
    for (const lang of [0, 1] as const) {
      const original = lang ? row.contentVi : row.content;
      const body = applyQualityAddition(original, addition, lang);
      assert.ok(body.includes(original), target);
      assert.equal(applyQualityAddition(body, addition, lang), body, target);
      const expected = row.type === "EXERCISE_QUIZ" ? 0 : 1;
      assert.equal(answers(addition.after[lang]), expected, target);
    }
  }
  const group = courseReadingsWithNotes(id, financeFinalScope).groups.find(({ id }) => id === "corporate-finance-textbook-excerpts");
  assert.equal(group?.items.length, corporateAuditUnits.length);
  for (const unit of corporateAuditUnits) {
    const { pdf, online } = corporateExcerpt(unit);
    const intro = additions.get(`${id}-${unit}-introduction`)!;
    assert.ok("before" in intro && intro.before?.every((text) => text.includes(pdf) && text.includes(online)));
    assert.ok(existsSync("apps/web/public" + pdf));
    assert.ok(rows.some(({ id: target }) => target === `${id}-${unit}-textbook-chapter-practice-v1`));
  }
  for (const [kind, scope] of [["midterm", financeMidtermScope], ["final", financeFinalScope]] as const) {
    for (const body of additions.get(`${id}-${kind}`)!.after) {
      assert.deepEqual([...body.matchAll(/\/sessions\/([^\)]+)-textbook-chapter-practice-v1/g)].map((m) => m[1]), scope);
      assert.equal(answers(body), 0);
    }
  }
});
