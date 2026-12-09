import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isLessonPracticeFile } from "../../../../../apps/web/sites/learn/lib/lessonDownloads";
import {
  miningTeaching,
  miningTeachingExtensionUpdates,
  miningTeachingUpdates,
} from "./data-mining-teaching";
import fingerprints from "./data-mining-teaching-stock.json";
import extensionStock from "./data-mining-teaching-extension-stock.json";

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

test("order aggregation reconciles revenue but changes the return denominator", () => {
  const orders = new Map<
    string,
    { channel: string; total: number; label: number }
  >();
  const rows = csv("order-grain.csv");
  for (const [id, channel, , quantity, price, flag] of rows) {
    const old = orders.get(id!);
    if (old) assert.equal(old.label, Number(flag));
    orders.set(id!, {
      channel: channel!,
      total: (old?.total ?? 0) + Number(quantity) * Number(price),
      label: Number(flag),
    });
  }
  assert.deepEqual(
    [...orders.values()].map(({ total }) => total),
    [250, 280, 220, 260, 160],
  );
  assert.equal(sum([...orders.values()].map(({ total }) => total)), 1170);
  assert.equal(
    [...orders.values()].filter(({ label }) => label).length / orders.size,
    0.4,
  );
  assert.equal(rows.filter((row) => row[5] === "1").length / rows.length, 0.5);
});

const mean = (x: number[]) => sum(x) / x.length;
const around = (actual: number, expected: number, tolerance = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) < tolerance,
    `${actual} should be close to ${expected}`,
  );
const correlation = (x: number[], y: number[]) => {
  const a = x.map((v) => v - mean(x));
  const b = y.map((v) => v - mean(y));
  return (
    sum(a.map((v, i) => v * b[i]!)) /
    Math.sqrt(sum(a.map((v) => v * v)) * sum(b.map((v) => v * v)))
  );
};

test("the visualization reverses direction and PCA retains the published variance", () => {
  const chart = csv("dispatch-scatter.csv");
  const r = (rows: string[][]) =>
    correlation(
      rows.map((row) => Number(row[2])),
      rows.map((row) => Number(row[3])),
    );
  around(r(chart), 0.756490071);
  around(r(chart.slice(0, 3)), -1);
  around(r(chart.slice(3)), -1);
  const data = csv("correlated-load.csv");
  const x = data.map((row) => Number(row[1]));
  const y = data.map((row) => Number(row[2]));
  assert.equal(mean(x), 10);
  assert.equal(mean(y), 20);
  const variance = (v: number[]) =>
    sum(v.map((n) => (n - mean(v)) ** 2)) / (v.length - 1);
  assert.equal(variance(x), 2);
  assert.equal(variance(y), 2);
  const pc1 = x.map((n, i) => (n - 10 + y[i]! - 20) / 2);
  const pc2 = x.map((n, i) => (n - 10 - (y[i]! - 20)) / 2);
  around(variance(pc1), 1.8);
  around(variance(pc2), 0.2);
  around(variance(pc1) / (variance(pc1) + variance(pc2)), 0.9);
});

test("the clustering membership stabilizes and does not absorb a test point", () => {
  const rows = csv("delivery-segments.csv").map(([, orders, returns]) => [
    Number(orders),
    Number(returns),
  ]);
  const distances = (point: number[], centers: number[][]) =>
    centers.map((center) => sum(point.map((v, i) => (v - center[i]!) ** 2)));
  const assign = (point: number[], centers: number[][]) => {
    const [a, b] = distances(point, centers);
    return a! <= b! ? 1 : 2;
  };
  const labels = rows.map((row) =>
    assign(row, [
      [1, 1],
      [9, 8],
    ]),
  );
  assert.deepEqual(labels, [1, 1, 1, 2, 2, 2]);
  const centers = [1, 2].map((c) =>
    [0, 1].map((axis) =>
      mean(rows.filter((_, i) => labels[i] === c).map((row) => row[axis]!)),
    ),
  );
  assert.deepEqual(centers, [
    [2, 4 / 3],
    [26 / 3, 25 / 3],
  ]);
  assert.deepEqual(
    rows.map((row) => assign(row, centers)),
    labels,
  );
  assert.equal(assign([5, 5], centers), 1);
  const [a, b] = distances([5, 5], centers);
  around(a!, 22.44, 0.005);
  around(b!, 24.56, 0.005);
});

test("unobserved outcomes give bounds and TF–IDF ignores unseen tokens", () => {
  const rows = csv("checkout-coverage.csv");
  const bounds = (group: string[][]) => {
    const known = group.filter((row) => row[2] === "yes");
    const hits = known.filter((row) => row[3] === "1").length;
    return [
      known.length / group.length,
      hits / known.length,
      hits / group.length,
      (hits + group.length - known.length) / group.length,
    ];
  };
  const app = rows.filter((row) => row[1] === "app");
  assert.deepEqual(bounds(app), [1 / 3, 1 / 2, 1 / 6, 5 / 6]);
  assert.deepEqual(bounds(rows.filter((row) => row[1] === "web")), [
    1,
    1 / 2,
    1 / 2,
    1 / 2,
  ]);
  const recovered = app.map((row, i) =>
    i === 2 || i === 3 ? [...row.slice(0, 2), "yes", i === 2 ? "1" : "0"] : row,
  );
  assert.deepEqual(bounds(recovered), [2 / 3, 1 / 2, 1 / 3, 2 / 3]);

  const tickets = csv("ticket-tokens.csv");
  const train = tickets
    .filter(([, split]) => split === "train")
    .map((row) => row[2]!.split(" "));
  const terms = ["late", "refund", "password", "help"];
  const df = terms.map(
    (term) => train.filter((doc) => doc.includes(term)).length,
  );
  assert.deepEqual(df, [2, 2, 1, 4]);
  const weight = (id: string) =>
    terms.map(
      (term, i) =>
        tickets
          .find((row) => row[0] === id)![2]!
          .split(" ")
          .filter((word) => word === term).length *
        Math.log(train.length / df[i]!),
    );
  assert.deepEqual(weight("Q01"), [0, Math.log(4), Math.log(4), 0]);
  assert.deepEqual(weight("Q02"), [Math.log(4), 0, 0, 0]);
});

test("six existing section paths gain original assets without assigning unrelated readings", () => {
  const plans = miningTeachingExtensionUpdates();
  assert.deepEqual(
    plans.map(({ id }) => id).sort(),
    Object.keys(extensionStock).sort(),
  );
  for (const { id, content, contentVi } of plans) {
    assert.notEqual(content, contentVi);
    if (id.endsWith("-concept")) {
      assert.ok(!content.includes(practicePath));
    } else {
      const name = content.match(
        /\/practice\/data-mining\/([a-z0-9-]+\.csv)/,
      )?.[1];
      assert.ok(name && asset(name).length);
      assert.ok(contentVi.includes(practicePath + name));
      assert.doesNotMatch(content, /https:\/\//);
    }
    if (id.endsWith("-practice"))
      assert.match(contentVi, /::reading-answer[\s\S]+::end-reading-answer/);
  }
  const figure = plans.find(({ id }) => id.endsWith("scatter-worked"))!;
  for (const [lang, body] of [
    ["en", figure.content],
    ["vi", figure.contentVi],
  ]) {
    const url = `/course-materials/code-output/data-mining-dispatch-scatter-${lang}.png`;
    assert.ok(body!.includes(url));
    assert.equal(
      readFileSync(
        new URL("../../../../../apps/web/public" + url, import.meta.url),
      )
        .subarray(1, 4)
        .toString(),
      "PNG",
    );
  }
});
