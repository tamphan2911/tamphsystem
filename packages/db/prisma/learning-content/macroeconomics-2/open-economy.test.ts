import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  floatingSpot,
  fxDemand,
  impliedDomesticReturn,
  impliesSpot,
} from "./open-economy-model";
import { macroTwoOpen } from "./open-economy";
import { macroTwoPractice } from "./model";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9);
const round = (n: number) => Number(n.toFixed(2));

test("rates match dates and currency under the exact UIP benchmark", () => {
  near(impliedDomesticReturn(25, 25.5, 0.04), 0.0608);
  near(impliedDomesticReturn(25, 24.5, 0.05), 0.029);
  near(impliedDomesticReturn(25, 25, 0.045), 0.045);
  near(impliedDomesticReturn(25, 25.5, 0.045), 0.0659);
  assert.equal(round(impliesSpot(25.5, 0.06, 0.0608)), 25.48);
  assert.equal(round(impliesSpot(25, 0.045, 0.03)), 25.36);
  assert.equal(round((((27 / 25) * 1.02) / 1.1 - 1) * 100), 0.15);
});

test("the separate intervention model preserves the reserve floor and tracks unmet demand", () => {
  const path = macroTwoPractice + "/exchange-regimes.csv";
  assert.ok(isLessonPracticeFile(path));
  const url = new URL("../../../../../apps/web/public" + path, import.meta.url);
  const rows = readFileSync(url, "utf8").trim().split(/\r?\n/).slice(1);
  const cases: Record<string, number[][]> = {};
  for (const row of rows) {
    const [key, period, regime, foreign, domestic, peg] = row.split(",");
    const history = cases[key!] ?? (cases[key!] = []);
    assert.equal(Number(period), history.length + 1);
    const [i, iStar] = [Number(domestic), Number(foreign)];
    const spot = regime === "float" ? floatingSpot(i, iStar) : Number(peg);
    const excess = fxDemand(spot, i, iStar);
    const prior = history.at(-1)?.[1] ?? 20;
    const sale = Math.min(prior - 5, excess);
    history.push([spot, prior - sale, excess - sale]);
  }
  assert.deepEqual(cases, {
    "float-hold": [
      [28, 20, 0],
      [28, 20, 0],
    ],
    "peg-hold": [
      [25, 8, 0],
      [25, 5, 9],
    ],
    "peg-match": [
      [25, 20, 0],
      [25, 20, 0],
    ],
    "peg-partial": [
      [25, 14, 0],
      [25, 8, 0],
    ],
  });
  near(fxDemand(25, 3.5625, 4.5), (20 - 5) / 2);
  assert.equal(macroTwoOpen.lessons.length, 4);
  for (const lesson of macroTwoOpen.lessons) {
    assert.ok(lesson.completionCheck);
    for (const body of [lesson.content, lesson.contentVi]) {
      assert.equal(body.includes(path), lesson.type === "LESSON_WORKSHOP");
      assert.match(body, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(
        body,
        /https:\/\/books\.core-econ\.org\/the-economy\/macroeconomics\/07-/,
      );
    }
  }
});
