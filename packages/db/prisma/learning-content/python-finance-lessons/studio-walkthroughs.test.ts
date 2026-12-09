import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { parseCodingTests } from "../../../../../apps/web/sites/learn/lib/completionRules";
import { labData, studioSessions } from "../studios/model";
import { studioSolutions } from "./studio-solutions";
import {
  financeWalkthroughs,
  financeWalkthroughStudios,
  financeWalkthroughUpdate,
} from "./studio-walkthroughs";

const python = process.env.PYTHON_BIN ?? "python";
const shell =
  'for a, b, c in rows:\n{body}\n    print(format(round(answer, 4), ".12g"))';
const bodyOf = (source: string) =>
  source
    .split("\n")
    .map((line) => line && "    " + line)
    .join("\n");

test("each walkthrough has a bilingual runnable trace and an independent task before its solution", () => {
  assert.equal(financeWalkthroughStudios.length, 9);
  assert.equal(Object.keys(financeWalkthroughs).length, 9);
  for (const studio of financeWalkthroughStudios) {
    const update = financeWalkthroughUpdate(studio);
    const plan =
      financeWalkthroughs[studio.id as keyof typeof financeWalkthroughs];
    const code = spawnSync(python, ["-c", update.python], { encoding: "utf8" });
    assert.equal(code.status, 0, code.error?.message ?? code.stderr);
    assert.deepEqual(
      code.stdout.trim().split(/\r?\n/),
      plan.outputs,
      studio.id,
    );
    const column: Record<string, number> = {
      "ledger-integer-money": 1,
      "ledger-interest-function": 0,
      "ledger-quote-label": 0,
    };
    assert.deepEqual(
      plan.outputs.map((line) =>
        Number(line.split(" ").at(column[studio.id] ?? -1)),
      ),
      labData(studio).scenarios.map(({ value }) => value),
    );
    assert.notEqual(update.lab.content, update.lab.contentVi);
    assert.notEqual(update.practice.content, update.practice.contentVi);
    const solution = studioSolutions[studio.id as keyof typeof studioSolutions];
    const runSolution = spawnSync(python, ["-c", solution.code], {
      encoding: "utf8",
    });
    assert.equal(
      runSolution.status,
      0,
      runSolution.error?.message ?? runSolution.stderr,
    );
    assert.equal(
      runSolution.stdout.trim().replaceAll("\r\n", "\n"),
      solution.output,
      studio.id,
    );
    for (const body of [update.lab.content, update.lab.contentVi]) {
      assert.equal(body.split(`::study-lab ${studio.id}`).length, 2);
      assert.ok(body.includes(update.python));
    }
    [update.practice.content, update.practice.contentVi].forEach(
      (body, lang) => {
        const practice = body.split("::reading-answer");
        assert.equal(practice.length, 2);
        assert.ok(practice[0]!.includes(plan.task[lang as 0 | 1]));
        assert.ok(practice[1]!.includes(plan.answer[lang as 0 | 1]));
        assert.ok(!practice[0]!.includes(solution.code));
        assert.ok(practice[1]!.includes(solution.code));
        assert.ok(practice[1]!.includes("::end-reading-answer"));
        assert.ok(body.includes(studio.examples[2][0][lang as 0 | 1]));
      },
    );
  }
});

test("the grader accepts all 45 tests and the new inputs reject common wrong programs", () => {
  const errorsNotCaughtBefore: Record<string, string> = {
    "ledger-signed-balances": "answer = a + b - c if b else a",
    "ledger-integer-money": "answer = max(0, a * 100 + b - c)",
    "ledger-overdraft-boundary":
      "balance = a - b\nanswer = balance - (8 if a == 80 else 6) if balance < 0 else balance",
    "ledger-interest-function": "answer = a * b * c // 1200",
    "ledger-reference-format":
      'reference = str(a).zfill(b)[:max(4, b)] + "-" + str(c).zfill(5)\nanswer = len(reference)',
    "ledger-quote-label": "answer = a + b - (c if c else 1)",
    "ledger-minimum-cash":
      "answer = min(a + b, a + b + c) if b > 0 and c > 0 else min(a, a + b, a + b + c)",
    "ledger-csv-reconcile":
      "answer = a - b - c\nif abs(answer) < 10:\n    answer = 0",
    "ledger-gui-validation":
      "answer = a - b if b != 0 and b <= min(a, c) else a",
  };
  for (const studio of financeWalkthroughStudios) {
    const original = studioSessions(studio).find(
      (row) => row.type === "EXERCISE_CODING",
    );
    assert.ok(original?.type === "EXERCISE_CODING" && original.completionTests);
    const tests = [
      ...original.completionTests,
      ...financeWalkthroughUpdate(studio).extraTests,
    ];
    assert.equal(parseCodingTests(tests).length, 5, studio.id);
    assert.equal(
      new Set(tests.map(({ input }) => input)).size,
      tests.length,
      studio.id,
    );
    const values = tests.map(({ input }) => input.split(" ").map(Number));
    const execute = (source: string) => {
      const result = spawnSync(
        python,
        [
          "-c",
          `rows = ${JSON.stringify(values)}\n${shell.replace("{body}", bodyOf(source))}`,
        ],
        { encoding: "utf8" },
      );
      assert.equal(result.status, 0, result.error?.message ?? result.stderr);
      return result.stdout.trim().split(/\r?\n/);
    };
    const expected = tests.map(({ expectedOutput }) => expectedOutput);
    assert.deepEqual(execute(studio.python!), expected, studio.id);
    const wrong = execute(errorsNotCaughtBefore[studio.id]!);
    assert.deepEqual(wrong.slice(0, 3), expected.slice(0, 3), studio.id);
    assert.notDeepEqual(wrong.slice(3), expected.slice(3), studio.id);
  }
});
