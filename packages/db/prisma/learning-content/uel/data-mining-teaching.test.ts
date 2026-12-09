import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import { miningTeaching, miningTeachingUpdates } from "./data-mining-teaching";
import fingerprints from "./data-mining-teaching-stock.json";

const practicePath = "/course-materials/practice/data-mining/";
const asset = (name: string) =>
  readFileSync(
    new URL(
      "../../../../../apps/web/public" + practicePath + name,
      import.meta.url,
    ),
    "utf8",
  );
const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0);
const csv = (name: string) =>
  asset(name)
    .trimEnd()
    .split(/\r?\n/)
    .slice(1)
    .map((row) => row.split(","));

test("the missing-value case retains zeros and uses the frozen training fill", () => {
  const rows = csv("return-handling-audit.csv");
  const times = (cohort: string) =>
    rows
      .filter(([, key]) => key === cohort)
      .map(([, , , time]) => (time === "" ? null : Number(time)));
  const january = times("jan");
  const february = times("feb");
  const observed = (times: (number | null)[]) =>
    times.filter((time) => time !== null).sort((a, b) => a - b);
  const training = observed(january);
  const fill = (training[4]! + training[5]!) / 2;
  assert.equal(january.length - training.length, 2);
  assert.equal(training[0], 0);
  assert.equal(sum(training) / training.length, 14);
  assert.equal(fill, 7);
  assert.equal(february.length - observed(february).length, 1);
  assert.equal(sum(observed(february)), 54);
  assert.deepEqual(
    february.map((time) => time ?? fill),
    [0, 7, 12, 7, 15, 20],
  );
});

test("the threshold case reproduces the confusion matrices and group denominators", () => {
  const rows = csv("return-score-thresholds.csv").map(
    ([id, zone, score, actual]) => ({
      id,
      zone,
      score: Number(score),
      actual: Number(actual),
    }),
  );
  const tally = (threshold: number) => {
    const counts = [0, 0, 0, 0];
    for (const { score, actual } of rows) {
      const index =
        score >= threshold ? (actual === 1 ? 0 : 1) : actual === 1 ? 2 : 3;
      counts[index]!++;
    }
    return counts;
  };
  assert.deepEqual([0.75, 0.7, 0.6, 0.71].map(tally), [
    [2, 1, 3, 10],
    [3, 2, 2, 9],
    [4, 3, 1, 8],
    [2, 2, 3, 9],
  ]);
  assert.deepEqual(
    rows
      .filter(({ actual, score }) => actual === 1 && score < 0.75)
      .map(({ id }) => id),
    ["B05", "B06", "B14"],
  );
  assert.equal(
    rows.filter(({ actual, zone }) => actual === 1 && zone === "far").length,
    3,
  );
  assert.equal(
    rows.filter(({ actual, zone }) => actual === 1 && zone === "near").length,
    2,
  );
});

test("the Weka case uses matching schemas and keeps later outcomes separate", () => {
  const [janSchema, janData] = asset("january-orders.arff").split("@data");
  const [febSchema, febData] = asset("february-orders.arff").split("@data");
  assert.equal(janSchema, febSchema);
  assert.ok(janData && febData);
  const rows = (body: string) =>
    body
      .trim()
      .split(/\r?\n/)
      .map((row) => row.split(","));
  const train = rows(janData);
  const heldOut = rows(febData);
  assert.equal(train.length, 12);
  assert.equal(heldOut.length, 8);
  assert.ok(train.every(([, , size, actual]) => size === actual));
  assert.deepEqual(
    heldOut
      .filter(([, , , actual]) => actual === "yes")
      .map(([, , size]) => size),
    ["yes", "no"],
  );
  assert.equal(
    heldOut.filter(([, , size, actual]) => size === "yes" && actual === "no")
      .length,
    2,
  );
});

test("the files appear only in the bilingual examples and practice that need them", () => {
  const plans = miningTeachingUpdates();
  assert.equal(new Set(plans.map(({ id }) => id)).size, 9);
  for (const { id, content, contentVi } of plans) {
    assert.ok(fingerprints[id as keyof typeof fingerprints], id);
    assert.notEqual(content, contentVi);
    if (id.endsWith("-concept"))
      assert.ok(
        !content.includes(practicePath) && !contentVi.includes(practicePath),
      );
    if (id.endsWith("-practice"))
      assert.match(contentVi, /::reading-answer[\s\S]+::end-reading-answer/);
  }
  for (const lesson of miningTeaching) {
    for (const [name] of lesson.files) {
      const path = practicePath + name;
      assert.ok(isLessonPracticeFile(path));
      assert.ok(asset(name).length);
      assert.equal(
        plans.filter(
          ({ content, contentVi }) =>
            content.includes(path) && contentVi.includes(path),
        ).length,
        2,
      );
    }
  }
});
