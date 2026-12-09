import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import { passesCodingTests } from "../../../../../apps/web/sites/learn/lib/completionRules";
import {
  drawQuestions,
  hasRotationCapacity,
  QUESTION_ROTATION,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { buildUelCourse } from ".";
import { buildBank } from "./bank";
import { financeRModules } from "./finance-r";
import {
  rFinanceCodeTask,
  rFinanceCodeTests,
  rFinanceCourseId,
  rFinanceIntro,
} from "./r-finance-remaster";
import { rFinanceReview } from "./r-finance-review";
import {
  remasterRProse,
  rFinanceWorkedExamples,
  rFinanceWorkedIntro,
} from "./r-finance-wording";

const { modules } = buildUelCourse(rFinanceCourseId, financeRModules);

test("each R section has a focused bilingual exercise and a reproducible example", () => {
  for (const { material } of modules) {
    const key = material.key;
    const exercise = rFinanceCodeTests(key)!;
    assert.ok(
      new Set(exercise.completionTests.map(({ input }) => input)).size >= 3,
      key,
    );
    assert.ok(
      new Set(
        exercise.completionTests.map(({ expectedOutput }) => expectedOutput),
      ).size >= 2,
      key,
    );
    for (const lang of [0, 1] as const) {
      assert.match(rFinanceCodeTask(key, lang)!, /solve\(x\)/);
      const first = rFinanceWorkedIntro("Existing course material", key, lang);
      assert.match(first, /```r\n[\s\S]+?```\n\n```console/);
      assert.equal(rFinanceWorkedIntro(first, key, lang), first);
      const intro = rFinanceIntro(first, key, lang);
      assert.equal(rFinanceIntro(intro, key, lang), intro);
      assert.match(intro, /Existing course material/);
    }
  }
});

test("Vietnamese editing preserves R code and output", () => {
  const line = "Hai phương án phải chấm trên cùng ngày.";
  const fence = "```r\n# " + line + "\n```";
  const original = line + "\n\n" + fence + "\n\n" + line;
  const revised = remasterRProse(original, 1);
  assert.ok(revised.includes(fence));
  assert.equal(revised.split(line).length, 2);
  assert.equal(remasterRProse(revised, 1), revised);
  assert.equal(remasterRProse(original, 0), original);
});

test("all 13 R assessments rotate ten attempts with no written or numeric-response slots", () => {
  const placement = assessmentPlacement(modules)!;
  const assessments = [
    ...modules.map(
      (module) =>
        [`${module.id}-section-review-v1`, [module], "SECTION_REVIEW"] as const,
    ),
    [
      `${rFinanceCourseId}-midterm-v1`,
      modules.filter(({ id }) => placement.midtermScope.includes(id)),
      "MIDTERM",
    ] as const,
    [`${rFinanceCourseId}-final-v1`, modules, "FINAL"] as const,
  ];
  assert.equal(assessments.length, 13);
  for (const [id, scope, kind] of assessments) {
    const old = buildBank(id, [...scope], kind);
    const { blueprint, questions } = rFinanceReview(id, old.blueprint);
    assert.deepEqual(
      blueprint.map(({ kind: _, ...rule }) => rule),
      old.blueprint.map(({ kind: _, ...rule }) => rule),
    );
    assert.ok(blueprint.every(({ kind }) => kind === "SINGLE_CHOICE"));
    assert.ok(
      questions.every(
        ({ prompt, promptVi }) =>
          prompt.includes("```r") && promptVi?.includes("```r"),
      ),
    );
    assert.equal(new Set(questions.map(({ id }) => id)).size, questions.length);
    const complete = [
      ...old.questions.filter(({ difficulty }) => difficulty === "EASY"),
      ...questions,
    ];
    assert.ok(hasRotationCapacity(blueprint, complete), id);
    const seen = new Set<string>();
    for (let attempt = 0; attempt < QUESTION_ROTATION; attempt++) {
      const drawn = drawQuestions(blueprint, complete, seen, (pool) => pool);
      assert.equal(
        drawn.length,
        blueprint.reduce((total, rule) => total + rule.count, 0),
      );
      for (const question of drawn) {
        assert.ok(question.vi, question.id);
        assert.ok(!seen.has(question.id), question.id);
        seen.add(question.id);
      }
    }
  }
});

test(
  "R runs every example and case and rejects blank or fixed submissions",
  {
    skip:
      !process.env.RSCRIPT && spawnSync("Rscript", ["--version"]).error
        ? "Rscript is not installed"
        : false,
  },
  () => {
    const run = (code: string) => {
      const result = spawnSync(
        process.env.RSCRIPT ?? "Rscript",
        ["--vanilla", "-"],
        {
          input: code + "\n",
          encoding: "utf8",
          env: { ...process.env, LC_ALL: "C" },
        },
      );
      assert.equal(result.status, 0, result.error?.message ?? result.stderr);
      return result.stdout.trim();
    };
    for (const { code, output } of rFinanceWorkedExamples)
      assert.equal(run(code), output);
    for (const { material } of modules) {
      const key = material.key;
      const { initialCode, completionTests, solution } =
        rFinanceCodeTests(key)!;
      const outputs = completionTests.map(({ input }) =>
        run(`test_data <- ${JSON.stringify(input)}\n${solution}`),
      );
      assert.deepEqual(
        outputs,
        completionTests.map(({ expectedOutput }) => expectedOutput),
        key,
      );
      assert.ok(passesCodingTests(completionTests, outputs));
      assert.ok(
        !passesCodingTests(
          completionTests,
          outputs.map(() => outputs[0]!),
        ),
      );
      assert.equal(
        run(
          `test_data <- ${JSON.stringify(completionTests[0]!.input)}\n${initialCode}`,
        ),
        "NA",
      );
      if (key === "r-structures") {
        const incomplete = solution.replace("1 + x / 100", "1 + x[1:2] / 100");
        assert.notEqual(incomplete, solution);
        const partialOutputs = completionTests.map(({ input }) =>
          run(`test_data <- ${JSON.stringify(input)}\n${incomplete}`),
        );
        assert.ok(!passesCodingTests(completionTests, partialOutputs));
      }
    }
  },
);
