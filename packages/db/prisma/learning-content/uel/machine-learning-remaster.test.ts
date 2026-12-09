import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import {
  passesCodingTests,
  sessionCodingTests,
} from "../../../../../apps/web/sites/learn/lib/completionRules";
import { drawQuestions } from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { buildUelCourse } from "./index";
import { buildBank } from "./bank";
import { machineLearningModules } from "./machine-learning";
import {
  machineLearningBank,
  modelMistake,
} from "./machine-learning-remaster-bank";
import {
  machineLearningCourseId,
  mlCasework,
  modelCaseWork,
  modelProgram,
  modelSectionIntro,
  modelSectionKeys,
} from "./machine-learning-remaster";
import { mlSynthesisCode } from "./machine-learning-synthesis";
import { naturalMachineLearningVietnamese } from "./machine-learning-wording";

const python = process.env.PYTHON || "python";
const programPattern = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m;
test("Vietnamese editing leaves fenced code and outputs intact", () => {
  const body =
    "Dự báo ngoài túi.\n\n\x60\x60\x60python\nprint('ngoài túi')\n\x60\x60\x60\n\nDùng tập giữ lại.";
  const next = naturalMachineLearningVietnamese(body)!;
  assert.match(next, /Dự báo ngoài mẫu bootstrap/);
  assert.match(next, /Dùng tập kiểm tra/);
  assert.equal(programPattern.exec(next)?.[1], programPattern.exec(body)?.[1]);
});
function run(code: string, input = "") {
  const result = spawnSync(python, ["-"], {
    input: code + "\n" + input,
    encoding: "utf8",
    timeout: 25_000,
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

test("each Machine Learning submission accepts the actual method and rejects the advertised mistakes", () => {
  assert.deepEqual(
    modelSectionKeys,
    machineLearningModules.map(({ key }) => key),
  );
  const script = `import contextlib, io, json
programs, inputs = json.loads(PROBLEM)
outputs = []
for source in programs:
    row = []
    for value in inputs:
        out = io.StringIO()
        try:
            with contextlib.redirect_stdout(out):
                exec(source, {"input": lambda: value})
            row.append(out.getvalue())
        except (ValueError, ZeroDivisionError, IndexError):
            row.append(None)
    outputs.append(row)
print(json.dumps(outputs))`;
  for (const key of modelSectionKeys) {
    const plan = mlCasework[key];
    const { worked, submit } = modelCaseWork(key);
    const intro = modelSectionIntro(key);
    assert(
      !intro.content.includes("[Source]") &&
        !intro.contentVi.includes("[Source]"),
    );
    assert.equal(worked.content.includes(plan.reading[1]), key !== "bayes");
    assert.equal(worked.contentVi.includes(plan.reading[1]), key !== "bayes");
    assert(
      !submit.content.includes("[Source]") &&
        !submit.contentVi.includes("[Source]"),
    );
    const code = programPattern.exec(worked.content)?.[1];
    assert.ok(code, key);
    assert.equal(programPattern.exec(worked.contentVi)?.[1], code);
    assert.equal(run(code).trim(), JSON.stringify(plan.examples[0]![1]), key);
    const tests = sessionCodingTests({ ...submit, type: "EXERCISE_CODING" });
    assert.equal(tests.length, 5);
    const bodies = [
      plan.solution,
      ...plan.mistakes.map((_, i) => modelMistake(key, i)),
    ];
    const payload = [
      bodies.map((body) => modelProgram(body)),
      tests.map(({ input }) => input),
    ];
    const results = JSON.parse(
      run(
        "PROBLEM = " + JSON.stringify(JSON.stringify(payload)) + "\n" + script,
      ),
    ) as (string | null)[][];
    assert(passesCodingTests(tests, results[0]!), key);
    for (const [i, outcome] of results.slice(1).entries())
      assert(
        !passesCodingTests(tests, outcome),
        `${key}: mistake ${i} still passed`,
      );
    assert(
      !passesCodingTests(
        tests,
        tests.map(() => tests[0]!.expectedOutput),
      ),
      key,
    );
  }
});

test("the reviews and exams maintain their coverage and rotate bilingual code reasoning", () => {
  const { modules } = buildUelCourse(
    machineLearningCourseId,
    machineLearningModules,
  );
  const placement = assessmentPlacement(modules)!;
  const sets = [
    ...modules.map((module) => ({
      scope: [module],
      kind: "SECTION_REVIEW" as const,
    })),
    {
      scope: modules.filter(({ id }) => placement.midtermScope.includes(id)),
      kind: "MIDTERM" as const,
    },
    { scope: modules, kind: "FINAL" as const },
  ];
  for (const { scope, kind } of sets) {
    const id = `machine-test-${scope[0]!.id}-${kind}`;
    const old = buildBank(id, scope, kind);
    const { questions, blueprint } = machineLearningBank(id, old.blueprint);
    assert.deepEqual(
      blueprint.map(({ poolKey, difficulty, count, points }) => [
        poolKey,
        difficulty,
        count,
        points,
      ]),
      old.blueprint.map(({ poolKey, difficulty, count, points }) => [
        poolKey,
        difficulty,
        count,
        points,
      ]),
    );
    assert.equal(
      new Set(
        questions.map(({ difficulty, poolKey, prompt }) =>
          [difficulty, poolKey, prompt].join("\n"),
        ),
      ).size,
      questions.length,
      id,
    );
    const used: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(used.slice(-9).flat());
      const draw = drawQuestions(blueprint, questions, recent, (items) =>
        i % 2 ? items.reverse() : items,
      );
      assert.deepEqual(
        new Set(
          draw.map(({ id }) => questions.find((row) => row.id === id)!.poolKey),
        ),
        new Set(blueprint.map(({ poolKey }) => poolKey)),
      );
      assert(
        draw.every(
          ({ prompt, vi, kind, id }) =>
            kind === "SINGLE_CHOICE" &&
            !!programPattern.exec(prompt) &&
            vi?.prompt &&
            !!programPattern.exec(vi.prompt) &&
            !recent.has(id),
        ),
      );
      used.push(draw.map(({ id }) => id));
    }
  }
});

test("the local synthesis runs and accounts for holdout errors", () => {
  const out = run(mlSynthesisCode);
  assert.match(out, /^rows: \d+ 100 100$/m);
  assert.match(
    out,
    /^chosen: (prior|logistic|forest) threshold: (0\.15|0\.25|0\.35|0\.5)$/m,
  );
  const [, cost, misses, reviews] = out.match(
    /^test cost \/ false negatives \/ false positives: (\d+) (\d+) (\d+)$/m,
  )!;
  assert.equal(Number(cost), 5 * Number(misses) + Number(reviews));
});
