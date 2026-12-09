import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { mlInheritedSections, mlInheritedUpdates } from "./ml-inherited";
import { mlInheritedBayes } from "./ml-inherited-bayes";
import classifiersStock from "./ml-inherited-classifiers-stock.json";
import { mlInheritedLearning } from "./ml-inherited-learning";
import { mlInheritedLinear } from "./ml-inherited-linear";
import { mlInheritedLogistic } from "./ml-inherited-logistic";
import { mlInheritedNeighbors } from "./ml-inherited-neighbors";
import regressionStock from "./ml-inherited-regression-stock.json";
import stock from "./ml-inherited-stock.json";

const plans = mlInheritedUpdates();
const regressionPlans = [
  ...mlInheritedUpdates("linear"),
  ...mlInheritedUpdates("logistic"),
];
const classifiersPlans = [
  ...mlInheritedUpdates("neighbors"),
  ...mlInheritedUpdates("bayes"),
];
const allPlans = [...plans, ...regressionPlans, ...classifiersPlans];
const codeBlock = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m;
const csv = "/course-materials/practice/machine-learning/channel-reviews.csv";
const deliveryCsv =
  "/course-materials/practice/machine-learning/delivery-expenses.csv";
const reviewCsv =
  "/course-materials/practice/machine-learning/review-capacity.csv";
const probabilityCsv =
  "/course-materials/practice/machine-learning/probability-baseline.csv";
const localFile = (path: string) =>
  fileURLToPath(
    new URL("../../../../../apps/web/public" + path, import.meta.url),
  );

function python(source: string, args: string[] = [], cwd?: string) {
  const result = spawnSync(process.env.PYTHON || "python", ["-", ...args], {
    input: source,
    cwd,
    encoding: "utf8",
    timeout: 25_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.replaceAll("\r\n", "\n").trim();
}

test("inherited lessons retain stable paths and execute worked and fresh cases", () => {
  assert.deepEqual(plans.map(({ id }) => id).sort(), Object.keys(stock).sort());
  assert.deepEqual(
    regressionPlans.map(({ id }) => id).sort(),
    Object.keys(regressionStock).sort(),
  );
  assert.deepEqual(
    classifiersPlans.map(({ id }) => id).sort(),
    Object.keys(classifiersStock).sort(),
  );
  for (const [section, cases] of Object.entries(mlInheritedSections)) {
    for (const [key, lesson] of Object.entries(cases)) {
      const [concept, worked, practice] = ["concept", "worked", "practice"].map(
        (track) =>
          allPlans.find(
            ({ id }) => id === `machine-learning-${section}-${key}-${track}`,
          )!,
      );
      assert.ok(concept && worked && practice);
      const check = readCompletionCheck(worked.completionCheck);
      assert.ok(check?.explanationVi && check.optionsVi);
      for (const field of ["content", "contentVi"] as const) {
        const code = codeBlock.exec(worked[field])?.[1];
        assert.equal(code, `${lesson.code}\n\nprint(${lesson.sample})`);
        assert.equal(codeBlock.exec(practice[field])?.[1], lesson.code);
        assert.ok(worked[field].includes(lesson.sampleOutput));
        assert.ok(
          practice[field].indexOf(lesson.expected) >
            practice[field].indexOf("::reading-answer"),
        );
        assert.notEqual(concept.content, concept.contentVi);
      }
      assert.equal(
        python(codeBlock.exec(worked.content)![1]!),
        lesson.sampleOutput,
      );
      if (!("practiceCode" in lesson)) {
        assert.equal(
          python(`${lesson.code}\nprint(${lesson.alternate})`),
          lesson.expected,
        );
      }
    }
  }
});

test("neighbor and Bayes cases distinguish policy, evidence and metric changes", () => {
  assert.equal(
    python(`${mlInheritedNeighbors["example-based"].code}
train = [('A',2,0), ('B',3,1), ('C',6,1), ('D',9,0)]
assert neighbors_report(train, 6, 3, 3) == neighbors_report(train[::-1], 6, 3, 3)
assert neighbors_report(train[:2], 4, 3, 3)[2] is None
print(neighbors_report(train, 6, 3, 2)[2])`),
    "None",
  );
  assert.equal(
    python(`${mlInheritedNeighbors.vote.code}
count, weighted = vote_report([(0, 0), (0, 1), (3, 1)])
assert count[1] == 1 and weighted[1] is None
print(weighted[0])`),
    "0.5",
  );
  assert.equal(
    python(`${mlInheritedBayes.comparison.code}
candidate, baseline = ${mlInheritedBayes.comparison.alternate}
print(candidate[0] > baseline[0] and candidate[1] > baseline[1])`),
    "True",
  );
});

test("the assigned CSV reproduces coverage without converting missing outcomes to zero", () => {
  const script = `${mlInheritedLearning.sources.code}
import csv
import sys
from collections import defaultdict

channels = defaultdict(list)
with open(sys.argv[1], newline='', encoding='utf-8') as f:
    for row in csv.DictReader(f):
        value = row['outcome']
        channels[row['channel']].append(int(value) if value else None)
print([summarize(channels[channel]) for channel in sorted(channels)])`;
  assert.equal(
    python(script, [localFile(csv)]),
    mlInheritedLearning.sources.expected,
  );
  for (const field of ["content", "contentVi"] as const) {
    assert.deepEqual(
      plans.filter((item) => item[field].includes(csv)).map(({ id }) => id),
      ["machine-learning-learning-sources-practice"],
    );
    assert.deepEqual(
      plans
        .filter((item) => item[field].includes("ISLP_website.pdf#page=39"))
        .map(({ id }) => id),
      ["machine-learning-learning-generalization-concept"],
    );
  }
});

test("practice downloads are correctly assigned and reproduce the Python answers", () => {
  for (const [lesson, id, path] of [
    [
      mlInheritedLinear.line,
      "machine-learning-linear-line-practice",
      deliveryCsv,
    ],
    [
      mlInheritedLogistic["risk-review"],
      "machine-learning-logistic-risk-review-practice",
      reviewCsv,
    ],
    [
      mlInheritedBayes.comparison,
      "machine-learning-bayes-comparison-practice",
      probabilityCsv,
    ],
  ] as const) {
    const practice = allPlans.find((row) => row.id === id)!;
    for (const field of ["content", "contentVi"] as const) {
      assert.deepEqual(
        allPlans.filter((row) => row[field].includes(path)).map(({ id }) => id),
        [id],
      );
      assert.equal(
        codeBlock.exec(practice[field].split("::reading-answer")[1]!)?.[1],
        lesson.practiceCode,
      );
    }
    assert.equal(
      python(
        `${lesson.code}\n${lesson.practiceCode}`,
        [],
        dirname(localFile(path)),
      ),
      lesson.expected,
    );
  }
});

test("time-order and asymmetric cost examples distinguish alternative decision rules", () => {
  assert.equal(
    python(`${mlInheritedLinear["arima-context"].code}
a = compare_forecasts([15, 13, 11, 9, 6, 4], 3)
b = compare_forecasts([15, 13, 11, 9, 6, 0], 3)
assert a[0] == b[0] and a[1] != b[1]
print(a[1][1] < a[1][0])`),
    "True",
  );
  assert.equal(
    python(`${mlInheritedLogistic["risk-review"].code}
rows = [(0.8, 1), (0.65, 0), (0.6, 1), (0.3, 0), (0.2, 1)]
print([evaluate(rows, t, 3, missed_cost=0.5)[2] for t in [0.60, 0.75]])`),
    "[1.5, 1.0]",
  );
});
