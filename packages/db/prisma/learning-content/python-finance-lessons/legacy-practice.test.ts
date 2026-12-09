import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import {
  passesCodingTests,
  sessionCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { legacyPractice, legacyPracticeFields } from "./legacy-practice";

const python = process.env.PYTHON_BIN ?? "python";
function run(code: string, input: string) {
  const result = spawnSync(python, ["-c", code], {
    input: input + "\n",
    encoding: "utf8",
    timeout: 6000,
  });
  assert.equal(result.status, 0, result.error?.message ?? result.stderr);
  return result.stdout;
}

test("all inherited exercises retain a sample and grade valid solutions across varied inputs", () => {
  assert.equal(legacyPractice.length, 17);
  assert.equal(new Set(legacyPractice.map(({ id }) => id)).size, 17);
  let checked = 0;
  for (const plan of legacyPractice) {
    const fields = legacyPracticeFields(plan);
    const tests = sessionCodingTests({ type: "EXERCISE_CODING", ...fields });
    assert.ok(tests.length >= 4 && tests.length <= 5, plan.id);
    assert.equal(
      new Set(tests.map(({ input }) => input)).size,
      tests.length,
      plan.id,
    );
    assert.ok(
      tests.every(({ input }) => input.length && !input.includes("\n")),
      plan.id,
    );
    const [first] = tests;
    assert.ok(first);
    for (const body of [fields.content, fields.contentVi]) {
      assert.ok(body.includes(`\n${first.input}\n`), plan.id);
      assert.ok(body.includes(`\n${first.expectedOutput}\n`), plan.id);
    }
    assert.notEqual(fields.content, fields.contentVi);
    assert.doesNotMatch(fields.initialCode, /\b(?:exec|eval)\(/);
    assert.match(fields.initialCode, /\binput\(\)/);
    const outputs = tests.map(({ input }) => run(plan.solution, input));
    assert.ok(
      passesCodingTests(tests, outputs),
      `${plan.id}: ${JSON.stringify(outputs)}`,
    );
    const sampleOnly = `print(${JSON.stringify(first.expectedOutput)})`;
    const hardCodedOutput = run(sampleOnly, first.input);
    assert.ok(passesCodingTests([first], [hardCodedOutput]));
    assert.ok(
      !passesCodingTests(
        tests,
        tests.map(() => hardCodedOutput),
      ),
      plan.id,
    );
    checked += tests.length;
  }
  assert.equal(checked, 70);
});

test("edge cases catch realistic wrong logic rather than just different sample values", () => {
  const mutants = [
    [
      "python-finance-setup-cash-movements",
      "ending_balance = opening_balance + inflow - withdrawal",
      "ending_balance = max(0, opening_balance + inflow - withdrawal)",
    ],
    [
      "python-finance-control-approval-lab",
      "if frozen or amount <= 0 or amount > available:",
      "if amount <= 0 or amount > available:",
    ],
    ["python-finance-control-ledger-lab", "if value < 0:", "if value <= 0:"],
    [
      "python-finance-functions-function-contract-lab",
      "return shares * price_cents - fee_cents",
      "return shares * (price_cents - fee_cents)",
    ],
    ["python-finance-strings-normalize-export", "or not all(parts)", ""],
    [
      "python-finance-lists-balance-path",
      "balances = []",
      "balances = [opening]",
    ],
    [
      "python-finance-files-read-and-report",
      "except (TypeError, ValueError):",
      "except ValueError:",
    ],
    [
      "d0e3b8aa-dc8d-4132-b63c-50234535f469",
      "if not math.isfinite(principal):",
      "if False:",
    ],
    [
      "python-finance-tkinter-savings-projection",
      "min(principal, rate_percent, periods)",
      "min(principal, rate_percent)",
    ],
  ];
  for (const [id, from, to] of mutants) {
    const plan = legacyPractice.find((exercise) => exercise.id === id)!;
    const tests = legacyPracticeFields(plan).completionTests;
    const wrong = plan.solution.replace(from!, to!);
    assert.notEqual(wrong, plan.solution, id);
    const outputs = tests.map(({ input }) => {
      const result = spawnSync(python, ["-c", wrong], {
        input: input + "\n",
        encoding: "utf8",
        timeout: 6000,
      });
      if (result.error) throw result.error;
      return result.status === 0 ? result.stdout : null;
    });
    assert.ok(!passesCodingTests(tests, outputs), id);
  }
});
