import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import {
  drawQuestions,
  hasRotationCapacity,
  publicQuestions,
  scoreAttempt,
  slotKey,
} from "../../../../../apps/web/sites/learn/lib/exerciseRules";
import { focusedBlueprint, moduleBlueprint } from "../applied-practice";
import { composeAssessment, moduleAssessmentBank } from "../assessment-banks";
import {
  beginnerDiagnosticRevisions,
  beginnerEvidenceRevisions,
} from "./bank-evidence";
import { beginnerPythonBank } from "./remaster-bank";
import { beginnerPythonModules } from "./remaster";

const sections = beginnerPythonModules.map((key, index) => ({
  id: `section-${key}`,
  key,
  bank: moduleAssessmentBank("finance", index, `section-${key}`, ""),
}));
const ids = new Map(sections.map(({ id, key }) => [id, key]));
const plans = [
  ...sections.flatMap(({ id, key, bank }) => [
    {
      id: `python-finance-${key}-focused-exercise`,
      module: id,
      blueprint: focusedBlueprint,
    },
    { id: `${id}-practice`, module: id, blueprint: moduleBlueprint },
    {
      id: `${id}-section-review-v1`,
      module: id,
      blueprint: composeAssessment(
        `${id}-section-review-v1`,
        [bank],
        "SECTION_REVIEW",
      ).blueprint,
    },
  ]),
  {
    id: "midterm",
    module: sections[4]!.id,
    blueprint: composeAssessment(
      "midterm",
      sections.slice(0, 5).map((x) => x.bank),
      "MIDTERM",
    ).blueprint,
  },
  {
    id: "final",
    module: sections.at(-1)!.id,
    blueprint: composeAssessment(
      "final",
      sections.map((x) => x.bank),
      "FINAL",
    ).blueprint,
  },
];

test("all 26 assessments retain their rotation and points and use verified bilingual code questions", () => {
  let evidenceCount = 0;
  let diagnosticsCount = 0;
  for (const plan of plans) {
    const original = beginnerPythonBank(
      plan.id,
      plan.blueprint,
      ids,
      plan.module,
    );
    const evidence = beginnerEvidenceRevisions(original.questions, ids);
    const diagnostics = beginnerDiagnosticRevisions(original.questions, ids);
    evidenceCount += evidence.length;
    diagnosticsCount += diagnostics.length;
    const revised = [...evidence, ...diagnostics];
    assert.equal(revised.length, original.questions.length, plan.id);
    const updates = new Map(revised.map(({ stock, data }) => [stock.id, data]));
    assert.equal(updates.size, original.questions.length, plan.id);
    const questions = original.questions.map((q) => ({
      ...q,
      ...updates.get(q.id),
    }));
    assert.ok(hasRotationCapacity(original.blueprint, questions));
    assert.equal(
      new Set(questions.map((q) => q.id)).size,
      original.questions.length,
    );
    for (const lang of ["prompt", "promptVi"] as const) {
      const keys = revised.map(({ stock, data }) =>
        JSON.stringify([
          slotKey(stock),
          data[lang],
          [...data.definition.options].sort(),
        ]),
      );
      assert.equal(new Set(keys).size, keys.length, `${plan.id}/${lang}`);
    }
    for (const { stock, data } of revised) {
      assert.notEqual(data.prompt, data.promptVi);
      assert.notEqual(data.prompt, stock.prompt);
      assert.equal(new Set(data.definition.options).size, 3);
      assert.deepEqual(data.definition.correct, data.definitionVi.correct);
      const rule = original.blueprint.find(
        (rule) => slotKey(rule) === slotKey(stock),
      )!;
      const [item] = drawQuestions(
        [{ ...rule, count: 1 }],
        [{ ...stock, ...data }],
        new Set(),
        (x) => x,
      );
      assert.ok(item?.vi);
      const [publicItem] = publicQuestions([item]);
      assert.ok(publicItem && !("definition" in publicItem));
      assert.ok(publicItem.vi && !("correct" in publicItem.vi));
      const correct = data.definition.correct[0]!;
      assert.equal(scoreAttempt([item], { [item.id]: String(correct) }), 10);
      assert.equal(
        scoreAttempt([item], { [item.id]: String((correct + 1) % 3) }),
        0,
      );
    }
    const history: string[][] = [];
    for (let n = 0; n < 20; n++) {
      const previous = new Set(history.slice(-9).flat());
      const draw = drawQuestions(
        original.blueprint,
        questions,
        previous,
        (q) => (n % 2 ? q : q.reverse()),
      );
      assert.equal(
        draw.reduce((points, q) => points + q.points, 0),
        original.blueprint.reduce(
          (points, r) => points + r.count * r.points,
          0,
        ),
      );
      assert.ok(
        draw.every(
          (q) => q.kind === "SINGLE_CHOICE" && q.vi && !previous.has(q.id),
        ),
      );
      history.push(draw.map((q) => q.id));
    }
  }
  assert.equal(evidenceCount, 3325);
  assert.equal(diagnosticsCount, 2200);
});

test("Python confirms every distinct trace or distinguishing input has exactly one correct option", () => {
  const unique = new Map<string, unknown>();
  const snippet = /^\x60{3}python\n([\s\S]+?)\n\x60{3}$/m;
  for (const plan of plans) {
    const original = beginnerPythonBank(
      plan.id,
      plan.blueprint,
      ids,
      plan.module,
    );
    for (const { entry, data } of [
      ...beginnerEvidenceRevisions(original.questions, ids),
      ...beginnerDiagnosticRevisions(original.questions, ids),
    ]) {
      const en = snippet.exec(data.prompt)?.[1];
      const vi = snippet.exec(data.promptVi)?.[1];
      assert.equal(en, entry.code);
      assert.equal(vi, en);
      const sample = {
        code: en,
        options: data.definition.options,
        correct: data.definition.correct[0],
        verification: entry.verification,
      };
      unique.set(JSON.stringify(sample), sample);
    }
  }
  assert.ok(unique.size >= 700);
  const result = spawnSync(
    process.env.PYTHON || "python",
    [
      "-c",
      `import ast, contextlib, io, json, sys
for item in json.load(sys.stdin):
    scope = {}
    output = io.StringIO()
    spec = item['verification']
    with contextlib.redirect_stdout(output):
        exec(item['code'], scope)
    if spec['kind'] == 'trace':
        actual = output.getvalue().strip()
        correct_positions = [i for i, option in enumerate(item['options']) if option == actual]
    else:
        exec(spec['reference'], scope)
        correct_positions = []
        for i, option in enumerate(item['options']):
            argument = ast.literal_eval(option)
            expected = scope['expected'](argument)
            try:
                actual = scope['solve'](argument)
            except Exception as error:
                actual = error
            if actual != expected:
                correct_positions.append(i)
    assert correct_positions == [item['correct']], (item, correct_positions)
`,
    ],
    {
      input: JSON.stringify([...unique.values()]),
      encoding: "utf8",
      timeout: 25000,
    },
  );
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
});
