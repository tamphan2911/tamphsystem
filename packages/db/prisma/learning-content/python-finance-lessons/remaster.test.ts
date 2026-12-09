import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { drawQuestions } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import {
  passesCodingTests,
  sessionCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { ledgerCases } from "./remaster-cases";
import { beginnerPythonBank } from "./remaster-bank";
import {
  beginnerPythonLedger,
  beginnerPythonModules,
  ledgerCode,
} from "./remaster";
import { reviseBeginnerVietnamese } from "./remaster-wording";

test("wording changes replace only marked stock passages", () => {
  const id = "python-finance-setup-debug-first-program";
  const edited =
    "Lưu ý của giảng viên.\n\n## Bắt đầu từ dòng cuối cùng của truy nguyên\n\n```python\nprint(x)\n```";
  assert.equal(
    reviseBeginnerVietnamese(id, edited),
    "Lưu ý của giảng viên.\n\n## Đọc dòng cuối của thông báo lỗi\n\n```python\nprint(x)\n```",
  );
  assert.equal(reviseBeginnerVietnamese("instructor-lesson", edited), edited);
});

test("the bilingual beginner units have identical code and tested reusable solutions", () => {
  for (const key of beginnerPythonModules) {
    const [intro, worked, submit] = beginnerPythonLedger(key);
    assert.equal(intro?.type, "LESSON_INTRODUCTION", key);
    assert.match(
      worked!.content!,
      /## Apply the reading\n\n\[[^\]]+\]\(https:\/\//,
    );
    assert.doesNotMatch(submit!.content!, /## Apply the reading/);
    assert.equal(
      worked!.content!.match(/\x60{3}python[\s\S]+?\x60{3}/)?.[0],
      worked!.contentVi!.match(/\x60{3}python[\s\S]+?\x60{3}/)?.[0],
    );
    const tests = sessionCodingTests({
      type: "EXERCISE_CODING",
      completionTests: submit!.completionTests,
      expectedOutput: null,
    });
    assert(
      tests.length >= 5 &&
        new Set(tests.map(({ expectedOutput }) => expectedOutput)).size >= 3,
      key,
    );
    const bodies = [
      ledgerCases[key].solution,
      ...ledgerCases[key].bugs.map(([code]) => code),
    ];
    const result = spawnSync(
      process.env.PYTHON || "python",
      [
        "-c",
        `
import contextlib
import io
import json
import sys

programs, inputs = json.load(sys.stdin)
results = []
for program in programs:
    for case in inputs:
        original = sys.stdin
        stream = io.StringIO()
        try:
            sys.stdin = io.StringIO(case + "\\n")
            with contextlib.redirect_stdout(stream):
                exec(program, {})
            results.append(stream.getvalue())
        except Exception:
            results.append(None)
        finally:
            sys.stdin = original
print(json.dumps(results))
`,
      ],
      {
        input: JSON.stringify([
          bodies.map(ledgerCode),
          tests.map(({ input }) => input),
        ]),
        encoding: "utf8",
        timeout: 8000,
      },
    );
    if (result.error) throw result.error;
    assert.equal(result.status, 0, result.stderr);
    const outputs = JSON.parse(result.stdout) as (string | null)[];
    assert.ok(passesCodingTests(tests, outputs.slice(0, tests.length)), key);
    assert.ok(
      !passesCodingTests(
        tests,
        tests.map(() => tests[0]!.expectedOutput),
      ),
      key,
    );
    for (const [i, [bug]] of ledgerCases[key].bugs.entries()) {
      assert.ok(
        !passesCodingTests(
          tests,
          outputs.slice((i + 1) * tests.length, (i + 2) * tests.length),
        ),
        `${key}: ${bug}`,
      );
    }
  }
});

test("ten consecutive attempts have fresh bilingual code items in every scoped slot", () => {
  const byId = new Map(
    beginnerPythonModules.map((key) => [`test-${key}`, key]),
  );
  for (const [poolKey] of byId) {
    const { blueprint, questions } = beginnerPythonBank(
      "section",
      [
        {
          poolKey,
          kind: "SINGLE_CHOICE",
          difficulty: "EASY",
          count: 2,
          points: 1,
        },
        {
          poolKey,
          kind: "MULTIPLE_CHOICE",
          difficulty: "MEDIUM",
          count: 2,
          points: 2,
        },
        {
          poolKey,
          kind: "MATCHING",
          difficulty: "MEDIUM",
          count: 2,
          points: 2,
        },
        {
          poolKey,
          kind: "SHORT_ANSWER",
          difficulty: "HARD",
          count: 2,
          points: 3,
        },
        { poolKey, kind: "MATCHING", difficulty: "HARD", count: 2, points: 3 },
      ],
      byId,
      poolKey,
    );
    assert(blueprint.every(({ kind }) => kind === "SINGLE_CHOICE"));
    const recent = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const draw = drawQuestions(blueprint, questions, recent, (list) => list);
      assert.equal(draw.length, 10);
      assert(
        draw.every(
          ({ prompt, vi }) =>
            prompt.includes("\x60\x60\x60python") &&
            vi?.prompt.includes("\x60\x60\x60python"),
        ),
      );
      for (const item of draw) recent.add(item.id);
    }
    assert.equal(recent.size, 100);
    for (const question of questions) {
      assert.deepEqual(
        question.definition.correct,
        question.definitionVi!.correct,
      );
      assert.equal(question.definition.options?.length, 3);
      assert.equal(new Set(question.definition.options).size, 3);
    }
  }
});
