import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import {
  passesCodingTests,
  sessionCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { buildUelCourse } from ".";
import { financePythonModules } from "./finance-python";
import { pythonFinanceCourseId } from "./python-finance-readings";
import {
  pythonPractice,
  pythonPracticeBody,
  pythonPracticeCode,
  pythonPracticeSession,
} from "./python-finance-practice";

const practices = Object.entries(pythonPractice);

test("all nine modules add coding to existing bilingual workshops", () => {
  const { modules } = buildUelCourse(
    pythonFinanceCourseId,
    financePythonModules,
  );
  assert.equal(practices.length, modules.length);
  for (const [key, plans] of practices) {
    const module = modules.find(({ material }) => material.key === key)!;
    assert.equal(plans.length, 2);
    for (const plan of plans) {
      const session = module.sessions.find(
        ({ key }) => key === `${plan.topic}-practice`,
      )!;
      assert.equal(session.type, "LESSON_WORKSHOP");
      assert.equal(pythonPracticeSession(key, session.key), plan);
      const { completionTests } = pythonPracticeCode(plan);
      assert.equal(
        sessionCodingTests({
          type: session.type,
          completionTests,
          expectedOutput: null,
        }).length,
        completionTests.length,
      );
      assert.ok(new Set(completionTests.map(({ input }) => input)).size >= 3);
      assert.ok(
        new Set(completionTests.map(({ expectedOutput }) => expectedOutput))
          .size >= 2,
      );
      for (const lang of [0, 1] as const) {
        const body = pythonPracticeBody(plan, lang);
        assert.ok(body.includes(plan.contract[lang]));
        assert.ok(body.includes(completionTests[0]!.input));
      }
    }
  }
});

const python = process.env.PYTHON ?? "python";
const available =
  spawnSync(python, ["-c", "import numpy, pandas"]).status === 0;
test(
  "CPython runs each reference solution and rejects fixed outputs",
  { skip: !available && "Python with NumPy and pandas is not installed" },
  () => {
    for (const [, plans] of practices) {
      for (const plan of plans) {
        const { completionTests, solution } = pythonPracticeCode(plan);
        const outputs = completionTests.map(({ input }) => {
          const run = spawnSync(python, ["-c", solution], {
            input: input + "\n",
            encoding: "utf8",
          });
          assert.equal(run.status, 0, run.stderr);
          return run.stdout;
        });
        assert.deepEqual(
          outputs.map((text) => text.trim()),
          completionTests.map(({ expectedOutput }) => expectedOutput),
          plan.topic,
        );
        assert.ok(passesCodingTests(completionTests, outputs));
        assert.ok(
          !passesCodingTests(
            completionTests,
            outputs.map(() => outputs[0]!),
          ),
        );
      }
    }
  },
);
