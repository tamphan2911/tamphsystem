import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { readingBlocks } from "../apps/web/sites/learn/lib/readingBlocks";
import { revisionFigures } from "../packages/db/prisma/learning-content/mining-depth/revision/figures";
import {
  miningWeightingConcept,
  miningWeightingPractice,
} from "../packages/db/prisma/learning-content/uel/data-mining-weighting-depth";

test("the original training CSV reproduces the practice solution under both conventions", () => {
  const csv = readFileSync("apps/web/public/course-materials/practice/data-mining/ticket-tokens.csv", "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1).map((line) => line.split(","));
  const training = rows.filter(([, split]) => split === "train").map(([, , text]) => text.split(" "));
  const query = rows.find(([id]) => id === "Q02")![2].split(" ");
  const terms = ["late", "refund", "password", "help"];
  assert.deepEqual(query.filter((term) => !terms.includes(term)), ["chargeback"]);
  const weights = terms.map((term) => {
    const df = training.filter((tokens) => tokens.includes(term)).length;
    const tf = query.filter((token) => token === term).length;
    return {
      unsmoothed: (tf * Math.log(training.length / df)).toFixed(3),
      smoothed: (tf * (1 + Math.log((training.length + 1) / (df + 1)))).toFixed(3),
    };
  });
  assert.deepEqual(weights.map(({ unsmoothed }) => unsmoothed), ["1.386", "0.000", "0.000", "0.000"]);
  assert.deepEqual(weights.map(({ smoothed }) => smoothed), ["3.022", "0.000", "0.000", "1.000"]);
  for (const lang of [0, 1] as const) {
    const concept = miningWeightingConcept(lang);
    assert.ok(concept.includes("study-data-mining-text-" + (lang ? "vi" : "en") + ".pdf"));
    assert.ok(concept.includes("mining-revision-weight-boundary"));
    assert.ok(concept.includes("clinic-vietnamese-text-features"));
    const practice = readingBlocks(miningWeightingPractice(lang));
    assert.equal(practice.filter(({ kind }) => kind === "answer").length, 1);
    for (const value of [weights[0].unsmoothed, weights[0].smoothed]) {
      const printed = lang ? value.replace(".", ",") : value;
      assert.ok(practice.some(({ kind, content }) => kind === "answer" && content.includes(printed)));
      assert.ok(!practice.some(({ kind, content }) => kind === "text" && content.includes(printed)));
    }
  }
});

test("the unequal-bin figure caption agrees with the plotted heights and areas", () => {
  const figure = revisionFigures["mining-revision-unequal-bins"];
  assert.equal(figure.kind, "plots");
  const rects = figure.panels[0].plot.frames[0].rects!;
  const area = rects.map(([left, right, bottom, top]) => Math.round(100 * (right - left) * (top - bottom)));
  assert.deepEqual(area, [20, 40, 40]);
  assert.equal(rects[2][3], rects[1][3] / 2);
  assert.ok(figure.caption[0].includes("third bar is half as high"));
  assert.ok(figure.caption[1].includes("cột thứ ba chỉ cao bằng một nửa"));
});
