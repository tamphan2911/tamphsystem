import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { mlInheritedUpdates } from "./ml-inherited";
import { mlInheritedLearning } from "./ml-inherited-learning";
import stock from "./ml-inherited-stock.json";

const plans = mlInheritedUpdates();
const codeBlock = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m;
const csv = "/course-materials/practice/machine-learning/channel-reviews.csv";

function python(source: string, args: string[] = []) {
  const result = spawnSync(process.env.PYTHON || "python", ["-", ...args], {
    input: source,
    encoding: "utf8",
    timeout: 25_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

test("inherited foundations retain nine stable paths and execute both worked and fresh cases", () => {
  assert.deepEqual(plans.map(({ id }) => id).sort(), Object.keys(stock).sort());
  for (const [key, lesson] of Object.entries(mlInheritedLearning)) {
    const [concept, worked, practice] = ["concept", "worked", "practice"].map(
      (track) =>
        plans.find(
          ({ id }) => id === `machine-learning-learning-${key}-${track}`,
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
    assert.equal(
      python(`${lesson.code}\nprint(${lesson.alternate})`),
      lesson.expected,
    );
  }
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
    python(script, [
      fileURLToPath(
        new URL("../../../../../apps/web/public" + csv, import.meta.url),
      ),
    ]),
    mlInheritedLearning.sources.expected,
  );
  for (const field of ["content", "contentVi"] as const) {
    assert.deepEqual(
      plans.filter((item) => item[field].includes(csv)).map(({ id }) => id),
      ["machine-learning-learning-sources-practice"],
    );
    assert.deepEqual(
      plans
        .filter((item) => item[field].includes("Ch2_Statistical_Learning.pdf"))
        .map(({ id }) => id),
      ["machine-learning-learning-generalization-concept"],
    );
  }
});
