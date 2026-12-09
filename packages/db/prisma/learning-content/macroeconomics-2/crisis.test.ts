import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { crisisCase } from "./crisis-model";
import { macroTwoCrisis } from "./crisis";
import { macroTwoPractice } from "./model";

test("crisis worksheet reconciles the original mark-down, fire sale and forms of support", () => {
  const path = macroTwoPractice + "/crisis-scenarios.csv";
  assert.ok(isLessonPracticeFile(path));
  const data = new URL(
    "../../../../../apps/web/public" + path,
    import.meta.url,
  );
  const results = Object.fromEntries(
    readFileSync(data, "utf8")
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((row) => {
        const [name, ...numbers] = row.split(",");
        const [
          collateral,
          haircut,
          maturingFunding,
          cash,
          salePrice,
          equity,
          loan,
          injection,
        ] = numbers.map(Number) as [
          number,
          number,
          number,
          number,
          number,
          number,
          number,
          number,
        ];
        const result = crisisCase(
          { collateral, haircut, maturingFunding, cash, salePrice, equity },
          loan,
          injection,
        );
        const repaidToPrivateBank = maturingFunding - result.privateRoll;
        return [
          name,
          [
            result.privateRoll,
            result.fundingGap,
            result.forcedSale,
            result.loss,
            result.endingEquity,
            repaidToPrivateBank,
          ].map((value) => Number(value.toFixed(2))),
        ];
      }),
  );
  assert.deepEqual(results, {
    baseline: [80, 0, 0, 0, 8, 0],
    haircut: [65, 10, 13.33, 3.33, 4.67, 15],
    "liquidity-backstop": [65, 10, 0, 0, 8, 15],
    "cash-equity": [65, 10, 0, 0, 18, 15],
    "mark-down-and-haircut": [58.5, 16.5, 22, 5.5, -7.5, 21.5],
  });
  assert.equal(macroTwoCrisis.lessons.length, 4);
  for (const lesson of macroTwoCrisis.lessons) {
    assert.ok(lesson.completionCheck);
    for (const body of [lesson.content, lesson.contentVi]) {
      assert.equal(body.includes(path), lesson.type === "LESSON_WORKSHOP");
      assert.match(body, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(
        body,
        /https:\/\/books\.core-econ\.org\/the-economy\/macroeconomics\/08-/,
      );
    }
  }
});
