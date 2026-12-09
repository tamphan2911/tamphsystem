import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { assessmentPlacement } from "../../../../../apps/web/sites/learn/lib/assessmentStructure";
import {
  drawQuestions,
  hasRotationCapacity,
  scoreAttempt,
  slotKey,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { buildBank } from "./bank";
import { buildUelCourse } from "./index";
import { machineLearningModules } from "./machine-learning";
import { machineLearningBank } from "./machine-learning-remaster-bank";
import { mlBankEvidence } from "./ml-bank-evidence";

const { modules } = buildUelCourse("machine-learning", machineLearningModules);
const placement = assessmentPlacement(modules)!;
const groups = [
  ...modules.map((m) => ({
    id: m.id + "-section-review-v1",
    scope: [m],
    kind: "SECTION_REVIEW" as const,
  })),
  {
    id: "machine-learning-midterm-v1",
    scope: modules.filter((m) => placement.midtermScope.includes(m.id)),
    kind: "MIDTERM" as const,
  },
  { id: "machine-learning-final-v1", scope: modules, kind: "FINAL" as const },
];
const program = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m;

test("ten assessments keep their IDs, points and rotation with 1,584 bilingual replacements", () => {
  let replaced = 0;
  for (const { id, scope, kind } of groups) {
    const current = machineLearningBank(
      id,
      buildBank(id, scope, kind).blueprint,
    );
    const evidence = mlBankEvidence(current.questions);
    replaced += evidence.length;
    assert.equal(evidence.length, scope.length * 72);
    for (const { stock, data } of evidence) {
      assert.notEqual(data.prompt, stock.prompt);
      assert.notEqual(data.prompt, data.promptVi);
      assert.deepEqual(data.definition.correct, data.definitionVi.correct);
      assert.equal(new Set(data.definition.options).size, 3);
      assert.equal(new Set(data.definitionVi.options).size, 3);
      const rule = current.blueprint.find(
        (entry) => slotKey(entry) === slotKey(stock),
      )!;
      const [question] = drawQuestions(
        [{ ...rule, count: 1 }],
        [{ ...stock, ...data }],
        new Set(),
        (x) => x,
      );
      assert.ok(question?.vi);
      const correct = data.definition.correct[0]!;
      assert.equal(
        scoreAttempt([question], { [question.id]: String(correct) }),
        10,
      );
      assert.equal(
        scoreAttempt([question], { [question.id]: String((correct + 1) % 3) }),
        0,
      );
    }
    const changes = new Map(
      evidence.map(({ stock, data }) => [stock.id, data]),
    );
    const questions = current.questions.map((stock) => ({
      ...stock,
      ...changes.get(stock.id),
    }));
    assert.deepEqual(
      questions.map(({ id }) => id),
      current.questions.map(({ id }) => id),
    );
    assert.ok(hasRotationCapacity(current.blueprint, questions));
    for (const lang of ["prompt", "promptVi"] as const) {
      const revised = evidence.map(({ stock, data }) =>
        [slotKey(stock), data[lang]].join("\n"),
      );
      assert.equal(new Set(revised).size, revised.length, `${id}/${lang}`);
    }
    const counts = new Map<string, number>();
    for (const { stock } of evidence)
      counts.set(slotKey(stock), (counts.get(slotKey(stock)) ?? 0) + 1);
    assert.ok([...counts.values()].every((n) => n === 24));
    const history: string[][] = [];
    for (let i = 0; i < 20; i++) {
      const recent = new Set(history.slice(-9).flat());
      const draw = drawQuestions(
        current.blueprint,
        questions,
        recent,
        (values) => (i % 2 ? values.reverse() : values),
      );
      assert.equal(
        draw.length,
        current.blueprint.reduce((total, rule) => total + rule.count, 0),
      );
      assert.ok(draw.every(({ id, vi }) => !recent.has(id) && vi));
      history.push(draw.map(({ id }) => id));
    }
  }
  assert.equal(replaced, 1584);
});

test("each printed Python answer is reproduced independently and is the only matching option", () => {
  const cases = groups
    .filter(({ kind }) => kind === "SECTION_REVIEW")
    .flatMap(({ id, scope, kind }) =>
      mlBankEvidence(
        machineLearningBank(id, buildBank(id, scope, kind).blueprint).questions,
      ).flatMap(({ data }) => {
        const code = program.exec(data.prompt)?.[1];
        if (
          !code ||
          (!data.prompt.includes("What does this code print?") &&
            !data.prompt.includes("Which numerator and denominator"))
        )
          return [];
        assert.equal(program.exec(data.promptVi)?.[1], code);
        return [
          {
            code,
            options: data.definition.options,
            correct: data.definition.correct[0],
          },
        ];
      }),
    );
  assert.ok(cases.length >= 140);
  const result = spawnSync(
    process.env.PYTHON || "python",
    [
      "-c",
      `import contextlib, io, json, sys
for case in json.load(sys.stdin):
    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        exec(case['code'], {})
    actual = output.getvalue().strip()
    found = [i for i, option in enumerate(case['options']) if option == actual]
    assert found == [case['correct']], (case, actual)
`,
    ],
    { input: JSON.stringify(cases), encoding: "utf8", timeout: 25_000 },
  );
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
});
