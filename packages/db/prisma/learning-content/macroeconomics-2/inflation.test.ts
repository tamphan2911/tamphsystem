import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { inflationPath, type InflationQuarter } from "./inflation-path";
import { macroTwoInflation } from "./inflation";
import { macroTwoPractice } from "./model";

const rounded = (values: number[]) => values.map((n) => Number(n.toFixed(6)));
const readPath = (input: ReturnType<typeof inflationPath>) =>
  rounded(input.map((q) => q.inflation));
const loss = (input: ReturnType<typeof inflationPath>) =>
  rounded([input.reduce((sum, q) => sum + Math.max(0, -q.gap), 0)])[0];
const quarter = (costPressure: number, demandGap = 0): InflationQuarter => ({
  costPressure,
  demandGap,
});

test("one temporary shock produces distinct expectation and response paths", () => {
  const inputs = [quarter(3), quarter(0), quarter(0)];
  assert.deepEqual(readPath(inflationPath(inputs, 0.2, 0)), [5, 2.6, 2.12]);
  assert.deepEqual(readPath(inflationPath(inputs, 0.8, 0)), [5, 4.4, 3.92]);
  assert.deepEqual(readPath(inflationPath(inputs, 0.8, 0.8)), [5, 3.2, 2.48]);
  assert.deepEqual(readPath(inflationPath(inputs, 0.8, 0.4)), [5, 3.8, 3.08]);
  assert.deepEqual(
    readPath(inflationPath([quarter(3), quarter(0, -1)], 0.8, 0.8)),
    [5, 2.7],
  );
  for (const [rho, next] of [
    [0.2, 3.6],
    [0.8, 5.4],
  ]) {
    assert.deepEqual(
      readPath(inflationPath([quarter(3), quarter(1)], rho!, 0)),
      [5, next],
    );
  }
});

test("the inflation workshop links only its own practice data and its policy comparisons reconcile", () => {
  const file = "inflation-scenarios.csv";
  const path = macroTwoPractice + "/" + file;
  assert.ok(isLessonPracticeFile(path));
  const url = new URL("../../../../../apps/web/public" + path, import.meta.url);
  const source = readFileSync(url, "utf8").trim().split(/\r?\n/);
  const labs = new Map<
    string,
    { inputs: InflationQuarter[]; rho: number; gamma: number }
  >();
  for (const row of source.slice(1)) {
    const [scenario, ...values] = row.split(",");
    const [q, d, s, rho, gamma] = values.map(Number) as [
      number,
      number,
      number,
      number,
      number,
    ];
    const lab = labs.get(scenario!) ?? { inputs: [], rho, gamma };
    assert.equal(q, lab.inputs.length + 1);
    assert.equal(lab.rho, rho);
    assert.equal(lab.gamma, gamma);
    lab.inputs.push(quarter(s, d));
    labs.set(scenario!, lab);
  }
  assert.equal(labs.size, 3);
  const run = (key: string, override?: number) => {
    const { inputs, rho, gamma } = labs.get(key)!;
    assert.equal(inputs.length, 4);
    return inflationPath(inputs, rho, override ?? gamma);
  };
  assert.deepEqual(readPath(run("cost-slow")), [3, 2.4, 2.16, 2.064]);
  assert.deepEqual(readPath(run("demand-only")), [3, 2.9, 2.36, 2.144]);
  assert.deepEqual(readPath(run("cost-anchored")), [3, 2, 2, 2]);
  assert.deepEqual(readPath(run("cost-slow", 0.4)), [3, 2.6, 2.36, 2.216]);
  assert.equal(loss(run("cost-slow")), 1.248);
  assert.equal(loss(run("cost-slow", 0.4)), 0.784);
  assert.equal(run("cost-slow")[0]!.gap, 0);
  assert.equal(run("demand-only")[0]!.gap, 2);
  assert.equal(macroTwoInflation.lessons.length, 4);
  for (const session of macroTwoInflation.lessons) {
    const workshop = session.type === "LESSON_WORKSHOP";
    for (const content of [session.content, session.contentVi]) {
      assert.equal(content.includes(path), workshop);
      assert.match(content, /::reading-answer[\s\S]+::end-reading-answer/);
      assert.match(
        content,
        /https:\/\/books\.core-econ\.org\/the-economy\/macroeconomics\//,
      );
    }
    assert.ok(session.completionCheck);
    assert.equal(session.completionCheck.options.length, 3);
  }
});
