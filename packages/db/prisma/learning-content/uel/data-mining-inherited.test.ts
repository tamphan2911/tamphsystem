import assert from "node:assert/strict";
import { test } from "node:test";
import { miningInheritedUpdates } from "./data-mining-inherited";
import { miningDecisionMemoUpdates } from "./data-mining-decision-memos";
import memoStock from "./data-mining-decision-memos-stock.json";
import stock from "./data-mining-inherited-stock.json";
import { miningReadings } from "./data-mining-readings";
import {
  miningTeachingExtensionUpdates,
  miningTeachingUpdates,
} from "./data-mining-teaching";

const lessons = miningInheritedUpdates();
const lookup = (key: string, track: "concept" | "worked" | "practice") => {
  const row = lessons.find(({ id }) => id === `data-mining-${key}-${track}`);
  assert.ok(row, key);
  return row;
};
const evidence = (
  key: string,
  track: "worked" | "practice",
  expected: RegExp,
) => assert.match(lookup(key, track).content, expected);

test("nine section memos provide bilingual inputs and an independently checkable answer", () => {
  const rows = miningDecisionMemoUpdates();
  assert.equal(rows.length, 9);
  assert.deepEqual(
    rows.map(({ id }) => id).sort(),
    Object.keys(memoStock).sort(),
  );
  for (const { content, contentVi } of rows) {
    assert.match(content, /## Case file[\s\S]+::reading-answer/);
    assert.match(contentVi, /## Hồ sơ tình huống[\s\S]+::reading-answer/);
  }
  const fees = [0, 5000, 4000, 6000, 500000];
  assert.equal(
    fees.reduce((a, b) => a + b),
    515000,
  );
  assert.equal(fees.reduce((a, b) => a + b) / fees.length, 103000);
  assert.match(
    rows.find((r) => r.id.includes("-preparation-"))!.content,
    /515,000 VND, observed mean 103,000/,
  );
  const cost = (alerts: number, tp: number) => alerts - tp + (20 - tp) * 3;
  assert.deepEqual([cost(30, 15), cost(20, 12), cost(0, 0)], [30, 32, 60]);
  assert.match(
    rows.find((r) => r.id.includes("-evaluation-"))!.content,
    /cost 32 and workload 20/,
  );
  assert.equal((34 + 8) / 50, 0.84);
  assert.match(
    rows.find((r) => r.id.includes("-text-"))!.content,
    /42\/50=84%/,
  );
});

test("all inherited topic paths have distinct work and all original readings remain assigned once", () => {
  assert.deepEqual(
    lessons.map(({ id }) => id).sort(),
    Object.keys(stock).sort(),
  );
  assert.equal(lessons.length, 81);
  const all = [
    ...lessons,
    ...miningTeachingUpdates(),
    ...miningTeachingExtensionUpdates(),
  ];
  assert.equal(all.length, 108);
  assert.equal(new Set(all.map(({ id }) => id)).size, 108);
  for (const { id, content, contentVi } of lessons) {
    assert.doesNotMatch(
      content,
      /Propose one check|Identify one condition|Write a decision and name/,
    );
    assert.notEqual(content, contentVi);
    if (id.endsWith("-practice")) {
      assert.match(
        content,
        /::reading-answer\n\n\S[\s\S]+::end-reading-answer/,
      );
      assert.match(
        contentVi,
        /::reading-answer\n\n\S[\s\S]+::end-reading-answer/,
      );
    }
  }
  for (const [key, assignment] of Object.entries(miningReadings)) {
    const row = lessons.find(({ id }) => id === "data-mining-" + key);
    if (!row || !assignment) continue;
    assert.ok(
      row.content.includes(assignment[1]) &&
        row.contentVi.includes(assignment[1]),
    );
    assert.equal(
      lessons.filter(({ content }) => content.includes(assignment[1])).length,
      1,
    );
  }
});

test("metrics in the decision, verification and chart cases follow the stated denominators", () => {
  const pointGap = 100 * (8 / 100 - 9 / 300);
  assert.ok(Math.abs(pointGap - 5) < 1e-10);
  evidence(
    "workflow-evidence",
    "practice",
    /8% versus 3%, exactly 5 percentage points/,
  );
  const [accounts, late, queue, hits] = [120, 6, 10, 4];
  assert.deepEqual(
    [
      (accounts - late) / accounts,
      hits / queue,
      Math.round((hits / late) * 1000) / 10,
    ],
    [0.95, 0.4, 66.7],
  );
  evidence("workflow-decision", "practice", /114\/120=95%.*4\/10=40%.*66\.7%/);
  const [attempts, failures] = [
    [100, 400, 300, 200],
    [6, 8, 12, 0],
  ];
  assert.equal(
    failures.reduce((a, b) => a + b) / attempts.reduce((a, b) => a + b),
    0.026,
  );
  evidence("visualization-time-plots", "practice", /26\/1,000=2\.6%/);
  assert.deepEqual(
    [4, 3, 3].map((count, i) => (count / 10 / [4, 6, 10][i]!).toFixed(2)),
    ["0.10", "0.05", "0.03"],
  );
  evidence("visualization-distribution", "practice", /0\.10, 0\.05 and 0\.03/);
});

test("worked distances, miss rates and residuals can be recomputed", () => {
  assert.deepEqual(
    [
      [3, 3],
      [5, 0],
      [2, 2],
    ].map(([x, y]) => [x! ** 2 + y! ** 2, x! + y!]),
    [
      [18, 6],
      [25, 5],
      [8, 4],
    ],
  );
  evidence("similarity-distance", "worked", /A=√18≈4\.24, B=5/);
  const matrix = (
    actual: number,
    positive: number,
    hits: number,
    count: number,
  ) => [
    hits,
    positive - hits,
    actual - hits,
    count - actual - (positive - hits),
  ];
  assert.deepEqual(matrix(10, 12, 8, 40), [8, 4, 2, 26]);
  evidence("evaluation-matrix", "practice", /TP=8, FP=4, FN=2, TN=26/);
  const errors = [-5, 0, 5, 15];
  assert.equal(
    errors.reduce((a, b) => a + Math.abs(b), 0) / errors.length,
    6.25,
  );
  assert.equal(
    Math.sqrt(errors.reduce((a, b) => a + b * b, 0) / errors.length).toFixed(2),
    "8.29",
  );
  evidence("evaluation-regression", "practice", /6\.25.+8\.29 minutes/);
  const modelA = [3, 4, 5, 4, 6, 2],
    modelB = [4, 3, 5, 8, 6, 4];
  assert.equal(
    (modelA.slice(0, 5).reduce((a, b) => a + b) + modelB[5]!) / 6,
    26 / 6,
  );
  evidence("evaluation-comparison", "practice", /26\/6≈4\.33/);
});

test("event and text reporting retain their observation unit", () => {
  const events = new Map([
    ["C1", "S1"],
    ["C1", "S1"],
    ["C2", "S1"],
    ["C3", "S2"],
    ["C4", "S2"],
    ["C5", "S3"],
  ]);
  assert.equal(events.size, 5);
  assert.equal(new Set(events.values()).size / 4, 0.75);
  evidence(
    "web-event",
    "practice",
    /Five distinct clicks across three sessions.*3\/4=75%/,
  );
  const phrase = "chưa nhận tiền".split(" ");
  assert.deepEqual(
    phrase.slice(0, -1).map((word, i) => word + " " + phrase[i + 1]),
    ["chưa nhận", "nhận tiền"],
  );
  assert.equal(((97 / 110) * 100).toFixed(1), "88.2");
  evidence("text-text-evaluation", "practice", /7\/10=70%.*97\/110≈88\.2%/);
});
