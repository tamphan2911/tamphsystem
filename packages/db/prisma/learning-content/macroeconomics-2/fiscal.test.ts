import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { debtPath, type DebtYear } from "./fiscal-path";
import { macroTwoFiscal } from "./fiscal";
import { macroTwoPractice } from "./model";

const round = (value: number) => Number(value.toFixed(2));

test("debt reconciliation uses current GDP and does not confuse a ratio with a stock", () => {
  const year = {
    nominalRate: 0.04,
    nominalGrowth: 0.1,
    primaryBalance: 0,
    stockFlow: 0,
  };
  assert.equal(round(debtPath(60, [year])[0]!.ratio), 56.73);
  assert.equal(round(60 * (1 + year.nominalRate)), 62.4);
  const changed = {
    ...year,
    nominalGrowth: 0.02,
    primaryBalance: 1.5,
    stockFlow: 0.5,
  };
  const [result] = debtPath(60, [changed]);
  assert.equal(round(result!.ratio), 60.18);
  assert.equal(round(result!.stabilizingBalance), 1.68);
  assert.ok(debtPath(60, [{ ...changed, stockFlow: 0 }])[0]!.ratio < 60);
});

test("the fiscal handout reconciles all three paths and the growth sensitivity", () => {
  const path = macroTwoPractice + "/debt-scenarios.csv";
  assert.ok(isLessonPracticeFile(path));
  const url = new URL("../../../../../apps/web/public" + path, import.meta.url);
  const rows = readFileSync(url, "utf8").trim().split(/\r?\n/).slice(1);
  const paths = new Map<string, DebtYear[]>();
  for (const row of rows) {
    const [key, ...values] = row.split(",");
    const [year, nominalRate, nominalGrowth, primaryBalance, stockFlow] =
      values.map(Number) as [number, number, number, number, number];
    const group = paths.get(key!) ?? [];
    assert.equal(year, group.length + 1);
    group.push({ nominalRate, nominalGrowth, primaryBalance, stockFlow });
    paths.set(key!, group);
  }
  const expected = {
    baseline: [61, 59.31],
    "slow-growth": [62.38, 62.81],
    "other-flows": [61, 60.81],
  };
  for (const [key, result] of Object.entries(expected))
    assert.deepEqual(
      debtPath(60, paths.get(key)!).map((step) => round(step.ratio)),
      result,
    );
  const slow = paths.get("slow-growth")!;
  const sensitivity = debtPath(60, [
    slow[0]!,
    { ...slow[1]!, nominalGrowth: 0.06 },
  ])[1]!;
  assert.equal(round(sensitivity.ratio), 60.39);
  assert.equal(round(sensitivity.stabilizingBalance), -0.59);
  assert.equal(macroTwoFiscal.lessons.length, 4);
  for (const lesson of macroTwoFiscal.lessons) {
    assert.ok(lesson.completionCheck);
    for (const body of [lesson.content, lesson.contentVi]) {
      assert.equal(body.includes(path), lesson.type === "LESSON_WORKSHOP");
      assert.match(body, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(body, /https:\/\/(?:books\.core-econ\.org|www\.imf\.org)\//);
    }
  }
});
