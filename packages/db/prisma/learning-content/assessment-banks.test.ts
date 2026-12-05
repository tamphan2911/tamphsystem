import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawQuestions,
  isProgressive,
  QUESTION_ROTATION,
  validRules,
} from "../../../../apps/web/sites/learn/lib/exerciseRules";
import { composeAssessment, moduleAssessmentBank } from "./assessment-banks";
import { dataSciencePractice } from "./data-science-practice-units";
import { financePractice } from "./finance-practice-units";
import { buildMicroeconomics } from "./microeconomics";

const variants = [
  {
    family: "finance",
    keys: financePractice.map((unit) => unit.key),
    midterm: 5,
  },
  {
    family: "science",
    keys: dataSciencePractice.map((unit) => unit.key),
    midterm: 3,
  },
  {
    family: "micro",
    keys: buildMicroeconomics().map((chapter) => chapter.key),
    midterm: 7,
  },
] as const;

for (const { family, keys, midterm } of variants) {
  test(`${family}: all assessment pools produce stable bilingual attempts without repeats`, () => {
    const modules = keys.map((key, index) =>
      moduleAssessmentBank(family, index, `section-${index}`, key),
    );
    const planned = [
      ...modules.map((module) => ({
        kind: "SECTION_REVIEW" as const,
        modules: [module],
      })),
      { kind: "MIDTERM" as const, modules: modules.slice(0, midterm) },
      { kind: "FINAL" as const, modules },
    ];
    for (const [index, plan] of planned.entries()) {
      const { blueprint, questions } = composeAssessment(
        `${family}-${index}`,
        plan.modules,
        plan.kind,
      );
      assert.ok(validRules(blueprint) && isProgressive(blueprint));
      assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
      assert.ok(questions.every((q) => q.promptVi && q.definitionVi));
      const scope = new Map(questions.map((q) => [q.id, q.poolKey]));
      const shape = blueprint.flatMap((rule) =>
        Array.from({ length: rule.count }, () => [
          rule.kind,
          rule.difficulty,
          rule.points,
          rule.poolKey,
        ]),
      );
      const history: string[][] = [];
      for (let attempt = 0; attempt < 20; attempt++) {
        const recent = new Set(history.slice(1 - QUESTION_ROTATION).flat());
        const draw = drawQuestions(blueprint, questions, recent, (values) =>
          attempt % 2 ? values.reverse() : values,
        );
        assert.deepEqual(
          draw.map((q) => [q.kind, q.difficulty, q.points, scope.get(q.id)]),
          shape,
        );
        assert.ok(draw.every((q) => !recent.has(q.id) && q.vi));
        history.push(draw.map((q) => q.id));
      }
    }
  });
}
