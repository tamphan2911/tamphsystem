import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { readCompletionCheck } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { machineLearningModules } from "./machine-learning";
import { mlMemoUpdates, mlSectionMemos } from "./ml-section-memos";
import stock from "./ml-studio-stock.json";
import { mlWalkthroughUpdates, mlWalkthroughs } from "./ml-walkthroughs";

test("each section retains its assessment path and real lab data", () => {
  const memos = mlMemoUpdates();
  const labs = mlWalkthroughUpdates();
  assert.equal(memos.length, 8);
  assert.equal(labs.length, 8);
  assert.deepEqual(
    [...memos, ...labs].map(({ id }) => id).sort(),
    Object.keys(stock).sort(),
  );
  for (const { key, studio } of machineLearningModules) {
    const lab = labs.find(
      ({ id }) => id === `machine-learning-${key}-${studio.id}-lab`,
    )!;
    const memo = memos.find(
      ({ id }) => id === `machine-learning-${key}-${key}-decision-memo`,
    )!;
    const plan = mlWalkthroughs[key as keyof typeof mlWalkthroughs];
    const check = readCompletionCheck(memo.completionCheck);
    assert.ok(
      check?.promptVi && check.explanationVi && check.optionsVi?.length === 3,
    );
    for (const lang of ["content", "contentVi"] as const) {
      assert.match(lab[lang], new RegExp(`::study-lab ${studio.id}\\n`));
      assert.match(lab[lang], /::reading-answer[\s\S]+::end-reading-answer/);
      assert.doesNotMatch(
        memo[lang].split("::reading-answer")[0]!,
        /\x60{3}python/,
      );
      assert.match(
        memo[lang],
        /::reading-answer[\s\S]+\x60{3}python[\s\S]+::end-reading-answer/,
      );
    }
    studio.examples.forEach(([, input], i) => {
      assert.ok(
        Math.abs(studio.calculate(...input) - plan.outputs[i]!) < 1e-9,
        `${key}/${i}`,
      );
    });
  }
});

test("all eight memo recommendations reproduce their reference outputs in Python", () => {
  const pattern = /\x60{3}python\n([\s\S]+?)\n\x60{3}/;
  const cases = mlMemoUpdates().map(({ id, content, contentVi }) => {
    const key = Object.keys(mlSectionMemos).find(
      (key) => id === `machine-learning-${key}-${key}-decision-memo`,
    ) as keyof typeof mlSectionMemos;
    const code = pattern.exec(content)?.[1];
    assert.ok(code);
    assert.equal(pattern.exec(contentVi)?.[1], code);
    return { code, expected: mlSectionMemos[key].output };
  });
  const result = spawnSync(
    process.env.PYTHON || "python",
    [
      "-c",
      `import contextlib, io, json, sys
for case in json.load(sys.stdin):
    observed = io.StringIO()
    with contextlib.redirect_stdout(observed):
        exec(case['code'], {})
    assert observed.getvalue().strip() == case['expected'], (case, observed.getvalue())
`,
    ],
    { input: JSON.stringify(cases), encoding: "utf8", timeout: 25000 },
  );
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
});
